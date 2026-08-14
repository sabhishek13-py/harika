import { useState } from 'react'
import { motion, useTransform } from 'framer-motion'
import { Beat, Chapter, useChapterProgress } from '../Chapter'
import { Display } from '../Text'
import { Wash } from '../Curtain'
import { config } from '../../config/site'

const [p0, p1, p2, p3, p4] = config.playful.beats

/** Tonal reset. Everything speeds up and stops taking itself seriously. */
export function Playful() {
  return (
    <Chapter id="playful" length={4.5}>
      <Wash
        in={0.05}
        hold={0.2}
        out={0.8}
        end={0.98}
        max={0.5}
        gradient="radial-gradient(60% 50% at 50% 50%, rgba(230,120,160,0.4), rgba(230,196,143,0.14) 55%, transparent 75%)"
      />
      <Confetti />

      <Beat from={0.06} to={0.15} fade={0.035} drift={14}>
        <Display className="text-warm/70">{p0}</Display>
      </Beat>

      <Beat from={0.22} to={0.36} fade={0.035} depth={1.3}>
        <Display className="text-rose">{p1}</Display>
      </Beat>

      <Beat from={0.42} to={0.52} fade={0.035} drift={12}>
        <Display className="text-[clamp(1.6rem,4.4vw,3rem)] text-warm/75">{p2}</Display>
      </Beat>

      <Beat from={0.58} to={0.67} fade={0.035} drift={12}>
        <Display className="text-warm/70">{p3}</Display>
      </Beat>

      <Beat from={0.73} to={0.93} fade={0.05} depth={1.4}>
        <Display className="max-w-[16ch]">{p4}</Display>
      </Beat>

      <Bumpable />
    </Chapter>
  )
}

/** Little shapes that scatter fast through this chapter only. */
function Confetti() {
  const p = useChapterProgress()
  const opacity = useTransform(p, [0.02, 0.12, 0.85, 0.97], [0, 1, 1, 0])
  const bits = 22

  return (
    <motion.div style={{ opacity }} className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: bits }).map((_, i) => {
        const left = (i * 37) % 100
        const size = 5 + (i % 4) * 3
        const colors = ['#d99aae', '#e6c48f', '#b9a6e6', '#7fa6d8']
        return (
          <motion.span
            key={i}
            className="absolute rounded-[2px]"
            style={{
              left: `${left}%`,
              top: `${(i * 23) % 100}%`,
              width: size,
              height: size * (i % 3 ? 1 : 2.4),
              background: colors[i % 4],
              opacity: 0.5,
            }}
            animate={{
              y: [0, -40 - (i % 5) * 22, 0],
              x: [0, (i % 2 ? 1 : -1) * (18 + (i % 4) * 12), 0],
              rotate: [0, 180 + i * 12, 360],
            }}
            transition={{ duration: 4 + (i % 5), repeat: Infinity, ease: 'easeInOut', delay: i * 0.13 }}
          />
        )
      })}
    </motion.div>
  )
}

/** One object that visibly resents being touched. */
function Bumpable() {
  const p = useChapterProgress()
  const opacity = useTransform(p, [0.3, 0.4, 0.9, 0.98], [0, 1, 1, 0])
  const [nudge, setNudge] = useState({ x: 0, y: 0, r: 0 })
  const [bumps, setBumps] = useState(0)

  return (
    <motion.div style={{ opacity }} className="absolute right-[8vw] bottom-[16vh] sm:right-[14vw]">
      <motion.button
        aria-label="a small object that does not want to be poked"
        className="pointer-events-auto block cursor-none"
        animate={{ x: nudge.x, y: nudge.y, rotate: nudge.r }}
        transition={{ type: 'spring', stiffness: 210, damping: 11 }}
        onPointerEnter={() =>
          setNudge({ x: (Math.random() - 0.5) * 190, y: (Math.random() - 0.5) * 130, r: (Math.random() - 0.5) * 120 })
        }
        onClick={() => setBumps((b) => b + 1)}
      >
        <span className="block h-11 w-11 rounded-full bg-gradient-to-br from-rose/85 to-lavender/70 shadow-[0_0_40px_-6px_rgba(217,154,174,0.85)]" />
      </motion.button>
      {bumps > 2 && (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 0.7, y: 0 }}
          className="hand pointer-events-none mt-3 block text-center text-[1rem] whitespace-nowrap text-warm/60"
        >
          {bumps > 6 ? 'ok you can stop now 😭' : 'stop poking it'}
        </motion.span>
      )}
    </motion.div>
  )
}
