import SocialLinks from './SocialLinks'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--border)] py-12 px-6 bg-[var(--surface)]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Copyright */}
        <p className="text-[var(--foreground-muted)] text-sm">
          © {year} Vitor Paim. Todos os direitos reservados.
        </p>

        {/* Navigation links */}
        <nav aria-label="Navegação do rodapé">
          <ul className="flex items-center gap-6 list-none m-0 p-0">
            {[
              { href: '#portfolio', label: 'Portfólio' },
              { href: '#about', label: 'Sobre' },
              { href: '#contact', label: 'Contato' },
            ].map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-[var(--foreground-muted)] text-sm transition-hover hover:text-[var(--foreground)]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social links */}
        <SocialLinks />
      </div>
    </footer>
  )
}
