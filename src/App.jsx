import { useEffect, useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import ParticleBackground from './components/ParticleBackground'
import GradientBlobs from './components/GradientBlobs'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Achievements from './components/Achievements'
import GitHubStats from './components/GitHubStats'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(t)
  }, [])

  return (
    <ThemeProvider>
      <Loader isLoading={isLoading} />
      <CustomCursor />
      <GradientBlobs />
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Achievements />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </ThemeProvider>
  )
}
