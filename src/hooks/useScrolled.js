import { useState, useEffect } from 'react'

/**
 * useScrolled
 * Returns true when the page has been scrolled past `threshold` pixels.
 * Used to trigger the sticky nav backdrop.
 */
export function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold)

    handler() // check on mount
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [threshold])

  return scrolled
}
