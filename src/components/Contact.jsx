import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Formspree endpoint — replace FORM_ID with real one after deploy
    const form = e.target
    const data = new FormData(form)
    try {
      const res = await fetch("https://formspree.io/f/REPLACE_ME", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })
      if (res.ok) { setSent(true); form.reset() }
    } catch {
      // fail silently — show mailto fallback
    }
    setLoading(false)
  }

  return (
    <section id="contact" className="py-28 max-w-5xl mx-auto px-6">
      <p className="section-label">Contact</p>

      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-semibold text-primary mb-6 leading-tight">
            Travaillons<br />ensemble.
          </h2>
          <p className="text-sm text-secondary leading-relaxed mb-10">
            Disponible pour des opportunités de stage, alternance ou premier emploi. 
            N'hésitez pas à me contacter.
          </p>

          <div className="space-y-4">
            <a href="mailto:nabillahmami0@gmail.com"
              className="flex items-center gap-3 text-sm text-secondary hover:text-primary transition-colors group">
              <div className="w-9 h-9 rounded-lg border border-border bg-card flex items-center justify-center group-hover:border-accent/40 transition-colors">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="1" y="3" width="12" height="9" rx="1.5"/>
                  <path d="M1 5l6 4 6-4"/>
                </svg>
              </div>
              nabillahmami0@gmail.com
            </a>
            <a href="tel:+212613251927"
              className="flex items-center gap-3 text-sm text-secondary hover:text-primary transition-colors group">
              <div className="w-9 h-9 rounded-lg border border-border bg-card flex items-center justify-center group-hover:border-accent/40 transition-colors">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                  <path d="M2 2a1 1 0 011-1h1.5a1 1 0 011 .75l.75 3a1 1 0 01-.29.97L4.91 6.77a9 9 0 004.32 4.32l1.05-1.05a1 1 0 01.97-.29l3 .75A1 1 0 0115 11.5V13a1 1 0 01-1 1h-1C6.16 14 0 7.84 0 2V1a1 1 0 011-1h1z"/>
                </svg>
              </div>
              +212 613-251927
            </a>
            <div className="flex items-center gap-3 text-sm text-secondary">
              <div className="w-9 h-9 rounded-lg border border-border bg-card flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                  <path d="M7 1a5 5 0 100 10A5 5 0 007 1zM0 7a7 7 0 1114 0A7 7 0 010 7z"/>
                  <path d="M7 3a4 4 0 010 8A4 4 0 010 7a1 1 0 012 0 2 2 0 104 0 1 1 0 012 0z"/>
                </svg>
              </div>
              Fkih Ben Saleh, Maroc
            </div>
          </div>
        </div>

        {/* Form */}
        <div>
          {sent ? (
            <div className="card-base h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-teal-950 border border-teal-800 flex items-center justify-center mb-4">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" className="text-teal-400">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
              </div>
              <p className="text-sm font-medium text-primary mb-1">Message envoyé !</p>
              <p className="text-xs text-muted">Je vous répondrai dans les plus brefs délais.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card-base space-y-5">
              <div>
                <label className="block text-xs text-muted mb-2">Nom</label>
                <input name="name" required
                  className="w-full px-3 py-2.5 rounded-lg bg-bg border border-border text-sm text-primary placeholder-muted focus:border-accent focus:outline-none transition-colors"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="block text-xs text-muted mb-2">Email</label>
                <input name="email" type="email" required
                  className="w-full px-3 py-2.5 rounded-lg bg-bg border border-border text-sm text-primary placeholder-muted focus:border-accent focus:outline-none transition-colors"
                  placeholder="votre@email.com"
                />
              </div>
              <div>
                <label className="block text-xs text-muted mb-2">Message</label>
                <textarea name="message" required rows={5}
                  className="w-full px-3 py-2.5 rounded-lg bg-bg border border-border text-sm text-primary placeholder-muted focus:border-accent focus:outline-none transition-colors resize-none"
                  placeholder="Votre message..."
                />
              </div>
              <button type="submit" disabled={loading}
                className="w-full py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-blue-500 disabled:opacity-50 transition-colors">
                {loading ? "Envoi..." : "Envoyer le message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
