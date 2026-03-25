import { SectionWrapper, SectionTitle } from '../layout/SectionWrapper'
import { GlassCard } from '../ui/GlassCard'
import { SITE } from '../../utils/constants'
import { EDUCATION } from '../../data/experience'

export function About() {
  return (
    <SectionWrapper id="about">
      <SectionTitle
        label="About Me"
        title="Builder at the intersection of AI, Backend & Hardware"
      />

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Bio */}
        <div>
          <p className="font-body text-lg text-[#8A8FA8] leading-relaxed mb-6">
            Pre-final year CSE student at <span className="text-white font-medium">SRMIST Tiruchirappalli</span>, pursuing BTech Honours in Quantum Computation. Currently interning remotely as an <span className="text-[#7C5CFF] font-medium">ML Engineer at ALKF, Hong Kong</span>.
          </p>
          <p className="font-body text-lg text-[#8A8FA8] leading-relaxed mb-8">
            I build production-grade autonomous AI systems across the full stack — from LLM orchestration and vector databases to FastAPI backends, task queues, and embedded hardware when the problem demands it.
          </p>

          {/* Quick facts */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Location', value: 'Dindigul, Tamil Nadu' },
              { label: 'CGPA', value: '9.352 / 10' },
              { label: 'University', value: 'SRMIST Trichy' },
              { label: 'Grad Year', value: 'May 2027' },
              { label: 'GitHub', value: '29+ public repos' },
              { label: 'Status', value: '🟢 Open to opportunities' },
            ].map(f => (
              <div key={f.label} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="text-[10px] font-mono text-[#7C5CFF] uppercase tracking-widest mb-1">{f.label}</div>
                <div className="text-sm font-body text-white">{f.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Profile card + education */}
        <div className="flex flex-col gap-6">
          {/* Profile placeholder */}
          <GlassCard className="p-8 text-center" hover={false} glow>
            <div className="w-28 h-28 rounded-full mx-auto mb-4 bg-gradient-to-br from-[#7C5CFF] to-[#00D4FF] flex items-center justify-center text-4xl font-display font-bold text-white shadow-xl shadow-[#7C5CFF]/30">
              S
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-1">Sudharsan S</h3>
            <p className="font-mono text-xs text-[#7C5CFF] mb-3">Agentic AI Engineer · LLM Systems</p>
            <div className="flex items-center justify-center gap-1 text-xs text-[#8A8FA8]">
              <span>📍</span> {SITE.location}
            </div>
          </GlassCard>

          {/* Education */}
          <div className="flex flex-col gap-3">
            {EDUCATION.map((edu, i) => (
              <GlassCard key={i} className="p-5" hover={false}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#7C5CFF]/15 flex items-center justify-center text-lg flex-shrink-0">
                    🎓
                  </div>
                  <div>
                    <div className="font-display text-sm font-semibold text-white mb-0.5">{edu.degree}</div>
                    <div className="text-xs font-mono text-[#7C5CFF] mb-1">{edu.institution}</div>
                    <div className="text-xs text-[#8A8FA8]">{edu.period} · {edu.grade}</div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
