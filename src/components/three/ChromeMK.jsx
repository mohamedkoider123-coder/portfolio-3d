import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MeshDistortMaterial, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

// A studio environment drawn to a canvas: dark room, one hard horizon band,
// a couple of soft boxes and a red strip. That is what makes chrome read as chrome.
function makeEnv() {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 512
  const ctx = c.getContext('2d')

  const g = ctx.createLinearGradient(0, 0, 0, 512)
  g.addColorStop(0.0, '#0a0809')
  g.addColorStop(0.34, '#241c1f')
  g.addColorStop(0.48, '#8a8186')
  g.addColorStop(0.52, '#cfc9cb')
  g.addColorStop(0.66, '#221a1d')
  g.addColorStop(1.0, '#0b0607')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 1024, 512)

  // horizon light band
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 246, 1024, 12)
  ctx.fillStyle = 'rgba(255,255,255,0.6)'
  ctx.fillRect(0, 258, 1024, 20)

  const box = (x, y, w, h, a) => {
    ctx.fillStyle = 'rgba(255,255,255,' + a + ')'
    ctx.fillRect(x, y, w, h)
  }
  box(90, 60, 210, 84, 0.95)
  box(720, 96, 170, 64, 0.85)
  box(420, 22, 190, 40, 0.5)
  box(30, 300, 60, 150, 0.34)
  box(900, 296, 80, 150, 0.4)

  // red strip: the accent that ties the chrome to the palette
  ctx.fillStyle = 'rgba(255,47,68,0.95)'
  ctx.fillRect(0, 468, 1024, 12)
  ctx.fillStyle = 'rgba(225,29,46,0.55)'
  ctx.fillRect(0, 480, 1024, 24)

  const tex = new THREE.CanvasTexture(c)
  tex.mapping = THREE.EquirectangularReflectionMapping
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

// Each letter is built from slabs, so the monogram can assemble itself piece by piece.
const LETTERS = [
  {
    x: -0.66,
    bars: [
      { a: [-0.40, -0.72], b: [-0.40, 0.72], w: 0.26, dx: -0.55, dy: 0.35, dz: -0.4 },
      { a: [0.40, -0.72], b: [0.40, 0.72], w: 0.26, dx: 0.55, dy: -0.35, dz: -0.4 },
      { a: [-0.40, 0.64], b: [0.0, -0.2], w: 0.23, dx: -0.25, dy: 0.85, dz: 0.3 },
      { a: [0.40, 0.64], b: [0.0, -0.2], w: 0.23, dx: 0.25, dy: 0.85, dz: 0.3 },
    ],
  },
  {
    x: 0.66,
    bars: [
      { a: [-0.34, -0.72], b: [-0.34, 0.72], w: 0.26, dx: -0.6, dy: 0.3, dz: -0.4 },
      { a: [-0.34, 0.0], b: [0.36, 0.7], w: 0.23, dx: 0.5, dy: 0.8, dz: 0.3 },
      { a: [-0.34, 0.0], b: [0.36, -0.7], w: 0.23, dx: 0.5, dy: -0.8, dz: 0.3 },
    ],
  },
]

const FLAT = LETTERS.flatMap((l) => l.bars)

function Bar({ bar, index, barRefs, matRefs }) {
  const len = Math.hypot(bar.b[0] - bar.a[0], bar.b[1] - bar.a[1])
  const ang = Math.atan2(bar.b[1] - bar.a[1], bar.b[0] - bar.a[0])
  const mx = (bar.a[0] + bar.b[0]) / 2
  const my = (bar.a[1] + bar.b[1]) / 2

  return (
    <group
      ref={(n) => {
        barRefs.current[index] = n
      }}
      position={[mx + bar.dx, my + bar.dy, bar.dz]}
      scale={0.001}
    >
      <RoundedBox args={[len + 0.06, bar.w, 0.34]} radius={0.055} smoothness={4} rotation={[0, 0, ang]}>
        <MeshDistortMaterial
          ref={(n) => {
            matRefs.current[index] = n
          }}
          color="#f2f3f6"
          metalness={1}
          roughness={0.06}
          envMapIntensity={1.65}
          distort={0.1}
          speed={1.6}
          transparent
        />
      </RoundedBox>
    </group>
  )
}

export default function ChromeMK({ burnRef }) {
  const { scene } = useThree()
  const env = useMemo(() => makeEnv(), [])
  const root = useRef(null)
  const barRefs = useRef([])
  const matRefs = useRef([])
  const start = useRef(null)

  useEffect(() => {
    const prev = scene.environment
    scene.environment = env
    return () => {
      scene.environment = prev
      env.dispose()
    }
  }, [scene, env])

  const total = LETTERS.reduce((n, l) => n + l.bars.length, 0)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (start.current === null) start.current = t
    const age = t - start.current
    const v = Math.min(1, Math.max(0, burnRef.current.v))

    // 0 -> 1 while the letters fly in, 0.55 -> 1 while they melt away
    const melt = v <= 0.55 ? 0 : (v - 0.55) / 0.45
    const swell = v <= 0.55 ? v / 0.55 : 1

    if (root.current) {
      root.current.rotation.y = Math.sin(t * 0.42) * 0.16 + melt * 0.35
      root.current.rotation.x = 0.04 + Math.sin(t * 0.31) * 0.03 - melt * 0.12
      root.current.position.y = -0.08 + Math.sin(t * 0.7) * 0.02 + melt * 0.28
      const s = 1 + swell * 0.03 + melt * 0.5
      root.current.scale.setScalar(s)
    }

    for (let i = 0; i < total; i++) {
      const g = barRefs.current[i]
      const m = matRefs.current[i]
      if (!g) continue
      // staggered assembly, each slab eases into its slot
      const delay = i * 0.075
      const p = Math.min(1, Math.max(0, (age - 0.12 - delay) / 0.62))
      const e = 1 - Math.pow(1 - p, 3)
      const bar = FLAT[i]
      g.position.x = bar.a[0] + (bar.b[0] - bar.a[0]) / 2 + bar.dx * (1 - e)
      g.position.y = bar.a[1] + (bar.b[1] - bar.a[1]) / 2 + bar.dy * (1 - e)
      g.position.z = bar.dz * (1 - e)
      g.scale.setScalar(Math.max(0.001, e))
      if (m) {
        m.distort = 0.08 + Math.sin(t * 0.9 + i) * 0.02 + swell * 0.08 + melt * 0.95
        m.speed = 1.5
        m.opacity = 1 - melt
        m.envMapIntensity = 1.65
      }
    }
  })

  return (
    <group ref={root} position={[0, -0.08, 0]}>
      {LETTERS.map((letter, li) => (
        <group key={li} position={[letter.x, 0, 0]}>
          {letter.bars.map((bar, bi) => {
            const offset = li === 0 ? 0 : LETTERS[0].bars.length
            return (
              <Bar
                key={bi}
                bar={bar}
                index={offset + bi}
                barRefs={barRefs}
                matRefs={matRefs}
              />
            )
          })}
        </group>
      ))}
    </group>
  )
}
