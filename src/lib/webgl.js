// Feature-detect WebGL before any three.js renderer is created.
// A failed context must never take the page down: every 3D surface degrades
// to a static fallback instead.
let cached = null

export function hasWebGL() {
  if (cached !== null) return cached
  if (typeof window === 'undefined' || typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')
    if (!gl) {
      cached = false
      return cached
    }
    const lose = gl.getExtension('WEBGL_lose_context')
    if (lose) lose.loseContext()
    cached = true
  } catch (e) {
    cached = false
  }
  return cached
}
