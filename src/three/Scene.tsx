import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  FogExp2,
  Group,
  MathUtils,
  Mesh,
  Points,
  PointLight,
  Shape,
  Sprite,
  Vector3,
} from 'three'
import { scroll, pointer, quality } from '../lib/store'
import { makeMood, sampleMood } from './mood'
import { dotTexture, noteTexture, pathTexture } from './textures'
import { at, range } from '../config/layout'

/* ===========================================================================
 * The whole 3D layer. It is atmosphere only — never text, never UI.
 * The camera flies down a corridor of memories; scroll position is the only
 * input. Nothing here re-renders: every frame reads the mutable stores.
 * =========================================================================*/

/** How far the camera travels, in world units, across the entire page. */
const DEPTH = 340

export default function Scene() {
  const dpr: [number, number] = quality.mobile ? [1, 1.5] : [1, 2]
  return (
    <Canvas
      dpr={dpr}
      gl={{
        antialias: !quality.mobile,
        powerPreference: 'high-performance',
        alpha: false,
        stencil: false,
        depth: true,
      }}
      camera={{ fov: 58, near: 0.1, far: 420, position: [0, 0, 10] }}
      onCreated={({ gl }) => gl.setClearColor('#05030a', 1)}
    >
      <World />
    </Canvas>
  )
}

function World() {
  return (
    <>
      <Atmosphere />
      <Rig />
      <Starfield />
      <Dust />
      <MemoryField />
      <GlowPath />
      <Convergence />
    </>
  )
}

/* ------------------------------------------------------------- lighting/fog */

function Atmosphere() {
  const { scene } = useThree()
  const key = useRef<PointLight>(null)
  const rim = useRef<PointLight>(null)
  const fill = useRef<PointLight>(null)
  const mood = useMemo(makeMood, [])
  const fog = useMemo(() => new FogExp2('#07040c', 0.05), [])

  useMemo(() => {
    scene.fog = fog
    scene.background = new Color('#05030a')
  }, [scene, fog])

  useFrame(({ camera }) => {
    sampleMood(scroll.progress, mood)
    fog.color.copy(mood.fog)
    fog.density += (mood.density - fog.density) * 0.05
    if (scene.background instanceof Color) scene.background.lerp(mood.fog, 0.05)

    // Lights ride along with the camera so the corridor is always lit locally.
    const z = camera.position.z
    if (key.current) {
      key.current.color.copy(mood.key)
      key.current.intensity = mood.intensity * 46
      key.current.position.set(-4.5, 3.2, z - 4)
    }
    if (rim.current) {
      rim.current.color.copy(mood.rim)
      rim.current.intensity = mood.intensity * 34
      rim.current.position.set(5.2, -2.6, z - 9)
    }
    if (fill.current) {
      fill.current.color.copy(mood.key)
      fill.current.intensity = mood.intensity * 14
      fill.current.position.set(0, 0, z + 3)
    }
  })

  return (
    <>
      <ambientLight intensity={0.34} color="#8f7fb8" />
      <pointLight ref={key} distance={62} decay={1.35} />
      <pointLight ref={rim} distance={58} decay={1.4} />
      <pointLight ref={fill} distance={30} decay={1.8} />
    </>
  )
}

/* ------------------------------------------------------------------ camera */

function Rig() {
  const target = useRef(new Vector3())
  useFrame(({ camera }, dt) => {
    const k = 1 - Math.pow(0.001, Math.min(dt, 0.05))

    // Forward travel, plus a slow lateral drift so the corridor never feels
    // like a straight tube.
    const p = scroll.progress
    const z = 10 - p * DEPTH
    const sway = Math.sin(p * Math.PI * 3.4) * 1.5
    const rise = Math.sin(p * Math.PI * 2.1) * 0.9

    const px = quality.reducedMotion ? 0 : pointer.sx
    const py = quality.reducedMotion ? 0 : pointer.sy

    target.current.set(sway + px * 0.9, rise + py * 0.55, z)
    camera.position.lerp(target.current, k)

    // A whisper of roll tied to scroll direction — reads as momentum.
    camera.rotation.z = MathUtils.lerp(camera.rotation.z, -scroll.velocity * 0.0011 + px * 0.012, k * 0.6)
    camera.rotation.x = MathUtils.lerp(camera.rotation.x, py * 0.035, k * 0.6)
    camera.rotation.y = MathUtils.lerp(camera.rotation.y, -px * 0.05, k * 0.6)
  })
  return null
}

