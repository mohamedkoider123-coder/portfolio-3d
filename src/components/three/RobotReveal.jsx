import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, useAnimations } from '@react-three/drei'
import { asset } from '../../lib/asset'
import * as THREE from 'three'

const NOISE_GLSL = `
uniform float uProgress;
varying vec3 vBurnPos;

float burnHash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float burnNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(burnHash(i + vec3(0.0, 0.0, 0.0)), burnHash(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(burnHash(i + vec3(0.0, 1.0, 0.0)), burnHash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(burnHash(i + vec3(0.0, 0.0, 1.0)), burnHash(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(burnHash(i + vec3(0.0, 1.0, 1.0)), burnHash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
    f.z);
}
`

function burnify(material, uniforms) {
  if (!material || material.userData.burnified) return
  material.userData.burnified = true
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uProgress = uniforms.uProgress
    shader.vertexShader =
      'varying vec3 vBurnPos;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n  vBurnPos = (modelMatrix * vec4(transformed, 1.0)).xyz;'
      )
    shader.fragmentShader =
      NOISE_GLSL +
      shader.fragmentShader
        .replace(
          '#include <clipping_planes_fragment>',
          `#include <clipping_planes_fragment>
           float burnN = burnNoise(vBurnPos * 2.4) * 0.72 + burnNoise(vBurnPos * 8.5) * 0.28;
           float burnT = uProgress * 1.45 - 0.22;
           if (burnN < burnT) discard;
           float burnEdge = smoothstep(burnT, burnT + 0.10, burnN);`
        )
        .replace(
          '#include <dithering_fragment>',
          `#include <dithering_fragment>
           vec3 burnHot = vec3(1.0, 0.16, 0.14) * 2.8;
           gl_FragColor.rgb = mix(burnHot, gl_FragColor.rgb, burnEdge);`
        )
  }
  material.needsUpdate = true
}

function Embers({ burnRef }) {
  const ref = useRef()
  const COUNT = 460

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array(COUNT * 3)
    const vel = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i += 1) {
      const r = 0.5 * Math.sqrt(Math.random())
      const a = Math.random() * Math.PI * 2
      pos[i * 3] = Math.cos(a) * r
      pos[i * 3 + 1] = Math.random() * 1.65
      pos[i * 3 + 2] = Math.sin(a) * r
      vel[i] = 0.35 + Math.random() * 0.95
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.userData.vel = vel
    return g
  }, [])

  useFrame((state, delta) => {
    const points = ref.current
    if (!points) return
    const attr = points.geometry.attributes.position
    const vel = points.geometry.userData.vel
    const step = Math.min(delta, 0.05)
    for (let i = 0; i < COUNT; i += 1) {
      attr.array[i * 3 + 1] += vel[i] * step
      attr.array[i * 3] += Math.sin(state.clock.elapsedTime * 1.6 + i) * 0.0018
    }
    attr.needsUpdate = true
    const p = Math.min(1, Math.max(0, burnRef.current.v))
    points.material.opacity = Math.sin(p * Math.PI) * 0.95
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.032}
        color="#ff3b2f"
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        toneMapped={false}
      />
    </points>
  )
}

export default function RobotReveal({ burnRef, phase }) {
  const { scene, animations } = useGLTF(asset('models/robot.glb'))
  const { actions } = useAnimations(animations, scene)
  const group = useRef()
  const uniforms = useMemo(() => ({ uProgress: { value: 0 } }), [])

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(scene)
    const size = box.getSize(new THREE.Vector3())
    const scale = 1.75 / (size.y || 1)
    scene.scale.setScalar(scale)
    scene.position.y = -box.min.y * scale - 0.62
    scene.traverse((obj) => {
      if (!obj.isMesh) return
      obj.castShadow = true
      obj.frustumCulled = false
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      mats.forEach((m) => burnify(m, uniforms))
    })
  }, [scene, uniforms])

  useEffect(() => {
    const clip = actions['Idle'] || Object.values(actions)[0]
    if (!clip) return undefined
    clip.reset().fadeIn(0.4).play()
    return () => clip.fadeOut(0.2)
  }, [actions])

  useFrame((state) => {
    uniforms.uProgress.value = burnRef.current.v
    if (group.current) {
      const t = state.clock.elapsedTime
      group.current.position.y = Math.sin(t * 0.9) * 0.014
      group.current.rotation.y = Math.sin(t * 0.35) * 0.1
    }
  })

  return (
    <group ref={group} visible={phase !== 'portrait'}>
      <primitive object={scene} />
      <Embers burnRef={burnRef} />
    </group>
  )
}

useGLTF.preload(asset('models/robot.glb'))
