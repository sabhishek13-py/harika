import { Beat, Chapter } from '../Chapter'
import { Display, Kicker } from '../Text'
import { config } from '../../config/site'

const [b0, b1, b2] = config.origin.beats

/**
 * One sentence, completed across three scrolls. The floating objects in the
 * 3D layer carry this chapter — the words just have to arrive in the right order.
 */
export function Origin() {
  return (
    <Chapter id="origin" length={5}>
      <Beat from={0.1} to={0.28}>
        <Kicker>how it started</Kicker>
        <Display className="text-warm/80">{b0}</Display>
      </Beat>

      <Beat from={0.4} to={0.58}>
        <Display>{b1}</Display>
      </Beat>

      <Beat from={0.7} to={0.92} depth={1.5}>
        <Display className="text-[clamp(2.4rem,7vw,5.5rem)]">{b2}</Display>
      </Beat>
    </Chapter>
  )
}