/* --------------------------------------------------------------- starfield */

function Starfield() {
  const ref = useRef<Points>(null)
  const sprite = useMemo(dotTexture, [])
  const count = Math.round(1600 * quality.factor)

  const geo = useMemo(() => {
    const g = new BufferGeometry()
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const size = new Float32Array(count)
    const c = new Color()
    const tints = ['#ffffff', '#d9c8ff', '#ffd9e6', '#bcd4ff', '#ffe9c8']
    for (let i = 0; i < count; i++) {
      // Shell of stars wrapping the whole corridor.
      const r = 26 + Math.random() * 60
      const a = Math.random() * Math.PI * 2
      pos[i * 3] = Math.cos(a) * r
      pos[i * 3 + 1] = Math.sin(a) * r * 0.7
      pos[i * 3 + 2] = 20 - Math.random() * (DEPTH + 90)
      c.set(tints[(Math.random() * tints.length) | 0])
      const b = 0.35 + Math.random() * 0.65
      col[i * 3] = c.r * b
      col[i * 3 + 1] = c.g * b
      col[i * 3 + 2] = c.b * b
      size[i] = 0.4 + Math.random() * 1.5
    }
    g.setAttribute('position', new Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new Float32BufferAttribute(col, 3))
    g.setAttribute('size', new Float32BufferAttribute(size, 1))
    return g
  }, [count])

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.z = clock.elapsedTime * 0.006
  })

  return (
    <points ref={ref} geometry={geo} frustumCulled={false}>
      <pointsMaterial
        map={sprite}
        size={0.72}
        sizeAttenuation
        vertexColors
        fog={false}
        transparent
        depthWrite={false}
        opacity={0.85}
        blending={AdditiveBlending}
      />
    </points>
  )
}

/* ------------------------------------------------------------- close dust */

function Dust() {
  const ref = useRef<Points>(null)
  const sprite = useMemo(dotTexture, [])
  const count = Math.round(900 * quality.factor)

  const { geo, home } = useMemo(() => {
    const g = new BufferGeometry()
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 34
      pos[i * 3 + 1] = (Math.random() - 0.5) * 22
      pos[i * 3 + 2] = (Math.random() - 0.5) * 34
    }
    g.setAttribute('position', new Float32BufferAttribute(pos, 3))
    return { geo: g, home: pos.slice() }
  }, [count])

  useFrame(({ clock, camera }) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    const arr = geo.attributes.position.array as Float32Array
    // Dust rides with the camera, drifting and reacting to scroll energy.
    const push = scroll.energy * 6
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      arr[i3] = home[i3] + Math.sin(t * 0.22 + i) * 0.5 + pointer.sx * 1.2
      arr[i3 + 1] = home[i3 + 1] + Math.cos(t * 0.19 + i * 0.7) * 0.5 + pointer.sy * 0.8 + push * 0.35
      arr[i3 + 2] = home[i3 + 2] + Math.sin(t * 0.15 + i * 0.3) * 0.6
    }
    geo.attributes.position.needsUpdate = true
    ref.current.position.z = camera.position.z - 4
    const m = ref.current.material as { opacity: number }
    m.opacity = 0.22 + scroll.energy * 0.3
  })

  return (
    <points ref={ref} geometry={geo} frustumCulled={false}>
      <pointsMaterial
        map={sprite}
        size={0.13}
        sizeAttenuation
        fog={false}
        color="#e8d8ff"
        transparent
        opacity={0.25}
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  )
}

/* -------------------------------------------------- floating memory objects */

type Kind = 'note' | 'heart' | 'shard' | 'star' | 'ribbon'

function heartGeometry() {
  const s = new Shape()
  s.moveTo(0, 0.35)
  s.bezierCurveTo(0, 0.55, -0.2, 0.75, -0.45, 0.75)
  s.bezierCurveTo(-0.85, 0.75, -0.85, 0.25, -0.85, 0.25)
  s.bezierCurveTo(-0.85, -0.1, -0.5, -0.5, 0, -0.85)
  s.bezierCurveTo(0.5, -0.5, 0.85, -0.1, 0.85, 0.25)
  s.bezierCurveTo(0.85, 0.25, 0.85, 0.75, 0.45, 0.75)
  s.bezierCurveTo(0.2, 0.75, 0, 0.55, 0, 0.35)
  const g = new ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2, curveSegments: 10 })
  g.center()
  g.scale(0.6, 0.6, 0.6)
  return g
}

