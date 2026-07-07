import { timeline } from '../data'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading eyebrow="My Journey" title="Education & milestones" />

        <div className="relative max-w-3xl">
          <div className="absolute left-[15px] sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-blue via-accent-indigo to-accent-violet sm:-translate-x-1/2" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className={`relative flex sm:items-center gap-6 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                  <div className="absolute left-0 sm:left-1/2 top-1.5 sm:top-1/2 w-8 h-8 -translate-x-0 sm:-translate-x-1/2 sm:-translate-y-1/2 rounded-full glass grid place-items-center z-10">
                    <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-accent-blue to-accent-violet" />
                  </div>

                  <div className="hidden sm:block sm:w-1/2" />

                  <div className={`pl-12 sm:pl-0 sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12'}`}>
                    <div data-cursor-hover className="glass-card p-6 inline-block w-full text-left">
                      <span className="font-mono text-xs text-accent-indigo dark:text-accent-cyan">{item.year}</span>
                      <h3 className="mt-1.5 font-display font-semibold text-lg">{item.title}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{item.place}</p>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
                    </div>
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
