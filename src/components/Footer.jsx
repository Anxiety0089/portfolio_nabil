export default function Footer() {
  return (
    <footer className="border-t border-border py-8 max-w-5xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-xs text-muted">© 2025 Nabil Lahmami. Tous droits réservés.</span>
        <div className="flex items-center gap-6">
          <a href="mailto:nabillahmami0@gmail.com"
            className="text-xs text-muted hover:text-primary transition-colors">Email</a>
          <a href="/reports/CV_Nabil.pdf" download
            className="text-xs text-muted hover:text-primary transition-colors">CV</a>
        </div>
      </div>
    </footer>
  )
}
