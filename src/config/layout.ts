/**
 * The running order, and how long each chapter is allowed to take.
 * `length` is in viewport-heights of scroll — this is the pacing dial.
 * A short beat (2) passes in seconds; a long one (6) is a place to sit.
 *
 * The page renders from this list, and the 3D scene reads it to know where in
 * the journey the camera is. Reorder here and both follow.
 */
export const layout = [
  { id: 'intro', length: 5.5 },
  { id: 'origin', length: 5 },
  { id: 'gratitude', length: 5.5 },
  { id: 'note-1', length: 2.6 },
  { id: 'believed', length: 6 },
  { id: 'playful', length: 4.5 },
  { id: 'note-2', length: 2.6 },
  { id: 'baddays', length: 5.5 },
  { id: 'keepsakes', length: 5 },
  { id: 'void', length: 6 },
  { id: 'proud', length: 5.5 },
  { id: 'note-3', length: 2.6 },
  { id: 'family', length: 6 },
  { id: 'future', length: 5 },
  { id: 'finale', length: 8 },
  { id: 'encore', length: 4 },
] as const

export type ChapterId = (typeof layout)[number]['id']

const total = layout.reduce((s, c) => s + c.length, 0)
// The last viewport-height isn't scrollable, so progress normalises over total-1.
const scrollable = total - 1

const ranges = (() => {
  const map = {} as Record<ChapterId, [number, number]>
  let acc = 0
  for (const c of layout) {
    map[c.id] = [acc / scrollable, Math.min(1, (acc + c.length) / scrollable)]
    acc += c.length
  }
  return map
})()

/** Normalised page-progress window [start, end] for a chapter. */
export function range(id: ChapterId): [number, number] {
  return ranges[id]
}

/** Page progress at a given point inside a chapter (t = 0..1 within it). */
export function at(id: ChapterId, t: number): number {
  const [a, b] = ranges[id]
  return a + (b - a) * t
}

export const totalLength = total
