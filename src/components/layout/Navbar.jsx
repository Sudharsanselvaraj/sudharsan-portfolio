import { useState, useEffect } from 'react'
import { NAV_LINKS, SITE } from '../../utils/constants'
import { cn } from '../../utils/cn'

export function Navbar() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = NAV_LINKS.map(l => l.href.slice(1))
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    const id = href.slice(1)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className={cn(
      'fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500',
      'px-6 py-3 rounded-2xl border',
      scrolled
        ? 'bg-[#0B0F1A]/80 backdrop-blur-xl border-white/10 shadow-xl shadow-black/30'
        : 'bg-transparent border-transparent'
    )}>
      <div className="flex items-center gap-8">
        {/* Logo */}
        <a
          href="#hero"
          onClick={e => { e.preventDefault(); scrollTo('#hero') }}
          className="font-display font-bold text-base text-white tracking-tight"
        >
          <span className="text-[#7C5CFF]">S</span>S
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-body transition-all duration-200',
                active === link.href.slice(1)
                  ? 'bg-[#7C5CFF]/20 text-[#7C5CFF] font-medium'
                  : 'text-[#8A8FA8] hover:text-white hover:bg-white/5'
              )}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <a
          href={SITE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#7C5CFF] text-white text-sm font-medium hover:bg-[#6B4EE8] transition-all"
        >
          GitHub ↗
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white p-1"
        >
          <div className="w-5 h-0.5 bg-current mb-1 transition-all" />
          <div className="w-5 h-0.5 bg-current mb-1" />
          <div className="w-5 h-0.5 bg-current" />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-white/10 flex flex-col gap-1">
          {NAV_LINKS.map(link => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="px-4 py-2.5 rounded-xl text-sm font-body text-[#8A8FA8] hover:text-white hover:bg-white/5 text-left transition-all"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
