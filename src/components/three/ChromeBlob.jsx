import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function makeEnv() {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 512
  const ctx = c.getContext('2d')

  const g = ctx.createLinearGradient(0, 0, 0, 512)
  g.addColorStop(0.0, '#0a0708')
  g.addColorStop(0.36, '#221a1d')
  g.addColorStop(0.5, '#6d6266')
  g.addColorStop(0.66, '#1d1518')
  g.addColorStop(1.0, '#0c0608')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 1024, 512)

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 232, 1024, 18)
  ctx.fillStyle = 'rgba(255,255,255,0.55)'
  ctx.fillRect(0, 250, 1024, 26)

  const bar = (x, y, w, h, color, a) => {
    ctx.fillStyle = `rgba(${color},${a})`
    ctx.fillRect(x, y, w, h)
  }
  bar(120, 96, 240, 96, '255,255,255', 0.96)
  bar(700, 132, 190, 74, '255,255,255', 0.85)
  bar(430, 40, 210, 44, '255,255,255', 0.55)
  bar(40, 300, 70, 150, '255,255,255', 0.4)
  bar(880, 300, 90, 140, '255,255,255', 0.45)

  bar(0, 470, 1024, 14, '255,47,68', 0.95)
  bar(0, 484, 1024, 28, '225,29,46', 0.6)

  const tex = new THREE.CanvasTexture(c)
  tex.mapping = THREE.EquirectangularReflectionMapping
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

const DROPS = [
  { r: 0.2, radius: 1.15, speed: 0.42, phase: 0.0, y: -0.15, tilt: 0.5 },
  { r: 0.14, radius: 1.45, speed: -0.32, phase: 2.1, y: -0.5, tilt: -0.35 },
  { r: 0.1, radius: 0.95, speed: 0.61, phase: 4.0, y: 0.3, tilt: 0.9 },
]

export default function ChromeBlob({ burnRef }) {
  const { scene } = useThree()
  const env = useMemo(() => makeEnv(), [])
  const main = useRef(null)
  const drops = useRef([])

  useEffect(() => {
    const prev = scene.environment
    scene.environment = env
    return () => {
      scene.environment = prev
      env.dispose()
    }
  }, [scene, env])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const v = Math.min(1, Math.max(0, burnRef.current.v))
    const swell = v < 0.6 ? v / 0.6 : 1
    const burst = v < 0.6 ? 0 : (v - 0.6) / 0.4
    const fade = Math.max(0, 1 - burst)

    if (main.current) {
      const s = 1 + swell * 0.1 + burst * 2.2
      const rise = 0.18 + swell * 0.22
      main.current.scale.set(s * 1.0, s * (1.02 + rise), s * 1.0)
      main.current.position.y = -0.62 + rise * 0.35 + Math.sin(t * 0.85) * 0.035 + burst * 0.35
      main.current.rotation.y += delta * 0.22
      main.current.rotation.x = Math.sin(t * 0.3) * 0.12
      const m = main.current.material
      m.distort = 0.34 + swell * 0.16 + burst * 0.5
      m.speed = 1.5
      m.opacity = fade
      m.envMapIntensity = 1.5
    }

    drops.current.forEach((d, i) => {
      if (!d) return
      const cfg = DROPS[i]
      const a = t * cfg.speed + cfg.phase
      const push = 1 + burst * 2.2
      d.position.set(
        Math.cos(a) * cfg.radius * push,
        cfg.y + Math.sin(a * 1.4) * 0.28 + burst * 0.4,
        Math.sin(a) * cfg.radius * 0.7 * push
      )
      d.rotation.x = t * 0.4 + cfg.tilt
      d.rotation.y = t * 0.3
      const m = d.material
      m.distort = 0.32 + swell * 0.2
      m.speed = 1.9
      m.opacity = fade
      m.envMapIntensity = 1.5
    })
  })

  return (
    <group position={[0, -0.12, 0]}>
      <mesh ref={main}>
        <sphereGeometry args={[0.8, 160, 160]} />
        <MeshDistortMaterial
          color="#eef1f5"
          metalness={1}
          roughness={0.03}
          envMapIntensity={1.5}
          distort={0.26}
          speed={1.5}
          transparent
        />
      </mesh>


      {DROPS.map((cfg, i) => (
        <mesh
          key={cfg.r}
          ref={(n) => {
            drops.current[i] = n
          }}
        >
          <sphereGeometry args={[cfg.r, 64, 64]} />
          <MeshDistortMaterial
            color="#e8ecf2"
            metalness={1}
            roughness={0.05}
            envMapIntensity={1.5}
            distort={0.32}
            speed={1.9}
            transparent
          />
        </mesh>
      ))}
    </group>
  )
}
