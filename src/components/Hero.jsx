import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Download, Globe2, Share2, Mail } from 'lucide-react'

const roles = ['Frontend Developer', 'React.js Developer', 'UI Developer', 'Creative Web Developer']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const timer = setInterval(() => setRoleIndex((current) => (current + 1) % roles.length), 2200)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="hero-section section">
      <div className="hero-grid container">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="availability"><span /> Available for opportunities</div>
          <p className="eyebrow">HELLO, I'M SHIVAM MAURYA</p>
          <h1>Crafting Digital<br /><span>Experiences</span><br />With Code.</h1>
          <div className="role-line">
            <AnimatePresence mode="wait">
              <motion.span key={roles[roleIndex]} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
            <i />
          </div>
          <p className="hero-description">I build modern, responsive, accessible, and interactive web experiences that combine clean code with beautiful design.</p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}>Explore My Work <ArrowDownRight size={18} /></button>
            <a className="button secondary" href="/Shivam-Maurya-Resume.html" download>Download Resume <Download size={18} /></a>
            <button className="button ghost-connect" onClick={() => document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}>Let's Connect <ArrowDownRight size={17} /></button>
          </div>
          <div className="hero-social">
            <a href="#contact" aria-label="Contact Shivam"><Mail size={18} /></a>
            <a href="#contact" aria-label="GitHub profile" title="Add your GitHub URL in src/data/profile.js"><Globe2 size={18} /></a>
                        <a href="#contact" aria-label="LinkedIn profile" title="Add your LinkedIn URL in src/data/profile.js"><Share2 size={18} /></a>
          </div>
        </motion.div>

        <motion.div
          className="portrait-wrap circular-portrait"
          initial={{ opacity: 0, scale: reduceMotion ? .98 : .94, rotateY: 0 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: reduceMotion ? .01 : .75, delay: .12, ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduceMotion ? undefined : { scale: 1.012, rotateY: 2, rotateX: -1 }}
        >
          <div className="circular-orbit orbit-outer"><span /><i /></div>
          <div className="circular-orbit orbit-middle" />
          <div className="portrait-glow circular-glow" />
          <motion.div
            className="circular-photo-shell"
            animate={{ y: reduceMotion ? 0 : [0, -6, 0] }}
            transition={reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="circular-photo-ring">
              <picture>
                <source srcSet="/assets/shivam-portrait-420.webp" type="image/webp" media="(max-width: 520px)" />
                <img
                  src="/assets/shivam-portrait.webp"
                  alt="Professional portrait of Shivam Maurya"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </picture>
              <span className="portrait-reflection" />
            </div>
          </motion.div>
        </motion.div>
      </div>
      <div className="hero-scroll"><span>SCROLL</span><i /></div>
    </section>
  )
}
