/**
 * components/Header.jsx
 * Barra superior del chatbot con identidad visual de la UASD.
 * Muestra el nombre de la aplicación, institución y estado de conexión.
 */

import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      {/* Logo institucional */}
      <div className={styles.logo} aria-hidden="true">U</div>

      {/* Textos del encabezado */}
      <div className={styles.info}>
        <h1 className={styles.title}>Asistente del Estatuto UASD</h1>
        <p className={styles.subtitle}>Universidad Autónoma de Santo Domingo</p>
      </div>

      {/* Indicador de estado online */}
      <div className={styles.statusWrap} aria-label="Estado: en línea">
        <span className={styles.statusDot} />
        <span className={styles.statusText}>En línea</span>
      </div>
    </header>
  )
}
