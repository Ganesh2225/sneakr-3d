import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 px-4 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-5xl text-white">
            SNEAKR<span className="text-ember"> 3D</span>
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
            An immersive demo storefront. Prices are sample INR amounts. Checkout does not charge a card or place an order.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-mist">
            <li><Link className="hover:text-white" to="/shop">Collection</Link></li>
            <li><Link className="hover:text-white" to="/customize">Customization studio</Link></li>
            <li><Link className="hover:text-white" to="/cart">Cart</Link></li>
            <li><Link className="hover:text-white" to="/wishlist">Wishlist</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Studio</p>
          <ul className="mt-3 space-y-2 text-sm text-mist">
            <li><Link className="hover:text-white" to="/#story">Brand story</Link></li>
            <li><Link className="hover:text-white" to="/#contact">Contact</Link></li>
            <li><a className="hover:text-white" href="mailto:studio@sneakr.example">studio@sneakr.example</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs leading-relaxed text-white/50">
        <p>
          3D sneaker model created for this project. Draco decoder files ship from the Three.js distribution (MIT).
          Studio HDRI: Studio Small 09 by Sergej Majboroda, Poly Haven, CC0. No third-party sneaker scan is bundled.
        </p>
        <p className="mt-2">© 2027 SNEAKR 3D. Demo experience.</p>
      </div>
    </footer>
  )
}
