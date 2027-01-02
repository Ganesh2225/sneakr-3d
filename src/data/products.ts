export type Category = 'Running' | 'Lifestyle' | 'Basketball' | 'Limited'
export type MaterialLook = 'leather' | 'knit' | 'suede' | 'glossy'

export type Colorway = {
  id: string
  name: string
  upper: string
  sole: string
  laces: string
  accent: string
}

export type Product = {
  id: string
  slug: string
  name: string
  category: Category
  price: number
  rating: number
  reviewCount: number
  description: string
  details: string[]
  material: MaterialLook
  colors: Colorway[]
  image: string
  badge?: 'Best seller' | 'New' | 'Exclusive'
  featured?: boolean
  isNew?: boolean
  exclusive?: boolean
}

export const products: Product[] = [
  {
    id: 'aether-pulse',
    slug: 'aether-pulse',
    name: 'Aether Pulse',
    category: 'Running',
    price: 12999,
    rating: 4.8,
    reviewCount: 214,
    description:
      'A daily trainer with a charcoal leather-look upper, a tall foam midsole, and an orange flash that catches studio light. Built for long city miles, with a rockered sole and a padded collar that stays quiet on the stride.',
    details: [
      'Engineered for road and treadmill sessions',
      'Dual-density midsole with a 8 mm heel-to-toe drop',
      'Breathable tongue and a locked-in heel counter',
    ],
    material: 'leather',
    image: '/images/products/aether-pulse.webp',
    badge: 'Best seller',
    featured: true,
    colors: [
      { id: 'ember-night', name: 'Ember Night', upper: '#141416', sole: '#eceae6', laces: '#f4f1ec', accent: '#ff5a1f' },
      { id: 'studio-white', name: 'Studio White', upper: '#eceae6', sole: '#f7f5f2', laces: '#ffffff', accent: '#ff5a1f' },
      { id: 'volt-ash', name: 'Volt Ash', upper: '#2a2d33', sole: '#ff5a1f', laces: '#ff8a4c', accent: '#f4f1ec' },
    ],
  },
  {
    id: 'nocturne-low',
    slug: 'nocturne-low',
    name: 'Nocturne Low',
    category: 'Lifestyle',
    price: 10999,
    rating: 4.7,
    reviewCount: 168,
    description:
      'A low-profile lifestyle pair in black suede-look panels, tonal midsole, and ember laces. The silhouette stays quiet until the laces catch light — made for evenings, galleries, and late trains.',
    details: [
      'Soft collar with a low-cut ankle',
      'Cupsole construction for all-day wear',
      'Tonal stitching with a contrast lace set',
    ],
    material: 'suede',
    image: '/images/products/nocturne-low.webp',
    badge: 'Best seller',
    featured: true,
    colors: [
      { id: 'black-ember', name: 'Black Ember', upper: '#0d0d0f', sole: '#161618', laces: '#ff5a1f', accent: '#eceae6' },
      { id: 'graphite', name: 'Graphite', upper: '#2c2c30', sole: '#1a1a1c', laces: '#d9d4cc', accent: '#ff5a1f' },
    ],
  },
  {
    id: 'court-sovereign',
    slug: 'court-sovereign',
    name: 'Court Sovereign',
    category: 'Basketball',
    price: 14999,
    rating: 4.9,
    reviewCount: 97,
    description:
      'A high-energy court shoe in studio white with an orange outsole. Lateral support, a wide base, and a grippy rubber wrap keep cuts sharp without weighing the first step down.',
    details: [
      'Herringbone-inspired outsole grip',
      'Reinforced toe and heel counters',
      'Padded tongue for lace pressure relief',
    ],
    material: 'leather',
    image: '/images/products/court-sovereign.webp',
    badge: 'New',
    isNew: true,
    colors: [
      { id: 'court-white', name: 'Court White', upper: '#f3f1ed', sole: '#f7f5f2', laces: '#ffffff', accent: '#ff5a1f' },
      { id: 'court-ember', name: 'Court Ember', upper: '#ff5a1f', sole: '#f3f1ed', laces: '#141416', accent: '#141416' },
    ],
  },
  {
    id: 'void-circuit',
    slug: 'void-circuit',
    name: 'Void Circuit',
    category: 'Running',
    price: 13499,
    rating: 4.6,
    reviewCount: 143,
    description:
      'A knit-look runner in deep ink blue with an ember midsole. The upper reads technical and close to the foot, while the bright sole keeps the pair visible after dusk.',
    details: [
      'Close-knit upper with a structured heel',
      'High-rebound midsole for tempo days',
      'Reflective-feel silver side flash',
    ],
    material: 'knit',
    image: '/images/products/void-circuit.webp',
    isNew: true,
    badge: 'New',
    colors: [
      { id: 'ink-ember', name: 'Ink Ember', upper: '#151a24', sole: '#ff5a1f', laces: '#ff8a4c', accent: '#d5dbe6' },
      { id: 'night-silver', name: 'Night Silver', upper: '#101218', sole: '#d9dde6', laces: '#f4f1ec', accent: '#ff5a1f' },
    ],
  },
  {
    id: 'halo-drift',
    slug: 'halo-drift',
    name: 'Halo Drift',
    category: 'Lifestyle',
    price: 11999,
    rating: 4.5,
    reviewCount: 121,
    description:
      'Warm sand suede-look panels, a cream midsole, and ember laces. Halo Drift is the off-duty pair: soft underfoot, easy to style, and finished with a dark heel tab.',
    details: [
      'Unlined-feel collar for easy on and off',
      'Cream midsole with a gum-dark outsole',
      'Contrast laces included in the box',
    ],
    material: 'suede',
    image: '/images/products/halo-drift.webp',
    colors: [
      { id: 'sand', name: 'Sand', upper: '#cbbba4', sole: '#e7dfd2', laces: '#ff5a1f', accent: '#2a241e' },
      { id: 'clay', name: 'Clay', upper: '#8d6a52', sole: '#e7dfd2', laces: '#f4f1ec', accent: '#ff5a1f' },
    ],
  },
  {
    id: 'apex-ember',
    slug: 'apex-ember',
    name: 'Apex Ember',
    category: 'Limited',
    price: 18999,
    rating: 5,
    reviewCount: 42,
    description:
      'A numbered limited pair with a glossy black upper and a saturated ember midsole. Built as a display piece that still walks: sharp reflections, dark hardware, and a short production story.',
    details: [
      'Limited demo run of 250 pairs',
      'Gloss upper with a coated midsole',
      'Numbered heel tab and collector card',
    ],
    material: 'glossy',
    image: '/images/products/apex-ember.webp',
    badge: 'Exclusive',
    exclusive: true,
    colors: [
      { id: 'obsidian', name: 'Obsidian', upper: '#0a0a0c', sole: '#ff4d12', laces: '#161616', accent: '#ff5a1f' },
      { id: 'ember-coat', name: 'Ember Coat', upper: '#ff5a1f', sole: '#111113', laces: '#111113', accent: '#f4f1ec' },
    ],
  },
]

export const categories: Array<Category | 'All'> = ['All', 'Running', 'Lifestyle', 'Basketball', 'Limited']

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug)
}

export const SIZES = ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11', 'UK 12']
