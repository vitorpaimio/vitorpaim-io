import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Contact from './Contact'
import { CONTACT_INFO } from '@/data/contact-info'

// Mock analytics to avoid window.gtag calls
jest.mock('@/lib/analytics', () => ({
  trackScheduleCallClick: jest.fn(),
  trackSocialLinkClick: jest.fn(),
}))

describe('Contact', () => {
  it('renderiza o botão cal.com com href correto', () => {
    render(<Contact />)
    const calLink = screen.getByRole('link', { name: /Agendar uma Call/i })
    expect(calLink).toHaveAttribute('href', CONTACT_INFO.calComUrl)
  })

  it('o botão cal.com tem target="_blank"', () => {
    render(<Contact />)
    const calLink = screen.getByRole('link', { name: /Agendar uma Call/i })
    expect(calLink).toHaveAttribute('target', '_blank')
  })

  it('o botão cal.com tem rel="noopener noreferrer"', () => {
    render(<Contact />)
    const calLink = screen.getByRole('link', { name: /Agendar uma Call/i })
    expect(calLink).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('o texto fallback do Instagram é sempre visível', () => {
    render(<Contact />)
    expect(screen.getByText(/Prefere o Instagram\?/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Me chama por lá/i })).toBeInTheDocument()
  })

  it('o link de fallback do Instagram abre em nova aba', () => {
    render(<Contact />)
    const instagramLink = screen.getByRole('link', { name: /Me chama por lá/i })
    expect(instagramLink).toHaveAttribute('target', '_blank')
    expect(instagramLink).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('renderiza o heading da seção de contato', () => {
    render(<Contact />)
    expect(screen.getByText(/Vamos Conversar\?/i)).toBeInTheDocument()
  })
})
