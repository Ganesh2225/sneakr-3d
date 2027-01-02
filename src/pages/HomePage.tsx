import { useState, type FormEvent } from 'react'
import { products } from '../data/products'
import { testimonials } from '../data/content'
import { Hero } from '../components/home/Hero'
import { ProductCard } from '../components/product/ProductCard'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'

export default function HomePage() {
  const best = products.filter((product) => product.featured)
  const fresh = products.filter((product) => product.isNew)
  const exclusive = products.filter((product) => product.exclusive)
  const [email, setEmail] = useState('')
  const [newsNote, setNewsNote] = useState('')
  const [contact, setContact] = useState({ name: '', email: '', message: '' })
  const [contactNote, setContactNote] = useState('')

  const onNewsletter = (event: FormEvent) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsNote('Enter a valid email address.')
      return
    }
    setNewsNote('Demo only: this address was not subscribed or stored on a server.')
  }

  const onContact = (event: FormEvent) => {
    event.preventDefault()
    if (contact.name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email) || contact.message.trim().length < 10) {
      setContactNote('Add your name, a valid email, and a message of at least 10 characters.')
      return
    }
    setContactNote('Demo only: the message was not sent. You can email studio@sneakr.example instead.')
  }

  return (
    <>
      <Seo
        title="SNEAKR 3D — Step into the future"
        description="Immersive 3D sneaker shopping with live colorways, a customization studio, and a demo checkout."
        path="/"
      />
      <Hero />

      <section id="collection" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-ember">Best sellers</p>
            <h2 className="font-display text-5xl text-white sm:text-6xl">Worn on repeat</h2>
          </div>
          <Button to="/shop" variant="ghost">View all</Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {best.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-ember">New arrivals</p>
        <h2 className="font-display text-5xl text-white sm:text-6xl">Just landed</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {fresh.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-ember">Exclusive collections</p>
        <h2 className="font-display text-5xl text-white sm:text-6xl">Short runs</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {exclusive.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          <aside className="rounded-[1.6rem] border border-ember/30 bg-gradient-to-br from-ember/20 to-transparent p-8">
            <p className="font-display text-5xl text-white">Apex drop</p>
            <p className="mt-4 text-mist">
              Limited colorways are demo exclusives. Open the studio to build a one-off upper, sole, and lace combination, then add that build to the cart.
            </p>
            <div className="mt-6">
              <Button to="/customize">Enter the studio</Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-ember">Customer notes</p>
        <h2 className="font-display text-5xl text-white sm:text-6xl">From the fitting room</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-sm leading-relaxed text-mist">“{item.quote}”</p>
              <footer className="mt-4 text-sm text-white">
                {item.name} · {item.city}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section id="story" className="mx-auto grid max-w-7xl scroll-mt-28 gap-8 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-ember">Brand story</p>
          <h2 className="font-display text-5xl text-white sm:text-6xl">Made to be turned in the hand</h2>
        </div>
        <div className="space-y-4 text-mist">
          <p>
            SNEAKR 3D started as a studio exercise: treat a sneaker like an object you can light, rotate, and recolor before it ever reaches a shelf. The collection is fictional. The prices are labeled demo prices in Indian rupees.
          </p>
          <p>
            Every pair shares one original 3D last with separate upper, sole, lace, and accent parts, so the viewer and the customization studio stay in sync. Nothing here is a live inventory system.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-12">
          <h2 className="font-display text-5xl text-white">Newsletter</h2>
          <p className="mt-2 text-mist">Drop notes are a demo. We will not add you to a mailing list.</p>
          <form onSubmit={onNewsletter} className="mt-6 flex flex-col gap-3 sm:flex-row" noValidate>
            <label className="sr-only" htmlFor="newsletter-email">Email</label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="flex-1 rounded-full border border-white/15 bg-black/40 px-5 py-3 text-white outline-none"
              required
            />
            <Button type="submit">Subscribe</Button>
          </form>
          {newsNote ? <p className="mt-3 text-sm text-ember" role="status">{newsNote}</p> : null}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 lg:px-8">
        <h2 className="font-display text-5xl text-white sm:text-6xl">Contact</h2>
        <p className="mt-2 max-w-xl text-mist">
          This form validates on the page and does not deliver mail. For a real note, use{' '}
          <a className="text-ember underline" href="mailto:studio@sneakr.example">studio@sneakr.example</a>.
        </p>
        <form onSubmit={onContact} className="mt-6 grid max-w-2xl gap-4" noValidate>
          <label className="text-sm text-mist" htmlFor="contact-name">Name</label>
          <input id="contact-name" value={contact.name} onChange={(event) => setContact({ ...contact, name: event.target.value })} className="rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white" />
          <label className="text-sm text-mist" htmlFor="contact-email">Email</label>
          <input id="contact-email" type="email" value={contact.email} onChange={(event) => setContact({ ...contact, email: event.target.value })} className="rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white" />
          <label className="text-sm text-mist" htmlFor="contact-message">Message</label>
          <textarea id="contact-message" rows={4} value={contact.message} onChange={(event) => setContact({ ...contact, message: event.target.value })} className="rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white" />
          <Button type="submit">Send message</Button>
          {contactNote ? <p className="text-sm text-ember" role="status">{contactNote}</p> : null}
        </form>
      </section>
    </>
  )
}
