import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Navigation from './Navigation'

// Mock the theme hook
jest.mock('@/lib/theme', () => ({
  useTheme: () => ({
    theme: 'dark',
    toggle: jest.fn(),
    mounted: true,
  }),
}))

describe('Navigation', () => {
  it('renderiza o toggle de dark/light mode', () => {
    render(<Navigation />)
    const toggle = screen.getByRole('button', { name: /Mudar para modo claro/i })
    expect(toggle).toBeInTheDocument()
  })

  it('o toggle de tema tem aria-label presente', () => {
    render(<Navigation />)
    const toggle = screen.getByRole('button')
    expect(toggle).toHaveAttribute('aria-label')
    expect(toggle.getAttribute('aria-label')).not.toBe('')
  })

  it('o link #portfolio está presente no DOM', () => {
    render(<Navigation />)
    const link = screen.getByRole('link', { name: /Portfólio/i })
    expect(link).toHaveAttribute('href', '#portfolio')
  })

  it('o link #about está presente no DOM', () => {
    render(<Navigation />)
    const link = screen.getByRole('link', { name: /Sobre/i })
    expect(link).toHaveAttribute('href', '#about')
  })

  it('o link #contact está presente no DOM', () => {
    render(<Navigation />)
    const link = screen.getByRole('link', { name: /Contato/i })
    expect(link).toHaveAttribute('href', '#contact')
  })
})
