import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { products, blogPosts } from '../data'
import { SITE, absoluteUrl, pageTitle } from '../seo'

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** Derive a human title + description for the current route. */
function metaForPath(pathname: string): { title?: string; description: string } {
  const product = pathname.startsWith('/product/')
    ? products.find((p) => p.id === pathname.split('/')[2])
    : undefined
  if (product) {
    return {
      title: product.name,
      description: product.description.slice(0, 160),
    }
  }

  const post = pathname.startsWith('/blog/')
    ? blogPosts.find((b) => b.id === pathname.split('/')[2])
    : undefined
  if (post) return { title: post.title, description: post.excerpt }

  const map: Record<string, { title?: string; description: string }> = {
    '/': { title: undefined, description: SITE.description },
    '/search': { title: 'Shop All Furniture', description: `Browse the full ${SITE.name} collection — chairs, sofas, tables, cabinets and more, delivered across Harare.` },
    '/cart': { title: 'Your Cart', description: `Review the items in your ${SITE.name} cart and checkout securely.` },
    '/checkout': { title: 'Checkout', description: `Complete your ${SITE.name} order.` },
    '/compare': { title: 'Compare Furniture', description: `Compare furniture pieces side by side at ${SITE.name}.` },
    '/blog': { title: 'Blog', description: `Interior design tips, furniture trends and buying guides from ${SITE.name}.` },
    '/account': { title: 'My Account', description: `Manage your ${SITE.name} account, orders and wishlist.` },
  }
  if (map[pathname]) return map[pathname]
  if (pathname.startsWith('/account')) return map['/account']
  if (pathname.startsWith('/track')) return { title: 'Track Order', description: `Track your ${SITE.name} order status.` }
  return { title: undefined, description: SITE.description }
}

export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const { title, description } = metaForPath(pathname)
    const fullTitle = pageTitle(title)
    const url = absoluteUrl(pathname)

    document.title = fullTitle
    upsertMeta('meta[name="description"]', 'name', 'description', description)
    upsertCanonical(url)

    // Open Graph
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description)
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', url)
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', absoluteUrl(SITE.ogImage))

    // Twitter
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteUrl(SITE.ogImage))
  }, [pathname])

  return null
}
