import { Suspense, lazy } from 'react'
import { useSmoothScroll } from './lib/useSmoothScroll'
import { usePointer } from './lib/usePointer'
import { useEnvironment } from './lib/useEnvironment'
import { CursorGlow, JourneyMeter, Monogram, ProgressLine } from './components/Chrome'

import { Intro } from './components/chapters/Intro'
import { Origin } from './components/chapters/Origin'
import { Gratitude } from './components/chapters/Gratitude'
import { NoteBreak } from './components/chapters/NoteBreak'
import { Believed } from './components/chapters/Believed'
import { Playful } from './components/chapters/Playful'
import { BadDays } from './components/chapters/BadDays'
import { Keepsakes } from './components/chapters/Keepsakes'
import { Void } from './components/chapters/Void'
import { Proud } from './components/chapters/Proud'
import { Family } from './components/chapters/Family'
import { Future } from './components/chapters/Future'
import { Finale } from './components/chapters/Finale'
import { Encore } from './components/chapters/Encore'

// The 3D layer is the single heaviest thing here, so it loads after the words.
const Scene = lazy(() => import('./three/Scene'))

export default function App() {
  const env = useEnvironment()
  useSmoothScroll()
  usePointer()

  return (
    <div className="grain vignette relative">
      {/* fixed 3D backdrop — everything else scrolls over it */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        {env.reducedMotion ? <StillBackdrop /> : <Suspense fallback={null}><Scene /></Suspense>}
      </div>

      <ProgressLine />
      <Monogram />
      <JourneyMeter />
      <CursorGlow />

      <main className="relative z-10">
        <Intro />
        <Origin />
        <Gratitude />
        <NoteBreak index={0} id="note-1" />
        <Believed />
        <Playful />
        <NoteBreak index={1} id="note-2" />
        <BadDays />
        <Keepsakes />
        <Void />
        <Proud />
        <NoteBreak index={2} id="note-3" />
        <Family />
        <Future />
        <Finale />
        <Encore />
      </main>
    </div>
  )
}

/**
 * Reduced-motion gets a real background, not a broken one: the same palette,
 * rendered as a still gradient field. Every chapter still reads top to bottom.
 */
function StillBackdrop() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(70% 50% at 22% 18%, rgba(90,40,80,0.55), transparent 62%),' +
          'radial-gradient(60% 45% at 82% 72%, rgba(60,26,52,0.6), transparent 65%),' +
          'radial-gradient(90% 70% at 50% 50%, rgba(20,10,28,0.9), #05030a 78%)',
      }}
    />
  )
}
