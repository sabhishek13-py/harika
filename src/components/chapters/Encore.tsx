import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Beat, Chapter, StillBeat } from '../Chapter'
import { Display } from '../Text'
import { config } from '../../config/site'

const [t0, t1] = config.encore.tease

/** After the ending, one more thing — because endings should be resisted a bit. */
export function Encore() {
  const [opened, setOpened] = useState(false)

  return (
    <Chapter id="encore" length={4}>
      <Beat from={0.04} to={0.14} fade={0.035} drift={12}>
        <Display className="text-warm/65">{t0}</Display>
      </Beat>

      <Beat from={0.2} to={0.32} fade={0.04}>
        <Display>{t1}</Display>
      </Beat>

      <StillBeat from={0.38} to={1} fade={0.05} interactive>
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div key="button" exit={{ opacity: 0, y: -18, filter: 'blur(10px)' }} transition={{ duration: 0.6 }}>
              <MagneticButton onClick={() => setOpened(true)}>{config.encore.button}</MagneticButton>
            </motion.div>
          ) : (
            <motion.div
              key="reveal"
              initial={{ opacity: 0, y: 26, filter: 'blur(14px)', scale: 0.94 }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <p className="letter max-w-[22ch] text-[clamp(1.5rem,4.4vw,2.6rem)] leading-tight text-warm">
                {config.encore.reveal}
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 1.1 }}
                className="letter mt-12 text-[clamp(1.4rem,4vw,2.4rem)] text-warm/70"
              >
                {config.encore.closing}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 1.1 }}
                className="hand mt-3 text-[clamp(1rem,2.6vw,1.35rem)] text-rose/70"
              >
                {config.encore.closingSub}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </StillBeat>
    </Chapter>
  )
}

/** Leans toward the cursor, then springs back. */
function MagneticButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  const [d, setD] = useState({ x: 0, y: 0 })

  return (
    <motion.button
      onClick={onClick}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setD({ x: (e.clientX - (r.left + r.width / 2)) * 0.28, y: (e.clientY - (r.top + r.height / 2)) * 0.34 })
      }}
      onPointerLeave={() => setD({ x: 0, y: 0 })}
      animate={{ x: d.x, y: d.y }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      whileTap={{ scale: 0.97 }}
      className="glass glow-rose group cursor-none rounded-full px-9 py-4 font-sans text-[0.95rem] font-light tracking-wide text-warm/90 transition-colors duration-500 hover:text-warm"
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-1.5 left-0 block h-px w-0 bg-rose/60 transition-[width] duration-700 group-hover:w-full" />
      </span>
    </motion.button>
  )
}
