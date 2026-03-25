import { cn } from '../../utils/cn'

export function GlassCard({ children, className, hover = true, glow = false, ...props }) {
  return (
    <div
      className={cn(
        'relative rounded-2xl border transition-all duration-300',
        'bg-white/[0.04] backdrop-blur-sm border-white/[0.08]',
        hover && 'hover:border-[#7C5CFF]/50 hover:bg-white/[0.07] hover:scale-[1.02] hover:shadow-lg hover:shadow-[#7C5CFF]/10',
        glow && 'shadow-[0_0_30px_rgba(124,92,255,0.15)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
