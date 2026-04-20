'use client'

import { CONTACT_INFO } from '@/data/contact-info'
import { trackScheduleCallClick } from '@/lib/analytics'
import SocialLinks from './SocialLinks'

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[var(--foreground-muted)] text-sm font-mono uppercase tracking-widest mb-3">
            Contato
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] tracking-tight mb-6">
            Vamos Conversar?
          </h2>
          <p className="text-[var(--foreground-muted)] text-lg leading-relaxed mb-10">
            Tem um processo manual que consome horas da sua equipe? Quer entender como automação pode
            escalar o seu negócio? Marque uma call e descubra o que dá para fazer.
          </p>

          {/* Primary CTA — cal.com */}
          <a
            href={CONTACT_INFO.calComUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackScheduleCallClick('contact_section')}
            className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-lg bg-[var(--foreground)] text-[var(--background)] font-semibold text-base transition-hover hover:opacity-85 min-h-[44px] min-w-[44px]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            {CONTACT_INFO.callToAction}
          </a>

          {/* Always-visible fallback */}
          <p className="mt-6 text-[var(--foreground-muted)] text-sm">
            Prefere o Instagram?{' '}
            <a
              href="https://www.instagram.com/vitorpaimio/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--foreground)] underline underline-offset-4 decoration-[var(--border)] transition-hover hover:decoration-[var(--foreground)]"
              onClick={() => trackScheduleCallClick('contact_instagram_fallback')}
            >
              Me chama por lá
            </a>
          </p>

          {/* Social links */}
          <div className="mt-12 flex flex-col items-center gap-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--foreground-muted)]">
              Ou me encontre nas redes
            </p>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  )
}
