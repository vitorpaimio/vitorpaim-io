export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-16 text-center">
      <div className="max-w-4xl mx-auto">
        {/* Credential badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--border)] text-[var(--foreground-muted)] text-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-[var(--foreground-muted)] inline-block" aria-hidden="true" />
          Professor na{' '}
          <a
            href="https://asimov.academy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--foreground)] underline underline-offset-4 decoration-[var(--border)] transition-hover hover:decoration-[var(--foreground)]"
          >
            Asimo Academy
          </a>
          {' '}— maior escola de automação Python do Brasil
        </div>

        {/* Name */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold text-[var(--foreground)] tracking-tight mb-6">
          Vitor Paim
        </h1>

        {/* Headline */}
        <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-[var(--foreground-muted)] mb-4 tracking-tight">
          Desenvolvedor de Automações & Professor
        </p>

        {/* Sub-headline */}
        <p className="text-base sm:text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto mb-12 leading-relaxed">
          Transformo processos manuais em sistemas automáticos que funcionam enquanto você dorme.
          Projetos com resultados medidos em horas economizadas e dinheiro preservado.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#portfolio"
            className="w-full sm:w-auto px-8 py-4 rounded-lg bg-[var(--foreground)] text-[var(--background)] font-semibold text-sm transition-hover hover:opacity-85 min-h-[44px] flex items-center justify-center"
          >
            Ver Portfólio
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-lg border border-[var(--border)] text-[var(--foreground)] font-semibold text-sm transition-hover hover:border-[var(--foreground)] min-h-[44px] flex items-center justify-center"
          >
            Agendar uma Call
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--foreground-muted)]" aria-hidden="true">
        <span className="text-xs font-mono uppercase tracking-widest">scroll</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 1v12M1 7l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  )
}
