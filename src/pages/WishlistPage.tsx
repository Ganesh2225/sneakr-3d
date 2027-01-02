import { products } from '../data/products'
import { useCommerce } from '../store/commerce'
import { ProductCard } from '../components/product/ProductCard'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'

export default function WishlistPage() {
  const wishlist = useCommerce((state) => state.wishlist)
  const saved = products.filter((product) => wishlist.includes(product.id))

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <Seo title="Wishlist — SNEAKR 3D" description="Saved sneakers, stored in this browser." path="/wishlist" />
      <h1 className="font-display text-6xl text-white">Wishlist</h1>
      {saved.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-white/10 p-8">
          <p className="text-mist">No saved pairs yet.</p>
          <div className="mt-4"><Button to="/shop">Browse the collection</Button></div>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
