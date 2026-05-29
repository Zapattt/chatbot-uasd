/**
 * components/TypingIndicator.jsx
 * Animación de "escribiendo..." que se muestra mientras la IA procesa la respuesta.
 */

import styles from './TypingIndicator.module.css'

export default function TypingIndicator() {
  return (
    <div className={styles.row} aria-live="polite" aria-label="El asistente está escribiendo">
      <div className={styles.avatar} aria-hidden="true">U</div>
      <div className={styles.bubble}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </div>
    </div>
  )
}
