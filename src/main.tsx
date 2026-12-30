import { StrictMode, useCallback, useEffect, useState } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import './styles.css'
import App from './App'
import { PathContext, hashMode } from './router'
import { meta } from './meta'

const read = () => hashMode ? '/' : (location.pathname.replace(/(.)\/$/, '$1') + location.hash)

function Root() {
  const [path, setPath] = useState(read)
  useEffect(() => {
    const on = () => setPath(read())
    addEventListener('popstate', on); return () => removeEventListener('popstate', on)
  }, [])
  const go = useCallback((to: string) => {
    if (!hashMode) history.pushState(null, '', to)
    setPath(to)
    // same link again: the path does not change, so scroll here
    const anchor = to.split('#')[1]
    if (anchor) document.getElementById(anchor)?.scrollIntoView()
  }, [])
  useEffect(() => {
    const [clean, anchor] = path.split('#')
    document.title = meta[clean]?.[0] ?? 'MERIDIAN'
    const el = anchor && document.getElementById(anchor)
    if (el) el.scrollIntoView(); else scrollTo(0, 0)
  }, [path])
  return <PathContext.Provider value={{ path, go }}><App /></PathContext.Provider>
}

const el = document.getElementById('root')!
const node = <StrictMode><Root /></StrictMode>
if (!hashMode && el.firstElementChild) hydrateRoot(el, node); else createRoot(el).render(node)
