import { motion, useTransform } from 'framer-motion'
import { Beat, Chapter, StillBeat, useChapterProgress } from '../Chapter'
import { Display, Letter } from '../Text'
import { Curtain } from '../Curtain'
import { config } from '../../config/site'

/**
 * Everything empties out until only her name is left, then the letter,
 * then the two lines that are the actual reason the site exists.
 */
export function Finale() {
  return (
    <Chapter id="finale" length={8}>
      <Curtain in={0.03} hold={0.16} out={0.82} end={0.95} max={0.9} />
      <NameHalo />

      <Beat from={0.09} to={0.2} fade={0.045} depth={1.5}>
        <Display className="text-[clamp(2.6rem,9vw,6rem)]">{config.her.name}.</Display>
      </Beat>

      <StillBeat from={0.26} to={0.7} fade={0.05}>
        <Letter lines={config.finale.letter} from={0.28} to={0.66} size="md" />
      </StillBeat>

      <Beat from={0.76} to={0.87} fade={0.05} depth={1.3}>
        <Display className="text-[clamp(1.8rem,5.4vw,3.6rem)] text-rose">{config.finale.signoff}</Display>
      </Beat>

      <Beat from={0.9} to={0.99} fade={0.04} drift={14}>
        <span className="hand text-[clamp(1.2rem,3.2vw,1.9rem)] text-warm/60">{config.finale.postscript}</span>
      </Beat>
    </Chapter>
  )
}

/** A slow bloom behind her name so it looks lit rather than printed. */
function NameHalo() {
  const p = useChapterProgress()
  const opacity = useTransform(p, [0.06, 0.18, 0.72, 0.92], [0, 0.55, 0.35, 0])
  const scale = useTransform(p, [0.06, 0.92], [0.6, 1.5])
  return (
    <motion.div
      aria-hidden
      style={{ opacity, scale }}
      className="pointer-events-none absolute inset-0 grid place-items-center"
    >
      <div
        className="h-[60vh] w-[60vh] rounded-full blur-[70px]"
        style={{
          background:
            'radial-gradient(circle, rgba(217,154,174,0.35), rgba(185,166,230,0.18) 45%, transparent 70%)',
        }}
      />
    </motion.div>
  )
}
