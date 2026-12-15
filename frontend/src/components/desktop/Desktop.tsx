import { useState, type CSSProperties, type FormEvent, type MouseEvent } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  BriefcaseBusiness,
  Globe2,
  Contact,
  FolderOpen,
  Laptop,
  Search,
  Terminal,
  UserRound,
  Wifi,
  BatteryMedium,
  Volume2,
  Moon,
  MonitorCog,
  X,
} from 'lucide-react'
import { AppWindow } from '../windows/AppWindow'
import { Taskbar } from './Taskbar'
import { StartMenu } from './StartMenu'
import type { AppId, DesktopWindow } from '../../types/window'
import { getProjects } from '../../services/api'
import './desktop.css'

const appConfig: Record<AppId, { title: string; icon: typeof FolderOpen }> = {
  'my-pc': { title: 'My PC', icon: Laptop },
  projects: { title: 'Project Stream', icon: Globe2 },
  resume: { title: 'Resume — Word', icon: BriefcaseBusiness },
  terminal: { title: 'Terminal', icon: Terminal },
  browser: { title: 'Microsoft Edge', icon: Globe2 },
  skills: { title: 'Skills & Expertise', icon: MonitorCog },
  contact: { title: 'Contact', icon: Contact },
  research: { title: 'Research & Publications', icon: FolderOpen },
}

const desktopIcons: Array<{ id: AppId; label: string }> = [
  { id: 'my-pc', label: 'This PC' },
  { id: 'projects', label: 'Project Stream' },
  { id: 'resume', label: 'Resume' },
  { id: 'research', label: 'Research' },
  { id: 'terminal', label: 'Terminal' },
]

function AppIcon({ id }: { id: AppId }) {
  const Icon = appConfig[id].icon
  return <Icon size={20} strokeWidth={1.8} />
}

function ContactContent() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          subject: form.get('subject'),
          message: form.get('message'),
        }),
      })
      if (!response.ok) throw new Error('Contact request failed')
      setStatus('sent')
      event.currentTarget.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="contact-app">
      <UserRound size={42} />
      <h1>Let's build something secure.</h1>
      <p>Send a direct message to start a conversation.</p>
      <form className="contact-form" onSubmit={submit}>
        <input name="name" required minLength={2} maxLength={120} placeholder="Name" />
        <input name="email" required type="email" placeholder="Email" />
        <input name="subject" required minLength={3} maxLength={180} placeholder="Subject" />
        <textarea name="message" required minLength={10} maxLength={5000} placeholder="Message" />
        <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send message'}</button>
        {status === 'sent' && <span className="form-status">Message received.</span>}
        {status === 'error' && <span className="form-status form-status--error">The backend is unavailable. Start the API and try again.</span>}
      </form>
    </div>
  )
}

