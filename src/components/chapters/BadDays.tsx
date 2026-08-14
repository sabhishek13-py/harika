import { motion, useTransform } from 'framer-motion'
import { Chapter, StillBeat, useChapterProgress } from '../Chapter'
import { Letter } from '../Text'
import { Curtain } from '../Curtain'
import { config } from '../../config/site'

/** Fragments first, drifting at different depths. Then the reason for them. */
export function BadDays() {
  return (
    <Chapter id="baddays" length={5.5}>
      <Curtain in={0.02} hold={0.18} out={0.8} end={0.96} max={0.55} />

      <div className="pointer-events-none absolute inset-0">
        {config.badDays.fragments.map((f, i) => (
          <Fragment key={f} text={f} index={i} total={config.badDays.fragments.length} />
        ))}
      </div>

      <StillBeat from={0.42} to={0.95} fade={0.07}>
        <Letter lines={config.badDays.letter} from={0.46} to={0.86} size="md" />
      </StillBeat>
    </Chapter>
  )
}

function Fragment({ text, index, total }: { text: string; index: number; total: number }) {
  const p = useChapterProgress()
  const slot = index / total
  const start = 0.04 + slot * 0.2
  const end = start + 0.24

  // scattered positions, deliberately uneven
  const spots = [
    { x: '-24vw', y: '-18vh' },
    { x: '22vw', y: '-6vh' },
    { x: '-14vw', y: '14vh' },
    { x: '26vw', y: '19vh' },
    { x: '-2vw', y: '-26vh' },
  ]
  const spot = spots[index % spots.length]

  const opacity = useTransform(p, [start, start + 0.06, end - 0.06, end], [0, 0.75, 0.65, 0])
  const y = useTransform(p, [start, end], [24, -24])
  const blur = useTransform(p, [start, start + 0.07, end - 0.05, end], [8, 0, 0, 7])

  return (
    <motion.span
      style={{
        opacity,
        y,
        left: `calc(50% + ${spot.x})`,
        top: `calc(50% + ${spot.y})`,
        filter: useTransform(blur, (b) => `blur(${b.toFixed(1)}px)`),
      }}
      className="letter absolute -translate-x-1/2 whitespace-nowrap text-[clamp(0.95rem,2.6vw,1.5rem)] text-warm/70"
    >
      {text}
    </motion.span>
  )
}
