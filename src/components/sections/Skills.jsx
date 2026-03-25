import { useState } from 'react'
import { SectionWrapper, SectionTitle } from '../layout/SectionWrapper'
import { GlassCard } from '../ui/GlassCard'
import { SKILL_CATEGORIES } from '../../data/skills'

export function Skills() {
  const [active, setActive] = useState('agentic')
  const current = SKILL_CATEGORIES.find(c => c.id === active)

  return (
    <SectionWrapper id="skills">
      <SectionTitle
        label="Skills"
        title="The full-stack AI toolkit"
        subtitle="From LLM orchestration to embedded sensors — built to go end-to-end"
      />

      <div className="grid lg:grid-cols-[280px_1fr] gap-8">
        {/* Category tabs */}
        <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
          {SKILL_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
                active === cat.id
                  ? 'border shadow-lg'
                  : 'bg-white/[0.03] border border-white/[0.06] text-[#8A8FA8] hover:text-white hover:bg-white/[0.06]'
              }`}
              style={
                active === cat.id
                  ? { backgroundColor: cat.color + '15', borderColor: cat.color + '50', color: cat.color }
                  : {}
              }
            >
              <span className="text-xl">{cat.icon}</span>
              <div>
                <div className="text-sm font-display font-medium leading-tight">{cat.label}</div>
                <div className="text-xs font-mono opacity-60 mt-0.5">{cat.skills.length} skills</div>
              </div>
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <GlassCard className="p-8" hover={false}>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">{current.icon}</span>
            <div>
              <h3 className="font-display text-xl font-bold text-white">{current.label}</h3>
              <p className="font-mono text-xs" style={{ color: current.color }}>{current.skills.length} technologies</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {current.skills.map((skill, i) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-lg border text-sm font-mono transition-all duration-200 hover:scale-105 cursor-default"
                style={{
                  backgroundColor: current.color + '10',
                  borderColor: current.color + '30',
                  color: current.color,
                  animationDelay: `${i * 30}ms`,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* All skills ticker */}
      <div className="mt-16 overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0B0F1A] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0B0F1A] to-transparent z-10 pointer-events-none" />
        <div className="flex gap-4 animate-ticker" style={{ width: 'max-content' }}>
          {[...SKILL_CATEGORIES.flatMap(c => c.skills), ...SKILL_CATEGORIES.flatMap(c => c.skills)].map((skill, i) => (
            <span key={i} className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-xs font-mono text-[#8A8FA8] whitespace-nowrap">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
