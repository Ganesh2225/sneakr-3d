import { Link } from 'react-router-dom'
import { formatINR } from '../lib/format'
import { useCommerce } from '../store/commerce'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'

export default function CartPage() {
  const cart = useCommerce((state) => state.cart)
  const setQuantity = useCommerce((state) => state.setQuantity)
  const removeFromCart = useCommerce((state) => state.removeFromCart)
  const total = cart.reduce((sum, line) => sum + line.price * line.quantity, 0)

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 lg:px-8">
      <Seo title="Cart — SNEAKR 3D" description="Review demo sneakers in your cart. Prices in INR." path="/cart" />
      <h1 className="font-display text-6xl text-white">Cart</h1>
      {cart.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-white/10 p-8">
          <p className="text-mist">Your cart is empty.</p>
          <div className="mt-4"><Button to="/shop">Explore collection</Button></div>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {cart.map((line) => (
            <article key={line.key} className="grid gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:grid-cols-[120px_1fr_auto]">
              <img src={line.image} alt={`${line.name} in the cart`} className="h-28 w-28 rounded-2xl object-contain bg-black/40" />
              <div>
                <h2 className="font-display text-3xl text-white">{line.name}</h2>
                <p className="text-sm text-mist">{line.colorway} · {line.size}</p>
                {line.custom ? (
                  <p className="mt-1 text-xs text-mist">
                    Upper {line.custom.upper}, sole {line.custom.sole}, laces {line.custom.laces}, {line.custom.material}
                  </p>
                ) : null}
                <p className="mt-2 text-white">{formatINR(line.price)} <span className="text-xs text-white/40">demo price</span></p>
                <p className="text-sm text-mist">Line total {formatINR(line.price * line.quantity)}</p>
              </div>
              <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                <div className="flex items-center rounded-full border border-white/15">
                  <button type="button" className="px-3 py-2 text-white" aria-label={`Decrease quantity of ${line.name}`} onClick={() => setQuantity(line.key, line.quantity - 1)}>−</button>
                  <span className="min-w-8 text-center text-white" aria-live="polite">{line.quantity}</span>
                  <button type="button" className="px-3 py-2 text-white" aria-label={`Increase quantity of ${line.name}`} onClick={() => setQuantity(line.key, line.quantity + 1)}>+</button>
                </div>
                <button type="button" className="text-sm text-ember hover:underline" onClick={() => removeFromCart(line.key)}>Remove</button>
              </div>
            </article>
          ))}
          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-white/10 p-6 sm:flex-row sm:items-center">
            <p className="text-xl text-white">Cart total {formatINR(total)}</p>
            <div className="flex gap-3">
              <Button to="/shop" variant="ghost">Keep shopping</Button>
              <Button to="/checkout">Checkout</Button>
            </div>
          </div>
          <p className="text-xs text-white/40">Demo cart stored in this browser. <Link to="/wishlist" className="text-ember">View wishlist</Link></p>
        </div>
      )}
    </div>
  )
}
