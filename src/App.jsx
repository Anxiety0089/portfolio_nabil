import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-primary">
      <Nav />
      <Hero />
      <div className="border-t border-border" />
      <About />
      <div className="border-t border-border mx-6" />
      <Projects />
      <div className="border-t border-border mx-6" />
      <Experience />
      <div className="border-t border-border mx-6" />
      <Contact />
      <Footer />
    </div>
  )
}
