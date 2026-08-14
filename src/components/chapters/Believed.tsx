import { motion, useTransform } from 'framer-motion'
import { Chapter, StillBeat, useChapterProgress } from '../Chapter'
import { Letter } from '../Text'
import { Wash } from '../Curtain'
import { config } from '../../config/site'

const words = config.believed.orbitWords
const kept = config.believed.keptWord

/**
 * Six words circle her. Five of them leave. The one that stays is the point,
 * and the letter unfolds beneath it.
 */
export function Believed() {
  return (
    <Chapter id="believed" length={6}>
      <Wash
        in={0}
        hold={0.3}
        out={0.85}
        end={1}
        max={0.55}
        gradient="radial-gradient(65% 55% at 50% 45%, rgba(120,96,190,0.45), transparent 70%)"
      />

      <Orbit />

      <StillBeat from={0.46} to={0.95} fade={0.06}>
        <Letter lines={config.believed.letter} from={0.5} to={0.88} align="center" size="md" className="mt-40 sm:mt-48" />
      </StillBeat>
    </Chapter>
  )
}

function Orbit() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {words.map((w, i) => (
        <OrbitWord key={w} word={w} index={i} total={words.length} isKept={w === kept} />
      ))}
    </div>
  )
}

function OrbitWord({ word, index, total, isKept }: { word: string; index: number; total: number; isKept: boolean }) {
  const p = useChapterProgress()
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2
  const rx = 30 // vw
  const ry = 22 // vh

  // scatter → gather → all but one dissolve
  const spread = useTransform(p, [0.04, 0.3, 0.44], [1.35, 1, isKept ? 0 : 1.5])
  const x = useTransform(spread, (s) => `${Math.cos(angle) * rx * s}vw`)
  const y = useTransform(spread, (s) => `${Math.sin(angle) * ry * s}vh`)

  const opacity = useTransform(
    p,
    isKept ? [0.03, 0.14, 0.44, 0.62, 0.72] : [0.03, 0.14, 0.34, 0.44],
    isKept ? [0, 0.85, 1, 1, 0] : [0, 0.7, 0.7, 0],
  )
  const scale = useTransform(p, [0.3, 0.5], [1, isKept ? 1.9 : 0.9])
  const blur = useTransform(p, [0.34, 0.44], [0, isKept ? 0 : 9])

  return (
    <motion.span
      style={{
        x,
        y,
        opacity,
        scale,
        filter: useTransform(blur, (b) => `blur(${b.toFixed(1)}px)`),
      }}
      className={`letter absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(1.1rem,3.4vw,2.1rem)] ${
        isKept ? 'text-warm' : 'text-warm/55'
      }`}
    >
      {word}
      {isKept && <span className="text-rose/80">.</span>}
    </motion.span>
  )
}
