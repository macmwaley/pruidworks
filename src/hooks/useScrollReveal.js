import { useEffect, useRef } from 'react'

/**
 * useScrollReveal
 * Attaches an IntersectionObserver to a ref.
 * Adds 'visible' class when element enters viewport.
 *
 * Usage:
 *   const ref = useScrollReveal()
 *   <div ref={ref} className="reveal">...</div>
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, {
      threshold: options.threshold ?? 0.1,
      rootMargin: options.rootMargin ?? '0px 0px -60px 0px',
    })

    // Observe the element and all its .reveal children
    if (el.classList.contains('reveal')) {
      observer.observe(el)
    }
    el.querySelectorAll('.reveal').forEach(child => observer.observe(child))

    return () => observer.disconnect()
  }, [])

  return ref
}

/**
 * useScrollRevealRef
 * Returns a callback ref — useful when you need to observe
 * a single element directly without children.
 */
export function useScrollRevealRef(options = {}) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, {
      threshold: options.threshold ?? 0.08,
      rootMargin: options.rootMargin ?? '0px 0px -40px 0px',
    })

    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
