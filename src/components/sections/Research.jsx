import { SectionWrapper, SectionTitle } from '../layout/SectionWrapper'
import { GlassCard } from '../ui/GlassCard'
import { CERTIFICATIONS, RESEARCH } from '../../data/certifications'

export function Research() {
  return (
    <SectionWrapper id="research">
      <SectionTitle
        label="Research & Learning"
        title="Published research · Active certifications"
      />

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Research */}
        <div>
          <h3 className="font-display text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-1 h-6 rounded-full bg-[#7C5CFF] inline-block" />
            Publications
          </h3>
          {RESEARCH.map((r, i) => (
            <GlassCard key={i} className="p-6" hover={false} glow>
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl">📄</span>
                <div>
                  <div className="px-2 py-0.5 rounded-full bg-[#BA7517]/15 border border-[#BA7517]/30 text-[#BA7517] text-[10px] font-mono inline-block mb-2">
                    {r.type} · {r.year}
                  </div>
                  <h4 className="font-display text-base font-bold text-white leading-snug mb-2">
                    {r.title}
                  </h4>
                  <div className="text-xs text-[#8A8FA8] space-y-0.5">
                    <div><span className="text-[#7C5CFF]">Conference:</span> {r.conference}</div>
                    <div><span className="text-[#7C5CFF]">Venue:</span> {r.venue}</div>
                    <div><span className="text-[#7C5CFF]">Co-author:</span> {r.coAuthor}</div>
                    <div><span className="text-[#7C5CFF]">Field:</span> {r.field}</div>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Certifications */}
        <div>
          <h3 className="font-display text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-1 h-6 rounded-full bg-[#00D4FF] inline-block" />
            Certifications
          </h3>
          <div className="flex flex-col gap-3">
            {CERTIFICATIONS.map((cert, i) => (
              <GlassCard key={i} className="px-5 py-4" hover>
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono font-bold flex-shrink-0"
                    style={{ backgroundColor: cert.color + '20', color: cert.color }}
                  >
                    {cert.status === 'completed' ? '✓' : '~'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm font-medium text-white truncate">{cert.title}</div>
                    <div className="text-xs text-[#8A8FA8]">{cert.issuer} · {cert.date}</div>
                  </div>
                  <span
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full border flex-shrink-0"
                    style={{
                      backgroundColor: cert.status === 'completed' ? '#1D9E7520' : '#BA751720',
                      borderColor: cert.status === 'completed' ? '#1D9E7540' : '#BA751740',
                      color: cert.status === 'completed' ? '#1D9E75' : '#BA7517',
                    }}
                  >
                    {cert.status === 'completed' ? 'Completed' : 'In Progress'}
                  </span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
