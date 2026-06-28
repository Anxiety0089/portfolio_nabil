import { experience } from '../data/projects'

export default function Experience() {
  return (
    <section id="experience" className="py-28 max-w-5xl mx-auto px-6">
      <p className="section-label">Expérience</p>
      <h2 className="text-3xl font-semibold text-primary mb-14 leading-tight">
        Parcours professionnel
      </h2>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-0 top-2 bottom-2 w-px bg-border md:left-[180px]" />

        <div className="space-y-12">
          {experience.map((exp, i) => (
            <div key={i} className="md:grid md:grid-cols-[180px_1fr] gap-8">
              {/* Left: date */}
              <div className="mb-4 md:mb-0 md:text-right md:pr-8">
                <div className="text-xs font-medium text-accent mb-1">{exp.period}</div>
                <div className="text-xs text-muted">{exp.company}</div>
              </div>

              {/* Right: content */}
              <div className="pl-8 md:pl-10 relative">
                {/* Dot */}
                <div className="absolute left-[-4px] md:left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent border-2 border-bg" />
                
                <h3 className="text-base font-medium text-primary mb-4">{exp.role}</h3>
                <ul className="space-y-2">
                  {exp.tasks.map((t, j) => (
                    <li key={j} className="flex gap-3 text-sm text-secondary">
                      <span className="text-muted mt-1.5 shrink-0">—</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
