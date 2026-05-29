/**
 * components/ChatWindow.jsx
 * Área central de conversación: muestra el historial de mensajes,
 * la tarjeta de bienvenida inicial y el indicador de escritura.
 *
 * Props:
 *  - messages (Array)  – lista de {role, text, isError}
 *  - isLoading (bool)  – si la IA está procesando una respuesta
 */

import { useEffect, useRef } from 'react'
import MessageBubble    from './MessageBubble'
import TypingIndicator  from './TypingIndicator'
import styles           from './ChatWindow.module.css'

export default function ChatWindow({ messages, isLoading }) {
  const bottomRef = useRef(null)

  // Auto-scroll al último mensaje cuando cambia la lista
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  return (
    <div className={styles.window} role="log" aria-live="polite" aria-label="Historial de conversación">

      {/* Tarjeta de bienvenida: visible solo cuando no hay mensajes */}
      {messages.length === 0 && (
        <div className={styles.welcome}>
          <div className={styles.badge}>Estatuto Orgánico</div>
          <h2 className={styles.welcomeTitle}>¿En qué puedo ayudarte?</h2>
          <p className={styles.welcomeText}>
            Soy un asistente especializado en el Estatuto Orgánico de la UASD.
            Pregúntame sobre la estructura universitaria, organismos de gobierno,
            derechos, deberes y más. Puedes usar las preguntas del panel izquierdo
            o escribir la tuya.
          </p>
        </div>
      )}

      {/* Lista de mensajes */}
      {messages.map((msg, i) => (
        <MessageBubble
          key={i}
          role={msg.role}
          text={msg.text}
          isError={msg.isError}
        />
      ))}

      {/* Indicador de escritura mientras la IA procesa */}
      {isLoading && <TypingIndicator />}

      {/* Elemento ancla para el auto-scroll */}
      <div ref={bottomRef} />
    </div>
  )
}
