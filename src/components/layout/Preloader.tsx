import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function Preloader() {
  const reduced = usePrefersReducedMotion()
  const [dismissed, setDismissed] = useState(false)
  const [progress, setProgress] = useState(8)

  useEffect(() => {
    if (reduced) return
    const tick = window.setInterval(() => {
      setProgress((value) => Math.min(100, value + 14))
    }, 90)
    const done = window.setTimeout(() => setDismissed(true), 900)
    return () => {
      window.clearInterval(tick)
      window.clearTimeout(done)
    }
  }, [reduced])

  if (reduced || dismissed) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] flex flex-col items-center justify-center bg-ink" role="status" aria-live="polite">
      <p className="font-display text-6xl text-white sm:text-8xl">
        SNEAKR<span className="text-ember"> 3D</span>
      </p>
      <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-white/10">
        <div className="h-full bg-ember transition-all" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-3 text-xs uppercase tracking-[0.3em] text-mist">Loading the studio</p>
    </div>
  )
}
