import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import styles from './Hero.module.css'

/**
 * Hero Section
 * - Deep ambient orbs (CSS-only, GPU-composited)
 * - Organic dot trails: 6 dots with curved, non-linear keyframe paths
 *   Dots move on their own animation loop — no scroll listeners, no JS.
 *   Each dot has a glowing LED tail via box-shadow.
 * - Glassmorphism stats bar with backdrop-filter
 * - @supports fallback for low-end devices
 */
export function Hero() {
  return (
    <section className={styles.hero} aria-label="Hero">

      {/* ── Layer 1: Deep ambient colour blobs ── */}
      <div className={styles.ambient} aria-hidden="true">
        <div className={`${styles.blob} ${styles.blob1}`} />
        <div className={`${styles.blob} ${styles.blob2}`} />
        <div className={`${styles.blob} ${styles.blob3}`} />
      </div>

      {/* ── Layer 2: Organic dot trails ── */}
      <div className={styles.trails} aria-hidden="true">
        {/* Cyan dots */}
        <div className={`${styles.dot} ${styles.dotC1}`}><div className={styles.dotCore} data-color="cyan"/></div>
        <div className={`${styles.dot} ${styles.dotC2}`}><div className={styles.dotCore} data-color="cyan"/></div>
        <div className={`${styles.dot} ${styles.dotC3}`}><div className={styles.dotCore} data-color="cyan"/></div>
        {/* Pink dots */}
        <div className={`${styles.dot} ${styles.dotP1}`}><div className={styles.dotCore} data-color="pink"/></div>
        <div className={`${styles.dot} ${styles.dotP2}`}><div className={styles.dotCore} data-color="pink"/></div>
        {/* Mixed — small accent */}
        <div className={`${styles.dot} ${styles.dotM1}`}><div className={styles.dotCore} data-color="cyan"/></div>
      </div>

      {/* ── Layer 3: Subtle grid ── */}
      <div className={styles.grid} aria-hidden="true" />

      {/* ── Content ── */}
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
          <Button href="#contact" size="lg">Start a Project →</Button>
          <Button href="#work" size="lg" variant="secondary">View Work</Button>
        </div>

        {/* Glassmorphism stats bar */}
        <div className={styles.stats} role="list" aria-label="Studio statistics">
          {STATS.map(({ num, suffix, label }) => (
            <div key={label} className={styles.stat} role="listitem">
              <span className={styles.statNum} aria-label={`${num}${suffix} ${label}`}>
                {num}<span className={styles.statSuffix}>{suffix}</span>
              </span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className={styles.scrollHint} aria-hidden="true">
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}

const STATS = [
  { num: '30',  suffix: '+', label: 'Projects Delivered' },
  { num: '8',   suffix: '+', label: 'Industries Served'  },
  { num: '5',   suffix: '★', label: 'Quality Standard'   },
  { num: '100', suffix: '%', label: 'Client Focused'      },
]
