import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Certificates from './components/Certificates'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(height > 0 ? (window.scrollY / height) * 100 : 0)
      setShowBackToTop(window.scrollY > 700)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const cursor = document.querySelector('.cursor-dot')
    const ring = document.querySelector('.cursor-ring')
    if (!cursor || !ring || window.matchMedia('(pointer: coarse)').matches) return
    const move = (event) => {
      cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
      ring.animate({ transform: `translate(${event.clientX - 18}px, ${event.clientY - 18}px)` }, { duration: 420, fill: 'forwards' })
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      {loading && (
        <div className="page-loader" aria-label="Loading portfolio">
          <div className="loader-mark">SM<span>.</span></div>
        </div>
      )}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      {showBackToTop && <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">↑</button>}
      <div className="cursor-dot" />
      <div className="cursor-ring" />
      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certificates />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
