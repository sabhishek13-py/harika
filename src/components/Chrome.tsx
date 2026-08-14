import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { pointer, quality } from '../lib/store'
import { config } from '../config/site'

/* The only persistent UI on the page. It should be nearly invisible. */

/** Soft light that follows the cursor, plus a small precise dot. */
export function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches || quality.reducedMotion) return
    setEnabled(true)
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let raf = 0
    const loop = () => {
      // the glow lags behind the dot — that lag is the whole effect
      x += (pointer.px - x) * 0.12
      y += (pointer.py - y) * 0.12
      if (glow.current) glow.current.style.transform = `translate3d(${x - 190}px, ${y - 190}px, 0)`
      if (dot.current) dot.current.style.transform = `translate3d(${pointer.px - 4}px, ${pointer.py - 4}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  if (!enabled) return null
  return (
    <>
      <div
        ref={glow}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-50 h-[380px] w-[380px] rounded-full opacity-45 mix-blend-screen"
        style={{
          background:
            'radial-gradient(circle, rgba(217,154,174,0.16) 0%, rgba(185,166,230,0.09) 38%, transparent 68%)',
        }}
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-50 h-2 w-2 rounded-full bg-warm/70 mix-blend-screen"
      />
    </>
  )
}

/** Hairline progress bar, top edge. */
export function ProgressLine() {
  const { scrollYProgress } = useScroll()
  const w = useSpring(scrollYProgress, { stiffness: 180, damping: 40, mass: 0.3 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: w }}
      className="pointer-events-none fixed top-0 left-0 z-40 h-px w-full origin-left bg-gradient-to-r from-rose/70 via-lavender/60 to-gold/70 shadow-[0_0_12px_rgba(217,154,174,0.6)]"
    />
  )
}

/** Her initial, top-left. It breathes, very slowly. */
export function Monogram() {
  return (
    <motion.div
      className="pointer-events-none fixed top-6 left-6 z-40 sm:top-8 sm:left-9"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0.35, 0.72, 0.35] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
    >
      <span className="letter text-[1.35rem] leading-none text-warm/80">{config.her.initial}</span>
    </motion.div>
  )
}

/** Tiny percentage-of-journey readout, bottom-right. Quiet reassurance. */
export function JourneyMeter() {
  const { scrollYProgress } = useScroll()
  const [pct, setPct] = useState(0)
  useEffect(() => scrollYProgress.on('change', (v) => setPct(Math.round(v * 100))), [scrollYProgress])
  return (
    <div className="pointer-events-none fixed right-6 bottom-6 z-40 flex items-center gap-2.5 sm:right-9 sm:bottom-8">
      <span className="font-sans text-[0.6rem] tracking-[0.3em] text-warm/25 tabular-nums">
        {String(pct).padStart(2, '0')}
      </span>
      <span className="block h-px w-10 bg-warm/15">
        <span className="block h-px bg-rose/60 transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </span>
    </div>
  )
}
