import { hotspots } from '../../data/content'

type HotspotCalloutProps = {
  id: string
  onClose: () => void
  className?: string
}

export function HotspotCallout({ id, onClose, className = 'bottom-16' }: HotspotCalloutProps) {
  const spot = hotspots.find((item) => item.id === id)
  if (!spot) return null

  return (
    <div
      className={`absolute inset-x-3 z-20 rounded-2xl border border-white/15 bg-[#0c0c0c] p-3 text-left shadow-xl ${className}`}
      role="status"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ember">{spot.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-mist">{spot.body}</p>
        </div>
        <button
          type="button"
          className="rounded-full border border-white/15 px-2 py-1 text-xs text-white hover:border-ember hover:text-ember"
          aria-label="Close details"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  )
}
