/**
 * A tiny module-level store instead of React state.
 *
 * Scroll position, scroll velocity and pointer position change on every frame.
 * Pushing those through React would re-render the whole tree 60x a second, so
 * the 3D scene reads these mutable values inside useFrame instead. Nothing here
 * ever triggers a render.
 */

export const scroll = {
  /** normalised page progress, 0 → 1 */
  progress: 0,
  /** raw pixels scrolled */
  y: 0,
  /** px/frame, smoothed. negative when scrolling up */
  velocity: 0,
  /** |velocity| normalised to roughly 0..1, heavily smoothed */
  energy: 0,
}

export const pointer = {
  /** -1..1 relative to viewport centre */
  x: 0,
  y: 0,
  /** smoothed follower, used for parallax so it never snaps */
  sx: 0,
  sy: 0,
  /** page pixels, for the cursor glow */
  px: 0,
  py: 0,
  active: false,
}

if (import.meta.env.DEV) {
  Object.assign(window, { __scroll: scroll, __pointer: pointer })
}

/** Set once at boot from matchMedia; scene quality branches on it. */
export const quality = {
  mobile: false,
  reducedMotion: false,
  /** multiplier applied to every particle count in the scene */
  factor: 1,
}
