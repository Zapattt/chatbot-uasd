/**
 * components/SuggestionsPanel.jsx
 * Panel lateral con preguntas sugeridas del Estatuto Orgánico.
 * Al hacer clic en una pregunta, se envía automáticamente al chat.
 *
 * Props:
 *  - onSelect(question: string) – callback al seleccionar una pregunta
 *  - disabled (bool) – deshabilita los botones mientras la IA responde
 */

import { SUGGESTED_QUESTIONS } from '../data/suggestions'
import styles from './SuggestionsPanel.module.css'

export default function SuggestionsPanel({ onSelect, disabled }) {
  return (
    <aside className={styles.panel} aria-label="Preguntas sugeridas">
      <p className={styles.panelTitle}>Preguntas sugeridas</p>

      <ul className={styles.list}>
        {SUGGESTED_QUESTIONS.map((question, index) => (
          <li key={index}>
            <button
              className={styles.btn}
              onClick={() => onSelect(question)}
              disabled={disabled}
              title={question}
            >
              {question}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
