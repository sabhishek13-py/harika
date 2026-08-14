import { useEffect } from 'react'
import Lenis from 'lenis'
import { scroll, quality } from './store'

/**
 * Lenis drives the page. Framer Motion's useScroll listens to native scroll
 * events, and Lenis dispatches those, so the two cooperate without glue.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (quality.reducedMotion) {
      // Native scrolling, but the store still needs feeding.
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        scroll.y = window.scrollY
        scroll.progress = max > 0 ? window.scrollY / max : 0
        scroll.velocity = 0
        scroll.energy = 0
      }
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }

    const lenis = new Lenis({
      duration: 1.35,
      // A long, soft tail — this is the single biggest contributor to the
      // "expensive" feel of the scroll.
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
      syncTouch: false,
    })

    // Handy in dev for jumping around the timeline without wheeling for a minute.
    if (import.meta.env.DEV) (window as unknown as { lenis: Lenis }).lenis = lenis

    lenis.on('scroll', (e: { scroll: number; limit: number; velocity: number }) => {
      scroll.y = e.scroll
      scroll.progress = e.limit > 0 ? e.scroll / e.limit : 0
      scroll.velocity = e.velocity
    })

    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      // energy decays slowly so particles keep drifting after you stop
      const target = Math.min(1, Math.abs(scroll.velocity) / 45)
      scroll.energy += (target - scroll.energy) * (target > scroll.energy ? 0.12 : 0.03)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])
}
