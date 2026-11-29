import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Atom, Layers3, Database, Wrench, MonitorCheck, FlaskConical, Server, Rocket } from 'lucide-react'

const categories = [
  { title:'Core Frontend', short:'Frontend', icon:Atom, skills:['HTML5','CSS3','JavaScript (ES6+)','React.js','TypeScript','Responsive Web Design'] },
  { title:'Frameworks & Styling', short:'Styling', icon:Layers3, skills:['React.js','Next.js','Vue.js','Svelte','Tailwind CSS','CSS Modules','shadcn/ui','Material UI (MUI)'] },
  { title:'State & Data', short:'State', icon:Database, skills:['React Context API','Zustand','Redux','TanStack Query','REST APIs','Authentication Basics','JWT','Cookies'] },
  { title:'Development Tools', short:'Tools', icon:Wrench, skills:['Git','GitHub','Visual Studio Code','Browser DevTools','npm','Vite','Figma'] },
  { title:'Web Quality', short:'Quality', icon:MonitorCheck, skills:['Mobile-First Development','Accessibility','Keyboard Navigation','ARIA','Color Contrast','Performance Optimization','Lazy Loading','Image Optimization','Core Web Vitals','SEO Fundamentals'] },
  { title:'Testing', short:'Testing', icon:FlaskConical, skills:['Vitest','Jest','Playwright','Frontend Testing','Debugging'] },
  { title:'Backend Fundamentals', short:'Backend', icon:Server, skills:['Basic Node.js','Express.js','REST API Integration','Authentication Fundamentals'] },
  { title:'Deployment', short:'Deploy', icon:Rocket, skills:['Vercel','Netlify','Deployment','Environment Variables','Production Optimization'] }
]

export default function Skills(){
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? categories : categories.filter((category) => category.short === active)

  return <section id="skills" className="section"><div className="container">
    <div className="section-heading split"><div><span>02 / SKILLS</span><h2>My technical <em>toolkit.</em></h2></div><p>A categorized frontend stack for building thoughtful, accessible, and performant digital experiences.</p></div>
    <div className="skill-filters" role="group" aria-label="Filter skills">
      {['All','Frontend','Styling','State','Tools','Quality','Testing','Backend','Deploy'].map((filter)=><button key={filter} className={active===filter?'active':''} onClick={()=>setActive(filter)}>{filter}</button>)}
    </div>
    <motion.div layout className="skills-grid expanded">
      <AnimatePresence>
        {visible.map((category,index)=>{const Icon=category.icon;return <motion.article layout className="skill-card" key={category.title} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.96}} transition={{duration:.28,delay:index*.025}}>
          <div className="skill-card-head"><div className="skill-icon"><Icon /></div><div><span>Technology category</span><h3>{category.title}</h3></div></div>
          <div className="skill-list">{category.skills.map((skill)=><div className="skill-item" key={skill}><span className="tech-dot"/><span>{skill}</span></div>)}</div>
        </motion.article>})}
      </AnimatePresence>
    </motion.div>
  </div></section>
}
