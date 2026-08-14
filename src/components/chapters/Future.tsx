import { motion, useTransform } from 'framer-motion'
import { Beat, Chapter, useChapterProgress } from '../Chapter'
import { Display } from '../Text'
import { config } from '../../config/site'

const [end0, end1] = config.future.beats

/** Empty frames travelling away from us, toward whatever's next. */
export function Future() {
  return (
    <Chapter id="future" length={5}>
      <Beat from={0.05} to={0.18} fade={0.04}>
        <Display className="max-w-[20ch]">{config.future.opener}</Display>
      </Beat>

      <EmptyFrames />

      <Beat from={0.66} to={0.78} fade={0.04}>
        <Display className="text-warm/80">{end0}</Display>
      </Beat>

      <Beat from={0.84} to={0.97} fade={0.045} depth={1.4}>
        <Display className="max-w-[22ch]">{end1}</Display>
      </Beat>
    </Chapter>
  )
}

function EmptyFrames() {
  const p = useChapterProgress()
  const opacity = useTransform(p, [0.2, 0.3, 0.56, 0.64], [0, 1, 1, 0])

  return (
    <motion.div style={{ opacity }} className="pointer-events-none absolute inset-0">
      {config.future.frames.map((label, i) => (
        <Receding key={i} label={label} index={i} total={config.future.frames.length} />
      ))}
    </motion.div>
  )
}

function Receding({ label, index, total }: { label: string; index: number; total: number }) {
  const p = useChapterProgress()
  const offset = index / total
  // each frame starts closer and shrinks away down the corridor
  const scale = useTransform(p, [0.2, 0.64], [1.15 - offset * 0.6, 0.18])
  const y = useTransform(p, [0.2, 0.64], [10 + offset * 14, -8])
  const x = `${(index % 2 ? 1 : -1) * (6 + offset * 16)}vw`
  const opacity = useTransform(p, [0.2, 0.3, 0.58, 0.64], [0, 0.9 - offset * 0.35, 0.5, 0])

  return (
    <motion.div
      style={{ scale, y, opacity, left: `calc(50% + ${x})` }}
      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
    >
      <div className="grid aspect-[4/5] w-[min(30vw,168px)] place-items-center rounded-[3px] border border-warm/18 bg-white/[0.025] backdrop-blur-[2px]">
        <span className="letter text-[clamp(0.85rem,2.2vw,1.15rem)] text-warm/45">{label}</span>
      </div>
      <span className="mt-2 block h-px w-full bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
    </motion.div>
  )
}
