import { motion, useTransform } from 'framer-motion'
import { Chapter, StillBeat, useChapterProgress } from '../Chapter'
import { config } from '../../config/site'

/**
 * Everything stops. Black, small white text, no movement beyond a fade.
 * The restraint here is what gives the surrounding chapters their volume.
 */
export function Void() {
  return (
    <Chapter id="void" length={6}>
      <Blackout />
      <StillBeat from={0.08} to={0.94} fade={0.07}>
        <div className="mx-auto flex w-full max-w-[52ch] flex-col gap-[1.1em] text-left">
          {config.void.lines.map((line, i) => (
            <VoidLine key={i} text={line} index={i} total={config.void.lines.length} />
          ))}
        </div>
      </StillBeat>
    </Chapter>
  )
}

/** Fully opaque black — the 3D layer is genuinely gone, not just dimmed. */
function Blackout() {
  const p = useChapterProgress()
  const opacity = useTransform(p, [0, 0.08, 0.93, 1], [0, 1, 1, 0])
  return <motion.div aria-hidden style={{ opacity }} className="pointer-events-none absolute inset-0 -z-10 bg-black" />
}

function VoidLine({ text, index, total }: { text: string; index: number; total: number }) {
  const p = useChapterProgress()
  const span = 0.62 / total
  const start = 0.14 + index * span
  const opacity = useTransform(p, [start, start + span * 0.7], [0, 1])
  return (
    <motion.p
      style={{ opacity }}
      className="font-sans text-[clamp(0.98rem,2.3vw,1.2rem)] leading-relaxed font-light text-white/85"
    >
      {text}
    </motion.p>
  )
}
