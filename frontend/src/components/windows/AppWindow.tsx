import { useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { Minus, Square, X } from 'lucide-react'
import type { DesktopWindow } from '../../types/window'

interface AppWindowProps {
  window: DesktopWindow
  icon: ReactNode
  children: ReactNode
  onFocus: () => void
  onMinimize: () => void
  onMaximize: () => void
  onClose: () => void
  onMove: (x: number, y: number) => void
}

export function AppWindow({
  window,
  icon,
  children,
  onFocus,
  onMinimize,
  onMaximize,
  onClose,
  onMove,
}: AppWindowProps) {
  const dragOffset = useRef({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)

  function beginDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (window.maximized || (event.target as HTMLElement).closest('button')) return
    event.currentTarget.setPointerCapture(event.pointerId)
    dragOffset.current = { x: event.clientX - window.x, y: event.clientY - window.y }
    setDragging(true)
    onFocus()
  }

  function moveDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging) return
    onMove(
      Math.max(0, Math.min(globalThis.innerWidth - 280, event.clientX - dragOffset.current.x)),
      Math.max(0, Math.min(globalThis.innerHeight - 96, event.clientY - dragOffset.current.y)),
    )
  }

  function endDrag() {
    setDragging(false)
  }

  if (window.minimized) return null

  return (
    <section
      className={`app-window ${window.maximized ? 'app-window--maximized' : ''} ${dragging ? 'app-window--dragging' : ''}`}
      style={window.maximized ? undefined : {
        left: window.x,
        top: window.y,
        width: window.width,
        height: window.height,
        zIndex: window.zIndex,
      }}
      onPointerDown={onFocus}
    >
      <header
        className="window-titlebar"
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="window-title">
          {icon}
          <span>{window.title}</span>
        </div>
        <div className="window-controls">
          <button type="button" aria-label={`Minimize ${window.title}`} onClick={onMinimize}><Minus size={15} /></button>
          <button type="button" aria-label={`Maximize ${window.title}`} onClick={onMaximize}><Square size={13} /></button>
          <button type="button" className="window-close" aria-label={`Close ${window.title}`} onClick={onClose}><X size={16} /></button>
        </div>
      </header>
      <div className="window-body">{children}</div>
    </section>
  )
}
