import styles from './SectionLabel.module.css'

export function SectionLabel({ children, className = '' }) {
  return (
    <p className={`${styles.label} ${className}`}>
      {children}
    </p>
  )
}
