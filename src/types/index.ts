export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  result: string
  imageUrl?: string | null
  repositoryUrl?: string | null
  year: number
}

export interface SocialLink {
  id: string
  platform: 'Instagram' | 'LinkedIn' | 'GitHub' | 'Twitter' | 'YouTube'
  url: string
  icon: string
  label: string
}

export interface ContactInfo {
  readonly calComUrl: string
  readonly callToAction: string
}
