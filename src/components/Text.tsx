import { motion, useTransform } from 'framer-motion'
import { useChapterProgress } from './Chapter'
import type { ReactNode } from 'react'

/** Big cinematic line. Serif by default because it carries the emotion better. */
export function Display({
  children,
  className = '',
  sans = false,
}: {
  children: ReactNode
  className?: string
  sans?: boolean
}) {
  return (
    <p
      className={`text-balance ${sans ? 'font-sans font-light' : 'letter'} text-[clamp(1.9rem,5.6vw,4.2rem)] leading-[1.15] ${className}`}
    >
      {children}
    </p>
  )
}

/** Smaller supporting line. */
export function Quiet({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-balance font-sans text-[clamp(0.95rem,2.1vw,1.25rem)] leading-relaxed text-warm/55 ${className}`}>
      {children}
    </p>
  )
}

/** Tiny all-caps marker used to label a moment without shouting. */
export function Kicker({ children }: { children: ReactNode }) {
  return (
    <span className="mb-7 block font-sans text-[0.62rem] tracking-wider-xs text-warm/30 uppercase">{children}</span>
  )
}

/**
 * A paragraph that arrives one line at a time as you scroll through it, and
 * stays. Earlier lines dim slightly so the newest line is always the brightest
 * thing on screen — it reads the way someone typing to you reads.
 */
export function Letter({
  lines,
  from,
  to,
  className = '',
  align = 'left',
  size = 'md',
}: {
  lines: readonly string[]
  from: number
  to: number
  className?: string
  align?: 'left' | 'center'
  size?: 'sm' | 'md' | 'lg'
}) {
  const span = (to - from) / lines.length
  const sizes = {
    sm: 'text-[clamp(0.95rem,2.2vw,1.15rem)]',
    md: 'text-[clamp(1.05rem,2.7vw,1.55rem)]',
    lg: 'text-[clamp(1.2rem,3.3vw,1.95rem)]',
  }

  return (
    <div
      className={`mx-auto flex w-full max-w-[62ch] flex-col gap-[0.85em] ${
        align === 'center' ? 'text-center' : 'text-left'
      } ${className}`}
    >
      {lines.map((line, i) => (
        <LetterLine key={i} text={line} start={from + i * span} span={span} className={sizes[size]} />
      ))}
    </div>
  )
}

function LetterLine({ text, start, span, className }: { text: string; start: number; span: number; className: string }) {
  const p = useChapterProgress()
  // Line lands in the first 65% of its slot, then holds and settles back.
  const land = start + span * 0.65
  const opacity = useTransform(p, [start, land], [0, 1])
  const settled = useTransform(p, [land, land + span * 1.6], [1, 0.52])
  const combined = useTransform([opacity, settled], ([o, s]: number[]) => o * Math.max(s, 0.5))
  const y = useTransform(p, [start, land], [16, 0])
  const filter = useTransform(p, [start, land], ['blur(7px)', 'blur(0px)'])

  return (
    <motion.p style={{ opacity: combined, y, filter }} className={`letter ${className} text-warm/90`}>
      {text}
    </motion.p>
  )
}

/** Handwritten aside — the margin scribbles. */
export function Scribble({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`hand text-[clamp(1.05rem,2.6vw,1.5rem)] text-rose/70 ${className}`}>{children}</span>
}
