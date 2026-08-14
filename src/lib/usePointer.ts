import { useEffect } from 'react'
import { pointer } from './store'

/** Feeds the module-level pointer store. No React state, no re-renders. */
export function usePointer() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.px = e.clientX
      pointer.py = e.clientY
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
      pointer.active = true
    }
    const onLeave = () => {
      pointer.active = false
      pointer.x = 0
      pointer.y = 0
    }

    let raf = 0
    const smooth = () => {
      pointer.sx += (pointer.x - pointer.sx) * 0.045
      pointer.sy += (pointer.y - pointer.sy) * 0.045
      raf = requestAnimationFrame(smooth)
    }
    raf = requestAnimationFrame(smooth)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])
}
