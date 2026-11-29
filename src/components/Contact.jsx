import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Globe2, Share2, CheckCircle2, AlertCircle } from 'lucide-react'

export default function Contact(){
 const [form,setForm]=useState({name:'',email:'',subject:'',message:''}); const [status,setStatus]=useState('idle')
 const change=e=>setForm({...form,[e.target.name]:e.target.value})
 const submit=(event)=>{
  event.preventDefault()
  const {name,email,subject,message}=form
  const isValid=email.trim()!=='' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if(!name.trim()||!isValid||!subject.trim()||!message.trim()){
   setStatus('error')
   return
  }
  setStatus('loading')
  setTimeout(()=>{
   setStatus('success')
   setForm({name:'',email:'',subject:'',message:''})
  },900)
 }
 return <section id="contact" className="section"><div className="container"><div className="contact-shell">
  <motion.div className="contact-copy" initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}}><span className="contact-kicker">06 / CONTACT</span><h2>Let&apos;s create something<br/><em>amazing together.</em></h2><p>I&apos;m open to opportunities, collaborations, and meaningful frontend projects.</p><div className="contact-links">
    <div><span><Mail/></span><div><small>Email</small><strong>Available upon request</strong></div></div>
    <a href="#contact" title="Add your GitHub URL"><span><Globe2/></span><div><small>GitHub</small><strong>View profile</strong></div></a>
    <a href="#contact" title="Add your LinkedIn URL"><span><Share2/></span><div><small>LinkedIn</small><strong>Connect with me</strong></div></a>
  </div></motion.div>
  <motion.form className="contact-form" onSubmit={submit} noValidate initial={{opacity:0,x:20}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
   <div className="field-row"><label><span>Full Name</span><input name="name" value={form.name} onChange={change} placeholder="Your name"/></label><label><span>Email Address</span><input type="email" name="email" value={form.email} onChange={change} placeholder="you@email.com"/></label></div>
   <label><span>Subject</span><input name="subject" value={form.subject} onChange={change} placeholder="Project inquiry"/></label><label><span>Message</span><textarea name="message" value={form.message} onChange={change} rows="5" placeholder="Tell me about your project..."/></label>
   {status==='error'&&<div className="form-status error"><AlertCircle size={17}/> Please complete all fields with a valid email.</div>}{status==='success'&&<div className="form-status success"><CheckCircle2 size={17}/> Message ready. Email service is not yet configured.</div>}
   <button className="button primary send-button" disabled={status==='loading'}>{status==='loading'?'Sending...':'Send Message'}<Send size={17}/></button>
  </motion.form>
 </div></div></section>
}
