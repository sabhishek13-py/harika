import { useRef, useState } from 'react'
import { motion, useTransform } from 'framer-motion'
import { Chapter, useChapterProgress } from '../Chapter'
import { Kicker, Scribble } from '../Text'
import { config } from '../../config/site'
import { quality } from '../../lib/store'

/**
 * A wall of paper notes. Nothing is aligned, nothing is the same size, and
 * every note drifts at its own speed — which is what makes it read as a pile
 * someone kept rather than a grid someone designed.
 */
export function Keepsakes() {
  const notes = config.keepsakes.notes

  return (
    <Chapter id="keepsakes" length={5}>
      <Heading />
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden px-4">
        <div className="flex max-w-[860px] flex-wrap items-center justify-center gap-x-4 gap-y-4 pt-[12vh] sm:gap-x-7 sm:gap-y-6">
          {notes.map((note, i) => (
            <Drifting key={i} index={i} total={notes.length}>
              <Note text={note} index={i} />
            </Drifting>
          ))}
        </div>
      </div>
    </Chapter>
  )
}

function Heading() {
  const p = useChapterProgress()
  const opacity = useTransform(p, [0, 0.06, 0.2, 0.3], [0, 1, 1, 0])
  const y = useTransform(p, [0, 0.3], [0, -40])
  return (
    <motion.div style={{ opacity, y }} className="pointer-events-none absolute inset-x-0 top-[11vh] z-10 text-center">
      <Kicker>{config.keepsakes.title}</Kicker>
      <Scribble>{config.keepsakes.subtitle}</Scribble>
    </motion.div>
  )
}

/** Staggered arrival, then a slow parallax at a per-note rate. */
function Drifting({ index, total, children }: { index: number; total: number; children: React.ReactNode }) {
  const p = useChapterProgress()
  const start = 0.08 + (index / total) * 0.3
  const opacity = useTransform(p, [start, start + 0.12, 0.88, 0.99], [0, 1, 1, 0])
  const depth = 0.5 + ((index * 7) % 5) * 0.42
  const y = useTransform(p, [start, 1], [40 * depth, -50 * depth])
  const scale = useTransform(p, [start, start + 0.12], [0.86, 1])
  const rotate = useTransform(p, [start, 1], [(index % 2 ? 3.5 : -3.5) * depth, (index % 2 ? -2.5 : 2.5) * depth])

  return (
    <motion.div style={{ opacity, y, scale, rotate }} className="pointer-events-auto">
      {children}
    </motion.div>
  )
}

/** One torn scrap of paper, handwritten, tilting slightly toward the cursor. */
function Note({ text, index }: { text: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  // deliberately uneven — same widths everywhere would kill it
  const widths = quality.mobile ? [130, 148, 118, 158] : [196, 232, 172, 250]
  const width = widths[index % widths.length]
  const paper = ['#f1e8dc', '#efe4e4', '#eee9dd', '#f2e7ec'][index % 4]
  const lean = [-6, 4, -2, 7, -9, 3, -4, 6][index % 8]

  return (
    <motion.div
      ref={ref}
      style={{ width, rotate: `${lean}deg`, perspective: 800 }}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        setTilt({
          x: -((e.clientY - r.top) / r.height - 0.5) * 12,
          y: ((e.clientX - r.left) / r.width - 0.5) * 14,
        })
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      whileHover={{ scale: 1.04, zIndex: 20 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      className="group relative select-none"
    >
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 18 }}
        style={{ transformStyle: 'preserve-3d', background: paper }}
        className="relative rounded-[2px] px-5 py-6 shadow-[0_24px_50px_-22px_rgba(0,0,0,0.9),0_1px_0_0_rgba(255,255,255,0.4)_inset]"
      >
        {/* the red margin rule, like actual notepaper */}
        <span className="absolute inset-y-2 left-[13px] w-px bg-[rgba(200,110,140,0.35)]" />
        <p className="hand pl-3 text-[clamp(1rem,2.4vw,1.2rem)] leading-snug text-[#41283a]">{text}</p>
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-70" />
      </motion.div>
    </motion.div>
  )
}
