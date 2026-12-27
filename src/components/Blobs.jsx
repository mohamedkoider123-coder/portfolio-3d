import { BLOBS } from '../lib/blobs'

const SCALES = [1.05, 1.13, 1.22]

export default function Blobs({ tone = 'light', seed = 0, contour = true, className = '' }) {
  const paths = BLOBS.map((_, i) => BLOBS[(i + seed) % BLOBS.length])
  return (
    <div className={`blobs blobs--${tone} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
        {paths.map((d, i) => (
          <path key={`f${i}`} d={d} className={`blob-f blob-f${i % 3}`} />
        ))}
        {contour
          ? paths.slice(0, 3).map((d, i) => (
              <g
                key={`c${i}`}
                transform={`translate(800 500) scale(${SCALES[i % 3]}) translate(-800 -500)`}
              >
                <path d={d} className="blob-s" />
              </g>
            ))
          : null}
      </svg>
    </div>
  )
}
