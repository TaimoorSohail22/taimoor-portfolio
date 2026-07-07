import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'
import { profile } from '../data'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="relative border-t border-black/5 dark:border-white/10 mt-10">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid sm:grid-cols-3 gap-10">
          <div>
            <p className="font-display font-bold text-xl">
              <span className="gradient-text">Taimoor</span> Sohail
            </p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              {profile.degree} student building clean, scalable real-world software.
            </p>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">Navigate</p>
            <div className="flex flex-col gap-2.5">
              {links.map((l) => (
                <button
                  key={l.id}
                  data-cursor-hover
                  onClick={() => scrollTo(l.id)}
                  className="text-left text-sm text-slate-600 dark:text-slate-400 hover:text-accent-violet dark:hover:text-accent-cyan transition-colors w-fit"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">Connect</p>
            <div className="flex items-center gap-3">
              {[
                { icon: FiGithub, href: profile.social.github, label: 'GitHub' },
                { icon: FiLinkedin, href: profile.social.linkedin, label: 'LinkedIn' },
                { icon: FiMail, href: `mailto:${profile.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-hover
                  aria-label={label}
                  className="w-10 h-10 grid place-items-center rounded-full glass hover:-translate-y-1 hover:text-accent-violet dark:hover:text-accent-cyan transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-black/5 dark:border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Taimoor Sohail. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <FiHeart className="text-accent-violet dark:text-accent-cyan" size={12} /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
