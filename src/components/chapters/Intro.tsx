import { motion, useTransform } from 'framer-motion'
import { Beat, Chapter, useChapterProgress } from '../Chapter'
import { Display } from '../Text'
import { config } from '../../config/site'

const [l0, l1, l2, l3] = config.intro.lines

/**
 * Opens on almost nothing: one particle, breathing.
 * Then four lines, each with room to land before the next arrives.
 */
export function Intro() {
  return (
    <Chapter id="intro" length={5.5}>
      <Spark />

      <Beat from={0.055} to={0.16} depth={1.4}>
        <Display>{l0}</Display>
      </Beat>

      <Beat from={0.26} to={0.4}>
        <Display>{l1}</Display>
      </Beat>

      <Beat from={0.48} to={0.6}>
        <Display className="text-warm/75">{l2}</Display>
      </Beat>

      <Beat from={0.68} to={0.86} depth={1.2}>
        <Display>{l3}</Display>
      </Beat>

      <ScrollCue />
    </Chapter>
  )
}

/**
 * The single glowing mote the whole site begins with.
 * It arrives on a timer rather than on scroll — before she has done anything,
 * the page has to already be alive, or the first screen is just black.
 */
function Spark() {
  const p = useChapterProgress()
  const opacity = useTransform(p, [0, 0.09, 0.2], [1, 1, 0])
  const scale = useTransform(p, [0, 0.09, 0.2], [1, 1.1, 9])
  const blur = useTransform(p, [0, 0.12, 0.2], [0, 0, 26])

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.3 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 2.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none absolute inset-0 grid place-items-center"
    >
      <motion.div style={{ opacity, scale, filter: useTransform(blur, (b) => `blur(${b}px)`) }}>
        <motion.span
          className="block h-2.5 w-2.5 rounded-full bg-warm"
          style={{ boxShadow: '0 0 24px 6px rgba(246,239,233,0.55), 0 0 90px 24px rgba(217,154,174,0.35)' }}
          animate={{ opacity: [0.55, 1, 0.55], scale: [1, 1.25, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  )
}

function ScrollCue() {
  const p = useChapterProgress()
  // Present from the very start, gone once she's clearly moving.
  const opacity = useTransform(p, [0, 0.12, 0.2], [0.8, 0.8, 0])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.6, delay: 3.2 }}
      className="pointer-events-none absolute inset-x-0 bottom-14 flex flex-col items-center gap-3"
    >
     <motion.div style={{ opacity }} className="flex flex-col items-center gap-3">
      <span className="font-sans text-[0.62rem] tracking-wider-xs text-warm/45 uppercase">
        {config.intro.scrollCue}
      </span>
      <motion.svg
        viewBox="0 0 12 22"
        className="h-5 w-3 text-warm/40"
        animate={{ y: [0, 7, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M6 1v18M1.5 14.5L6 20l4.5-5.5" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      </motion.svg>
      </motion.div>
    </motion.div>
  )
}
