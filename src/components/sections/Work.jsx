import { SectionLabel } from '@/components/ui/SectionLabel'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { Button } from '@/components/ui/Button'
import { FEATURED_PROJECTS } from '@/lib/projects'
import styles from './Work.module.css'

export function Work() {
  return (
    <section id="work" className={styles.section} aria-label="Portfolio">
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className="reveal">
            <SectionLabel>Selected Work</SectionLabel>
            <h2 className={styles.title}>Projects we're proud of</h2>
            <p className={styles.sub}>
              A selection of recent work across industries — each one a real
              challenge solved with craft and intention.
            </p>
          </div>
          <div className={`reveal ${styles.headerCta}`}>
            <Button href="/work" variant="secondary" size="md">
              View All Work →
            </Button>
          </div>
        </div>

        <div className={styles.grid}>
          {FEATURED_PROJECTS.map((project, i) => (
            <ProjectCard
              key={project._id}
              project={project}
              featured={i === 0}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
