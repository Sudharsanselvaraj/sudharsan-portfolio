import { useEffect, useRef, useState } from 'react'
import { SITE } from '../../utils/constants'

const ROLES = [
  'Agentic AI Engineer',
  'LLM Systems Architect',
  'Full-Stack AI Builder',
  'Autonomous Systems Dev',
  'RAG Pipeline Engineer',
]

function useTypewriter(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    let timeout
    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed)
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && charIdx >= 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2)
    } else {
      setDeleting(false)
      setWordIdx(i => (i + 1) % words.length)
    }
    setDisplay(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, wordIdx])

  return display
}

function ParticleCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []
    let mouse = { x: -9999, y: -9999 }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY })

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const alpha = dist < 150 ? Math.min(0.8, p.alpha + 0.3) : p.alpha

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(124, 92, 255, ${alpha})`
        ctx.fill()
      })

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 100) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(124, 92, 255, ${0.08 * (1 - d / 100)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
}

export function Hero() {
  const role = useTypewriter(ROLES)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setTimeout(() => setLoaded(true), 100) }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle background */}
      <ParticleCanvas />

      {/* Radial glow backdrop */}
      <div className="absolute inset-0 bg-gradient-radial from-[#7C5CFF]/8 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-[#7C5CFF]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full bg-[#00D4FF]/5 blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#7C5CFF]/30 bg-[#7C5CFF]/10 text-[#7C5CFF] text-xs font-mono tracking-widest uppercase mb-8 transition-all duration-700"
          style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#7C5CFF] animate-pulse" />
          Available for 2027 placements
        </div>

        {/* Name */}
        <h1
          className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-4 transition-all duration-700 delay-100"
          style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(30px)' }}
        >
          Sudharsan<span className="text-[#7C5CFF]">.</span>
        </h1>

        {/* Typewriter role */}
        <div
          className="font-mono text-xl md:text-2xl text-[#8A8FA8] mb-6 h-8 transition-all duration-700 delay-200"
          style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)' }}
        >
          <span className="text-[#00D4FF]">{role}</span>
          <span className="animate-pulse text-[#7C5CFF]">|</span>
        </div>

        {/* Pitch */}
        <p
          className="font-body text-lg md:text-xl text-[#8A8FA8] max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-300"
          style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)' }}
        >
          {SITE.pitch}
        </p>

        {/* Badges */}
        <div
          className="flex flex-wrap items-center justify-center gap-3 mb-10 transition-all duration-700 delay-[400ms]"
          style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)' }}
        >
          <span className="px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono">
            🏆 SIH 2025 National Winner
          </span>
          <span className="px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-mono">
            ⚡ AIR 62 · Amazon ML Challenge
          </span>
          <span className="px-3 py-1.5 rounded-full bg-[#7C5CFF]/10 border border-[#7C5CFF]/30 text-[#7C5CFF] text-xs font-mono">
            🎓 CGPA 9.352 · SRMIST
          </span>
        </div>

        {/* CTAs */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 transition-all duration-700 delay-500"
          style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)' }}
        >
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#7C5CFF] text-white font-display font-semibold text-sm hover:bg-[#6B4EE8] hover:shadow-lg hover:shadow-[#7C5CFF]/30 hover:-translate-y-0.5 transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            GitHub
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/20 text-white font-display font-semibold text-sm hover:border-[#7C5CFF] hover:bg-[#7C5CFF]/10 hover:-translate-y-0.5 transition-all"
          >
            Resume ↓
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/20 text-white font-display font-semibold text-sm hover:border-[#00D4FF] hover:bg-[#00D4FF]/10 hover:-translate-y-0.5 transition-all"
          >
            LinkedIn ↗
          </a>
        </div>

        {/* Scroll cue */}
        <div
          className="mt-16 flex flex-col items-center gap-2 text-[#8A8FA8] text-xs font-mono transition-all duration-700 delay-700"
          style={{ opacity: loaded ? 0.6 : 0 }}
        >
          <span>scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#7C5CFF] to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  )
}
