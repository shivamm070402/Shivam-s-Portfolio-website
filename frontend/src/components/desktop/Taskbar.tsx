import { useEffect, useState } from 'react'
import { BatteryMedium, ChevronUp, Monitor, Search, Wifi } from 'lucide-react'
import type { AppId, DesktopWindow } from '../../types/window'

interface TaskbarProps {
  windows: DesktopWindow[]
  onOpen: (id: AppId) => void
  onToggleStart: () => void
  onToggleSearch: () => void
  onToggleTray: () => void
}

export function Taskbar({ windows, onOpen, onToggleStart, onToggleSearch, onToggleTray }: TaskbarProps) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const initial = window.setTimeout(() => setNow(new Date()), 0)
    const timer = window.setInterval(() => setNow(new Date()), 30_000)
    return () => {
      window.clearTimeout(initial)
      window.clearInterval(timer)
    }
  }, [])

  return (
    <footer className="taskbar">
      <div className="taskbar-center">
        <button className="taskbar-button start-button" type="button" aria-label="Start" onClick={onToggleStart}>
          <span className="windows-mark" aria-hidden="true"><i /><i /><i /><i /></span>
        </button>
        <button className="taskbar-button" type="button" aria-label="Search" onClick={onToggleSearch}>
          <Search size={19} />
        </button>
        {windows.map((item) => (
          <button
            className={`taskbar-button ${item.minimized ? '' : 'taskbar-button--active'}`}
            type="button"
            key={item.id}
            aria-label={item.title}
            onClick={() => onOpen(item.id)}
          >
            <Monitor size={18} />
          </button>
        ))}
      </div>
      <div className="system-tray">
        <button type="button" aria-label="System tray" onClick={onToggleTray}><ChevronUp size={15} /></button>
        <button type="button" aria-label="Quick settings" onClick={onToggleTray}>
          <Wifi size={16} />
          <BatteryMedium size={17} />
        </button>
        <button type="button" className="clock" aria-label="Clock and date" onClick={onToggleTray}>
          <span>{now?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) ?? '--:--'}</span>
          <span>{now?.toLocaleDateString([], { month: 'short', day: '2-digit', year: 'numeric' }) ?? 'Loading'}</span>
        </button>
      </div>
    </footer>
  )
}
