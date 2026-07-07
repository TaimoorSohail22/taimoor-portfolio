import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiArrowDown, FiMail } from 'react-icons/fi'
import { profile } from '../data'
import { useTypingEffect } from '../hooks/useTypingEffect'

export default function Hero() {
  const typed = useTypingEffect(profile.taglineWords)

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      <div className="container-px mx-auto max-w-7xl w-full grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-7"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="section-label text-[11px]">Open to Internship Opportunities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold leading-[1.05] text-5xl sm:text-6xl lg:text-7xl"
          >
            Hi, I'm{' '}
            <span className="gradient-text">Taimoor Sohail</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 h-10 flex items-center font-mono text-xl sm:text-2xl text-slate-600 dark:text-slate-300"
          >
            <span>{typed}</span>
            <span className="ml-1 w-[3px] h-6 bg-accent-violet animate-pulse" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
          >
            {profile.degree} student at <span className="text-slate-800 dark:text-slate-200 font-medium">{profile.university}</span>, currently in my {profile.semester}. I build clean, scalable real-world applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button data-cursor-hover onClick={() => scrollTo('projects')} className="btn-primary">
              View My Work
            </button>
            <button data-cursor-hover onClick={() => scrollTo('contact')} className="btn-secondary">
              <FiMail /> Get In Touch
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-10 flex items-center gap-4"
          >
            {[
              { icon: FiGithub, href: profile.social.github, label: 'GitHub' },
              { icon: FiLinkedin, href: profile.social.linkedin, label: 'LinkedIn' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                aria-label={label}
                className="w-11 h-11 grid place-items-center rounded-full glass hover:text-accent-violet dark:hover:text-accent-cyan hover:-translate-y-1 transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 animate-float">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-accent-blue via-accent-indigo to-accent-violet rotate-6 opacity-80 blur-sm" />
            <div className="absolute inset-0 rounded-[2.5rem] glass flex items-center justify-center overflow-hidden">
              <div className="text-center px-8">
                <p className="font-display text-7xl sm:text-8xl font-extrabold gradient-text">TS</p>
                <p className="mt-3 font-mono text-xs tracking-[0.3em] uppercase text-slate-500 dark:text-slate-400">
                  Software Engineer
                </p>
              </div>
            </div>
            <motion.div
              className="absolute -bottom-6 -left-6 glass-card px-4 py-3 animate-float-delayed"
            >
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">Status</p>
              <p className="text-sm font-semibold text-emerald-500">Available for Internship</p>
            </motion.div>
            <motion.div
              className="absolute -top-6 -right-4 glass-card px-4 py-3 animate-float"
            >
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">Semester</p>
              <p className="text-sm font-semibold gradient-text">5th Semester</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.button
        data-cursor-hover
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1, duration: 0.6 }, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-10 h-10 grid place-items-center rounded-full glass"
        aria-label="Scroll down"
      >
        <FiArrowDown />
      </motion.button>
    </section>
  )
}
