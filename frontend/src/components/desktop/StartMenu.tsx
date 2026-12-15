import { Search, UserRound } from 'lucide-react'
import type { AppId } from '../../types/window'

interface StartMenuProps {
  open: boolean
  onOpen: (id: AppId) => void
  onClose: () => void
}

const pinned: Array<{ id: AppId; name: string; glyph: string }> = [
  { id: 'projects', name: 'Projects', glyph: 'P' },
  { id: 'resume', name: 'Resume', glyph: 'W' },
  { id: 'terminal', name: 'Terminal', glyph: '>_' },
  { id: 'browser', name: 'Browser', glyph: 'E' },
  { id: 'skills', name: 'Skills', glyph: 'S' },
  { id: 'contact', name: 'Contact', glyph: '@' },
  { id: 'research', name: 'Research', glyph: 'R' },
  { id: 'my-pc', name: 'My PC', glyph: 'PC' },
]

export function StartMenu({ open, onOpen, onClose }: StartMenuProps) {
  if (!open) return null

  return (
    <aside className="start-menu" aria-label="Start menu">
      <label className="start-search">
        <Search size={16} />
        <input aria-label="Search apps" placeholder="Search apps" onChange={(event) => {
          const value = event.target.value.toLowerCase()
          for (const item of pinned) {
            const element = document.querySelector(`[data-app-name="${item.name}"]`)
            if (element) element.toggleAttribute('hidden', !item.name.toLowerCase().includes(value))
          }
        }} />
      </label>
      <div className="start-heading"><span>Pinned</span><button type="button" onClick={onClose}>All apps</button></div>
      <div className="start-grid">
        {pinned.map((item) => (
          <button
            type="button"
            data-app-name={item.name}
            key={item.id}
            onClick={() => { onOpen(item.id); onClose() }}
          >
            <span className="app-glyph">{item.glyph}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </div>
      <footer className="start-footer">
        <div><span className="avatar"><UserRound size={17} /></span><span>Shivam Mohite</span></div>
        <button type="button" onClick={() => onOpen('contact')}>Profile</button>
      </footer>
    </aside>
  )
}
