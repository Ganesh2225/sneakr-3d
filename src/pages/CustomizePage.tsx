import { lazy, Suspense, useState } from 'react'
import type { MaterialLook } from '../data/products'
import { SIZES } from '../data/products'
import { formatINR } from '../lib/format'
import { useCommerce } from '../store/commerce'
import { useIsMobile } from '../hooks/useIsMobile'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'
import { FallbackImage } from '../components/three/FallbackImage'
import { LazyCanvas } from '../components/three/LazyCanvas'

const StudioScene = lazy(() => import('../components/three/StudioScene'))

const materials: MaterialLook[] = ['leather', 'knit', 'suede', 'glossy']
const CUSTOM_PRICE = 15999

export default function CustomizePage() {
  const mobile = useIsMobile()
  const addToCart = useCommerce((state) => state.addToCart)
  const [upper, setUpper] = useState('#141416')
  const [sole, setSole] = useState('#eceae6')
  const [laces, setLaces] = useState('#ff5a1f')
  const [material, setMaterial] = useState<MaterialLook>('leather')
  const [size, setSize] = useState('UK 8')
  const [added, setAdded] = useState(false)

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-2 lg:px-8">
      <Seo title="Customization studio — SNEAKR 3D" description="Recolor the upper, sole, and laces, then choose a material look. Demo studio." path="/customize" />
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/30">
        <LazyCanvas
          className="h-[420px] w-full sm:h-[560px]"
          dprMax={mobile ? 1.25 : 1.6}
          camera={{ position: [0, 0.2, mobile ? 3.45 : 2.6], fov: 35 }}
          fallback={<FallbackImage src="/images/fallback-sneaker.webp" alt="Custom sneaker preview" className="h-[420px] w-full object-contain" />}
        >
          <Suspense fallback={null}>
            <StudioScene upper={upper} sole={sole} laces={laces} accent={laces} material={material} />
          </Suspense>
        </LazyCanvas>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-ember">Studio</p>
        <h1 className="font-display text-6xl text-white">Build a pair</h1>
        <p className="mt-3 text-mist">The preview updates as you change color and material. This is a demo build, priced at {formatINR(CUSTOM_PRICE)}.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <ColorField id="upper-color" label="Upper" value={upper} onChange={setUpper} />
          <ColorField id="sole-color" label="Sole" value={sole} onChange={setSole} />
          <ColorField id="lace-color" label="Laces" value={laces} onChange={setLaces} />
        </div>
        <fieldset className="mt-6">
          <legend className="text-xs uppercase tracking-wider text-mist">Material appearance</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {materials.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setMaterial(item)}
                aria-pressed={material === item}
                className={`rounded-full border px-4 py-2 text-sm capitalize ${material === item ? 'border-ember text-ember' : 'border-white/15 text-white'}`}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="mt-5 block text-xs uppercase tracking-wider text-mist" htmlFor="custom-size">Size</label>
        <select id="custom-size" value={size} onChange={(event) => setSize(event.target.value)} className="mt-2 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-white">
          {SIZES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <div className="mt-6">
          <Button
            type="button"
            onClick={() => {
              addToCart({
                productId: 'custom-build',
                slug: 'customize',
                name: 'Custom SNEAKR build',
                price: CUSTOM_PRICE,
                image: '/images/fallback-sneaker.webp',
                size,
                colorway: `${material} custom`,
                custom: { upper, sole, laces, accent: laces, material },
              })
              setAdded(true)
            }}
          >
            Add custom build to cart
          </Button>
        </div>
        {added ? <p className="mt-3 text-sm text-ember" role="status">Custom build added to the cart.</p> : null}
      </div>
    </div>
  )
}

function ColorField({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist" htmlFor={id}>
      {label}
      <input id={id} type="color" value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 h-12 w-full cursor-pointer rounded-lg bg-transparent" />
    </label>
  )
}