function MemoryField() {
  const group = useRef<Group>(null)
  const items = useRef<{ mesh: Mesh | null; seed: number; spin: number; drift: number }[]>([])

  const paper = useMemo(noteTexture, [])
  const heart = useMemo(heartGeometry, [])

  const objects = useMemo(() => {
    const kinds: Kind[] = ['note', 'heart', 'shard', 'star', 'note', 'ribbon', 'shard', 'heart']
    const n = Math.round(105 * Math.max(0.4, quality.factor))
    const out: {
      kind: Kind
      pos: [number, number, number]
      rot: [number, number, number]
      scale: number
      color: string
    }[] = []
    const palette = ['#d99aae', '#b9a6e6', '#7fa6d8', '#e6c48f', '#f6efe9']

    for (let i = 0; i < n; i++) {
      const z = -6 - (i / n) * (DEPTH - 20) - Math.random() * 3
      // Keep the centre of frame clear — that's where the words live.
      const side = Math.random() < 0.5 ? -1 : 1
      const x = side * (4.3 + Math.random() * 7)
      const y = (Math.random() - 0.5) * 9
      out.push({
        kind: kinds[i % kinds.length],
        pos: [x, y, z],
        rot: [(Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 1.4, (Math.random() - 0.5) * 0.5],
        scale: 0.55 + Math.random() * 0.85,
        color: palette[i % palette.length],
      })
    }
    return out
  }, [])

  useFrame(({ clock, camera }) => {
    const t = clock.elapsedTime
    const list = items.current
    for (let i = 0; i < list.length; i++) {
      const it = list[i]
      const m = it.mesh
      if (!m) continue
      // Cheap manual culling: skip anything well behind or far ahead.
      const dz = m.position.z - camera.position.z
      // Anything closer than a few units fills the frame and steps on the words.
      if (dz > -5 || dz < -70) {
        m.visible = false
        continue
      }
      m.visible = true
      m.rotation.y += it.spin * 0.0022
      m.rotation.x = Math.sin(t * 0.3 + it.seed) * 0.12
      m.position.y += Math.sin(t * 0.45 + it.seed * 2) * 0.0016 * it.drift
      // Faster, looser motion when the reader is moving quickly.
      m.rotation.z += scroll.velocity * 0.00004 * it.drift
    }
    if (group.current) group.current.position.x = pointer.sx * -0.35
  })

  return (
    <group ref={group}>
      {objects.map((o, i) => (
        <mesh
          key={i}
          position={o.pos}
          rotation={o.rot}
          scale={o.scale}
          ref={(m) => {
            items.current[i] = { mesh: m, seed: i * 1.7, spin: i % 2 ? 1 : -1, drift: 0.6 + (i % 5) * 0.25 }
          }}
        >
          {o.kind === 'note' && (
            <>
              <planeGeometry args={[1.25, 0.9]} />
              <meshStandardMaterial map={paper} side={DoubleSide} roughness={0.95} />
            </>
          )}
          {o.kind === 'heart' && (
            <>
              <primitive object={heart.clone()} attach="geometry" />
              <meshStandardMaterial
                color={o.color}
                roughness={0.28}
                metalness={0.1}
                emissive={o.color}
                emissiveIntensity={0.22}
              />
            </>
          )}
          {o.kind === 'shard' && (
            <>
              <icosahedronGeometry args={[0.62, 0]} />
              <ShardMaterial color={o.color} />
            </>
          )}
          {o.kind === 'star' && (
            <>
              <octahedronGeometry args={[0.26, 0]} />
              <meshStandardMaterial color="#fff6e0" emissive="#ffe6b8" emissiveIntensity={2.2} roughness={0.3} />
            </>
          )}
          {o.kind === 'ribbon' && (
            <>
              <torusGeometry args={[0.55, 0.045, 8, 48]} />
              <meshStandardMaterial color={o.color} emissive={o.color} emissiveIntensity={0.5} roughness={0.4} />
            </>
          )}
        </mesh>
      ))}
    </group>
  )
}

/** Transmission is gorgeous and expensive — desktop only. */
function ShardMaterial({ color }: { color: string }) {
  if (quality.mobile || quality.reducedMotion) {
    return <meshStandardMaterial color={color} transparent opacity={0.4} roughness={0.1} metalness={0.35} />
  }
  return (
    <meshPhysicalMaterial
      color={color}
      transmission={0.92}
      thickness={0.8}
      roughness={0.12}
      ior={1.4}
      transparent
      opacity={0.85}
      metalness={0}
      attenuationColor={color}
      attenuationDistance={2}
    />
  )
}

/* ---------------------------------------------------------- the lit path */

function GlowPath() {
  const ref = useRef<Mesh>(null)
  const tex = useMemo(pathTexture, [])
  const [introA] = range('intro')
  const [futureA, futureB] = range('future')

  useFrame(({ camera }) => {
    if (!ref.current) return
    const p = scroll.progress
    // Visible while the journey is being offered, and again when it points forward.
    const intro = 1 - MathUtils.smoothstep(p, introA, 0.075)
    const future = MathUtils.smoothstep(p, futureA - 0.02, futureA + 0.03) * (1 - MathUtils.smoothstep(p, futureB - 0.03, futureB))
    const target = Math.max(intro * 0.55, future * 0.7)
    const mat = ref.current.material as { opacity: number }
    mat.opacity += (target - mat.opacity) * 0.06
    ref.current.position.set(camera.position.x * 0.85, -3.2, camera.position.z - 34)
    ref.current.visible = mat.opacity > 0.01
  })

  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.2, 0]}>
      <planeGeometry args={[2.6, 78]} />
      <meshBasicMaterial map={tex} transparent opacity={0} blending={AdditiveBlending} depthWrite={false} />
    </mesh>
  )
}

