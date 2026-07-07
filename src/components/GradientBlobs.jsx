export default function GradientBlobs() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
      <div className="absolute top-[-10%] left-[-10%] w-[32rem] h-[32rem] rounded-full bg-accent-blue/25 dark:bg-accent-blue/20 blur-[120px] animate-blob-slow" />
      <div className="absolute top-[20%] right-[-15%] w-[28rem] h-[28rem] rounded-full bg-accent-violet/25 dark:bg-accent-violet/20 blur-[120px] animate-blob-slower" />
      <div className="absolute bottom-[-15%] left-[20%] w-[30rem] h-[30rem] rounded-full bg-accent-cyan/15 dark:bg-accent-cyan/15 blur-[130px] animate-blob-slow" />
      <div className="absolute inset-0 bg-grid-light bg-[size:48px_48px] opacity-30 dark:opacity-[0.07]" />
    </div>
  )
}
