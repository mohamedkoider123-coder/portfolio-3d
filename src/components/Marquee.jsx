import { useEffect, useRef } from 'react'

export default function Marquee({ items }) {
  const trackRef = useRef(null)
  const offset = useRef(0)
  const dragging = useRef(false)
  const lastX = useRef(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    let raf
    let prev = performance.now()
    let half = track.scrollWidth / 2

    const measure = () => {
      half = track.scrollWidth / 2
    }
    measure()
    window.addEventListener('resize', measure)

    const loop = (now) => {
      const dt = Math.min((now - prev) / 1000, 0.05)
      prev = now
      if (!dragging.current) offset.current -= 42 * dt
      if (half > 0) {
        while (offset.current <= -half) offset.current += half
        while (offset.current > 0) offset.current -= half
      }
      track.style.transform = `translate3d(${offset.current}px, 0, 0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const down = (e) => {
      dragging.current = true
      lastX.current = e.clientX
      track.classList.add('is-grabbing')
    }
    const move = (e) => {
      if (!dragging.current) return
      offset.current += e.clientX - lastX.current
      lastX.current = e.clientX
    }
    const up = () => {
      dragging.current = false
      track.classList.remove('is-grabbing')
    }

    const el = track.parentElement
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', measure)
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  const row = [...items, ...items]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track" ref={trackRef}>
        {row.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
            <i />
          </span>
        ))}
      </div>
    </div>
  )
}
