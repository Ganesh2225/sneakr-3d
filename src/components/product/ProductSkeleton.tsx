export function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-3xl border border-white/10 bg-white/5" aria-hidden="true">
      <div className="aspect-square bg-white/10" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-20 rounded bg-white/10" />
        <div className="h-6 w-40 rounded bg-white/10" />
        <div className="h-4 w-28 rounded bg-white/10" />
      </div>
    </div>
  )
}
