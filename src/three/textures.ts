import { CanvasTexture, SRGBColorSpace, type Texture } from 'three'

/* Small procedurally drawn textures. No image assets, nothing to download,
 * and they stay crisp because they're only ever seen small and out of focus. */

function canvas(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return { c, ctx: c.getContext('2d')! }
}

function finish(c: HTMLCanvasElement): Texture {
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  t.anisotropy = 4
  return t
}

/** Soft round falloff — used for every particle sprite. */
export function dotTexture(): Texture {
  const { c, ctx } = canvas(64, 64)
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.65)')
  g.addColorStop(0.55, 'rgba(255,255,255,0.16)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  return finish(c)
}

/** A torn-ish paper note with ruled lines. */
export function noteTexture(): Texture {
  const { c, ctx } = canvas(220, 160)
  ctx.fillStyle = '#f2e9dd'
  ctx.fillRect(0, 0, 220, 160)
  ctx.strokeStyle = 'rgba(70,50,60,0.16)'
  ctx.lineWidth = 2
  for (let y = 34; y < 140; y += 22) {
    ctx.beginPath()
    ctx.moveTo(18, y)
    ctx.lineTo(150 + ((y * 7) % 50), y)
    ctx.stroke()
  }
  ctx.strokeStyle = 'rgba(217,120,150,0.35)'
  ctx.beginPath()
  ctx.moveTo(14, 6)
  ctx.lineTo(14, 154)
  ctx.stroke()
  return finish(c)
}

/** Long soft gradient used for the glowing path on the floor. */
export function pathTexture(): Texture {
  const { c, ctx } = canvas(64, 512)
  const g = ctx.createLinearGradient(0, 512, 0, 0)
  g.addColorStop(0, 'rgba(255,255,255,0)')
  g.addColorStop(0.18, 'rgba(230,196,143,0.55)')
  g.addColorStop(0.5, 'rgba(217,154,174,0.32)')
  g.addColorStop(1, 'rgba(185,166,230,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 512)
  // feather the long edges so it never shows a hard rectangle
  const e = ctx.createLinearGradient(0, 0, 64, 0)
  e.addColorStop(0, 'rgba(0,0,0,1)')
  e.addColorStop(0.5, 'rgba(0,0,0,0)')
  e.addColorStop(1, 'rgba(0,0,0,1)')
  ctx.globalCompositeOperation = 'destination-out'
  ctx.fillStyle = e
  ctx.fillRect(0, 0, 64, 512)
  return finish(c)
}
