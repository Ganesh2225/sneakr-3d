import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../../data/products'
import { SIZES } from '../../data/products'
import { formatINR } from '../../lib/format'
import { useCommerce } from '../../store/commerce'
import { useIsMobile } from '../../hooks/useIsMobile'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'
import { FallbackImage } from '../three/FallbackImage'
import { HotspotCallout } from '../three/HotspotCallout'
import { LazyCanvas } from '../three/LazyCanvas'

const ViewerScene = lazy(() => import('../three/ViewerScene'))

type QuickViewProps = {
  product: Product
  open: boolean
  onClose: () => void
  embedded3d?: boolean
}

export function QuickView({ product, open, onClose, embedded3d = false }: QuickViewProps) {
  const [colorId, setColorId] = useState(product.colors[0].id)
  const [size, setSize] = useState('UK 8')
  const [hotspotId, setHotspotId] = useState<string | null>(null)
  const color = product.colors.find((item) => item.id === colorId) ?? product.colors[0]
  const addToCart = useCommerce((state) => state.addToCart)
  const mobile = useIsMobile()

  const body = (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="relative min-h-64 overflow-hidden rounded-2xl bg-black/40">
        {embedded3d ? (
          <>
            <LazyCanvas
              className="h-72 w-full md:h-80"
              dprMax={mobile ? 1.25 : 1.5}
              camera={{ position: [0, 0.2, mobile ? 3.45 : 2.6], fov: 35 }}
              fallback={<FallbackImage src={product.image} alt={`${product.name} preview`} className="h-72 w-full object-contain p-4" />}
            >
              <Suspense fallback={null}>
                <ViewerScene
                  upper={color.upper}
                  sole={color.sole}
                  laces={color.laces}
                  accent={color.accent}
                  material={product.material}
                  zoom={mobile ? 3.45 : 2.6}
                  resetToken={0}
                  activeHotspot={hotspotId}
                  onHotspotChange={setHotspotId}
                />
              </Suspense>
            </LazyCanvas>
            {hotspotId ? <HotspotCallout id={hotspotId} className="bottom-3" onClose={() => setHotspotId(null)} /> : null}
          </>
        ) : (
          <FallbackImage src={product.image} alt={`${product.name} in ${color.name}`} className="h-72 w-full object-contain p-4" />
        )}
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-ember">{product.category}</p>
        <p className="mt-2 text-sm leading-relaxed text-mist">{product.description}</p>
        <p className="mt-4 text-lg text-white">
          {formatINR(product.price)} <span className="text-sm text-white/40">demo price</span>
        </p>
        <p className="mt-1 text-sm text-mist">
          {product.rating.toFixed(1)} from {product.reviewCount} reviews
        </p>
        <fieldset className="mt-4">
          <legend className="text-xs uppercase tracking-wider text-mist">Colorway</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.colors.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setColorId(item.id)}
                className={`rounded-full border px-3 py-1 text-xs ${colorId === item.id ? 'border-ember text-ember' : 'border-white/15 text-white'}`}
                aria-pressed={colorId === item.id}
              >
                {item.name}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="mt-4 block text-xs uppercase tracking-wider text-mist" htmlFor={`size-${product.id}-${embedded3d ? '3d' : 'qv'}`}>
          Size
        </label>
        <select
          id={`size-${product.id}-${embedded3d ? '3d' : 'qv'}`}
          value={size}
          onChange={(event) => setSize(event.target.value)}
          className="mt-2 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-white"
        >
          {SIZES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            type="button"
            onClick={() => {
              addToCart({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.image,
                size,
                colorway: color.name,
              })
              onClose()
            }}
          >
            Add to cart
          </Button>
          <Button to={`/shop/${product.slug}`} variant="ghost" onClick={onClose}>
            Full details
          </Button>
        </div>
        <Link to="/customize" className="mt-4 inline-block text-sm text-ember hover:underline" onClick={onClose}>
          Open the customization studio
        </Link>
      </div>
    </div>
  )

  if (embedded3d) return open ? body : null

  return (
    <Modal open={open} title={product.name} onClose={onClose}>
      {body}
    </Modal>
  )
}
