import { useEffect } from 'react'

type SeoProps = {
  title: string
  description: string
  path?: string
  jsonLd?: Record<string, unknown>
}

export function Seo({ title, description, path = '/', jsonLd }: SeoProps) {
  useEffect(() => {
    document.title = title
    const setMeta = (selector: string, attr: string, value: string) => {
      let node = document.head.querySelector(selector)
      if (!node) {
        node = document.createElement('meta')
        const [key, val] = selector.replace('meta[', '').replace(']', '').split('=')
        node.setAttribute(key, val.replaceAll('"', ''))
        document.head.appendChild(node)
      }
      node.setAttribute(attr, value)
    }
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
    const url = `https://sneakr-3d.vercel.app${path}`
    setMeta('meta[property="og:url"]', 'content', url)

    const existing = document.getElementById('product-jsonld')
    if (existing) existing.remove()
    if (jsonLd) {
      const script = document.createElement('script')
      script.id = 'product-jsonld'
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
  }, [title, description, path, jsonLd])

  return null
}
