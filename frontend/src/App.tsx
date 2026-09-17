import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { CustomCursor } from './components/CustomCursor'
import { PageLoader } from './components/PageLoader'
import { LenisProvider } from './components/LenisProvider'
import { AmbientBackground } from './components/AmbientBackground'
import { ThemeSwitcher } from './components/ThemeSwitcher'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { AICapabilities } from './sections/AICapabilities'
import { Recruiter } from './sections/Recruiter'
import { Contact } from './sections/Contact'

function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <CustomCursor />
      <ThemeSwitcher />
      <AmbientBackground />
      
      <AnimatePresence mode="wait">
        {loading ? (
          <PageLoader key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <LenisProvider key="content">
            <main className="relative min-h-screen z-10">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <AICapabilities />
              <Recruiter />
              <Contact />
              <footer className="w-full py-6 text-center text-sm text-[var(--text-secondary)] border-t border-[var(--glass-border)] bg-transparent">
                © {new Date().getFullYear()} Bala Subrahmanyam Pasumarty. Built with React & GSAP.
              </footer>
            </main>
          </LenisProvider>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
