import { Badge } from './Badge'
import styles from './ProjectCard.module.css'

/**
 * ProjectCard
 * Used in the Work section and Work page.
 * `featured` spans two columns.
 */
export function ProjectCard({ project, featured = false }) {
  const {
    title,
    client,
    industry,
    description,
    services = [],
    technologies = [],
    url,
    status,          // 'live' | 'development'
    accentColor = '#1DE9D6',
    bgGradient,
  } = project

  const badgeVariant = status === 'development' ? 'amber' : 'cyan'
  const badgeLabel   = status === 'development' ? 'In Development' : 'Live'

  return (
    <article className={`${styles.card} ${featured ? styles.featured : ''} reveal`}>
      {/* Visual Header */}
      <div
        className={styles.visual}
        style={{ background: bgGradient || `linear-gradient(135deg, #0B0F14, #1a2744)` }}
        aria-hidden="true"
      >
        <span className={styles.visualTitle} style={{ color: accentColor }}>
          {client}
        </span>
        <div className={styles.badgeWrap}>
          <Badge variant={badgeVariant}>{badgeLabel}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <p className={styles.client}>{client} · {industry}</p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>

        {/* Service tags */}
        <div className={styles.tags}>
          {services.map(s => (
            <span key={s} className={styles.tag}>{s}</span>
          ))}
          {technologies.map(t => (
            <span key={t} className={`${styles.tag} ${styles.tagTech}`}>{t}</span>
          ))}
        </div>

        {/* CTA */}
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
            style={{ color: accentColor }}
          >
            Visit Site →
          </a>
        )}
      </div>
    </article>
  )
}
