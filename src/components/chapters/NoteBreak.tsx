import { Chapter, StillBeat } from '../Chapter'
import { HiddenNote } from '../HiddenNote'
import { config } from '../../config/site'
import type { ChapterId } from '../../config/layout'

/**
 * A short pause between chapters where one small clickable thing is floating.
 * Deliberately not signposted — if she scrolls past it, nothing is lost.
 */
export function NoteBreak({ index, id }: { index: number; id: ChapterId }) {
  const note = config.hiddenNotes[index]
  if (!note) return null
  return (
    <Chapter id={id} length={2.6}>
      <StillBeat from={0.14} to={0.86} fade={0.13} interactive>
        <HiddenNote note={note} />
      </StillBeat>
    </Chapter>
  )
}
