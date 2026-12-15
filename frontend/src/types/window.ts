export type AppId = 'my-pc' | 'projects' | 'resume' | 'terminal' | 'browser' | 'skills' | 'contact' | 'research'

export interface DesktopWindow {
  id: AppId
  title: string
  minimized: boolean
  maximized: boolean
  zIndex: number
  x: number
  y: number
  width: number
  height: number
}
