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

const githubProjects = [
  ['Amazon Web Scrapping Analysis', 'Python', 'Amazon-Web-Scrapping-Analysis'],
  ['Automated Job Listing Scraper & Skills Analyzer', 'Python · APIs · Streamlit', 'Automated-Job-Listing-Scraper-Skills-Analyzer-'],
  ['Customer Analytics & RFM Segmentation Dashboard', 'Python · Power BI', 'Customer-Analytics-RFM-Segmentation-Dashboard'],
  ['FNP Sales Analysis', 'Data Analytics', 'FNP-Sales-Analysis'],
  ['Sales Performance Analysis', 'Python · Jupyter', 'Sales-Performance-Analysis'],
  ['Churn Data Analysis', 'Python · Jupyter', 'Churn-Data-Analysis'],
  ['Student Performance vs Habits', 'Python · Jupyter', 'Student-Performance-vs-Habits'],
  ['Smart Weather Forecasting Station', 'JavaScript', 'Smart-Weather-Forecasting-Station'],
  ['Ecommerce Growth Analytics', 'Analytics', 'Ecommerce-Growth-Analytics'],
  ['FoodieReels', 'Web Application', 'FoodieReels'],
  ['Fieldwise Plant Health Dashboard', 'JavaScript', 'fieldwise-plant-health-dashboard'],
  ['AI Diagnostic Agent for Bone Fracture', 'JavaScript · AI', 'AI-Diagnostic-Agent-for-Bone-Fracture'],
  ['Devblog', 'Python', 'Devblog'],
  ['ToDo API', 'API Development', 'ToDo-API'],
  ['Python Projects', 'Python', 'python-'],
  ['Portfolio Website', 'HTML · CSS', 'Portfolio-website'],
  ['Vastu Compass App', 'TypeScript', '-Vastu-Compass-App'],
  ['OverTheWire Wargames Writeups', 'Cybersecurity', 'OvertheWire-Wargames-Writeups'],
  ['ERP', 'Software Engineering', 'ERP-'],
  ['PC to PC Communication', 'Networking', 'PC-to-PC-Communication-Using-Cisco-Packet-Tracer'],
  ['HOVER', 'HTML', 'HOVER'],
  ['SHIVAM OS', 'React · TypeScript · FastAPI', 'Shivam-s-Portfolio-website'],
] as const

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

function TerminalContent({ onOpenApp }: { onOpenApp: (id: AppId) => void }) {
  const [command, setCommand] = useState('')
  const [history, setHistory] = useState([
    'Welcome to SHIVAM OS Terminal',
    'Type "help" to see all available commands.',
  ])

  function runCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = command.trim()
    if (!input) return

    const value = input.toLowerCase()
    let response: string[] = []

    if (value === 'clear') {
      setHistory([])
      setCommand('')
      return
    }
    if (value === 'help') {
      response = [
        'Available commands:',
        '  help                 - Show this command guide',
        '  whoami               - Display Shivam Mohite',
        '  about                - Show portfolio summary',
        '  ls                   - List portfolio applications',
        '  open projects        - Open Project Stream',
        '  open resume          - Open the resume',
        '  open skills          - Open Skills & Expertise',
        '  open research        - Open Research & Publications',
        '  open contact         - Open Contact',
        '  open terminal        - Confirm terminal status',
        '  open github          - Open GitHub profile',
        '  github               - Open GitHub profile',
        '  pwd                  - Print current portfolio location',
        '  date                 - Show the current date',
        '  clear                - Clear terminal history',
      ]
    } else if (value === 'whoami') {
      response = ['Shivam Mohite']
    } else if (value === 'about') {
      response = ['Web Scraping | Data Extraction', 'Python, Pandas, Power BI, React, React Native and machine learning.']
    } else if (value === 'ls') {
      response = ['Projects  Resume  Skills  Research  Terminal  Browser  Contact  MyPC']
    } else if (value === 'pwd') {
      response = ['C:\\Users\\Shivam\\SHIVAM-OS']
    } else if (value === 'date') {
      response = [new Date().toLocaleString()]
    } else if (value === 'github') {
      window.open('https://github.com/shivamm070402', '_blank', 'noopener,noreferrer')
      response = ['Opening GitHub profile: github.com/shivamm070402']
    } else if (value.startsWith('open ')) {
      const target = value.slice(5).trim()
      const targets: Partial<Record<string, AppId>> = {
        'projects': 'projects',
        'project': 'projects',
        'resume': 'resume',
        'skills': 'skills',
        'research': 'research',
        'contact': 'contact',
        'terminal': 'terminal',
        'mypc': 'my-pc',
        'browser': 'browser',
      }
      if (target === 'github') {
        window.open('https://github.com/shivamm070402', '_blank', 'noopener,noreferrer')
        response = ['Opening GitHub profile']
      } else if (targets[target]) {
        onOpenApp(targets[target])
        response = [`Opening ${target}...`]
      } else {
        response = [`Unknown app: ${target}`, 'Type "help" to list available commands.']
      }
    } else {
      response = [`Command not found: ${input}`, 'Type "help" to see available commands.']
    }

    setHistory((current) => [...current, `PS C:\\Users\\Shivam> ${input}`, ...response])
    setCommand('')
  }

  return (
    <div className="terminal-app">
      <div className="terminal-output" aria-live="polite">
        {history.map((line, index) => (
          <div className={line.startsWith('PS C:\\') ? 'terminal-command' : ''} key={`${line}-${index}`}>{line}</div>
        ))}
      </div>
      <form className="terminal-input" onSubmit={runCommand}>
        <label htmlFor="terminal-command">PS C:\Users\Shivam&gt;</label>
        <input
          id="terminal-command"
          autoFocus
          value={command}
          onChange={(event) => setCommand(event.target.value)}
          autoComplete="off"
          aria-label="Terminal command"
        />
      </form>
    </div>
  )
}

