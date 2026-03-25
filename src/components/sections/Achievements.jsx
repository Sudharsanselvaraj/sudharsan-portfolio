import { SectionWrapper, SectionTitle } from '../layout/SectionWrapper'
import { GlassCard } from '../ui/GlassCard'
import { ACHIEVEMENTS } from '../../data/achievements'

export function Achievements() {
  const featured = ACHIEVEMENTS.filter(a => a.featured)
  const rest = ACHIEVEMENTS.filter(a => !a.featured)

  return (
    <SectionWrapper id="achievements">
      <SectionTitle
        label="Achievements"
        title="Competing and winning at scale"
        subtitle="National hackathons, all-India ML challenges, and international research"
      />

      {/* Featured big cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {featured.map(a => (
          <GlassCard key={a.id} className="p-7 text-center" glow hover>
            <div className="text-5xl mb-4">{a.rank}</div>
            <div className="font-display text-lg font-bold text-white mb-1">{a.title}</div>
            <div className="font-mono text-sm mb-2" style={{ color: a.color }}>{a.subtitle}</div>
            <div className="text-xs text-[#8A8FA8] mb-4 leading-relaxed">{a.detail}</div>
            <div className="flex items-center justify-center gap-3">
              <span className="px-3 py-1.5 rounded-full text-xs font-mono font-bold border"
                style={{ backgroundColor: a.color + '15', borderColor: a.color + '40', color: a.color }}>
                {a.prize}
              </span>
              <span className="text-xs text-[#8A8FA8] font-mono">{a.date}</span>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Rest: list style */}
      <div className="grid md:grid-cols-2 gap-4">
        {rest.map(a => (
          <GlassCard key={a.id} className="p-5" hover>
            <div className="flex items-center gap-4">
              <div className="text-2xl w-10 flex-shrink-0 text-center">{a.rank}</div>
              <div className="flex-1 min-w-0">
                <div className="font-display text-sm font-semibold text-white">{a.title}</div>
                <div className="font-mono text-xs mb-0.5" style={{ color: a.color }}>{a.subtitle}</div>
                <div className="text-xs text-[#8A8FA8] truncate">{a.detail}</div>
              </div>
              <div className="flex-shrink-0 text-right">
                <div className="text-xs font-mono font-bold" style={{ color: a.color }}>{a.prize}</div>
                <div className="text-[10px] text-[#8A8FA8]">{a.date}</div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionWrapper>
  )
}
