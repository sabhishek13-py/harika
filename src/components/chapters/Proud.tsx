import { Beat, Chapter, StillBeat } from '../Chapter'
import { Display, Letter } from '../Text'
import { Wash } from '../Curtain'
import { config } from '../../config/site'

const [b0, b1] = config.proud.beats

/** The world comes back, warmer than it was before the void. */
export function Proud() {
  return (
    <Chapter id="proud" length={5.5}>
      <Wash
        in={0}
        hold={0.2}
        out={0.85}
        end={1}
        max={0.6}
        gradient="radial-gradient(70% 55% at 50% 50%, rgba(224,164,110,0.4), rgba(217,154,174,0.18) 55%, transparent 76%)"
      />

      <Beat from={0.06} to={0.16} fade={0.04}>
        <Display className="text-warm/70">{b0}</Display>
      </Beat>

      <Beat from={0.23} to={0.38} fade={0.05} depth={1.5}>
        <Display className="text-[clamp(2.2rem,6.2vw,4.4rem)] text-gold/95">{b1}</Display>
      </Beat>

      <StillBeat from={0.45} to={0.95} fade={0.06}>
        <Letter lines={config.proud.letter} from={0.48} to={0.88} size="md" />
      </StillBeat>
    </Chapter>
  )
}
