import { motion } from 'framer-motion'
import { GraduationCap, Code2, Rocket, Target } from 'lucide-react'

const items=[
  {icon:GraduationCap,date:'Present',title:'B.Tech — Computer Science & Engineering',text:'Currently pursuing 6th Semester at MDU University.',active:true},
  {icon:Code2,date:'Learning journey',title:'Frontend Development',text:'Building a strong foundation in HTML, CSS, JavaScript, and React.js.'},
  {icon:Rocket,date:'Project journey',title:'Interface & Product Projects',text:'Creating practical frontend projects focused on responsive and interactive experiences.'},
  {icon:Target,date:'Next chapter',title:'Frontend Engineering Goals',text:'Working toward becoming an excellent frontend engineer and building innovative digital products.'}
]
export default function Education(){return <section id="education" className="section"><div className="container">
  <div className="section-heading split"><div><span>04 / JOURNEY</span><h2>My path in <em>development.</em></h2></div><p>Every project is a new opportunity to learn, refine, and create something meaningful.</p></div>
  <div className="timeline">{items.map((item,index)=><motion.div className={`timeline-item ${item.active?'active':''}`} key={item.title} initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} transition={{delay:index*.08}} viewport={{once:true}}><div className="timeline-marker"><item.icon/></div><div className="timeline-content"><span>{item.date}</span><h3>{item.title}</h3><p>{item.text}</p></div></motion.div>)}</div>
</div></section>}
