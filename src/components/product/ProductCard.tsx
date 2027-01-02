import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Box, Eye, Heart, ShoppingBag } from 'lucide-react'
import type { Product } from '../../data/products'
import { formatINR } from '../../lib/format'
import { useCommerce } from '../../store/commerce'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'
import { QuickView } from './QuickView'

export function ProductCard({ product }: { product: Product }) {
  const [quick, setQuick] = useState(false)
  const [preview, setPreview] = useState(false)
  const addToCart = useCommerce((state) => state.addToCart)
  const toggleWishlist = useCommerce((state) => state.toggleWishlist)
  const wished = useCommerce((state) => state.wishlist.includes(product.id))
  const color = product.colors[0]

  return (
    <article className="group overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#121212] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
      <div className="relative aspect-square overflow-hidden bg-[#0d0d0d]">
        <Link to={`/shop/${product.slug}`} aria-label={`View ${product.name}`}>
          <img
            src={product.image}
            alt={`${product.name} sneaker in the ${color.name} colorway`}
            className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
            width={800}
            height={800}
          />
        </Link>
        {product.badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-ember px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
            {product.badge}
          </span>
        ) : null}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/50 p-2 text-white hover:text-ember"
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        >
          <Heart size={16} fill={wished ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-mist">
          <span>{product.category}</span>
          <span>
            {product.rating.toFixed(1)} · {product.reviewCount} reviews
          </span>
        </div>
        <h3 className="font-display text-3xl text-white">
          <Link to={`/shop/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="text-sm text-mist">
          {formatINR(product.price)} <span className="text-white/40">demo price</span>
        </p>
        <div className="flex gap-2" aria-label="Available colors">
          {product.colors.map((item) => (
            <span
              key={item.id}
              title={item.name}
              className="h-4 w-4 rounded-full border border-white/30"
              style={{ background: item.upper }}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          <Button
            type="button"
            className="px-4 py-2 text-[11px]"
            onClick={() =>
              addToCart({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.image,
                size: 'UK 8',
                colorway: color.name,
              })
            }
          >
            <ShoppingBag size={14} /> Add to cart
          </Button>
          <button
            type="button"
            onClick={() => setQuick(true)}
            className="rounded-full border border-white/15 p-2 text-white hover:border-ember hover:text-ember"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye size={16} />
          </button>
          <button
            type="button"
            onClick={() => setPreview(true)}
            className="rounded-full border border-white/15 p-2 text-white hover:border-ember hover:text-ember"
            aria-label={`3D preview ${product.name}`}
          >
            <Box size={16} />
          </button>
        </div>
      </div>
      <QuickView product={product} open={quick} onClose={() => setQuick(false)} />
      <Modal open={preview} title={`${product.name} 3D`} onClose={() => setPreview(false)}>
        <QuickView product={product} open={preview} onClose={() => setPreview(false)} embedded3d />
      </Modal>
    </article>
  )
}
