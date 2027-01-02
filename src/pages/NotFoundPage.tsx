import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <Seo title="Page not found — SNEAKR 3D" description="That route is not part of the SNEAKR 3D studio." path="/404" />
      <p className="text-xs uppercase tracking-[0.3em] text-ember">404</p>
      <h1 className="font-display text-7xl text-white">Lost pair</h1>
      <p className="mt-4 text-mist">That page is not in the collection.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Button to="/">Home</Button>
        <Button to="/shop" variant="ghost">Shop</Button>
      </div>
    </div>
  )
}
