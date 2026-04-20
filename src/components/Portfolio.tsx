import type { Project } from '@/types'
import projectsData from '@/data/projects.json'
import ProjectCard from './ProjectCard'

const projects = projectsData as Project[]

function ProjectSkeleton() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
      <div className="w-full aspect-video bg-[var(--skeleton)] animate-pulse" />
      <div className="p-6 flex flex-col gap-4">
        <div className="h-6 w-3/4 bg-[var(--skeleton)] rounded animate-pulse" />
        <div className="space-y-2">
          <div className="h-4 w-full bg-[var(--skeleton)] rounded animate-pulse" />
          <div className="h-4 w-5/6 bg-[var(--skeleton)] rounded animate-pulse" />
          <div className="h-4 w-4/6 bg-[var(--skeleton)] rounded animate-pulse" />
        </div>
        <div className="h-16 bg-[var(--skeleton)] rounded-lg animate-pulse" />
        <div className="flex gap-2">
          <div className="h-5 w-16 bg-[var(--skeleton)] rounded animate-pulse" />
          <div className="h-5 w-12 bg-[var(--skeleton)] rounded animate-pulse" />
          <div className="h-5 w-20 bg-[var(--skeleton)] rounded animate-pulse" />
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-12">
          <p className="text-[var(--foreground-muted)] text-sm font-mono uppercase tracking-widest mb-3">
            Portfólio
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] tracking-tight">
            Projetos que geram resultado
          </h2>
          <p className="mt-4 text-[var(--foreground-muted)] text-lg max-w-2xl">
            Automações reais com impacto mensurável — horas economizadas, erros eliminados,
            eficiência que escala.
          </p>
        </div>

        {/* Projects grid */}
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          /* Skeleton screens while data loads */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProjectSkeleton key={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
