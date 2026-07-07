import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { profile } from '../data'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const username = 'TaimoorSohail22'

export default function GitHubStats() {
  return (
    <section id="github" className="relative py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Open Source"
          title="GitHub activity"
          description="A live snapshot of my coding activity, contributions, and most-used languages."
        />

        <div className="grid lg:grid-cols-2 gap-6">
          <Reveal delay={0.1}>
            <div className="glass-card p-4 sm:p-6 overflow-hidden">
              <img
                src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&hide_border=true&bg_color=00000000&title_color=8b5cf6&icon_color=22d3ee&text_color=94a3b8&ring_color=3b82f6`}
                alt="Taimoor Sohail's GitHub stats"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="glass-card p-4 sm:p-6 overflow-hidden">
              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&hide_border=true&bg_color=00000000&title_color=8b5cf6&text_color=94a3b8`}
                alt="Taimoor Sohail's most used languages"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <div className="glass-card mt-6 p-4 sm:p-6 overflow-hidden">
            <img
              src={`https://github-readme-streak-stats.herokuapp.com/?user=${username}&hide_border=true&background=00000000&ring=3b82f6&fire=8b5cf6&currStreakLabel=22d3ee`}
              alt="Taimoor Sohail's GitHub streak"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={0.35} className="mt-8 flex justify-center">
          <a href={profile.social.github} target="_blank" rel="noreferrer" data-cursor-hover className="btn-primary">
            <FiGithub /> Visit My GitHub <FiExternalLink size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
