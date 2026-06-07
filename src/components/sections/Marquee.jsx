import styles from './Marquee.module.css'

const ITEMS = [
  'Web Development', 'UI/UX Design', 'Brand Identity', 'Digital Strategy',
  'SEO', 'AI Integration', 'Graphic Design', 'IT Consultancy',
  'React & Django', 'Product Design', 'Logo Design', 'Digital Marketing',
]

export function Marquee() {
  // Duplicate for seamless loop
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className={styles.wrapper} aria-hidden="true">
      <div className={styles.track}>
        {doubled.map((item, i) => (
          <span key={i} className={styles.item}>
            <span className={styles.dot} />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
