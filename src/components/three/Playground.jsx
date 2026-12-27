import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

export const GEM_COLORS = [
  { name: 'Crimson', hex: '#e11d2e' },
  { name: 'Scarlet', hex: '#ff5a3c' },
  { name: 'Ruby', hex: '#8e0c17' },
  { name: 'Ivory', hex: '#e9e4dc' },
  { name: 'Slate', hex: '#6f7b8a' },
]

function Gem({ color }) {
  const inner = useRef()
  const wire = useRef()

  useFrame((state, delta) => {
    if (inner.current) inner.current.rotation.y += delta * 0.35
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.12
      wire.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12
    }
  })

  return (
    <group>
      <mesh ref={inner} castShadow>
        <icosahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.1}
          metalness={0.7}
          roughness={0.22}
          flatShading
        />
      </mesh>
      <mesh ref={wire}>
        <icosahedronGeometry args={[1.12, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.16} toneMapped={false} />
      </mesh>
    </group>
  )
}

export default function Playground({ color }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0.25, 5.2], fov: 38 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 3]} intensity={2.1} />
      <directionalLight position={[-3, 1, -2]} intensity={0.9} color="#7be0ff" />
      <pointLight position={[0, -1.4, 1.6]} intensity={5} color={color} />
      <Gem color={color} />
      <ContactShadows position={[0, -1.35, 0]} opacity={0.5} scale={7} blur={2.6} far={3.2} color="#000000" />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1.1}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 1.9}
        dampingFactor={0.08}
      />
    </Canvas>
  )
}
