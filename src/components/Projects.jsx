import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, BookOpen, TrainFront, CheckSquare, GraduationCap } from 'lucide-react'

const projects = [
  {title:'BOOKORA',type:'Book Discovery Platform',desc:'Modern book discovery and reading platform with AI-powered features.',tags:['React','UI/UX','JavaScript'],icon:BookOpen,variant:'bookora'},
  {title:'RAILGAADI',type:'Railway Tracking Platform',desc:'Interactive railway tracking platform with train information and map-based visualization.',tags:['React','Maps','JavaScript'],icon:TrainFront,variant:'railgaadi'},
  {title:'HABITLY',type:'Personal Productivity',desc:'Modern habit tracking and personal productivity platform.',tags:['React','Dashboard','CSS'],icon:CheckSquare,variant:'habitly'},
  {title:'EDUNOVA',type:'Education Management',desc:'Education and coaching management platform.',tags:['React','UI Design','JavaScript'],icon:GraduationCap,variant:'edunova'}
]

export default function Projects(){
  const [selected,setSelected]=useState(null)
  return <section id="projects" className="section"><div className="container">
    <div className="section-heading split"><div><span>03 / PROJECTS</span><h2>Selected <em>work.</em></h2></div><p>A selection of product concepts and frontend builds focused on usability and visual quality.</p></div>
    <div className="projects-grid">{projects.map((project,index)=>{const Icon=project.icon;return <motion.article className="project-card" key={project.title} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} transition={{delay:(index%2)*.1}} viewport={{once:true}}>
      <div className={`project-preview ${project.variant}`}>
        <div className="browser-bar"><i/><i/><i/><span>localhost / {project.title.toLowerCase()} </span></div>
        <div className="preview-content"><div className="preview-sidebar"><Icon/><i/><i/><i/></div><div className="preview-main"><span className="preview-kicker">FEATURED APP</span><h3>{project.title}</h3><div className="preview-ui"><b/><b/><b/></div></div></div>
      </div>
      <div className="project-info"><div className="project-title-row"><div><span>{project.type}</span><h3>{project.title}</h3></div><button className="project-arrow" onClick={()=>setSelected(project)} aria-label={`View ${project.title} details`} title="Project details"><ArrowUpRight/></button></div>
      <p>{project.desc}</p><div className="project-bottom"><div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div><button className="project-details-button" onClick={()=>setSelected(project)}>View Details <ArrowUpRight size={14}/></button></div></div>
    </motion.article>})}</div>
  </div>
  <AnimatePresence>{selected&&<motion.div className="project-modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} role="presentation" onClick={()=>setSelected(null)}>
    <motion.article className="project-modal" initial={{opacity:0,y:30,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20,scale:.96}} role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={(event)=>event.stopPropagation()}>
      <button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close project details">×</button>
      <span className="modal-kicker">Project Overview</span><h2 id="project-modal-title">{selected.title}</h2><p>{selected.desc}</p>
      <div className="tags">{selected.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      <div className="modal-actions"><span className="disabled-link">Live demo — URL pending</span><span className="disabled-link">GitHub — URL pending</span></div>
    </motion.article>
  </motion.div>}</AnimatePresence>
  </section>
}
