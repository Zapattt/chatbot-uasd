/**
 * services/claudeApi.js
 * Servicio para comunicarse con la API de Anthropic (Claude).
 * Centraliza toda la lógica de llamadas a la IA en un solo lugar.
 */

import { SYSTEM_PROMPT } from '../data/systemPrompt'

const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY
const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL   = 'claude-haiku-4-5-20251001'

/**
 * Envía el historial de conversación a la API de Claude y devuelve la respuesta.
 * @param {Array} history - Array de mensajes [{role, content}]
 * @returns {Promise<string>} - Texto de la respuesta del asistente
 */
export async function sendToClaudeAPI(history) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type':         'application/json',
      'x-api-key':            API_KEY,
      'anthropic-version':    '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model:      MODEL,
      max_tokens: 1024,
      system:     SYSTEM_PROMPT,
      messages:   history,
    }),
  })

  // Manejo de errores HTTP
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error?.message || `Error HTTP ${response.status}`)
  }

  const data = await response.json()

  // Extrae el texto de la respuesta
  const text = data.content
    ?.map(block => block.text || '')
    .join('')

  if (!text) throw new Error('La IA no devolvió una respuesta válida.')

  return text
}
