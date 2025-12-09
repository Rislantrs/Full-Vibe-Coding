import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import MiniGame from './components/MiniGame'
import Contact from './components/Contact'
import './index.css'

function App() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <div className={`app ${loaded ? 'loaded' : ''}`}>
      {/* Navigation */}
      <nav>
        <a href="#" className="nav-logo">Portfolio</a>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#game">Play</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Sections */}
      <Hero />
      <About />
      <Projects />
      <Skills />
      <MiniGame />
      <Contact />

      {/* Footer */}
      <footer>
        <p>© 2024 — Designed with simplicity in mind</p>
      </footer>
    </div>
  )
}

export default App
