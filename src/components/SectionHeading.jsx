import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="max-w-2xl mb-14">
      <span className="section-label">{eyebrow}</span>
      <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
      )}
    </Reveal>
  )
}
