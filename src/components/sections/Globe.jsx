import { useEffect, useRef } from 'react'
import { SectionWrapper, SectionTitle } from '../layout/SectionWrapper'
import { GlassCard } from '../ui/GlassCard'

const PINS = [
  { lat: 10.3673, lng: 77.9803, label: 'Dindigul, India', sub: 'Home base', color: '#7C5CFF' },
  { lat: 22.3193, lng: 114.1694, label: 'Hong Kong', sub: 'ALKF · ML Intern', color: '#00D4FF' },
  { lat: 37.7749, lng: -122.4194, label: 'San Francisco', sub: 'Persist Ventures', color: '#FF6B6B' },
  { lat: 10.7905, lng: 78.7047, label: 'NIT Trichy', sub: 'Quantum Intern', color: '#1D9E75' },
]

function toXYZ(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  return {
    x: -(radius * Math.sin(phi) * Math.cos(theta)),
    y: radius * Math.cos(phi),
    z: radius * Math.sin(phi) * Math.sin(theta),
  }
}

export function Globe() {
  const canvasRef = useRef(null)
  const rotRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    const size = Math.min(canvas.parentElement.clientWidth, 500)
    canvas.width = size
    canvas.height = size
    const cx = size / 2, cy = size / 2
    const R = size * 0.38

    // Generate globe dots
    const dots = []
    for (let lat = -90; lat <= 90; lat += 6) {
      for (let lng = -180; lng < 180; lng += 6) {
        dots.push({ lat, lng })
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, size, size)
      rotRef.current += 0.003

      // Draw dots
      dots.forEach(({ lat, lng }) => {
        const adjLng = lng + rotRef.current * (180 / Math.PI)
        const pos = toXYZ(lat, adjLng, R)
        if (pos.z > 0) {
          const sx = cx + pos.x
          const sy = cy - pos.y
          const alpha = Math.min(1, pos.z / R) * 0.35
          ctx.beginPath()
          ctx.arc(sx, sy, 1.2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(124, 92, 255, ${alpha})`
          ctx.fill()
        }
      })

      // Draw pins
      PINS.forEach(pin => {
        const adjLng = pin.lng + rotRef.current * (180 / Math.PI)
        const pos = toXYZ(pin.lat, adjLng, R)
        if (pos.z > 10) {
          const sx = cx + pos.x
          const sy = cy - pos.y
          // Glow ring
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, 14)
          grad.addColorStop(0, pin.color + '60')
          grad.addColorStop(1, 'transparent')
          ctx.beginPath()
          ctx.arc(sx, sy, 14, 0, Math.PI * 2)
          ctx.fillStyle = grad
          ctx.fill()
          // Dot
          ctx.beginPath()
          ctx.arc(sx, sy, 4, 0, Math.PI * 2)
          ctx.fillStyle = pin.color
          ctx.shadowColor = pin.color
          ctx.shadowBlur = 8
          ctx.fill()
          ctx.shadowBlur = 0
        }
      })

      // Outer ring
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(124,92,255,0.15)'
      ctx.lineWidth = 1
      ctx.stroke()

      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <SectionWrapper id="globe">
      <SectionTitle
        label="Global Reach"
        title="Building across time zones"
        subtitle="Remote-first. India-based. Globally connected."
      />

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Globe canvas */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-[#7C5CFF]/10 blur-3xl scale-75" />
            <canvas ref={canvasRef} className="relative z-10" style={{ maxWidth: '100%' }} />
          </div>
        </div>

        {/* Pin list */}
        <div className="flex flex-col gap-4">
          {PINS.map((pin, i) => (
            <GlassCard key={i} className="p-5" hover>
              <div className="flex items-center gap-4">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0 shadow-lg"
                  style={{ backgroundColor: pin.color, boxShadow: `0 0 12px ${pin.color}` }}
                />
                <div>
                  <div className="font-display text-base font-semibold text-white">{pin.label}</div>
                  <div className="font-mono text-xs" style={{ color: pin.color }}>{pin.sub}</div>
                </div>
              </div>
            </GlassCard>
          ))}

          <div className="mt-4 p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
            <p className="font-mono text-xs text-[#8A8FA8] leading-relaxed">
              <span className="text-[#7C5CFF]">$ </span>
              Available for remote roles globally. Open to relocation across India.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
