import { useEffect, useState } from 'react'
import { quality } from './store'

export type Env = { mobile: boolean; reducedMotion: boolean; factor: number }

function measure(): Env {
  if (typeof window === 'undefined') return { mobile: false, reducedMotion: false, factor: 1 }
  const mobile = window.matchMedia('(max-width: 820px)').matches || window.matchMedia('(hover: none)').matches
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const cores = navigator.hardwareConcurrency ?? 4
  // Mobile GPUs get roughly a third of the particles; low-core machines get half.
  const factor = reducedMotion ? 0.25 : mobile ? 0.34 : cores <= 4 ? 0.6 : 1
  return { mobile, reducedMotion, factor }
}

/** Reads device capability once and keeps the module-level `quality` in sync. */
export function useEnvironment(): Env {
  const [env, setEnv] = useState<Env>(() => {
    const e = measure()
    Object.assign(quality, e)
    return e
  })

  useEffect(() => {
    const mqs = [
      window.matchMedia('(max-width: 820px)'),
      window.matchMedia('(prefers-reduced-motion: reduce)'),
    ]
    const onChange = () => {
      const e = measure()
      Object.assign(quality, e)
      setEnv(e)
    }
    mqs.forEach((m) => m.addEventListener('change', onChange))
    return () => mqs.forEach((m) => m.removeEventListener('change', onChange))
  }, [])

  return env
}
