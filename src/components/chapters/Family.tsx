import { motion, useTransform } from 'framer-motion'
import { Beat, Chapter, StillBeat, useChapterProgress } from '../Chapter'
import { Display, Letter } from '../Text'
import { config } from '../../config/site'

const [b0, b1, b2] = config.family.beats

/**
 * The 3D layer does the heavy lifting here — scattered lights pulling into one.
 * The words just have to stay out of its way and then land.
 */
export function Family() {
  return (
    <Chapter id="family" length={6}>
      <Merge />

      <Beat from={0.05} to={0.13} fade={0.035} drift={14}>
        <Display className="text-warm/70">{b0}</Display>
      </Beat>

      <Beat from={0.18} to={0.25} fade={0.035} drift={12}>
        <Display>{b1}</Display>
      </Beat>

      <Beat from={0.31} to={0.42} fade={0.04}>
        <Display className="max-w-[24ch] text-[clamp(1.5rem,4vw,2.6rem)] text-warm/75">{b2}</Display>
      </Beat>

      {/* held long on purpose — the lights finish merging behind it */}
      <Beat from={0.5} to={0.69} fade={0.05} depth={1.8}>
        <Display className="text-[clamp(3rem,13vw,9rem)] leading-none">{config.family.word}</Display>
      </Beat>

      <StillBeat from={0.74} to={0.97} fade={0.05}>
        <Letter lines={config.family.letter} from={0.76} to={0.93} align="center" size="md" />
      </StillBeat>
    </Chapter>
  )
}

/**
 * The scattered lights are a 3D effect; this is the bloom they resolve into.
 * Doing the final glow in the DOM means the payoff lands identically on a phone,
 * where the particle count is a third of what a desktop gets.
 */
function Merge() {
  const p = useChapterProgress()
  const opacity = useTransform(p, [0.34, 0.52, 0.72, 0.86], [0, 0.75, 0.5, 0])
  const scale = useTransform(p, [0.34, 0.86], [0.35, 1.6])

  return (
    <motion.div aria-hidden style={{ opacity, scale }} className="pointer-events-none absolute inset-0 grid place-items-center">
      <div
        className="h-[46vh] w-[46vh] rounded-full blur-[60px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,229,238,0.5), rgba(230,196,143,0.22) 40%, rgba(185,166,230,0.12) 62%, transparent 74%)',
        }}
      />
    </motion.div>
  )
}
