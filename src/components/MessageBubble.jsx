/**
 * components/MessageBubble.jsx
 * Componente reutilizable que representa un mensaje individual en el chat.
 * Soporta mensajes del usuario, del bot y errores.
 *
 * Props:
 *  - role ('user' | 'bot') – quién envió el mensaje
 *  - text (string)         – contenido del mensaje
 *  - isError (bool)        – si el mensaje es un error del sistema
 */

import styles from './MessageBubble.module.css'

export default function MessageBubble({ role, text, isError }) {
  const isUser = role === 'user'

  return (
    <div className={`${styles.row} ${isUser ? styles.rowUser : styles.rowBot}`}>

      {/* Avatar del remitente */}
      <div
        className={`${styles.avatar} ${isUser ? styles.avatarUser : styles.avatarBot}`}
        aria-hidden="true"
      >
        {isUser ? 'Tú' : 'U'}
      </div>

      {/* Burbuja del mensaje */}
      <div
        className={`
          ${styles.bubble}
          ${isUser ? styles.bubbleUser : styles.bubbleBot}
          ${isError ? styles.bubbleError : ''}
        `}
        role="article"
        aria-label={`Mensaje de ${isUser ? 'usuario' : 'asistente'}`}
      >
        {text}
      </div>
    </div>
  )
}
