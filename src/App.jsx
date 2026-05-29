/**
 * App.jsx
 * Componente raíz de la aplicación.
 * Maneja el estado global: historial de mensajes, estado de carga
 * y la comunicación con el servicio de IA.
 */

import { useState } from 'react'
import Header           from './components/Header'
import SuggestionsPanel from './components/SuggestionsPanel'
import ChatWindow       from './components/ChatWindow'
import InputBar         from './components/InputBar'
import { sendToClaudeAPI } from './services/claudeApi'
import styles from './App.module.css'

export default function App() {
  const [messages, setMessages]   = useState([])
  const [apiHistory, setApiHistory] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  /**
   * Agrega un mensaje a la lista de mensajes del chat.
   * @param {'user'|'bot'} role
   * @param {string} text
   * @param {boolean} isError
   */
  function appendMessage(role, text, isError = false) {
    setMessages(prev => [...prev, { role, text, isError }])
  }

  /**
   * Maneja el envío de un mensaje:
   * 1. Muestra el mensaje del usuario.
   * 2. Llama a la API de Claude.
   * 3. Muestra la respuesta o un error.
   * @param {string} text – texto ingresado por el usuario
   */
  async function handleSend(text) {
    if (isLoading) return

    // Añade el mensaje del usuario al historial visible
    appendMessage('user', text)

    // Construye el nuevo historial para la API
    const newHistory = [...apiHistory, { role: 'user', content: text }]
    setApiHistory(newHistory)
    setIsLoading(true)

    try {
      // Llama al servicio de IA con el historial completo
      const reply = await sendToClaudeAPI(newHistory)

      appendMessage('bot', reply)
      setApiHistory(prev => [...prev, { role: 'assistant', content: reply }])

    } catch (error) {
      // Muestra el error en el chat de forma amigable
      appendMessage(
        'bot',
        `No se pudo obtener respuesta: ${error.message}`,
        true
      )
    } finally {
      setIsLoading(false)
    }
  }

  /**
   * Limpia el historial de conversación.
   */
  function handleClear() {
    setMessages([])
    setApiHistory([])
  }

  return (
    <div className={styles.app}>
      {/* Encabezado con logo e identidad UASD */}
      <Header />

      <div className={styles.body}>
        {/* Panel lateral con preguntas sugeridas */}
        <SuggestionsPanel onSelect={handleSend} disabled={isLoading} />

        {/* Área principal del chat */}
        <main className={styles.main}>
          <ChatWindow messages={messages} isLoading={isLoading} />

          {/* Botón para limpiar conversación (visible cuando hay mensajes) */}
          {messages.length > 0 && (
            <div className={styles.clearWrap}>
              <button className={styles.clearBtn} onClick={handleClear} disabled={isLoading}>
                Limpiar conversación
              </button>
            </div>
          )}

          <InputBar onSend={handleSend} disabled={isLoading} />
        </main>
      </div>
    </div>
  )
}