function AppContent({ id, onOpenApp }: { id: AppId; onOpenApp: (id: AppId) => void }) {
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
    return <TerminalContent onOpenApp={onOpenApp} />
  }
  if (id === 'projects') {
    const project = projectsQuery.data?.[0]
    return (
      <div className="stream-app">
        <header><b>SHIVAM<span>STREAM</span></b><nav><button type="button">Home</button><button type="button">Projects</button><a href="https://github.com/shivamm070402" target="_blank" rel="noreferrer">GitHub</a></nav></header>
        <section className="stream-hero">
          <div>
            <span className="eyebrow">{projectsQuery.isLoading ? 'LOADING PROJECTS' : 'FEATURED PROJECT'}</span>
            <h1>{project?.title ?? 'Secure API Platform'}</h1>
            <p>{project?.summary ?? 'REST architecture, PostgreSQL, JWT security and a production-ready developer workflow.'}</p>
            {project && <a className="stream-link" href={project.repository_url ?? 'https://github.com/shivamm070402'} target="_blank" rel="noreferrer">View on GitHub</a>}
          </div>
        </section>
        <section className="project-library">
          {githubProjects.map(([title, stack, repo]) => (
            <article key={repo}>
              <span>{stack}</span>
              <h2>{title}</h2>
              <a href={`https://github.com/shivamm070402/${repo}`} target="_blank" rel="noreferrer">Open repository</a>
            </article>
          ))}
        </section>
      </div>
    )
  }
  if (id === 'resume') {
    return (
      <div className="resume-app">
        <aside>
          <b>Document</b>
          <span>Professional resume</span>
          <a href="/Shivam-Mohite-Resume.pdf" target="_blank" rel="noreferrer">Open PDF</a>
          <a href="/Shivam-Mohite-Resume.pdf" download>Download PDF</a>
        </aside>
        <iframe
          className="resume-preview"
          src="/Shivam-Mohite-Resume.pdf"
          title="Shivam Mohite Resume"
        />
      </div>
    )
  }
  if (id === 'browser') {
    return (
      <div className="browser-app">
        <div className="browser-bar"><span>‹</span><span>›</span><input aria-label="Address" defaultValue="https://github.com/shivamm070402" /><Search size={14} /></div>
        <div className="browser-page"><h1>GitHub</h1><p>Explore all of Shivam Mohite's public repositories.</p><a href="https://github.com/shivamm070402" target="_blank" rel="noreferrer">Open GitHub profile</a></div>
      </div>
    )
  }
  if (id === 'skills') {
    return (
      <div className="skills-app">
        {['Python · Pandas · NumPy', 'Data Cleaning & EDA', 'Power BI · Tableau', 'Web Scraping · Selenium', 'Machine Learning', 'React · React Native', 'FastAPI · REST APIs', 'SQL · SQLite · PostgreSQL', 'TensorFlow · Keras · PyTorch', 'Git · GitHub'].map((skill) =>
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
          <AppContent id={item.id} onOpenApp={openApp} />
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
