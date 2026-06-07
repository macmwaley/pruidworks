import styles from './Badge.module.css'

/**
 * Badge
 * Variants: cyan | pink | amber | default
 */
export function Badge({ children, variant = 'default', dot = false, className = '' }) {
  return (
    <span className={`${styles.badge} ${styles[variant]} ${className}`}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  )
}
