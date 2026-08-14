# for Harika

A one-page, scroll-driven 3D experience. The camera flies down a corridor of
floating memories while the writing arrives a line at a time. There is no
navigation and there are no pages — the scroll bar is the timeline.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
```

## Everything you'll actually want to change

### `src/config/site.ts`

One file, all the content. Her name, every paragraph, the handwritten notes,
the hidden messages, the final letter, the colour palette. Nothing is hardcoded
in the components.

There are no images anywhere in this project — every visual is drawn in code
(the paper notes, the 3D objects, the particle sprites), so there is nothing to
upload, compress or lazy-load, and the whole thing is text and geometry.

`keepsakes.notes` is the wall of paper scraps in the middle of the journey. Add
or remove lines freely; the layout scatters whatever it's given at uneven sizes
and angles, which is what makes it read as a pile rather than a grid.

### `src/config/layout.ts`

The running order and the **pacing**. `length` is how many viewport-heights of
scroll a chapter gets: 2.6 is a passing beat, 8 is somewhere to sit. Reorder or
retime chapters here and both the page and the 3D camera follow — the scene
reads this file to know where in the journey it is.

### `src/config/site.ts` → `moods`

The lighting timeline. Each entry is a point in the scroll (`at`, 0→1) with a
fog colour, key/rim light colours, brightness and fog density. The scene
interpolates smoothly between them, which is what makes the chapters feel like
they have different weather.

## How it's put together

| | |
|---|---|
| `src/components/Chapter.tsx` | The core primitive. A `Chapter` is a tall scroll region with a pinned viewport; `Beat`s inside it fade in and out over windows of that region. Everything reverses on the way back up for free. |
| `src/components/Text.tsx` | `Display`, `Letter` (the line-by-line paragraphs), `Kicker`, `Scribble`. |
| `src/components/chapters/*` | One file per chapter. Each is short — the primitives do the work. |
| `src/three/Scene.tsx` | The whole 3D layer. Atmosphere only, never text. |
| `src/lib/store.ts` | Scroll position, velocity and pointer live here as plain mutable objects, not React state — the 3D scene reads them inside `useFrame` so nothing re-renders at 60fps. |

## Performance and accessibility

- Particle counts, antialiasing, DPR and the expensive glass material all scale
  down on phones and low-core machines (`src/lib/useEnvironment.ts`).
- The 3D bundle is lazy-loaded; the writing renders first.
- `prefers-reduced-motion` swaps the whole 3D layer for a still gradient
  backdrop and turns off smooth scrolling. The site still reads top to bottom —
  it degrades to a quiet, legible letter rather than breaking.
- No audio. The page is silent by design.

In dev, `window.lenis.scrollTo(px)` and `window.__scroll` are exposed for
jumping around the timeline without wheeling for five minutes.
