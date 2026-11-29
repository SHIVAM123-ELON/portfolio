import { useEffect, useState } from 'react'
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react'

const links = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Certificates', 'Contact']

export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('Home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1)))
    }, { rootMargin: '-35% 0px -55%' })
    links.forEach((link) => {
      const section = document.getElementById(link.toLowerCase())
      if (section) observer.observe(section)
    })
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect() }
  }, [])

  const navigate = (name) => {
    document.getElementById(name.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav-inner" aria-label="Primary navigation">
        <button className="brand" onClick={() => navigate('Home')} aria-label="Go to home">SM<span>.</span></button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <button key={link} className={active === link ? 'active' : ''} onClick={() => navigate(link)}>{link}</button>
          ))}
          <button className="nav-talk mobile-talk" onClick={() => navigate('Contact')}>Let&apos;s Talk <ArrowUpRight size={16} /></button>
        </div>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Switch theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="nav-talk desktop-talk" onClick={() => navigate('Contact')}>Let&apos;s Talk <ArrowUpRight size={16} /></button>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  )
}