/* ------------------------------- lights drifting together into one, "Family" */

function Convergence() {
  const group = useRef<Group>(null)
  const sprite = useMemo(dotTexture, [])
  const [a, b] = range('family')
  const count = 26

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const ang = (i / count) * Math.PI * 2 + Math.random()
        const r = 3.5 + Math.random() * 5.5
        return { x: Math.cos(ang) * r, y: Math.sin(ang) * r * 0.7, z: (Math.random() - 0.5) * 12 }
      }),
    [],
  )
  const refs = useRef<(Sprite | null)[]>([])
  const core = useRef<Sprite>(null)
  // Parked far enough ahead that the merged light is still in front of the
  // camera while the word "Family." is on screen, rather than already behind it.
  const anchorZ = 10 - at('family', 0.74) * DEPTH - 9

  useFrame(({ clock }) => {
    if (!group.current) return
    const p = scroll.progress
    const active = p > a - 0.03 && p < b + 0.03
    group.current.visible = active
    if (!active) return

    // 0 → scattered, 1 → merged into a single light
    const k = MathUtils.smoothstep(p, at('family', 0.15), at('family', 0.62))
    const e = k * k * (3 - 2 * k)
    const t = clock.elapsedTime

    for (let i = 0; i < count; i++) {
      const m = refs.current[i]
      if (!m) continue
      const s = seeds[i]
      m.position.set(
        MathUtils.lerp(s.x + Math.sin(t * 0.4 + i) * 0.3, 0, e),
        MathUtils.lerp(s.y + Math.cos(t * 0.35 + i) * 0.3, 0, e),
        MathUtils.lerp(s.z, 0, e),
      )
      // each light shrinks as it gives itself up to the one in the middle
      m.scale.setScalar(MathUtils.lerp(0.9, 0.1, e))
      const mat = m.material as { opacity: number }
      mat.opacity = 0.9 * (1 - e * 0.85)
    }
    if (core.current) {
      core.current.scale.setScalar(0.3 + e * 13 + Math.sin(t * 1.4) * 0.3 * e)
      const mat = core.current.material as { opacity: number }
      mat.opacity = e * 0.95
    }
  })

  return (
    <group ref={group} position={[0, 0, anchorZ]} visible={false}>
      {seeds.map((_, i) => (
        <sprite
          key={i}
          scale={[0.9, 0.9, 0.9]}
          ref={(m) => {
            refs.current[i] = m
          }}
        >
          <spriteMaterial
            map={sprite}
            color="#ffd9ea"
            transparent
            opacity={0.9}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </sprite>
      ))}
      <sprite ref={core} scale={[0.3, 0.3, 0.3]}>
        <spriteMaterial map={sprite} color="#ffd2e4" transparent opacity={0} blending={AdditiveBlending} depthWrite={false} />
      </sprite>
    </group>
  )
}
