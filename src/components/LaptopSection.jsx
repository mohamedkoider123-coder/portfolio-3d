import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Laptop from './three/Laptop'
import SceneBoundary from './SceneBoundary'
import { asset } from '../lib/asset'
import { hasWebGL } from '../lib/webgl'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    kicker: '01 / the build',
    title: 'A component tree I actually ship',
    body: 'React 19 on Vite, routed with React Router, state held in Context, and every screen built from the same small set of parts.',
  },
  {
    kicker: '02 / live data',
    title: 'Real requests, real failures',
    body: 'Axios against a REST API: sign-in, product lists, loading and error states, and a session restored from localStorage on refresh.',
  },
  {
    kicker: '03 / shipped',
    title: 'FreshCart',
    body: 'Runs locally today. Hosting and a public demo link are the next step, not something I claim on this page.',
  },
]

export default function LaptopSection() {
  const wrap = useRef(null)
  const progressRef = useRef({ v: 0 })
  const [step, setStep] = useState(0)
  const [glOk, setGlOk] = useState(() => hasWebGL())

  useEffect(() => {
    const el = wrap.current
    if (!el) return undefined
    const progress = { value: 0 }
    const tween = gsap.to(progress, {
      value: 1,
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
      },
      onUpdate: () => {
        progressRef.current.v = progress.value
        const next = Math.min(2, Math.floor(progress.value * 3.0))
        setStep((current) => (current === next ? current : next))
      },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <section className="laptop" id="build" data-nav="dark" ref={wrap}>
      <div className="laptop__sticky">
        <div className="laptop__console">
          <div className="laptop__chrome">
            <span className="laptop__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="laptop__path">build / 0{step + 1} — {STEPS[step].kicker}</span>
            <span className="laptop__track" aria-hidden="true">
              <i style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
            </span>
          </div>

          <div className="laptop__grid">
            <div className="laptop__stage">
              {glOk ? (
              <SceneBoundary onError={() => setGlOk(false)}>
              <Canvas dpr={[1, 2]} camera={{ position: [0, 0.92, 4.3], fov: 36 }} gl={{ antialias: true, alpha: true }}>
                <ambientLight intensity={0.95} />
                <directionalLight position={[2.5, 5, 4]} intensity={2.6} />
                <directionalLight position={[-4, 2, -2]} intensity={0.8} color="#ffd0d6" />
                <pointLight position={[0, -1.2, 2]} intensity={4} color="#e11d2e" />
                <Suspense fallback={null}>
                  <Laptop progressRef={progressRef} />
                </Suspense>
              </Canvas>
              </SceneBoundary>
              ) : (
                <img
                  className="laptop__fallback"
                  src={asset('img/laptop-fallback.png')}
                  alt="The FreshCart build running in a browser"
                />
              )}
            </div>

            <div className="laptop__copy">
              <p className="eyebrow">Inside the build</p>
              <ol className="laptop__steps">
                {STEPS.map((s, i) => (
                  <li key={s.kicker} className={i === step ? 'is-on' : ''}>
                    <span className="laptop__num">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="laptop__title">{s.title}</h3>
                      {i === step ? <p className="laptop__body">{s.body}</p> : null}
                    </div>
                  </li>
                ))}
              </ol>
              <p className="laptop__hint">Scroll to step through the build</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
