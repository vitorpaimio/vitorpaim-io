'use client'

import { useTheme } from '@/lib/theme'

export default function Navigation() {
  const { theme, toggle, mounted } = useTheme()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)] border-b border-[var(--border-subtle)]">
      <nav
        className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between"
        aria-label="Navegação principal"
      >
        <a
          href="#"
          className="text-[var(--foreground)] font-bold text-lg tracking-tight transition-hover hover:opacity-70"
        >
          VP
        </a>

        <ul className="flex items-center gap-8 list-none m-0 p-0">
          <li>
            <a
              href="#portfolio"
              className="text-[var(--foreground-muted)] text-sm font-medium transition-hover hover:text-[var(--foreground)]"
            >
              Portfólio
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="text-[var(--foreground-muted)] text-sm font-medium transition-hover hover:text-[var(--foreground)]"
            >
              Sobre
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="text-[var(--foreground-muted)] text-sm font-medium transition-hover hover:text-[var(--foreground)]"
            >
              Contato
            </a>
          </li>
        </ul>

        <button
          onClick={toggle}
          aria-label={
            mounted
              ? theme === 'dark'
                ? 'Mudar para modo claro'
                : 'Mudar para modo escuro'
              : 'Alternar tema'
          }
          className="w-9 h-9 flex items-center justify-center rounded-md border border-[var(--border)] text-[var(--foreground-muted)] transition-hover hover:text-[var(--foreground)] hover:border-[var(--foreground)]"
        >
          {/* Sun icon (shown in dark mode to switch to light) */}
          {mounted && theme === 'dark' ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            /* Moon icon (shown in light mode to switch to dark) */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </nav>
    </header>
  )
}
