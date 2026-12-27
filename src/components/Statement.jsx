import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Statement({ text }) {
  const wrap = useRef(null)
  const words = useRef([])
  const list = text.split(' ')

  useEffect(() => {
    const el = wrap.current
    if (!el) return undefined
    const progress = { value: 0 }
    const tween = gsap.to(progress, {
      value: 1,
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        end: 'top 18%',
        scrub: 0.45,
      },
      onUpdate: () => {
        const lit = Math.round(progress.value * (list.length + 2) * 1.15)
        words.current.forEach((node, i) => {
          if (!node) return
          node.style.color = i < lit ? '#f6f3f2' : 'rgba(246, 243, 242, 0.3)'
        })
      },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [list.length])

  return (
    <p className="statement" ref={wrap}>
      {list.map((w, i) => (
        <span
          key={`${w}-${i}`}
          ref={(node) => {
            words.current[i] = node
          }}
        >
          {w}{' '}
        </span>
      ))}
    </p>
  )
}
