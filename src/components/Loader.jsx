import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-ink-900"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-accent-blue/20 blur-3xl animate-blob-slow" />
            <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-accent-violet/20 blur-3xl animate-blob-slower" />
          </div>

          <motion.div
            className="relative font-display text-5xl sm:text-6xl font-bold tracking-tight"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="gradient-text">TS</span>
            <motion.span
              className="inline-block ml-1 w-1 h-10 sm:h-12 bg-accent-cyan align-middle"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.div>

          <motion.p
            className="relative mt-4 font-mono text-xs tracking-[0.4em] uppercase text-slate-400"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Loading Portfolio
          </motion.p>

          <div className="relative mt-8 w-56 h-[3px] rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-blue via-accent-indigo to-accent-violet"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
