import { motion, useTransform } from 'framer-motion'
import { useChapterProgress } from './Chapter'

/**
 * Fades a solid black plane over the 3D layer for a stretch of a chapter.
 * Used where the environment has to genuinely go away rather than get quieter —
 * the void section, and the last breath of the finale.
 */
export function Curtain({
  in: fadeIn,
  hold,
  out,
  end,
  color = '#030106',
  max = 1,
}: {
  in: number
  hold: number
  out: number
  end: number
  color?: string
  max?: number
}) {
  const p = useChapterProgress()
  const opacity = useTransform(p, [fadeIn, hold, out, end], [0, max, max, 0])
  return (
    <motion.div
      aria-hidden
      style={{ opacity, background: color }}
      className="pointer-events-none absolute inset-0 -z-10"
    />
  )
}

/** A warm wash of colour instead of black — for the tonal shifts. */
export function Wash({
  in: fadeIn,
  hold,
  out,
  end,
  gradient,
  max = 0.75,
}: {
  in: number
  hold: number
  out: number
  end: number
  gradient: string
  max?: number
}) {
  const p = useChapterProgress()
  const opacity = useTransform(p, [fadeIn, hold, out, end], [0, max, max, 0])
  return (
    <motion.div
      aria-hidden
      style={{ opacity, background: gradient }}
      className="pointer-events-none absolute inset-0 -z-10 mix-blend-screen"
    />
  )
}
