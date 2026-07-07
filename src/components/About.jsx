import { FiBookOpen, FiMapPin, FiAward } from 'react-icons/fi'
import { profile } from '../data'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const facts = [
  { icon: FiBookOpen, label: 'Degree', value: profile.degree },
  { icon: FiAward, label: 'Semester', value: profile.semester },
  { icon: FiMapPin, label: 'University', value: profile.university },
]

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Me"
          title="A student who builds things, not just studies them."
        />

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start">
          <Reveal delay={0.1}>
            <p className="text-lg sm:text-xl leading-relaxed text-slate-700 dark:text-slate-300">
              {profile.about}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {['Internship Ready', 'Clean Code', 'Fast Learner', 'Team Player'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full glass text-sm font-medium text-slate-600 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-1 gap-4">
            {facts.map(({ icon: Icon, label, value }, i) => (
              <Reveal key={label} delay={0.15 + i * 0.1}>
                <div
                  data-cursor-hover
                  className="glass-card p-6 flex items-start gap-4 hover:-translate-y-1 hover:shadow-glow transition-all duration-300"
                >
                  <div className="w-11 h-11 shrink-0 rounded-xl grid place-items-center bg-gradient-to-br from-accent-blue to-accent-violet text-white">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</p>
                    <p className="font-semibold text-base mt-1">{value}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
