import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Nav from './components/Nav'
import SceneBoundary from './components/SceneBoundary'
import { hasWebGL } from './lib/webgl'
import Intro from './components/Intro'
import Hero from './components/Hero'
import LaptopSection from './components/LaptopSection'
import {
  About,
  Skills,
  Projects,
  MoreBuilds,
  Education,
  Certifications,
  StartProject,
  Footer,
} from './components/Sections'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  // No WebGL: no 3D intro at all, the hero is simply there from the first frame.
  const [introDone, setIntroDone] = useState(() => !hasWebGL())

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 30,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
      })
    })
    const id = setTimeout(() => ScrollTrigger.refresh(), 900)
    return () => {
      clearTimeout(id)
      ctx.revert()
    }
  }, [])

  return (
    <>
      {!introDone && hasWebGL() ? (
        <SceneBoundary onError={() => setIntroDone(true)}>
          <Intro onDone={() => setIntroDone(true)} />
        </SceneBoundary>
      ) : null}
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <LaptopSection />
        <Projects />
        <MoreBuilds />
        <Education />
        <Certifications />
        <StartProject />
      </main>
      <Footer />
    </>
  )
}