function AppContent({ id }: { id: AppId }) {
  const projectsQuery = useQuery({
    queryKey: ['projects'],
    queryFn: () => getProjects(false),
    enabled: id === 'projects',
    retry: false,
  })

  if (id === 'my-pc') {
    return (
      <div className="explorer">
        <aside><b>Quick access</b><span>Desktop</span><span>Documents</span><span>Downloads</span></aside>
        <div>
          <h2>Shivam's PC</h2>
          <div className="drive-grid">
            <div><Laptop /><b>Local Disk (C:)</b><span>Projects, portfolio and developer tools</span></div>
            <div><FolderOpen /><b>Portfolio</b><span>Shivam OS source files</span></div>
          </div>
        </div>
      </div>
    )
  }
  if (id === 'terminal') {
    return (
      <div className="terminal-app">
        <p><span>PS C:\Users\Shivam&gt;</span> whoami</p>
        <p>shivam-mohite</p>
        <p><span>PS C:\Users\Shivam&gt;</span> portfolio --status</p>
        <p className="terminal-success">SHIVAM OS: desktop environment ready</p>
        <p><span>PS C:\Users\Shivam&gt;</span> <span className="terminal-cursor" /></p>
      </div>
    )
  }
  if (id === 'projects') {
    const project = projectsQuery.data?.[0]
    return (
      <div className="stream-app">
        <header><b>SHIVAM<span>STREAM</span></b><nav><button type="button">Home</button><button type="button">Projects</button><button type="button">Research</button></nav></header>
        <section className="stream-hero">
          <div>
            <span className="eyebrow">{projectsQuery.isLoading ? 'LOADING PROJECTS' : 'FEATURED PROJECT'}</span>
            <h1>{project?.title ?? 'Secure API Platform'}</h1>
            <p>{project?.summary ?? 'REST architecture, PostgreSQL, JWT security and a production-ready developer workflow.'}</p>
            {project && <button type="button" onClick={() => window.alert(`${project.title}\n\n${project.technologies}`)}>View details</button>}
          </div>
        </section>
      </div>
    )
  }
  if (id === 'resume') {
    return (
      <div className="resume-app">
        <aside><b>Document</b><span>Professional resume</span><span>Experience</span><span>Education</span></aside>
        <article>
          <h1>Shivam Mohite</h1><p>Full-Stack Developer • Backend Engineer • Security Learner</p>
          <h2>Profile</h2><p>Building practical, secure and maintainable software across Python, JavaScript and modern web stacks.</p>
          <h2>Core stack</h2><p>React, TypeScript, FastAPI, Python, PostgreSQL, REST APIs and Docker.</p>
        </article>
      </div>
    )
  }
  if (id === 'browser') {
    return (
      <div className="browser-app">
        <div className="browser-bar"><span>‹</span><span>›</span><input aria-label="Address" defaultValue="https://shivam-os.local" /><Search size={14} /></div>
        <div className="browser-page"><h1>Shivam OS</h1><p>Welcome to Shivam Mohite's interactive portfolio.</p></div>
      </div>
    )
  }
  if (id === 'skills') {
    return (
      <div className="skills-app">
        {['Backend Development', 'Full-Stack Engineering', 'API Security', 'Database Engineering', 'Web VAPT', 'Research & Writing'].map((skill) =>
          <div key={skill}><b>{skill}</b><span><i /></span></div>)}
      </div>
    )
  }
  if (id === 'research') {
    return (
      <div className="research-app">
        <h1>Research & Publications</h1>
        <div className="research-grid">
          <article><span>CYBERSECURITY</span><h2>API Security Field Notes</h2><p>Practical techniques for finding and documenting API weaknesses.</p></article>
          <article><span>RESEARCH</span><h2>System Design Notes</h2><p>Architecture decisions, tradeoffs and scalable patterns.</p></article>
        </div>
      </div>
    )
  }
  return <ContactContent />
}

