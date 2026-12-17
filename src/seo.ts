// Central SEO / site configuration. Keep the base URL in one place so canonical
// URLs, Open Graph tags, the sitemap and any absolute links stay consistent.

export const SITE = {
  name: 'Lifestyle Centre Furniture',
  shortName: 'Lifestyle Centre Furniture',
  baseUrl: 'https://lifestyle-centre-furniture.astraminds.co.zw',
  description:
    'Lifestyle Centre Furniture offers quality home, office, and custom furniture solutions in Harare, Zimbabwe. Browse our collection of stylish and affordable furniture.',
  // Path is relative to the site root (served from /public).
  ogImage: '/images/hero-living-room.jpg',
  locale: 'en_ZW',
  twitterHandle: '',
  address: '141 A5 (Samora Ave), Harare',
  phone: '077 707 0000',
  phoneE164: '+263777070000',
} as const

/** Build an absolute URL from a site-relative path using the configured base URL. */
export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path
  return SITE.baseUrl.replace(/\/$/, '') + (path.startsWith('/') ? path : `/${path}`)
}

/** Compose a page title with the brand suffix. */
export function pageTitle(title?: string): string {
  if (!title) return `${SITE.name} — Quality Furniture in Harare, Zimbabwe`
  return `${title} | ${SITE.name}`
}
