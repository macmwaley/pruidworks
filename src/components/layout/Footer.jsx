import styles from './Footer.module.css'

const SERVICES = [
  'Web Development', 'UI/UX Design', 'Branding',
  'Digital Marketing', 'AI Integration', 'IT Support',
]

const STUDIO = [
  { label: 'About',   href: '#about'   },
  { label: 'Work',    href: '#work'    },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

const SOCIAL = [
  { label: 'LinkedIn',  href: 'https://linkedin.com/company/pruidworks' },
  { label: 'Instagram', href: 'https://instagram.com/pruidworks'        },
  { label: 'X',         href: 'https://x.com/pruidworks'               },
  { label: 'Facebook',  href: 'https://facebook.com/pruidworks'         },
  { label: 'WhatsApp',  href: 'https://wa.me/254700000000'              },
]

export function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.inner}>
        <div className={styles.top}>

          {/* Brand column */}
          <div className={styles.brand}>
            <a href="/" className={styles.logo} aria-label="PruidWorks">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <circle cx="14" cy="14" r="12" stroke="var(--accent-cyan)" strokeWidth="1.5"/>
                <circle cx="14" cy="14" r="5" fill="var(--accent-cyan)"/>
                <circle cx="14" cy="5" r="2.5" fill="var(--accent-pink)"/>
              </svg>
              <span>pruidworks</span>
            </a>
            <p className={styles.tagline}>
              A creative digital studio designing and building digital experiences that work — for businesses across Kenya and beyond.
            </p>
            <a href="mailto:hello@pruidworks.com" className={styles.email}>
              hello@pruidworks.com
            </a>
          </div>

          {/* Services */}
          <div className={styles.col}>
            <h3 className={styles.colHeading}>Services</h3>
            {SERVICES.map(s => (
              <a key={s} href="#services" className={styles.colLink}>{s}</a>
            ))}
          </div>

          {/* Studio */}
          <div className={styles.col}>
            <h3 className={styles.colHeading}>Studio</h3>
            {STUDIO.map(({ label, href }) => (
              <a key={href} href={href} className={styles.colLink}>{label}</a>
            ))}
          </div>

          {/* Social */}
          <div className={styles.col}>
            <h3 className={styles.colHeading}>Connect</h3>
            {SOCIAL.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className={styles.colLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} PruidWorks Studio. All rights reserved.
          </p>
          <div className={styles.legal}>
            <a href="/privacy" className={styles.legalLink}>Privacy</a>
            <a href="/terms"   className={styles.legalLink}>Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
