import { Color } from 'three'
import { moods } from '../config/site'

export type Mood = {
  fog: Color
  key: Color
  rim: Color
  intensity: number
  density: number
}

const stops = moods.map((m) => ({
  at: m.at,
  fog: new Color(m.fog),
  key: new Color(m.key),
  rim: new Color(m.rim),
  intensity: m.intensity,
  density: m.density,
}))

const scratch = {
  fog: new Color(),
  key: new Color(),
  rim: new Color(),
}

/**
 * Samples the mood timeline at a normalised scroll position.
 * Mutates and returns a shared object — called every frame, so no allocation.
 */
export function sampleMood(t: number, out: Mood): Mood {
  const p = Math.min(1, Math.max(0, t))
  let i = 0
  while (i < stops.length - 2 && stops[i + 1].at < p) i++

  const a = stops[i]
  const b = stops[i + 1] ?? a
  const span = b.at - a.at || 1
  const raw = (p - a.at) / span
  // smoothstep so mood changes ease rather than ramp linearly
  const k = Math.min(1, Math.max(0, raw)) ** 2 * (3 - 2 * Math.min(1, Math.max(0, raw)))

  out.fog.copy(scratch.fog.copy(a.fog).lerp(b.fog, k))
  out.key.copy(scratch.key.copy(a.key).lerp(b.key, k))
  out.rim.copy(scratch.rim.copy(a.rim).lerp(b.rim, k))
  out.intensity = a.intensity + (b.intensity - a.intensity) * k
  out.density = a.density + (b.density - a.density) * k
  return out
}

export function makeMood(): Mood {
  return { fog: new Color(), key: new Color(), rim: new Color(), intensity: 1, density: 0.05 }
}
