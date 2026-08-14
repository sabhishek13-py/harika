import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { HiddenNote as Note } from '../config/site'

/**
 * A small object you can click. Closed it's almost nothing — a shape and four
 * words. Open it's the whole point. These are scattered between the bigger
 * chapters so the journey keeps handing you things.
 */
export function HiddenNote({ note }: { note: Note }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="pointer-events-auto flex flex-col items-center">
      <motion.button
        onClick={() => setOpen((o) => !o)}
        className="group relative grid place-items-center rounded-full px-2 py-2 outline-none"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        aria-expanded={open}
        aria-label={note.label}
      >
        {/* halo */}
        <motion.span
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full blur-2xl"
          style={{ background: 'radial-gradient(circle, rgba(230,196,143,0.5), transparent 65%)' }}
          animate={{ opacity: open ? 0.9 : [0.32, 0.6, 0.32], scale: open ? 1.5 : [1, 1.16, 1] }}
          transition={{ duration: 3.6, repeat: open ? 0 : Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          animate={{ y: [0, -6, 0], rotate: open ? 0 : [-2, 2, -2] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="block"
        >
          <Glyph kind={note.kind} open={open} />
        </motion.span>
      </motion.button>

      <motion.span
        className="letter mt-4 block text-[clamp(1rem,2.4vw,1.35rem)] text-warm/80"
        animate={{ opacity: open ? 0.35 : 1 }}
      >
        {note.label}
      </motion.span>

      {note.hint && !open && (
        <motion.span
          className="hand mt-1 text-[0.95rem] text-rose/45"
          animate={{ opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {note.hint}
        </motion.span>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(12px)', scale: 0.96 }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
            exit={{ opacity: 0, y: -12, filter: 'blur(10px)', scale: 0.98 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="glass glow-rose mt-8 max-w-[46ch] rounded-2xl px-7 py-6"
          >
            <p className="letter text-[clamp(1.05rem,2.6vw,1.45rem)] leading-relaxed text-warm/95">{note.body}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Glyph({ kind, open }: { kind: Note['kind']; open: boolean }) {
  const stroke = open ? '#e6c48f' : 'rgba(246,239,233,0.75)'
  const common = { fill: 'none', stroke, strokeWidth: 1.1, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

  if (kind === 'envelope') {
    return (
      <svg viewBox="0 0 40 30" className="h-14 w-16 drop-shadow-[0_0_18px_rgba(230,196,143,0.4)]">
        <rect x="1" y="1" width="38" height="28" rx="2.5" {...common} />
        <motion.path
          d="M1 3 L20 17 L39 3"
          {...common}
          animate={{ d: open ? 'M1 3 L20 -11 L39 3' : 'M1 3 L20 17 L39 3' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    )
  }
  if (kind === 'note') {
    return (
      <svg viewBox="0 0 32 36" className="h-14 w-12 drop-shadow-[0_0_18px_rgba(230,196,143,0.4)]">
        <path d="M2 2h28v26l-7 6H2z" {...common} />
        <path d="M23 34v-6h7" {...common} />
        <path d="M8 11h16M8 17h16M8 23h9" {...common} opacity={0.6} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 36 36" className="h-14 w-14 drop-shadow-[0_0_22px_rgba(230,196,143,0.55)]">
      <path d="M18 2l3.6 10.2L32 15.8l-8.4 6.9L26 33 18 27.2 10 33l2.4-10.3L4 15.8l10.4-3.6z" {...common} />
    </svg>
  )
}