export function Desktop() {
  const [windows, setWindows] = useState<DesktopWindow[]>([])
  const [topIndex, setTopIndex] = useState(100)
  const [startOpen, setStartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [trayOpen, setTrayOpen] = useState(false)
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null)
  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null)

  function openApp(id: AppId) {
    setStartOpen(false)
    setSearchOpen(false)
    setContextMenu(null)
    setWindows((current) => {
      const existing = current.find((item) => item.id === id)
      if (existing) {
        return current.map((item) => item.id === id ? { ...item, minimized: false, zIndex: topIndex + 1 } : item)
      }
      const offset = (current.length % 6) * 28
      const newWindow: DesktopWindow = {
        id,
        title: appConfig[id].title,
        minimized: false,
        maximized: false,
        zIndex: topIndex + 1,
        x: 180 + offset,
        y: 72 + offset,
        width: id === 'terminal' ? 720 : 820,
        height: id === 'resume' ? 620 : 520,
      }
      return [...current, newWindow]
    })
    setTopIndex((value) => value + 1)
  }

  function updateWindow(id: AppId, update: Partial<DesktopWindow>) {
    setWindows((current) => current.map((item) => item.id === id ? { ...item, ...update } : item))
  }

  function focusWindow(id: AppId) {
    setTopIndex((value) => {
      const next = value + 1
      setWindows((current) => current.map((item) => item.id === id ? { ...item, zIndex: next } : item))
      return next
    })
  }

  function closeWindow(id: AppId) {
    setWindows((current) => current.filter((item) => item.id !== id))
  }

  function handleDesktopContext(event: MouseEvent<HTMLDivElement>) {
    event.preventDefault()
    setContextMenu({ x: event.clientX, y: event.clientY })
  }

  return (
    <main
      className="desktop"
      onClick={() => { setContextMenu(null); setSelectedIcon(null) }}
      onContextMenu={handleDesktopContext}
    >
      <div className="wallpaper-orb wallpaper-orb--one" />
      <div className="wallpaper-orb wallpaper-orb--two" />
      <div className="desktop-icons" onClick={(event) => event.stopPropagation()}>
        {desktopIcons.map((item) => (
          <button
            type="button"
            key={item.id}
            className={selectedIcon === item.id ? 'desktop-icon desktop-icon--selected' : 'desktop-icon'}
            onClick={() => setSelectedIcon(item.id)}
            onDoubleClick={() => openApp(item.id)}
          >
            <span><AppIcon id={item.id} /></span>
            <em>{item.label}</em>
          </button>
        ))}
      </div>

      {windows.map((item) => (
        <AppWindow
          key={item.id}
          window={item}
          icon={<AppIcon id={item.id} />}
          onFocus={() => focusWindow(item.id)}
          onMinimize={() => updateWindow(item.id, { minimized: true })}
          onMaximize={() => updateWindow(item.id, { maximized: !item.maximized })}
          onClose={() => closeWindow(item.id)}
          onMove={(x, y) => updateWindow(item.id, { x, y })}
        >
          <AppContent id={item.id} />
        </AppWindow>
      ))}

      <StartMenu open={startOpen} onOpen={openApp} onClose={() => setStartOpen(false)} />

      {searchOpen && (
        <aside className="search-panel">
          <label><Search size={18} /><input autoFocus aria-label="Search portfolio" placeholder="Search the portfolio" /></label>
          <b>Quick results</b>
          <button type="button" onClick={() => openApp('projects')}><BriefcaseBusiness size={17} /> Project Stream</button>
          <button type="button" onClick={() => openApp('research')}><FolderOpen size={17} /> Research & Publications</button>
          <button type="button" onClick={() => openApp('resume')}><BriefcaseBusiness size={17} /> Resume</button>
        </aside>
      )}

      {trayOpen && (
        <aside className="quick-settings">
          <header><b>Quick settings</b><button type="button" aria-label="Close quick settings" onClick={() => setTrayOpen(false)}><X size={15} /></button></header>
          <div className="quick-grid"><button type="button"><Wifi />Wi-Fi</button><button type="button"><Volume2 />Volume</button><button type="button"><BatteryMedium />Battery</button><button type="button"><Moon />Focus</button></div>
        </aside>
      )}

      {contextMenu && (
        <div className="context-menu" style={{ left: contextMenu.x, top: contextMenu.y } as CSSProperties} onClick={(event) => event.stopPropagation()}>
          <button type="button" onClick={() => openApp('my-pc')}>Open My PC</button>
          <button type="button" onClick={() => setContextMenu(null)}>Personalize</button>
          <button type="button" onClick={() => setContextMenu(null)}>Display settings</button>
        </div>
      )}

      <Taskbar
        windows={windows}
        onOpen={(id) => {
          const item = windows.find((window) => window.id === id)
          if (item?.minimized) updateWindow(id, { minimized: false })
          else if (item) focusWindow(id)
          else openApp(id)
        }}
        onToggleStart={() => { setStartOpen((value) => !value); setSearchOpen(false); setTrayOpen(false) }}
        onToggleSearch={() => { setSearchOpen((value) => !value); setStartOpen(false); setTrayOpen(false) }}
        onToggleTray={() => { setTrayOpen((value) => !value); setStartOpen(false); setSearchOpen(false) }}
      />
    </main>
  )
}
