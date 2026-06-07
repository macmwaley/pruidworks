import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Hero">
      {/* Animated background */}
      <div className={styles.bg} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
        <div className={`${styles.orb} ${styles.orb3}`} />
        <div className={styles.grid} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.badge}>
          <Badge variant="cyan" dot>
            Available for new projects · Nairobi, Kenya
          </Badge>
        </div>

        <h1 className={styles.headline}>
          Designing and building{' '}
          <span className={styles.accent}>digital experiences</span>
          {' '}that work.
        </h1>

        <p className={styles.sub}>
          PruidWorks is a creative digital studio blending design, development,
          and technology to help businesses grow with clarity and confidence.
        </p>

        <div className={styles.ctas}>
          <Button href="#contact" size="lg">
            Start a Project →
          </Button>
          <Button href="#work" size="lg" variant="secondary">
            View Work
          </Button>
        </div>

        <div className={styles.stats} role="list" aria-label="Studio statistics">
          {STATS.map(({ num, label, suffix }) => (
            <div key={label} className={styles.stat} role="listitem">
              <span className={styles.statNum} aria-label={`${num}${suffix} ${label}`}>
                {num}<span className={styles.statSuffix}>{suffix}</span>
              </span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollHint} aria-hidden="true">
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}

const STATS = [
  { num: '30', suffix: '+', label: 'Projects Delivered' },
  { num: '8',  suffix: '+', label: 'Industries Served'  },
  { num: '5',  suffix: '★', label: 'Quality Standard'   },
  { num: '100',suffix: '%', label: 'Client Focused'      },
]
