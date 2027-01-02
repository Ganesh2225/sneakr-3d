import { useState, type FormEvent } from 'react'
import { formatINR } from '../lib/format'
import { useCommerce } from '../store/commerce'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'

type FormState = {
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pin: string
}

const empty: FormState = { name: '', email: '', phone: '', address: '', city: '', state: '', pin: '' }

export default function CheckoutPage() {
  const cart = useCommerce((state) => state.cart)
  const total = cart.reduce((sum, line) => sum + line.price * line.quantity, 0)
  const [form, setForm] = useState<FormState>(empty)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [reviewed, setReviewed] = useState(false)

  const validate = () => {
    const next: Partial<FormState> = {}
    if (form.name.trim().length < 2) next.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (!/^[6-9]\d{9}$/.test(form.phone)) next.phone = 'Enter a 10-digit Indian mobile number.'
    if (form.address.trim().length < 8) next.address = 'Enter a street address.'
    if (form.city.trim().length < 2) next.city = 'Enter a city.'
    if (form.state.trim().length < 2) next.state = 'Enter a state.'
    if (!/^\d{6}$/.test(form.pin)) next.pin = 'Enter a 6-digit PIN code.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (cart.length === 0) return
    if (validate()) setReviewed(true)
  }

  const field = (key: keyof FormState, label: string, type = 'text') => (
    <div>
      <label className="text-sm text-mist" htmlFor={key}>{label}</label>
      <input
        id={key}
        type={type}
        value={form[key]}
        onChange={(event) => setForm({ ...form, [key]: event.target.value })}
        className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white"
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
      />
      {errors[key] ? <p id={`${key}-error`} className="mt-1 text-xs text-ember">{errors[key]}</p> : null}
    </div>
  )

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
      <Seo title="Checkout — SNEAKR 3D" description="Demo checkout. No payment is processed and no order is placed." path="/checkout" />
      <div>
        <h1 className="font-display text-6xl text-white">Checkout</h1>
        <p className="mt-2 text-mist">Shipping and contact details are validated here. Payment is not available.</p>
        {cart.length === 0 ? (
          <div className="mt-6"><Button to="/shop">Add a pair first</Button></div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 grid gap-4" noValidate>
            {field('name', 'Full name')}
            {field('email', 'Email', 'email')}
            {field('phone', 'Mobile')}
            {field('address', 'Address')}
            <div className="grid gap-4 sm:grid-cols-3">
              {field('city', 'City')}
              {field('state', 'State')}
              {field('pin', 'PIN code')}
            </div>
            <Button type="submit">Review demo order</Button>
          </form>
        )}
        {reviewed ? (
          <div className="mt-6 rounded-3xl border border-ember/40 bg-ember/10 p-5" role="status">
            <h2 className="font-display text-3xl text-white">This is a demo</h2>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              No payment was processed and no order was placed. SNEAKR 3D has no payment backend, so this step stops here. Your cart is unchanged.
            </p>
          </div>
        ) : null}
      </div>
      <aside className="h-fit rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="font-display text-3xl text-white">Order summary</h2>
        <ul className="mt-4 space-y-3">
          {cart.map((line) => (
            <li key={line.key} className="flex justify-between gap-3 text-sm text-mist">
              <span>{line.name} × {line.quantity}</span>
              <span className="text-white">{formatINR(line.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-white/10 pt-4 text-lg text-white">Total {formatINR(total)}</p>
        <p className="mt-2 text-xs text-white/40">Demo prices in INR. Shipping is not calculated.</p>
      </aside>
    </div>
  )
}
