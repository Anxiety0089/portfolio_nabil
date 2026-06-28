export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#F5F5F3 1px, transparent 1px), linear-gradient(90deg, #F5F5F3 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />
      {/* Accent glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 py-32 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Text side */}
          <div>
            <div className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full border border-border bg-card text-xs text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
              Disponible — Fkih Ben Saleh, Maroc
            </div>
            
            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-primary leading-[1.05] mb-6">
              Nabil<br />Lahmami
            </h1>
            
            <p className="text-lg text-secondary leading-relaxed mb-4 font-light">
              Développeur Web & Logiciel Junior
            </p>

            <p className="text-sm text-muted leading-relaxed mb-10 max-w-md">
              Passionné par la création de solutions numériques performantes. 
              DUT Informatique Décisionnelle — EST Fkih Ben Salah, USMS.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#projects"
                className="px-5 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-blue-500 transition-colors duration-200">
                Voir les projets
              </a>
              <a href="/reports/CV_Nabil.pdf" download
                className="px-5 py-2.5 border border-border text-primary text-sm font-medium rounded-lg hover:bg-card transition-colors duration-200">
                Télécharger le CV
              </a>
            </div>

            <div className="flex gap-6 mt-10 pt-10 border-t border-border">
              <div>
                <div className="text-2xl font-semibold text-primary">4</div>
                <div className="text-xs text-muted mt-0.5">Projets</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-primary">2</div>
                <div className="text-xs text-muted mt-0.5">Stages</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-primary">3</div>
                <div className="text-xs text-muted mt-0.5">Langues</div>
              </div>
            </div>
          </div>

          {/* Photo side */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-accent/10 blur-2xl scale-95" />
              <div className="relative w-72 h-80 rounded-2xl overflow-hidden border border-border">
                <img
                  src="/assets/nabil.jpg"
                  alt="Nabil Lahmami"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle gradient overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-bg/60 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-muted to-transparent" />
      </div>
    </section>
  )
}
