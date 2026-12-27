import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import ChromeMK from './three/ChromeMK'
import { asset } from '../lib/asset'

export default function Intro({ onDone }) {
  const burnRef = useRef({ v: 0 })
  const tl = useRef(null)
  const [phase, setPhase] = useState('robot')
  const [out, setOut] = useState(false)

  useEffect(() => {
    document.body.classList.add('is-locked')
    const done = () => {
      document.body.classList.remove('is-locked')
      onDone()
    }
    tl.current = gsap.timeline({ delay: 0.4 })
    tl.current
      .to(burnRef.current, {
        v: 1,
        duration: 2.0,
        ease: 'power1.in',
      })
      .add(() => setPhase('portrait'), 1.55)
      .add(() => setOut(true), 2.9)
      .add(done, 3.7)
    return () => {
      document.body.classList.remove('is-locked')
      if (tl.current) tl.current.kill()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const skip = () => {
    if (tl.current) tl.current.kill()
    document.body.classList.remove('is-locked')
    onDone()
  }

  return (
    <div className={`intro ${out ? 'is-out' : ''}`}>
      <div className="intro__grid" />
      <div className="intro__stage">
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0.02, 4.5], fov: 34 }} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.42} />
          <directionalLight position={[3, 6, 4]} intensity={2.6} color="#fff4f2" />
          <directionalLight position={[-4.5, 2.5, -2]} intensity={1.5} color="#ff2d40" />
          <directionalLight position={[0, -2, 3]} intensity={0.5} color="#ff8a95" />
          <pointLight position={[0, 2.2, 2.6]} intensity={7} color="#e11d2e" />
          <Suspense fallback={null}>
            <ChromeMK burnRef={burnRef} />
          </Suspense>
        </Canvas>
      </div>

      <div className={`intro__photo ${phase === 'portrait' ? 'is-in' : ''}`}>
        <img src={asset('img/portrait.png')} alt="Mohamed Khodeir" />
      </div>

      <button className="intro__skip" type="button" onClick={skip}>
        Skip intro
      </button>
    </div>
  )
}
