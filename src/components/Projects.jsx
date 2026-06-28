import { useState } from 'react'
import { projects } from '../data/projects'

const filters = ["Tous", "Web", "Mobile", "AI/ML", "DevOps"]

const tagClass = {
  blue: "tag-blue",
  teal: "tag-teal",
  amber: "tag-amber",
  purple: "tag-purple",
  coral: "tag-coral",
  default: "tag",
}

function ProjectCard({ project, onClick }) {
  return (
    <div
      className="card-base cursor-pointer group hover:border-accent/40 transition-all duration-300"
      onClick={() => onClick(project)}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-xs font-mono text-muted">{project.num}</span>
        <span className="text-xs text-muted px-2 py-0.5 rounded-full border border-border">{project.type}</span>
      </div>
      
      <h3 className="text-base font-medium text-primary mb-3 leading-snug group-hover:text-accent transition-colors duration-200">
        {project.title}
      </h3>
      
      <p className="text-xs text-secondary leading-relaxed mb-5 line-clamp-3">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.slice(0, 4).map(t => (
          <span key={t.label} className={tagClass[t.color]}>{t.label}</span>
        ))}
        {project.tech.length > 4 && (
          <span className="tag">+{project.tech.length - 4}</span>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="text-xs text-muted">{project.date}</span>
        <span className="text-xs text-accent group-hover:underline">Voir le détail →</span>
      </div>
    </div>
  )
}

function Modal({ project, onClose }) {
  if (!project) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}>
      <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm" />
      <div
        className="relative bg-surface border border-border rounded-2xl max-w-lg w-full p-8 max-h-[85vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose}
          className="absolute top-5 right-5 text-muted hover:text-primary transition-colors">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
            <path d="M14.53 4.53l-1.06-1.06L9 7.94 4.53 3.47 3.47 4.53 7.94 9l-4.47 4.47 1.06 1.06L9 10.06l4.47 4.47 1.06-1.06L10.06 9z"/>
          </svg>
        </button>

        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs font-mono text-muted">{project.num}</span>
          <span className="text-xs text-muted px-2 py-0.5 rounded-full border border-border">{project.type}</span>
        </div>

        <h2 className="text-xl font-semibold text-primary mb-4 leading-snug">{project.title}</h2>
        <p className="text-sm text-secondary leading-relaxed mb-6">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map(t => (
            <span key={t.label} className={tagClass[t.color]}>{t.label}</span>
          ))}
        </div>

        <div className="space-y-2 text-xs text-secondary mb-6 p-4 rounded-xl bg-card border border-border">
          <div><span className="text-muted">Encadrant :</span> {project.encadrant}</div>
          {project.collaborator && (
            <div><span className="text-muted">Équipe :</span> {project.collaborator}</div>
          )}
          <div><span className="text-muted">Période :</span> {project.date}</div>
        </div>

        {project.report && (
          <a
            href={project.report}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-blue-500 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <path d="M2 2a1 1 0 011-1h5.586a1 1 0 01.707.293l3.414 3.414A1 1 0 0113 5.414V12a1 1 0 01-1 1H3a1 1 0 01-1-1V2zm6 0v3h3L8 2z"/>
            </svg>
            Voir le rapport PDF
          </a>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState("Tous")
  const [selected, setSelected] = useState(null)

  const filtered = active === "Tous"
    ? projects
    : projects.filter(p => p.category.includes(active))

  return (
    <section id="projects" className="py-28 max-w-5xl mx-auto px-6">
      <p className="section-label">Projets</p>

      <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
        <h2 className="text-3xl font-semibold text-primary leading-tight">
          Ce que j'ai construit
        </h2>
        <div className="flex gap-2 flex-wrap">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-all duration-200 ${
                active === f
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border text-secondary hover:text-primary hover:border-border"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map(p => (
          <ProjectCard key={p.id} project={p} onClick={setSelected} />
        ))}
      </div>

      <Modal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
