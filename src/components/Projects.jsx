import { motion } from 'framer-motion'
import { FiGithub, FiArrowUpRight } from 'react-icons/fi'
import { projects, profile } from '../data'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects I've built"
          description="A collection of full-stack and academic projects exploring real-world problems with clean, scalable solutions."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 0.08}>
              <motion.div
                data-cursor-hover
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="glass-card group relative h-full p-6 flex flex-col overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex items-start justify-between relative">
                  <span className="font-mono text-xs text-accent-indigo dark:text-accent-cyan">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <a
                    href={profile.social.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View on GitHub"
                    className="w-8 h-8 grid place-items-center rounded-full bg-black/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-300"
                  >
                    <FiArrowUpRight size={15} />
                  </a>
                </div>

                <h3 className="mt-4 font-display font-semibold text-lg leading-snug group-hover:text-accent-violet dark:group-hover:text-accent-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-black/5 dark:bg-white/5 text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 flex justify-center">
          <a href={profile.social.github} target="_blank" rel="noreferrer" data-cursor-hover className="btn-secondary">
            <FiGithub /> View All Projects on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  )
}
