import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin, FiSend, FiCheck, FiMapPin } from 'react-icons/fi'
import { profile } from '../data'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    // Replace with your form backend (Formspree, EmailJS, etc.) or a server endpoint.
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    }, 1200)
  }

  const info = [
    { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: FiMapPin, label: 'Location', value: profile.location },
    { icon: FiGithub, label: 'GitHub', value: '@TaimoorSohail22', href: profile.social.github },
    { icon: FiLinkedin, label: 'LinkedIn', value: 'taimoor-sohail', href: profile.social.linkedin },
  ]

  return (
    <section id="contact" className="relative py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something together"
          description="Have an opportunity, project, or just want to connect? My inbox is always open."
        />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
          <div className="space-y-4">
            {info.map(({ icon: Icon, label, value, href }, i) => {
              const Wrapper = href ? 'a' : 'div'
              return (
                <Reveal key={label} delay={i * 0.08}>
                  <Wrapper
                    {...(href ? { href, target: '_blank', rel: 'noreferrer' } : {})}
                    data-cursor-hover
                    className="glass-card p-5 flex items-center gap-4 hover:-translate-y-1 hover:shadow-glow transition-all duration-300"
                  >
                    <div className="w-11 h-11 shrink-0 rounded-xl grid place-items-center bg-gradient-to-br from-accent-blue to-accent-violet text-white">
                      <Icon size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</p>
                      <p className="font-medium text-sm mt-0.5 break-all">{value}</p>
                    </div>
                  </Wrapper>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.15}>
            <form onSubmit={handleSubmit} className="glass-card p-7 sm:p-9 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">Name</label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-2 w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-accent-violet/60 dark:focus:border-accent-cyan/60 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">Email</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-2 w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-accent-violet/60 dark:focus:border-accent-cyan/60 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">Message</label>
                <textarea
                  required
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your opportunity or project..."
                  className="mt-2 w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-accent-violet/60 dark:focus:border-accent-cyan/60 transition-colors resize-none"
                />
              </div>

              <motion.button
                type="submit"
                data-cursor-hover
                disabled={status !== 'idle'}
                whileTap={{ scale: 0.97 }}
                className="btn-primary w-full sm:w-auto justify-center disabled:opacity-70"
              >
                {status === 'idle' && (<><FiSend /> Send Message</>)}
                {status === 'sending' && 'Sending…'}
                {status === 'sent' && (<><FiCheck /> Message Sent</>)}
              </motion.button>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                This form is wired up for a backend of your choice (Formspree, EmailJS, or a custom API route).
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
