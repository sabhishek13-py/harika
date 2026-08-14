import { Chapter, StillBeat } from '../Chapter'
import { Kicker, Letter, Scribble } from '../Text'
import { Wash } from '../Curtain'
import { config } from '../../config/site'

/** First real letter. Held inside glass so it feels handed to you. */
export function Gratitude() {
  return (
    <Chapter id="gratitude" length={5.5}>
      <Wash
        in={0}
        hold={0.25}
        out={0.8}
        end={1}
        max={0.5}
        gradient="radial-gradient(70% 50% at 50% 55%, rgba(90,30,58,0.5), transparent 72%)"
      />

      <StillBeat from={0.06} to={0.94} fade={0.08}>
        <div className="glass mx-auto w-full max-w-[70ch] rounded-[26px] px-6 py-11 sm:px-12 sm:py-14">
          <Kicker>{config.gratitude.kicker}</Kicker>
          <Letter lines={config.gratitude.lines} from={0.1} to={0.8} />
          <div className="mt-9 text-right">
            <Scribble>— just so you know</Scribble>
          </div>
        </div>
      </StillBeat>
    </Chapter>
  )
}
