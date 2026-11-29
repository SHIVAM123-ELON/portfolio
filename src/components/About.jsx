import { motion } from 'framer-motion'
import { GraduationCap, MapPin, CalendarDays, Sparkles } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading"><span>01 / ABOUT</span><h2>Building interfaces.<br /><em>Creating impact.</em></h2></div>
        <div className="about-grid">
          <motion.div className="about-visual" initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
            <div className="about-frame"><div className="about-monogram">SM</div><div className="frame-orbit orbit-one"/><div className="frame-orbit orbit-two"/></div>
            <div className="experience-chip"><strong>6th</strong><span>Semester<br />CSE Student</span></div>
          </motion.div>
          <motion.div className="about-copy" initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
            <p className="lead">I am Shivam Maurya, a passionate <strong>Frontend Developer</strong> and Computer Science Engineering student.</p>
            <p>I specialize in building modern, responsive, and user-friendly web interfaces. I enjoy transforming creative ideas into beautiful digital experiences using modern frontend technologies.</p>
            <p>My development journey is driven by curiosity, attention to detail, and a commitment to continuous learning. I aim to become an excellent frontend engineer and build innovative digital products with exceptional user experiences.</p>
            <div className="education-card">
              <div className="education-icon"><GraduationCap /></div>
              <div><span>CURRENT EDUCATION</span><h3>B.Tech Computer Science & Engineering</h3><p><span><MapPin size={14}/> SAITM</span><span><CalendarDays size={14}/> 6th Semester</span></p></div>
              <Sparkles className="card-spark" size={18}/>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
