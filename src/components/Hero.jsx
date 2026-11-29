import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Download, Globe2, Share2, Mail } from 'lucide-react'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="home" className="hero-section section">
      <div className="hero-grid container">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="availability"><span /> Available for opportunities</div>
          <p className="eyebrow">HELLO, I'M SHIVAM MAURYA</p>
          <motion.h1 initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? .01 : .65, delay: .12 }}>
            Where Technology Meets<br /><span>Practical Innovation.</span>
          </motion.h1>
          <div className="role-line"><span>Full Stack Web Developer</span><i /></div>
          <p className="hero-description">I build modern, responsive and scalable web applications, combining clean code, thoughtful design and innovative technologies to solve real-world problems.</p>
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
