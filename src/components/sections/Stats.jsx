import { useEffect, useRef, useState } from 'react'
import { STATS } from '../../data/achievements'
import { useInView } from '../../hooks/useInView'

function CountUp({ target, prefix = '', suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView()
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const num = parseFloat(target.toString().replace(/,/g, ''))
    const isDecimal = target.toString().includes('.')
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const val = num * eased
      setCount(isDecimal ? val.toFixed(3) : Math.floor(val).toLocaleString())
      if (progress < 1) requestAnimationFrame(tick)
    }
    tick()
  }, [inView])

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section className="py-16 px-4 border-y border-white/[0.06] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#7C5CFF]/5 via-transparent to-[#00D4FF]/5 pointer-events-none" />
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
        {STATS.map((stat, i) => (
          <div key={i} className="text-center">
            <div className="font-display text-3xl md:text-4xl font-bold text-white mb-1">
              <CountUp target={stat.value} prefix={stat.prefix || ''} suffix={stat.suffix || ''} />
            </div>
            <div className="font-mono text-xs text-[#8A8FA8] uppercase tracking-wider">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
