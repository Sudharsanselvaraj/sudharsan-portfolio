import { useEffect, useRef } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { ScrollProgressBar } from './components/ui/ScrollProgressBar'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Stats } from './components/sections/Stats'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { Achievements } from './components/sections/Achievements'
import { Research } from './components/sections/Research'
import { Globe } from './components/sections/Globe'
import { Contact } from './components/sections/Contact'
import { useCursorGlow } from './hooks/useCursorGlow'

export default function App() {
  useCursorGlow()

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white relative">
      {/* Cursor glow element */}
      <div id="cursor-glow" className="cursor-glow" />

      {/* Scroll progress */}
      <ScrollProgressBar />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <Stats />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Research />
        <Globe />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
