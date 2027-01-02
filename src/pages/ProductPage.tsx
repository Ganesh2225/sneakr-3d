import { lazy, Suspense, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, Minus, Plus, RotateCcw } from 'lucide-react'
import { getProduct, SIZES } from '../data/products'
import { formatINR } from '../lib/format'
import { useCommerce } from '../store/commerce'
import { useIsMobile } from '../hooks/useIsMobile'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'
import { FallbackImage } from '../components/three/FallbackImage'
import { HotspotCallout } from '../components/three/HotspotCallout'
import { LazyCanvas } from '../components/three/LazyCanvas'
import NotFoundPage from './NotFoundPage'

const ViewerScene = lazy(() => import('../components/three/ViewerScene'))

export default function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  const mobile = useIsMobile()
  const fitZoom = mobile ? 3.45 : 2.6
  const [colorId, setColorId] = useState(product?.colors[0]?.id ?? '')
  const [size, setSize] = useState('UK 8')
  const [zoom, setZoom] = useState(fitZoom)
  const [resetToken, setResetToken] = useState(0)
  const [hotspotId, setHotspotId] = useState<string | null>(null)
  const [seenSlug, setSeenSlug] = useState(slug)
  const addToCart = useCommerce((state) => state.addToCart)
  const toggleWishlist = useCommerce((state) => state.toggleWishlist)
  const wished = useCommerce((state) => (product ? state.wishlist.includes(product.id) : false))

  const color = useMemo(
    () => product?.colors.find((item) => item.id === colorId) ?? product?.colors[0],
    [product, colorId],
  )

  if (slug !== seenSlug) {
    setSeenSlug(slug)
    setColorId(product?.colors[0]?.id ?? '')
    setSize('UK 8')
    setZoom(fitZoom)
    setResetToken((value) => value + 1)
    setHotspotId(null)
  }

  if (!product || !color) return <NotFoundPage />

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `https://sneakr-3d.vercel.app${product.image}`,
    brand: { '@type': 'Brand', name: 'SNEAKR 3D' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: 'https://schema.org/InStock',
      url: `https://sneakr-3d.vercel.app/shop/${product.slug}`,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-2 lg:px-8">
      <Seo title={`${product.name} — SNEAKR 3D`} description={product.description} path={`/shop/${product.slug}`} jsonLd={jsonLd} />
      <div>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/30">
          <LazyCanvas
            className="h-[420px] w-full sm:h-[560px]"
            dprMax={mobile ? 1.25 : 1.6}
            camera={{ position: [0, 0.2, fitZoom], fov: 35 }}
            fallback={<FallbackImage src={product.image} alt={`${product.name} product view`} className="h-[420px] w-full object-contain p-6 sm:h-[560px]" />}
          >
            <Suspense fallback={null}>
              <ViewerScene
                upper={color.upper}
                sole={color.sole}
                laces={color.laces}
                accent={color.accent}
                material={product.material}
                zoom={zoom}
                resetToken={resetToken}
                activeHotspot={hotspotId}
                onHotspotChange={setHotspotId}
              />
            </Suspense>
          </LazyCanvas>
          {hotspotId ? <HotspotCallout id={hotspotId} onClose={() => setHotspotId(null)} /> : null}
          <div className="absolute bottom-4 left-4 z-30 flex gap-2">
            <button type="button" className="rounded-full border border-white/20 bg-black/60 p-2 text-white" aria-label="Zoom in" onClick={() => setZoom((value) => Math.max(1.7, value - 0.3))}>
              <Plus size={16} />
            </button>
            <button type="button" className="rounded-full border border-white/20 bg-black/60 p-2 text-white" aria-label="Zoom out" onClick={() => setZoom((value) => Math.min(4, value + 0.3))}>
              <Minus size={16} />
            </button>
            <button
              type="button"
              className="rounded-full border border-white/20 bg-black/60 p-2 text-white"
              aria-label="Reset view"
              onClick={() => {
                setZoom(fitZoom)
                setResetToken((value) => value + 1)
              }}
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
        <p className="mt-3 text-xs text-mist">Drag to rotate. Scroll or pinch to zoom. Tap a hotspot for construction notes.</p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-ember">{product.category}</p>
        <h1 className="font-display text-6xl text-white sm:text-7xl">{product.name}</h1>
        <p className="mt-3 text-2xl text-white">
          {formatINR(product.price)} <span className="text-sm text-white/40">demo price</span>
        </p>
        <p className="mt-2 text-sm text-mist">
          {product.rating.toFixed(1)} · {product.reviewCount} reviews
        </p>
        <p className="mt-5 leading-relaxed text-mist">{product.description}</p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-mist">
          {product.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <fieldset className="mt-6">
          <legend className="text-xs uppercase tracking-wider text-mist">Colorway</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.colors.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setColorId(item.id)}
                aria-pressed={color.id === item.id}
                className={`rounded-full border px-3 py-1 text-sm ${color.id === item.id ? 'border-ember text-ember' : 'border-white/15 text-white'}`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="mt-5 block text-xs uppercase tracking-wider text-mist" htmlFor="product-size">Size</label>
        <select id="product-size" value={size} onChange={(event) => setSize(event.target.value)} className="mt-2 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-white">
          {SIZES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            type="button"
            onClick={() =>
              addToCart({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.image,
                size,
                colorway: color.name,
              })
            }
          >
            Add to cart
          </Button>
          <Button type="button" variant="ghost" onClick={() => toggleWishlist(product.id)}>
            <Heart size={16} fill={wished ? 'currentColor' : 'none'} />
            {wished ? 'Saved' : 'Wishlist'}
          </Button>
          <Button to="/customize" variant="light">Customize</Button>
        </div>
        <p className="mt-6 text-sm">
          <Link to="/shop" className="text-ember hover:underline">Back to the collection</Link>
        </p>
      </div>
    </div>
  )
}
