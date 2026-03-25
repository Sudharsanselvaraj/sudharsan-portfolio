import { useInView } from '../../hooks/useInView'
import { cn } from '../../utils/cn'

export function SectionWrapper({ children, id, className }) {
  const [ref, inView] = useInView()
  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        'py-24 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto transition-all duration-700',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
        className
      )}
    >
      {children}
    </section>
  )
}

export function SectionTitle({ label, title, subtitle }) {
  return (
    <div className="mb-16 text-center">
      {label && (
        <span className="inline-block font-mono text-xs tracking-widest text-[#7C5CFF] uppercase mb-4 px-3 py-1 rounded-full border border-[#7C5CFF]/30 bg-[#7C5CFF]/10">
          {label}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
        {title}
      </h2>
      {subtitle && <p className="text-[#8A8FA8] font-body text-lg max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  )
}
