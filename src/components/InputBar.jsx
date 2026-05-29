/**
 * components/InputBar.jsx
 * Barra inferior de entrada de texto con campo de escritura y botón de enviar.
 * El textarea crece automáticamente con el contenido.
 * Envío con Enter (Shift+Enter para nueva línea).
 *
 * Props:
 *  - onSend(text: string) – callback al enviar un mensaje
 *  - disabled (bool)      – bloquea la entrada mientras la IA responde
 */

import { useState, useRef } from 'react'
import styles from './InputBar.module.css'

export default function InputBar({ onSend, disabled }) {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  // Ajusta la altura del textarea según el contenido
  function autoResize() {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 110) + 'px'
  }

  function handleChange(e) {
    setValue(e.target.value)
    autoResize()
  }

  function handleKeyDown(e) {
    // Enter solo envía; Shift+Enter hace salto de línea
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  function handleSend() {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  return (
    <div className={styles.bar}>
      <textarea
        ref={textareaRef}
        className={styles.textarea}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Escribe tu pregunta sobre el Estatuto… (Enter para enviar)"
        disabled={disabled}
        rows={1}
        maxLength={600}
        aria-label="Campo de pregunta"
      />
      <button
        className={styles.sendBtn}
        onClick={handleSend}
        disabled={disabled || !value.trim()}
        aria-label="Enviar mensaje"
        title="Enviar (Enter)"
      >
        {/* Ícono de enviar usando SVG inline */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </button>
    </div>
  )
}
