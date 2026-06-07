import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import styles from './Sections.module.css'

/* ─────────────────────────
   Process Section
───────────────────────── */
const STEPS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We learn your business, goals, audience, and competitive landscape before a single pixel is designed.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Wireframes, prototypes, and brand direction — reviewed and refined together until it\'s exactly right.',
  },
  {
    num: '03',
    title: 'Develop',
    desc: 'Clean, performant code built to last. Every feature tested across devices, browsers, and screen sizes.',
  },
  {
    num: '04',
    title: 'Deliver',
    desc: 'Launch, handover, and ongoing support — with training so you\'re always in control of your own platform.',
  },
]

export function Process() {
  return (
    <section id="process" className={styles.process} aria-label="Our process">
      <div className={styles.inner}>
        <div className="reveal">
          <SectionLabel>How We Work</SectionLabel>
          <h2 className={styles.sectionTitle}>A process built for clarity</h2>
          <p className={styles.sectionSub}>
            No surprises, no guesswork. Every project follows a structured approach
            that keeps you informed and in control from start to finish.
          </p>
        </div>

        <div className={styles.processGrid} role="list">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className={`${styles.step} reveal`}
              style={{ transitionDelay: `${i * 0.1}s` }}
              role="listitem"
            >
              <div className={styles.stepNum} aria-hidden="true">{step.num}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────
   Technologies Section
───────────────────────── */
const TECH = [
  { name: 'React',             category: 'frontend'  },
  { name: 'Next.js',           category: 'frontend'  },
  { name: 'Vite',              category: 'frontend'  },
  { name: 'Tailwind CSS',      category: 'frontend'  },
  { name: 'Django',            category: 'backend'   },
  { name: 'Python',            category: 'backend'   },
  { name: 'PostgreSQL',        category: 'backend'   },
  { name: 'Supabase',          category: 'backend'   },
  { name: 'Sanity CMS',        category: 'cms'       },
  { name: 'WordPress',         category: 'cms'       },
  { name: 'Figma',             category: 'design'    },
  { name: 'Canva',             category: 'design'    },
  { name: 'Vercel',            category: 'deploy'    },
  { name: 'Google Analytics',  category: 'analytics' },
  { name: 'SEO Tools',         category: 'analytics' },
  { name: 'AI Platforms',      category: 'ai'        },
]

export function Technologies() {
  return (
    <section className={styles.tech} aria-label="Technologies">
      <div className={styles.inner}>
        <div className="reveal">
          <SectionLabel>Our Stack</SectionLabel>
          <h2 className={styles.sectionTitle}>Technologies we work with</h2>
        </div>
        <div className={styles.techGrid} role="list">
          {TECH.map((t, i) => (
            <span
              key={t.name}
              className={`${styles.chip} ${styles[`chip_${t.category}`]} reveal`}
              style={{ transitionDelay: `${(i % 8) * 0.05}s` }}
              role="listitem"
            >
              {t.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────
   About Section
───────────────────────── */
const METRICS = [
  { icon: '🏙', value: 'Nairobi, Kenya',       desc: 'Based in — working globally'       },
  { icon: '⚡', value: 'End-to-end delivery',   desc: 'Strategy → Design → Build → Launch' },
  { icon: '🎯', value: 'SME & Corporate',        desc: 'Businesses of every size'          },
  { icon: '🤝', value: 'Ongoing partnerships',   desc: 'Not just one-off projects'         },
]

const INDUSTRIES = [
  'Hospitality', 'Healthcare', 'Solar Energy', 'Entertainment',
  'Events', 'Mining', 'Finance', 'Media', 'Professional Services',
]

export function About() {
  return (
    <section id="about" className={styles.about} aria-label="About PruidWorks">
      <div className={styles.inner}>
        <div className={styles.aboutGrid}>
          {/* Visual card */}
          <div className={`${styles.aboutVisual} reveal`} aria-hidden="true">
            {METRICS.map(m => (
              <div key={m.value} className={styles.metric}>
                <span className={styles.metricIcon}>{m.icon}</span>
                <div>
                  <p className={styles.metricValue}>{m.value}</p>
                  <p className={styles.metricDesc}>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Text */}
          <div className={`${styles.aboutText} reveal reveal-delay-2`}>
            <SectionLabel>About PruidWorks</SectionLabel>
            <h2 className={styles.aboutTitle}>
              A studio that works as hard as you do.
            </h2>
            <p className={styles.aboutPara}>
              PruidWorks is a Nairobi-based creative digital studio. We help
              businesses — from early-stage startups to established corporations —
              transform their digital presence through a combination of{' '}
              <span className={styles.highlight}>sharp design</span>,{' '}
              <span className={styles.highlight}>solid engineering</span>, and{' '}
              <span className={styles.highlight}>clear strategy</span>.
            </p>
            <p className={styles.aboutPara}>
              We don't just build websites. We build tools that work, identities
              that resonate, and systems that grow with your business.
            </p>
            <div className={styles.industries} role="list" aria-label="Industries served">
              {INDUSTRIES.map(ind => (
                <span key={ind} className={styles.industryTag} role="listitem">{ind}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────
   CTA Section
───────────────────────── */
export function CTA() {
  const WA_NUMBER = '254700000000' // update with real number
  const WA_MESSAGE = encodeURIComponent("Hi PruidWorks! I'd like to discuss a project.")

  return (
    <section id="contact" className={styles.cta} aria-label="Contact">
      {/* Organic LED dot trails — CTA section only */}
      <div className={styles.ctaDot1} aria-hidden="true"><div className={styles.ctaDotCore} /></div>
      <div className={styles.ctaDot2} aria-hidden="true"><div className={styles.ctaDotCore} /></div>
      <div className={styles.ctaDot3} aria-hidden="true"><div className={styles.ctaDotCore} /></div>
      <div className={styles.ctaInner}>
        <SectionLabel className={styles.ctaLabel}>Let's Work Together</SectionLabel>
        <h2 className={styles.ctaTitle}>
          Ready to build something{' '}
          <span className="text-gradient">remarkable?</span>
        </h2>
        <p className={styles.ctaSub}>
          Tell us about your project. We'll get back to you within 24 hours with
          honest advice and a clear plan forward.
        </p>
        <div className={styles.ctaActions}>
          <Button href="mailto:hello@pruidworks.com" size="lg">
            Start a Project →
          </Button>
          <Button
            href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
            size="lg"
            variant="whatsapp"
            external
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}
