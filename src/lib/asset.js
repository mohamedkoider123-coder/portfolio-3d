export const asset = (path) => {
  const map = typeof window !== 'undefined' ? window.__MK_ASSETS__ : null
  if (map && map[path]) return map[path]
  const base = import.meta.env.BASE_URL || '/'
  return base.endsWith('/') ? base + path : base + '/' + path
}
