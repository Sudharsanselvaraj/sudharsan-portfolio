import { useEffect } from 'react'

export function useCursorGlow() {
  useEffect(() => {
    const glow = document.getElementById('cursor-glow')
    if (!glow) return
    const move = (e) => {
      glow.style.left = e.clientX + 'px'
      glow.style.top = e.clientY + 'px'
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])
}
