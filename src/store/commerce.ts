import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { MaterialLook } from '../data/products'

export type CustomBuild = {
  upper: string
  sole: string
  laces: string
  accent: string
  material: MaterialLook
}

export type CartItem = {
  key: string
  productId: string
  slug: string
  name: string
  price: number
  image: string
  size: string
  colorway: string
  quantity: number
  custom?: CustomBuild
}

type CommerceState = {
  cart: CartItem[]
  wishlist: string[]
  addToCart: (item: Omit<CartItem, 'key' | 'quantity'> & { quantity?: number }) => void
  removeFromCart: (key: string) => void
  setQuantity: (key: string, quantity: number) => void
  clearCart: () => void
  toggleWishlist: (productId: string) => void
  cartCount: () => number
  cartTotal: () => number
}

function lineKey(item: Pick<CartItem, 'productId' | 'size' | 'colorway' | 'custom'>): string {
  const custom = item.custom
    ? `${item.custom.upper}-${item.custom.sole}-${item.custom.laces}-${item.custom.material}`
    : 'stock'
  return `${item.productId}|${item.size}|${item.colorway}|${custom}`
}

export const useCommerce = create<CommerceState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      addToCart: (item) => {
        const key = lineKey(item)
        const quantity = item.quantity ?? 1
        set((state) => {
          const existing = state.cart.find((line) => line.key === key)
          if (existing) {
            return {
              cart: state.cart.map((line) =>
                line.key === key ? { ...line, quantity: line.quantity + quantity } : line,
              ),
            }
          }
          return { cart: [...state.cart, { ...item, key, quantity }] }
        })
      },
      removeFromCart: (key) => set((state) => ({ cart: state.cart.filter((line) => line.key !== key) })),
      setQuantity: (key, quantity) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter((line) => line.key !== key)
              : state.cart.map((line) => (line.key === key ? { ...line, quantity } : line)),
        })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),
      cartCount: () => get().cart.reduce((sum, line) => sum + line.quantity, 0),
      cartTotal: () => get().cart.reduce((sum, line) => sum + line.price * line.quantity, 0),
    }),
    { name: 'sneakr-commerce' },
  ),
)
