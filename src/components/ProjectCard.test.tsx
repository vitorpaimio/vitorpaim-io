import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import ProjectCard from './ProjectCard'
import type { Project } from '@/types'

const mockProject: Project = {
  id: 'test-project',
  title: 'Projeto de Teste',
  description: 'Descrição detalhada do projeto de automação que demonstra expertise técnica.',
  technologies: ['Python', 'N8N', 'API REST'],
  result: 'Reduziu 20 horas/semana de trabalho manual (90% automação)',
  imageUrl: '/images/projects/test-project.webp',
  repositoryUrl: 'https://github.com/vitorpaimio/test-project',
  year: 2024,
}

describe('ProjectCard', () => {
  it('renderiza o título do projeto', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.getByText('Projeto de Teste')).toBeInTheDocument()
  })

  it('renderiza a descrição do projeto', () => {
    render(<ProjectCard project={mockProject} />)
    expect(
      screen.getByText(/Descrição detalhada do projeto de automação/i)
    ).toBeInTheDocument()
  })

  it('renderiza os badges de tecnologias', () => {
    render(<ProjectCard project={mockProject} />)
    expect(screen.getByText('Python')).toBeInTheDocument()
    expect(screen.getByText('N8N')).toBeInTheDocument()
    expect(screen.getByText('API REST')).toBeInTheDocument()
  })

  it('renderiza o resultado destacado', () => {
    render(<ProjectCard project={mockProject} />)
    expect(
      screen.getByText(/Reduziu 20 horas\/semana de trabalho manual/i)
    ).toBeInTheDocument()
  })

  it('renderiza o link do repositório quando presente', () => {
    render(<ProjectCard project={mockProject} />)
    const link = screen.getByRole('link', { name: /Ver código fonte de Projeto de Teste/i })
    expect(link).toHaveAttribute('href', 'https://github.com/vitorpaimio/test-project')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('não renderiza link de repositório quando ausente', () => {
    const projectWithoutRepo: Project = { ...mockProject, repositoryUrl: null }
    render(<ProjectCard project={projectWithoutRepo} />)
    expect(
      screen.queryByRole('link', { name: /Ver código fonte/i })
    ).not.toBeInTheDocument()
  })

  it('a imagem tem alt text descritivo', () => {
    render(<ProjectCard project={mockProject} />)
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('alt', expect.stringContaining('Projeto de Teste'))
    expect(img.getAttribute('alt')).not.toBe('')
  })
})
