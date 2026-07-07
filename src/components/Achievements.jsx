import { FiAward, FiCheckCircle, FiClock } from 'react-icons/fi'
import { achievements, certifications } from '../data'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading eyebrow="Highlights" title="Achievements & certifications" />

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <Reveal>
              <h3 className="font-display font-semibold text-xl mb-6 flex items-center gap-2">
                <FiAward className="text-accent-violet dark:text-accent-cyan" /> Achievements
              </h3>
            </Reveal>
            <div className="space-y-4">
              {achievements.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.08}>
                  <div data-cursor-hover className="glass-card p-5 flex gap-4 items-start hover:-translate-y-1 transition-transform duration-300">
                    <FiCheckCircle className="text-emerald-500 mt-1 shrink-0" size={18} />
                    <div>
                      <p className="font-semibold text-sm">{a.title}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{a.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <h3 className="font-display font-semibold text-xl mb-6 flex items-center gap-2">
                <FiClock className="text-accent-violet dark:text-accent-cyan" /> Certifications
              </h3>
            </Reveal>
            <div className="space-y-4">
              {certifications.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.08}>
                  <div data-cursor-hover className="glass-card p-5 flex justify-between items-center gap-4 hover:-translate-y-1 transition-transform duration-300">
                    <div>
                      <p className="font-semibold text-sm">{c.title}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{c.issuer}</p>
                    </div>
                    <span className="shrink-0 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wide bg-amber-500/10 text-amber-500 border border-amber-500/20">
                      {c.status}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
