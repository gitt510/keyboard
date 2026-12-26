import { useCallback, useEffect, useState } from 'react'
import { isLayerName, type LayerName } from '../keymap'

const parse = (path: string): LayerName => {
  const name = path.slice(1)
  return isLayerName(name) ? name : 'base'
}

// the URL path holds the layer: / is base, /lower is lower
export function useRoute() {
  const [layer, setLayer] = useState(() => parse(location.pathname))
  useEffect(() => {
    const sync = () => setLayer(parse(location.pathname))
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])
  const go = useCallback((next: LayerName) => {
    const url = next === 'base' ? '/' : `/${next}`
    if (url !== location.pathname) history.pushState(null, '', url)
    setLayer(next)
  }, [])
  return [layer, go] as const
}
