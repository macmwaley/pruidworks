import { useEffect } from 'react'
import { Hero } from '@/components/sections/Hero'
import { Marquee } from '@/components/sections/Marquee'
import { Services } from '@/components/sections/Services'
import { Work } from '@/components/sections/Work'
import { Process, Technologies, About, CTA } from '@/components/sections/Sections'
import { useScrollRevealRef } from '@/hooks/useScrollReveal'

export function HomePage() {
  // Init scroll reveal for all .reveal elements on this page
  useScrollRevealRef()

  // Update document title
  useEffect(() => {
    document.title = 'PruidWorks — Creative Digital Studio · Nairobi'
  }, [])

  return (
    <main id="main-content">
      <Hero />
      <Marquee />
      <Services />
      <Work />
      <Process />
      <Technologies />
      <About />
      <CTA />
    </main>
  )
}
