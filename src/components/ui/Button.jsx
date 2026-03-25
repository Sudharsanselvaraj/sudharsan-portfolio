import { cn } from '../../utils/cn'

export function Button({ children, variant = 'primary', href, className, ...props }) {
  const base = 'inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-medium text-sm transition-all duration-300 cursor-pointer select-none'
  const variants = {
    primary: 'bg-[#7C5CFF] text-white hover:bg-[#6B4EE8] hover:shadow-lg hover:shadow-[#7C5CFF]/30 hover:-translate-y-0.5',
    outline: 'border border-white/20 text-white hover:border-[#7C5CFF] hover:bg-[#7C5CFF]/10 hover:-translate-y-0.5',
    ghost: 'text-[#8A8FA8] hover:text-white hover:bg-white/5',
  }
  const cls = cn(base, variants[variant], className)
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
  return <button className={cls} {...props}>{children}</button>
}
