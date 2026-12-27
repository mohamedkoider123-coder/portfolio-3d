import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Blobs from './Blobs'
import { asset } from '../lib/asset'
import { profile } from '../data/content'

gsap.registerPlugin(ScrollTrigger)


export default function Hero() {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    if (!el) return undefined
    const progress = { t: 0 }
    el.style.setProperty('--t', '0')
    const tween = gsap.to(progress, {
      t: 1,
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.55,
      },
      onUpdate: () => {
        const t = Math.min(1, Math.max(0, progress.t))
        el.style.setProperty('--t', t.toFixed(3))
        el.classList.toggle('hero--red', t > 0.32)
        el.classList.toggle('hero--dark', t > 0.6)
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__sticky">
        <div className="hero__bg">
          <Blobs tone="light" />
        </div>
        <div className="hero__veil">
          <Blobs tone="crimson" seed={3} />
        </div>

        <div className="hero__names" aria-hidden="true">
          <span className="hero__name">Mohamed</span>
          <span className="hero__name">Khodeir</span>
        </div>

        <p className="hero__tag">{profile.role}</p>

        <div className="hero__photo">
          <img src={asset('img/portrait.png')} alt="Mohamed Khodeir" />
          <span className="hero__glow" aria-hidden="true" />
        </div>

        <div className="hero__foot">
          <p className="hero__lede">
            I build the React interface people use,
            <br />
            and the Node and SQL behind it.
          </p>
          <div className="hero__cta">
            <a className="pill pill--dark" href="#work">
              See my work
            </a>
            <a className="pill pill--ghost" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
