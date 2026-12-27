import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const SANS = 'Inter, "Segoe UI", system-ui, sans-serif'
const MONO = 'ui-monospace, "SF Mono", Menlo, monospace'

function makeScreenTexture() {
  const c = document.createElement('canvas')
  c.width = 1280
  c.height = 800
  const ctx = c.getContext('2d')

  // backdrop
  const bg = ctx.createLinearGradient(0, 0, 1280, 800)
  bg.addColorStop(0, '#080b0f')
  bg.addColorStop(1, '#0b0f14')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 1280, 800)

  // window chrome
  ctx.fillStyle = '#0d1218'
  ctx.fillRect(0, 0, 1280, 74)
  ctx.strokeStyle = '#151c24'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(0, 74)
  ctx.lineTo(1280, 74)
  ctx.stroke()
  ;['#ff5f57', '#febc2e', '#e11d2e'].forEach((col, i) => {
    ctx.beginPath()
    ctx.arc(40 + i * 30, 37, 9, 0, Math.PI * 2)
    ctx.fillStyle = col
    ctx.fill()
  })
  ctx.fillStyle = '#2a3542'
  ctx.beginPath()
  ctx.roundRect(170, 20, 430, 34, 17)
  ctx.fill()
  ctx.fillStyle = '#7f93a6'
  ctx.font = '500 17px ' + MONO
  ctx.fillText('telemetry / last 24h', 192, 43)

  // left rail
  ctx.fillStyle = '#0a0e13'
  ctx.fillRect(0, 74, 208, 726)
  ctx.fillStyle = '#e11d2e'
  ctx.fillRect(0, 74, 3, 726)
  ctx.fillStyle = '#e11d2e'
  ctx.beginPath()
  ctx.arc(34, 116, 9, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#e8eef4'
  ctx.font = '700 18px ' + SANS
  ctx.fillText('OPS', 52, 122)

  const nav = ['Overview', 'Traffic', 'Latency', 'Deploys', 'Alerts']
  nav.forEach((label, i) => {
    const y = 186 + i * 54
    if (i === 0) {
      ctx.fillStyle = '#1b1013'
      ctx.beginPath()
      ctx.roundRect(14, y - 26, 180, 42, 10)
      ctx.fill()
      ctx.fillStyle = '#e11d2e'
      ctx.beginPath()
      ctx.roundRect(14, y - 26, 3, 42, 2)
      ctx.fill()
    }
    ctx.fillStyle = i === 0 ? '#ff8a95' : '#5d6b7a'
    ctx.font = (i === 0 ? '600 17px ' : '500 17px ') + SANS
    ctx.fillText(label, 34, y)
  })

  // rail footer
  ctx.fillStyle = '#26313d'
  ctx.beginPath()
  ctx.roundRect(20, 700, 168, 1, 0)
  ctx.fill()
  ctx.fillStyle = '#4d5a68'
  ctx.font = '500 13px ' + MONO
  ctx.fillText('api · postgres', 24, 730)
  ctx.fillText('build 2.4.1', 24, 752)

  // heading
  ctx.fillStyle = '#eef3f8'
  ctx.font = '700 34px ' + SANS
  ctx.fillText('System overview', 246, 128)
  ctx.fillStyle = '#61707f'
  ctx.font = '500 16px ' + SANS
  ctx.fillText('Orders, revenue and response time from the last 24 hours', 246, 156)

  // KPI tiles
  const kpis = [
    ['Orders today', '1,284', '+12.4%', '#4ade80'],
    ['Revenue', 'EGP 96.4k', '+8.1%', '#4ade80'],
    ['p95 latency', '184 ms', '-23 ms', '#f59e0b'],
    ['Error rate', '0.71%', '-0.2%', '#4ade80'],
  ]
  kpis.forEach((k, i) => {
    const x = 246 + i * 252
    ctx.fillStyle = '#0d1319'
    ctx.strokeStyle = '#161f28'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(x, 178, 232, 104, 12)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#5d6b7a'
    ctx.font = '500 14px ' + SANS
    ctx.fillText(k[0], x + 18, 206)
    ctx.fillStyle = '#eef3f8'
    ctx.font = '700 26px ' + SANS
    ctx.fillText(k[1], x + 18, 242)
    ctx.fillStyle = k[3]
    ctx.font = '600 14px ' + MONO
    ctx.fillText(k[2], x + 18, 266)
  })

  // chart panel
  ctx.fillStyle = '#0b1117'
  ctx.strokeStyle = '#161f28'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.roundRect(246, 306, 736, 300, 14)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#93a3b3'
  ctx.font = '600 15px ' + SANS
  ctx.fillText('Requests per hour', 270, 338)
  ctx.fillStyle = '#e11d2e'
  ctx.beginPath()
  ctx.arc(470, 333, 5, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#61707f'
  ctx.font = '500 13px ' + MONO
  ctx.fillText('live', 482, 338)

  // grid + axis labels
  ctx.strokeStyle = '#141d26'
  ctx.lineWidth = 1
  ;[0, 1, 2, 3].forEach((i) => {
    const y = 380 + i * 56
    ctx.beginPath()
    ctx.moveTo(270, y)
    ctx.lineTo(958, y)
    ctx.stroke()
    ctx.fillStyle = '#3f4c59'
    ctx.font = '500 12px ' + MONO
    ctx.fillText(String((3 - i) * 400), 236, y + 4)
  })

  const series = [0.32, 0.41, 0.38, 0.52, 0.47, 0.63, 0.58, 0.71, 0.66, 0.78, 0.74, 0.86]
  const px = (i) => 270 + (i * 688) / (series.length - 1)
  const py = (v) => 548 - v * 168

  // area fill
  const grad = ctx.createLinearGradient(0, 360, 0, 560)
  grad.addColorStop(0, 'rgba(225,29,46,0.34)')
  grad.addColorStop(1, 'rgba(225,29,46,0)')
  ctx.beginPath()
  ctx.moveTo(px(0), 548)
  series.forEach((v, i) => ctx.lineTo(px(i), py(v)))
  ctx.lineTo(px(series.length - 1), 548)
  ctx.closePath()
  ctx.fillStyle = grad
  ctx.fill()

  // line
  ctx.beginPath()
  series.forEach((v, i) => (i === 0 ? ctx.moveTo(px(i), py(v)) : ctx.lineTo(px(i), py(v))))
  ctx.strokeStyle = '#ff3a4d'
  ctx.lineWidth = 3
  ctx.lineJoin = 'round'
  ctx.stroke()

  // last point
  ctx.beginPath()
  ctx.arc(px(series.length - 1), py(series[series.length - 1]), 6, 0, Math.PI * 2)
  ctx.fillStyle = '#ff3a4d'
  ctx.fill()

  // x labels
  ctx.fillStyle = '#3f4c59'
  ctx.font = '500 12px ' + MONO
  ;['00', '04', '08', '12', '16', '20'].forEach((t, i) => {
    ctx.fillText(t + ':00', 268 + i * 136, 574)
  })

  // side panel: table
  ctx.fillStyle = '#0b1117'
  ctx.strokeStyle = '#161f28'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.roundRect(1002, 306, 232, 300, 14)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#93a3b3'
  ctx.font = '600 15px ' + SANS
  ctx.fillText('Slowest endpoints', 1022, 338)

  const rows = [
    ['/api/orders', '412 ms'],
    ['/api/inventory', '286 ms'],
    ['/api/reports', '231 ms'],
    ['/api/auth', '118 ms'],
    ['/api/products', '96 ms'],
  ]
  rows.forEach((r, i) => {
    const y = 372 + i * 42
    ctx.fillStyle = i === 0 ? '#ff8a95' : '#8494a4'
    ctx.font = '500 14px ' + MONO
    ctx.fillText(r[0], 1022, y)
    ctx.fillStyle = '#5d6b7a'
    ctx.font = '500 14px ' + MONO
    ctx.fillText(r[1], 1140, y)
    ctx.strokeStyle = '#141d26'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(1022, y + 16)
    ctx.lineTo(1214, y + 16)
    ctx.stroke()
  })

  // bottom bars
  ctx.fillStyle = '#0b1117'
  ctx.strokeStyle = '#161f28'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.roundRect(246, 626, 736, 148, 14)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#93a3b3'
  ctx.font = '600 15px ' + SANS
  ctx.fillText('Deploys this week', 270, 656)

  const bars = [0.42, 0.6, 0.34, 0.72, 0.51, 0.88, 0.64]
  bars.forEach((b, i) => {
    const h = b * 74
    const x = 300 + i * 88
    ctx.fillStyle = i === 5 ? '#e11d2e' : '#2b1a1f'
    ctx.beginPath()
    ctx.roundRect(x, 748 - h, 44, h, 5)
    ctx.fill()
    if (i === 5) {
      ctx.fillStyle = '#ff8a95'
      ctx.font = '600 12px ' + MONO
      ctx.fillText('38', x + 12, 748 - h - 8)
    }
  })

  // bottom right note
  ctx.fillStyle = '#0b1117'
  ctx.strokeStyle = '#161f28'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.roundRect(1002, 626, 232, 148, 14)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#93a3b3'
  ctx.font = '600 15px ' + SANS
  ctx.fillText('Uptime', 1022, 656)
  ctx.fillStyle = '#4ade80'
  ctx.font = '700 30px ' + SANS
  ctx.fillText('99.98%', 1022, 698)
  ctx.fillStyle = '#5d6b7a'
  ctx.font = '500 13px ' + MONO
  ctx.fillText('30 days · 1 incident', 1022, 722)

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

const bounds = new THREE.Box3()
const probe = new THREE.Vector3()

export default function Laptop({ progressRef }) {
  const group = useRef()
  const lid = useRef()
  const screenTex = useMemo(() => makeScreenTexture(), [])
  const centreFix = useRef(0)

  useFrame((state, delta) => {
    const p = Math.min(1, Math.max(0, progressRef.current.v))
    const k = 1 - Math.pow(0.0025, Math.min(delta, 0.05))

    if (group.current) {
      const g = group.current
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, -0.40 + p * 0.74, k)
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.12 - p * 0.18, k)
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, 0.02 - p * 0.04, k)
      g.position.y = THREE.MathUtils.lerp(g.position.y, -0.493 - p * 0.255 + centreFix.current, k)
      const s = THREE.MathUtils.lerp(g.scale.x, 1.02 + p * 0.05, k)
      g.scale.setScalar(s)
      // keep the model vertically centred in its stage at every step and every
      // viewport: project the model's bounds and correct the offset, so the
      // space above and below stays equal instead of drifting up as the lid opens.
      bounds.setFromObject(g)
      let minY = Infinity
      let maxY = -Infinity
      for (let i = 0; i < 8; i += 1) {
        probe
          .set(i & 1 ? bounds.max.x : bounds.min.x, i & 2 ? bounds.max.y : bounds.min.y, i & 4 ? bounds.max.z : bounds.min.z)
          .project(state.camera)
        if (probe.y < minY) minY = probe.y
        if (probe.y > maxY) maxY = probe.y
      }
      const worldPerNdc = Math.tan((state.camera.fov * Math.PI) / 360) * Math.abs(state.camera.position.z)
      centreFix.current -= ((minY + maxY) / 2) * worldPerNdc * Math.min(1, delta * 6)
    }
    if (lid.current) {
      lid.current.rotation.x = THREE.MathUtils.lerp(lid.current.rotation.x, 0.58 - p * 0.42, k)
    }
  })

  return (
    <group ref={group} position={[0, -0.16, 0]}>
      {/* base */}
      <RoundedBox args={[2.6, 0.17, 1.78]} radius={0.045} smoothness={3} position={[0, 0.085, 0]}>
        <meshStandardMaterial color="#2a3038" metalness={0.92} roughness={0.34} />
      </RoundedBox>
      {/* keyboard well */}
      <mesh position={[0, 0.176, 0.10]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[2.26, 1.04]} />
        <meshStandardMaterial color="#0b1116" metalness={0.5} roughness={0.7} />
      </mesh>
      {/* keys */}
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 14 }).map((__, col) => (
          <mesh
            key={`${row}-${col}`}
            position={[-1.0 + col * 0.153, 0.18, -0.33 + row * 0.146]}
            rotation-x={-Math.PI / 2}
          >
            <planeGeometry args={[0.128, 0.115]} />
            <meshStandardMaterial color="#151d25" metalness={0.4} roughness={0.6} />
          </mesh>
        ))
      )}
      {/* trackpad */}
      <mesh position={[0, 0.177, 0.66]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[0.8, 0.44]} />
        <meshStandardMaterial color="#1b232c" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* lid */}
      <group ref={lid} position={[0, 0.17, -0.88]}>
        <RoundedBox args={[2.6, 1.68, 0.085]} radius={0.035} smoothness={3} position={[0, 0.84, 0]}>
          <meshStandardMaterial color="#262c34" metalness={0.92} roughness={0.32} />
        </RoundedBox>
        <mesh position={[0, 0.84, 0.047]}>
          <planeGeometry args={[2.4, 1.5]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} />
        </mesh>
        {/* screen glow spill */}
        <mesh position={[0, 0.84, 0.066]}>
          <planeGeometry args={[2.4, 1.5]} />
          <meshBasicMaterial color="#e11d2e" transparent opacity={0.04} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}
