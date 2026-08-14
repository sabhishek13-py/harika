import { createContext, useContext, useRef, type ReactNode } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
} from 'framer-motion'

/* ---------------------------------------------------------------------------
 * A Chapter is a tall scroll region with a pinned viewport inside it.
 * Beats live in that pinned viewport and fade in and out as you move through
 * the region — so scrolling reads as a timeline rather than a list of blocks.
 * Everything reverses cleanly on the way back up, for free.
 * ------------------------------------------------------------------------- */

const ChapterProgress = createContext<MotionValue<number> | null>(null)

export function useChapterProgress() {
  const p = useContext(ChapterProgress)
  if (!p) throw new Error('Beat must be rendered inside a Chapter')
  return p
}

export function Chapter({
  children,
  /** total scroll length in viewport heights. more vh = slower pacing */
  length = 3,
  className = '',
  pinned = true,
  id,
}: {
  children: ReactNode
  length?: number
  className?: string
  pinned?: boolean
  id?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })
  // Softens the last few pixels of Lenis' interpolation so nothing ever jitters.
  // Lenis already smooths the scroll itself; this only takes the last edge off.
  // Heavier damping than this and the words visibly lag behind the wheel.
  const smooth = useSpring(scrollYProgress, { stiffness: 260, damping: 30, mass: 0.25 })

  return (
    <section id={id} ref={ref} style={{ height: `${length * 100}vh` }} className={`relative ${className}`}>
      <ChapterProgress.Provider value={smooth}>
        {pinned ? (
          <div className="sticky top-0 h-[100svh] w-full overflow-hidden">{children}</div>
        ) : (
          children
        )}
      </ChapterProgress.Provider>
    </section>
  )
}

type BeatProps = {
  children: ReactNode
  /** window within the chapter (0..1) where this beat is fully visible */
  from: number
  to: number
  /** how long the fade in/out takes, as a fraction of the chapter */
  fade?: number
  /** vertical drift in px across the beat's life */
  drift?: number
  /** entrance depth — larger feels like it arrives from further away */
  depth?: number
  className?: string
  /** keeps the beat interactive (default beats are click-through) */
  interactive?: boolean
}

/**
 * One moment on the timeline: blurs and lifts into focus, holds, then releases.
 * Beats are absolutely positioned so several can overlap and cross-dissolve.
 */
export function Beat({
  children,
  from,
  to,
  fade = 0.06,
  drift = 26,
  depth = 1,
  className = '',
  interactive = false,
}: BeatProps) {
  const p = useChapterProgress()
  const a = Math.max(0, from - fade)
  const d = Math.min(1, to + fade)

  const opacity = useTransform(p, [a, from, to, d], [0, 1, 1, 0])
  const y = useTransform(p, [a, from, to, d], [drift, 0, 0, -drift])
  const scale = useTransform(p, [a, from, to, d], [1 - 0.035 * depth, 1, 1, 1 + 0.02 * depth])
  const blur = useTransform(p, [a, from, to, d], [10 * depth, 0, 0, 6 * depth])
  const filter = useTransform(blur, (b) => `blur(${b.toFixed(2)}px)`)

  return (
    <motion.div
      style={{ opacity, y, scale, filter, willChange: 'opacity, transform, filter' }}
      className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center ${
        interactive ? '' : 'pointer-events-none'
      } ${className}`}
    >
      {children}
    </motion.div>
  )
}

/** A beat that only fades (no movement) — for the quiet, minimal sections. */
export function StillBeat({
  children,
  from,
  to,
  fade = 0.05,
  className = '',
  interactive = false,
}: Omit<BeatProps, 'drift' | 'depth'>) {
  const p = useChapterProgress()
  const opacity = useTransform(p, [Math.max(0, from - fade), from, to, Math.min(1, to + fade)], [0, 1, 1, 0])
  return (
    <motion.div
      style={{ opacity, willChange: 'opacity' }}
      className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center ${
        interactive ? '' : 'pointer-events-none'
      } ${className}`}
    >
      {children}
    </motion.div>
  )
}
