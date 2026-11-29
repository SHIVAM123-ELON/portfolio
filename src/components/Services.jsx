import { motion } from 'framer-motion'
import { MonitorSmartphone, PanelsTopLeft, Atom, LayoutTemplate, MousePointer2, Gauge, Code2, Accessibility } from 'lucide-react'
const services=[
 ['Clean, Maintainable Code','Readable, structured code that remains practical and reusable.',Code2],
 ['Responsive Design','Fluid layouts designed to work consistently across devices.',MonitorSmartphone],
 ['User-Centered Interfaces','Clear, intuitive flows focused on real user needs.',PanelsTopLeft],
 ['Accessibility','Inclusive experiences with keyboard navigation and ARIA foundations.',Accessibility],
 ['Performance Optimization','Lean assets and rendering approaches for faster experiences.',Gauge],
 ['Modern UI/UX','Polished visual systems, hierarchy, motion, and interaction.',LayoutTemplate],
 ['Reusable Components','Scalable React components built for consistency.',Atom],
 ['Cross-Browser Compatibility','Careful implementation for consistent browser behavior.',MousePointer2]
]
export default function Services(){return <section id="services" className="section"><div className="container"><div className="section-heading"><span>05 / APPROACH</span><h2>How I build <em>experiences.</em></h2></div><div className="services-grid">{services.map(([title,text,Icon],i)=><motion.article className="service-card" key={title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} transition={{delay:i*.06}} viewport={{once:true}}><span>0{i+1}</span><div className="service-icon"><Icon/></div><h3>{title}</h3><p>{text}</p><div className="service-line"/></motion.article>)}</div></div></section>}
