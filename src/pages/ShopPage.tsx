import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, products, type Category } from '../data/products'
import { ProductCard } from '../components/product/ProductCard'
import { Seo } from '../components/ui/Seo'

export default function ShopPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const category = (params.get('category') as Category | 'All' | null) ?? 'All'
  const [draft, setDraft] = useState(query)
  const [seenQuery, setSeenQuery] = useState(query)
  if (query !== seenQuery) {
    setSeenQuery(query)
    setDraft(query)
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }, [query, category])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <Seo title="Shop the collection — SNEAKR 3D" description="Browse running, lifestyle, basketball, and limited sneakers. Demo prices in INR." path="/shop" />
      <p className="text-xs uppercase tracking-[0.3em] text-ember">Collection</p>
      <h1 className="font-display text-6xl text-white sm:text-7xl">The floor</h1>
      <form
        className="mt-6 flex flex-col gap-3 sm:flex-row"
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          const next = new URLSearchParams(params)
          if (draft.trim()) next.set('q', draft.trim())
          else next.delete('q')
          setParams(next)
        }}
      >
        <label className="sr-only" htmlFor="shop-search">Search sneakers</label>
        <input
          id="shop-search"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Search by name, category, or detail"
          className="flex-1 rounded-full border border-white/15 bg-black/40 px-5 py-3 text-white outline-none"
        />
        <button type="submit" className="rounded-full bg-ember px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ink">
          Search
        </button>
      </form>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              const next = new URLSearchParams(params)
              if (item === 'All') next.delete('category')
              else next.set('category', item)
              setParams(next)
            }}
            className={`rounded-full border px-4 py-2 text-sm ${category === item || (item === 'All' && !params.get('category')) ? 'border-ember text-ember' : 'border-white/15 text-white'}`}
            aria-pressed={category === item || (item === 'All' && !params.get('category'))}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-mist">{filtered.length} pairs · demo prices in INR</p>
      {filtered.length === 0 ? (
        <p className="mt-10 text-mist">No pairs match that search. Try another name or clear the filters.</p>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
