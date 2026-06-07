import { SectionLabel } from '@/components/ui/SectionLabel'
import styles from './Services.module.css'

const SERVICES = [
  {
    icon: '⬡',
    title: 'Web Development',
    description: 'Custom websites and web applications engineered for performance, scalability, and conversion — from marketing sites to full-stack systems.',
  },
  {
    icon: '◈',
    title: 'UI/UX Design',
    description: 'Interfaces designed with deep user empathy — intuitive, accessible, and visually compelling across every device.',
  },
  {
    icon: '◉',
    title: 'Branding',
    description: 'Logo design and complete brand identity systems that communicate who you are with confidence and consistency.',
  },
  {
    icon: '◎',
    title: 'Digital Marketing',
    description: 'SEO, content strategy, and online growth campaigns that bring the right people to your business and keep them there.',
  },
  {
    icon: '⬢',
    title: 'IT Support',
    description: 'Technology consulting, system setup, and ongoing support so your business operates without disruption.',
  },
  {
    icon: '◬',
    title: 'AI Integration',
    description: 'Business automation and AI adoption strategies — practical, measurable, and built around your actual workflow.',
  },
  {
    icon: '▣',
    title: 'Graphic Design',
    description: 'Marketing materials, corporate documents, and visual assets crafted to professional standards that represent your brand.',
  },
  {
    icon: '✦',
    title: 'Full Studio Engagements',
    description: 'End-to-end partnerships where PruidWorks becomes your dedicated digital team — from strategy through to live deployment.',
    highlight: true,
  },
]

export function Services() {
  return (
    <section id="services" className={styles.section} aria-label="Services">
      <div className={styles.inner}>
        <div className="reveal">
          <SectionLabel>What We Do</SectionLabel>
          <h2 className={styles.title}>
            Services built for<br />real business outcomes
          </h2>
          <p className={styles.sub}>
            Every service is delivered with precision, creativity, and a clear
            understanding of what your business needs to grow.
          </p>
        </div>

        <div className={styles.grid} role="list">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className={`${styles.card} ${service.highlight ? styles.highlight : ''} reveal`}
              style={{ transitionDelay: `${(i % 4) * 0.08}s` }}
              role="listitem"
            >
              <span className={styles.icon} aria-hidden="true">{service.icon}</span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
