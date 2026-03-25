import { useScrollProgress } from '../../hooks/useScrollProgress'

export function ScrollProgressBar() {
  const progress = useScrollProgress()
  return (
    <div className="fixed top-0 left-0 right-0 h-0.5 z-[100] bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-[#7C5CFF] to-[#00D4FF] transition-none"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  )
}
