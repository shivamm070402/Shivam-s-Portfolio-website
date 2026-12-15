export interface ApiProject {
  id: number
  slug: string
  title: string
  summary: string
  category: string
  technologies: string
  featured: boolean
  repository_url?: string | null
  created_at: string
}

export async function getProjects(featured = false): Promise<ApiProject[]> {
  const response = await fetch(`/api/projects${featured ? '?featured=true' : ''}`)
  if (!response.ok) throw new Error(`Projects request failed (${response.status})`)
  return response.json()
}
