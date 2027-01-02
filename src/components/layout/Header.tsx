import { useState, type FormEvent } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useCommerce } from '../../store/commerce'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/customize', label: 'Studio' },
  { to: '/wishlist', label: 'Wishlist' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const pathKey = `${location.pathname}${location.search}`
  const [seenPath, setSeenPath] = useState(pathKey)
  const cartCount = useCommerce((state) => state.cart.reduce((sum, line) => sum + line.quantity, 0))
  const wishCount = useCommerce((state) => state.wishlist.length)

  if (pathKey !== seenPath) {
    setSeenPath(pathKey)
    setOpen(false)
  }

  const submitSearch = (event: FormEvent) => {
    event.preventDefault()
    const q = query.trim()
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="glass mx-auto flex max-w-7xl items-center gap-3 rounded-full px-4 py-3">
        <Link to="/" className="font-display text-3xl tracking-wide text-white" aria-label="SNEAKR 3D home">
          SNEAKR<span className="text-ember"> 3D</span>
        </Link>
        <nav className="ml-4 hidden items-center gap-5 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm tracking-wide transition ${isActive ? 'text-ember' : 'text-white/80 hover:text-white'}`
              }
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <form onSubmit={submitSearch} className="ml-auto hidden items-center md:flex" role="search">
          <label className="sr-only" htmlFor="site-search">
            Search sneakers
          </label>
          <div className="flex items-center rounded-full border border-white/10 bg-black/30 px-3">
            <Search size={16} className="text-mist" aria-hidden="true" />
            <input
              id="site-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
              className="w-36 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-white/40 lg:w-48"
            />
          </div>
        </form>
        <Link to="/wishlist" className="relative rounded-full p-2 text-white hover:text-ember" aria-label={`Wishlist, ${wishCount} saved`}>
          <Heart size={20} />
          {wishCount > 0 ? (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ember px-1 text-[10px] font-bold text-ink">
              {wishCount}
            </span>
          ) : null}
        </Link>
        <Link to="/cart" className="relative rounded-full p-2 text-white hover:text-ember" aria-label={`Cart, ${cartCount} items`}>
          <ShoppingBag size={20} />
          {cartCount > 0 ? (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ember px-1 text-[10px] font-bold text-ink">
              {cartCount}
            </span>
          ) : null}
        </Link>
        <button
          type="button"
          className="rounded-full p-2 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open ? (
        <div id="mobile-nav" className="glass mx-auto mt-2 max-w-7xl rounded-3xl p-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-white hover:bg-white/5"
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink to="/cart" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-white hover:bg-white/5">
              Cart
            </NavLink>
            <NavLink to="/checkout" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-white hover:bg-white/5">
              Checkout
            </NavLink>
          </nav>
          <form onSubmit={submitSearch} className="mt-3 md:hidden" role="search">
            <label className="sr-only" htmlFor="mobile-search">
              Search sneakers
            </label>
            <input
              id="mobile-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the collection"
              className="w-full rounded-full border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none"
            />
          </form>
        </div>
      ) : null}
    </header>
  )
}
