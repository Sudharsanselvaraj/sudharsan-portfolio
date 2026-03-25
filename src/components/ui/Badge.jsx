import { cn } from '../../utils/cn'

export function Badge({ children, color, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-medium border',
        className
      )}
      style={{
        backgroundColor: color ? `${color}18` : 'rgba(124,92,255,0.12)',
        borderColor: color ? `${color}40` : 'rgba(124,92,255,0.3)',
        color: color || '#7C5CFF',
      }}
    >
      {children}
    </span>
  )
}
