import { createContext, useContext, type ReactNode, type MouseEvent } from 'react'
export const hashMode = import.meta.env.MODE === 'preview'
export const PathContext = createContext<{ path: string; go: (p: string) => void }>({ path: '/', go: () => {} })
export const usePath = () => useContext(PathContext)

export function Link({ to, children, className, onClick }: { to: string; children: ReactNode; className?: string; onClick?: () => void }) {
  const { path, go } = usePath()
  const click = (e: MouseEvent) => {
    onClick?.()
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault(); go(to)
  }
  return <a href={hashMode ? '#' : to} className={className} onClick={click} aria-current={path === to ? 'page' : undefined}>{children}</a>
}
