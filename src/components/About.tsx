import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[var(--surface)]">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left column */}
          <div>
            <p className="text-[var(--foreground-muted)] text-sm font-mono uppercase tracking-widest mb-3">
              Sobre
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] tracking-tight mb-6">
              Automação é o que eu faço,{' '}
              <span className="text-[var(--foreground-muted)]">ensinar é minha missão</span>
            </h2>
            <p className="text-[var(--foreground-muted)] text-lg leading-relaxed mb-8">
              Sou desenvolvedor especializado em automação de processos — de workflows com N8N a
              agentes de IA. Trabalho com empresas para transformar tarefas repetitivas em sistemas
              que funcionam sozinhos, com resultado medido e previsível.
            </p>

            {/* Profile photo */}
            <div className="relative w-48 h-48 rounded-2xl overflow-hidden border border-[var(--border)]">
              <Image
                src="/profile.webp"
                alt="Foto de Vitor Paim — desenvolvedor de automações e professor na Asimo Academy"
                fill
                sizes="192px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-6">
            {/* Asimo Academy credential */}
            <div className="rounded-xl border-2 border-[var(--border)] bg-[var(--surface-raised)] p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg border border-[var(--border)] flex items-center justify-center shrink-0 bg-[var(--surface)]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-[var(--foreground-muted)] mb-1">
                    Credencial
                  </p>
                  <h3 className="text-[var(--foreground)] font-bold text-lg mb-1">
                    Professor —{' '}
                    <a
                      href="https://asimov.academy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-[var(--border)] transition-hover hover:decoration-[var(--foreground)]"
                    >
                      Asimo Academy
                    </a>
                  </h3>
                  <p className="text-[var(--foreground-muted)] text-sm leading-relaxed">
                    Maior escola de automação Python do Brasil. Ensino automação prática para
                    desenvolvedores e profissionais que querem escalar seu trabalho com código.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] p-5">
                <p className="text-3xl font-bold text-[var(--foreground)] mb-1">5+</p>
                <p className="text-sm text-[var(--foreground-muted)]">Projetos com resultados medidos</p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] p-5">
                <p className="text-3xl font-bold text-[var(--foreground)] mb-1">90%+</p>
                <p className="text-sm text-[var(--foreground-muted)]">De redução média de trabalho manual</p>
              </div>
            </div>

            {/* Skills */}
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--foreground-muted)] mb-3">
                Stack
              </p>
              <ul className="flex flex-wrap gap-2 list-none m-0 p-0" aria-label="Tecnologias e ferramentas">
                {['Python', 'N8N', 'Make.com', 'Next.js', 'OpenAI', 'RAG', 'API REST', 'PostgreSQL'].map((skill) => (
                  <li
                    key={skill}
                    className="text-xs font-mono px-3 py-1 rounded-full border border-[var(--border)] text-[var(--foreground-muted)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
