import { useState } from 'react'
import { SectionWrapper, SectionTitle } from '../layout/SectionWrapper'
import { GlassCard } from '../ui/GlassCard'
import { Badge } from '../ui/Badge'
import { PROJECTS } from '../../data/projects'

const CATEGORIES = ['All', 'Agentic AI', 'Computer Vision', 'Geospatial', 'IoT / Embedded AI', 'NLP', 'Space Tech', 'Environmental AI', 'Medical AI']

export function Projects() {
  const [filter, setFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter)
  const visible = showAll ? filtered : filtered.slice(0, 6)

  return (
    <SectionWrapper id="projects">
      <SectionTitle
        label="Projects"
        title="29+ repositories, built to ship"
        subtitle="From autonomous AI agents to space tracking platforms — real systems with real impact"
      />

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 justify-center mb-12">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => { setFilter(cat); setShowAll(false) }}
            className={`px-4 py-2 rounded-xl text-sm font-mono transition-all duration-200 ${
              filter === cat
                ? 'bg-[#7C5CFF] text-white'
                : 'bg-white/[0.04] border border-white/[0.08] text-[#8A8FA8] hover:border-[#7C5CFF]/40 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured projects (large cards) */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {visible.filter(p => p.featured).map(p => (
          <ProjectCard key={p.id} project={p} large />
        ))}
      </div>

      {/* Other projects (smaller grid) */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.filter(p => !p.featured).map(p => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      {filtered.length > 6 && (
        <div className="text-center mt-10">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 rounded-xl border border-white/20 text-[#8A8FA8] font-mono text-sm hover:border-[#7C5CFF] hover:text-white transition-all"
          >
            {showAll ? 'Show less' : `Show all ${filtered.length} projects`}
          </button>
        </div>
      )}
    </SectionWrapper>
  )
}

function ProjectCard({ project: p, large = false }) {
  return (
    <GlassCard className={`p-6 group flex flex-col ${large ? 'min-h-[260px]' : ''}`} hover>
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
          style={{ backgroundColor: p.color + '22', color: p.color }}
        >
          {p.name.charAt(0)}
        </div>
        <div className="flex items-center gap-2">
          {p.badge && (
            <span className="px-2 py-0.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-[10px] font-mono">
              {p.badge}
            </span>
          )}
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#8A8FA8] hover:text-white"
            title="View on GitHub"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          </a>
        </div>
      </div>

      {/* Info */}
      <div className="flex-1">
        <h3 className="font-display text-lg font-bold text-white mb-1 group-hover:text-[#7C5CFF] transition-colors">{p.name}</h3>
        <p className="font-mono text-xs mb-2" style={{ color: p.color }}>{p.subtitle}</p>
        <p className="font-body text-sm text-[#8A8FA8] leading-relaxed mb-4">{p.description}</p>
      </div>

      {/* Stack tags */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {p.tags.slice(0, 5).map(t => (
          <span key={t} className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[10px] font-mono text-[#8A8FA8]">
            {t}
          </span>
        ))}
        {p.tags.length > 5 && (
          <span className="px-2 py-0.5 text-[10px] font-mono text-[#8A8FA8]">+{p.tags.length - 5}</span>
        )}
      </div>

      {/* GitHub link bar */}
      <a
        href={p.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#8A8FA8] hover:text-[#7C5CFF] transition-colors group/link"
      >
        <span>View on GitHub</span>
        <span className="group-hover/link:translate-x-1 transition-transform">→</span>
      </a>
    </GlassCard>
  )
}
