import { SectionWrapper, SectionTitle } from '../layout/SectionWrapper'
import { GlassCard } from '../ui/GlassCard'
import { Badge } from '../ui/Badge'
import { EXPERIENCE } from '../../data/experience'

export function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionTitle
        label="Experience"
        title="Where I've shipped real work"
        subtitle="4 internships across India, Hong Kong, and San Francisco"
      />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#7C5CFF] via-[#7C5CFF]/30 to-transparent hidden md:block" />

        <div className="flex flex-col gap-8">
          {EXPERIENCE.map((exp, i) => (
            <div key={exp.id} className="relative md:pl-20">
              {/* Timeline dot */}
              <div
                className="absolute left-4 md:left-5 top-6 w-5 h-5 rounded-full border-2 border-[#7C5CFF] hidden md:flex items-center justify-center"
                style={{ backgroundColor: exp.color + '22', borderColor: exp.color }}
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: exp.color }} />
              </div>

              <GlassCard className="p-6 md:p-8" hover>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-display text-xl font-bold text-white">{exp.role}</h3>
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded-full bg-green-500/15 border border-green-500/30 text-green-400 text-xs font-mono">
                          ● Current
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-semibold" style={{ color: exp.color }}>{exp.company}</span>
                      <span className="text-[#8A8FA8]">·</span>
                      <span className="text-[#8A8FA8]">{exp.location}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-2">
                    <span className="font-mono text-xs text-[#8A8FA8] whitespace-nowrap">{exp.period}</span>
                    <Badge color={exp.color}>{exp.type}</Badge>
                  </div>
                </div>

                <p className="font-body text-[#8A8FA8] text-sm leading-relaxed mb-4">{exp.description}</p>

                <ul className="flex flex-col gap-1.5 mb-5">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-[#8A8FA8]">
                      <span style={{ color: exp.color }} className="mt-0.5 flex-shrink-0">→</span>
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.stack.map(s => (
                    <span key={s} className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-[#8A8FA8]">
                      {s}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
