import { SITE } from '../../utils/constants'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-sm font-semibold text-white/80">
          <span className="text-[#7C5CFF]">S</span>udharsan S
        </div>
        <p className="text-xs text-[#8A8FA8] font-mono">
          Built with React · Vite · Tailwind · Three.js
        </p>
        <div className="flex items-center gap-4">
          <a href={SITE.github} target="_blank" rel="noopener noreferrer"
            className="text-xs text-[#8A8FA8] hover:text-white transition-colors">
            GitHub
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer"
            className="text-xs text-[#8A8FA8] hover:text-white transition-colors">
            LinkedIn
          </a>
          <a href={`mailto:${SITE.email}`}
            className="text-xs text-[#8A8FA8] hover:text-white transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
