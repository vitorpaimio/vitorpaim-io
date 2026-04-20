'use client'

import Image from 'next/image'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

function ProjectImagePlaceholder({ title }: { title: string }) {
  return (
    <div
      role="img"
      aria-label={`Imagem do projeto ${title} — em breve`}
      className="w-full h-full flex items-center justify-center bg-[var(--surface-raised)]"
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[var(--border)]"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    </div>
  )
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden transition-hover hover:border-[var(--foreground-muted)]">
      {/* Project image */}
      <div className="relative w-full aspect-video bg-[var(--surface-raised)] overflow-hidden">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={`Captura de tela do projeto ${project.title} — ${project.description.slice(0, 80)}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-hover group-hover:scale-105"
          />
        ) : (
          <ProjectImagePlaceholder title={project.title} />
        )}
      </div>

      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[var(--foreground)] font-bold text-lg leading-snug">{project.title}</h3>
          <span className="shrink-0 text-xs text-[var(--foreground-muted)] mt-1">{project.year}</span>
        </div>

        {/* Description */}
        <p className="text-[var(--foreground-muted)] text-sm leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Result highlight */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-raised)] px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)] mb-1 opacity-60">
            Resultado
          </p>
          <p className="text-[var(--foreground)] text-sm font-medium">{project.result}</p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-2 flex-wrap gap-3">
          {/* Technology badges */}
          <ul className="flex flex-wrap gap-2 list-none m-0 p-0" aria-label="Tecnologias utilizadas">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="text-xs font-mono px-2 py-0.5 rounded border border-[var(--border)] text-[var(--foreground-muted)]"
              >
                {tech}
              </li>
            ))}
          </ul>

          {/* Repository link (optional) */}
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[var(--foreground-muted)] underline underline-offset-4 transition-hover hover:text-[var(--foreground)]"
              aria-label={`Ver código fonte de ${project.title} no repositório`}
            >
              Código
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
