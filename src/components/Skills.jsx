import { motion } from 'framer-motion'
import { skills } from '../data'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills & Tools"
          title="Technologies I work with"
          description="A blend of frontend craftsmanship, backend logic, and the tools that tie real projects together."
        />

        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={(i % 2) * 0.1 + Math.floor(i / 2) * 0.05}>
              <div data-cursor-hover className="group">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="font-semibold text-sm sm:text-base">{skill.name}</span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{skill.level}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent-blue via-accent-indigo to-accent-violet relative overflow-hidden"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                  >
                    <span className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.5),transparent)] bg-[length:200%_100%] animate-shimmer" />
                  </motion.div>
                </div>
                <p className="mt-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {skill.category}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
