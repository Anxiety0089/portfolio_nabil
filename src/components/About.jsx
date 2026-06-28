import { skills } from '../data/projects'

const categoryColors = {
  "Backend": "blue",
  "Frontend": "teal",
  "Mobile": "purple",
  "Bases de données": "amber",
  "DevOps & Outils": "coral",
}

const tagClass = {
  blue: "tag-blue",
  teal: "tag-teal",
  amber: "tag-amber",
  purple: "tag-purple",
  coral: "tag-coral",
}

export default function About() {
  return (
    <section id="about" className="py-28 max-w-5xl mx-auto px-6">
      <p className="section-label">À propos</p>

      <div className="grid md:grid-cols-2 gap-16 mb-20">
        <div>
          <h2 className="text-3xl font-semibold text-primary mb-6 leading-tight">
            Développeur motivé,<br />orienté solutions.
          </h2>
          <p className="text-secondary leading-relaxed text-sm mb-4">
            Développeur Web et Logiciel Junior passionné par la création de solutions numériques 
            performantes et adaptées aux besoins utilisateurs.
          </p>
          <p className="text-secondary leading-relaxed text-sm mb-4">
            Maîtrise des technologies web modernes et des fondamentaux du développement logiciel, 
            avec une expérience en conception, implémentation et optimisation d'applications.
          </p>
          <p className="text-secondary leading-relaxed text-sm">
            Déterminé à évoluer vers un profil développeur confirmé à travers des projets innovants.
          </p>
        </div>

        <div>
          {/* Education timeline */}
          <h3 className="text-sm font-medium text-primary mb-6">Formation</h3>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
                <div className="w-px flex-1 bg-border mt-2" />
              </div>
              <div className="pb-6">
                <div className="text-xs text-muted mb-1">2024 – 2026 · En cours</div>
                <div className="text-sm font-medium text-primary mb-0.5">DUT Informatique Décisionnelle & Statistique</div>
                <div className="text-xs text-secondary">École Supérieure de Technologie — Fkih Ben Saleh, USMS</div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-muted mt-1.5 shrink-0" />
              </div>
              <div>
                <div className="text-xs text-muted mb-1">2022 – 2023</div>
                <div className="text-sm font-medium text-primary mb-0.5">Baccalauréat Scientifique — Physique Chimie</div>
                <div className="text-xs text-secondary">Lycée Bir Anzarane, Fquih Ben Salah · Option Français</div>
              </div>
            </div>
          </div>

          {/* Languages */}
          <h3 className="text-sm font-medium text-primary mt-8 mb-4">Langues</h3>
          <div className="flex gap-3 flex-wrap">
            {[["Arabe", "Maternelle"], ["Français", "Courant"], ["Anglais", "Courant"]].map(([lang, level]) => (
              <div key={lang} className="px-3 py-2 rounded-lg border border-border bg-card">
                <div className="text-xs font-medium text-primary">{lang}</div>
                <div className="text-xs text-muted">{level}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills */}
      <h3 className="text-sm font-medium text-primary mb-6">Compétences techniques</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {Object.entries(skills).map(([cat, tags]) => (
          <div key={cat} className="card-base">
            <div className="text-xs font-medium text-muted mb-3 uppercase tracking-wider">{cat}</div>
            <div className="flex flex-wrap gap-2">
              {tags.map(t => (
                <span key={t} className={tagClass[categoryColors[cat]] || "tag"}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
