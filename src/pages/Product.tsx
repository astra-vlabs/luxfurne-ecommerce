import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Maximize2,
  RefreshCcw,
  Rotate3d,
  Scale,
  Share2,
  Shield,
  ShoppingBag,
  Truck,
  X,
  Zap,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { titleCase } from '../components/ProductCard'
import ProductRow from '../components/ProductRow'
import { RecentlyViewedRow } from '../components/HomeSections'
import { Price, Qty, Stars } from '../components/ui'
import { productById, products, reviewsByProduct } from '../data'
import { useStore } from '../store'

const TABS = ['Description', 'Specifications', 'Shipping & Returns', 'Reviews'] as const

export default function ProductPage() {
  const { id } = useParams()
  const product = productById(id ?? '')
  const navigate = useNavigate()
  const { state, dispatch, toast, setUi } = useStore()

  const [img, setImg] = useState(0)
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)
  const [fullscreen, setFullscreen] = useState(false)
  const [spin, setSpin] = useState(false)
  const [color, setColor] = useState('')
  const [material, setMaterial] = useState('')
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState<(typeof TABS)[number]>('Description')
  const [reviewFilter, setReviewFilter] = useState(0)

  useEffect(() => {
    if (!product) return
    dispatch({ type: 'VIEW_PRODUCT', productId: product.id })
    setColor(product.colors[0]?.name ?? '')
    setMaterial(product.materials[0] ?? '')
    setSize(product.sizes[0] ?? '')
    setImg(0)
    setQty(1)
    setTab('Description')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id])

  const reviews = reviewsByProduct[product?.id ?? ''] ?? []
  const filteredReviews = useMemo(
    () => (reviewFilter === 0 ? reviews : reviews.filter((r) => r.rating === reviewFilter)),
    [reviews, reviewFilter],
  )

  if (!product) {
    return (
      <div className="py-24 text-center">
        <h1 className="font-display text-[40px]">PRODUCT NOT FOUND</h1>
        <Link to="/search" className="mt-4 inline-block rounded-full bg-lime px-7 py-3.5 font-medium">
          Browse Products
        </Link>
      </div>
    )
  }

  const wished = state.wishlist.includes(product.id)
  const compared = state.compare.includes(product.id)
  const discount = Math.round((1 - product.price / product.oldPrice) * 100)
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3)
  const similar = products
    .filter((p) => p.id !== product.id && p.brand === product.brand)
    .slice(0, 3)
  const boughtTogether = products
    .filter((p) => p.id !== product.id && p.tags.some((t) => product.tags.includes(t)))
    .slice(0, 2)
  const bundleTotal = product.price + boughtTogether.reduce((s, p) => s + p.price, 0)

  const addToCart = (buyNow = false) => {
    if (product.stock === 0) {
      toast('This item is currently out of stock', 'error')
      return
    }
    dispatch({ type: 'ADD_TO_CART', productId: product.id, qty, color, size })
    toast(`${titleCase(product.name)} added to cart`)
    if (buyNow) navigate('/checkout')
    else setUi((u) => ({ ...u, cartOpen: true }))
  }

  return (
    <div className="pt-8 sm:pt-12">
      {/* breadcrumbs */}
      <nav className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500">
        <Link to="/" className="hover:text-ink">Home</Link>
        <ChevronRight size={13} />
        <Link to={`/search?category=${product.category}`} className="hover:text-ink">
          {product.category}
        </Link>
        <ChevronRight size={13} />
        <span className="text-ink">{titleCase(product.name)}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* ----- gallery ----- */}
        <div>
          <div
            className="group relative overflow-hidden rounded-[26px] bg-[#e9e7e6]"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
            }}
            onMouseLeave={() => setZoom(null)}
          >
            <motion.img
              key={product.images[img]}
              initial={{ opacity: 0.4 }}
              animate={{
                opacity: 1,
                rotate: spin ? [0, 3, -3, 0] : 0,
                scale: spin ? [1, 1.06, 1.06, 1] : 1,
              }}
              transition={spin ? { duration: 2.2, ease: 'easeInOut' } : { duration: 0.3 }}
              onAnimationComplete={() => setSpin(false)}
              src={product.images[img]}
              alt={product.name}
              className="aspect-square w-full object-cover transition-transform duration-200"
              style={
                zoom
                  ? { transform: 'scale(1.8)', transformOrigin: `${zoom.x}% ${zoom.y}%` }
                  : undefined
              }
            />
            <div className="absolute left-4 top-4 flex flex-col items-start gap-1.5">
              {product.badges.map((b) => (
                <span
                  key={b}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                    b.startsWith('-') ? 'bg-lime text-ink' : 'bg-ink text-white'
                  }`}
                >
                  {b}
                </span>
              ))}
            </div>
            <div className="absolute right-4 top-4 flex flex-col gap-2 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                onClick={() => setFullscreen(true)}
                aria-label="Full-screen gallery"
                title="Full-screen gallery"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-transform hover:scale-110"
              >
                <Maximize2 size={16} />
              </button>
              <button
                onClick={() => setSpin(true)}
                aria-label="360 degree view"
                title="360° view"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-transform hover:scale-110"
              >
                <Rotate3d size={16} />
              </button>
            </div>
            <button
              onClick={() => setImg((img - 1 + product.images.length) % product.images.length)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md opacity-0 transition-all hover:scale-110 group-hover:opacity-100"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => setImg((img + 1) % product.images.length)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md opacity-0 transition-all hover:scale-110 group-hover:opacity-100"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="mt-3 flex gap-3">
            {product.images.map((src, i) => (
              <button
                key={src}
                onClick={() => setImg(i)}
                aria-label={`Image ${i + 1}`}
                className={`overflow-hidden rounded-2xl border-2 transition-all ${
                  i === img ? 'border-ink' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={src} alt="" className="h-20 w-20 object-cover sm:h-24 sm:w-24" />
              </button>
            ))}
            <button
              onClick={() => setFullscreen(true)}
              className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-2xl bg-[#f0f0f0] text-xs font-medium text-gray-500 transition-colors hover:bg-lime hover:text-ink sm:h-24 sm:w-24"
            >
              <Expand size={18} /> Expand
            </button>
          </div>
        </div>

        {/* ----- info ----- */}
        <div>
          <p className="text-sm text-gray-500">
            <Link to={`/search?q=${encodeURIComponent(product.brand)}`} className="font-medium hover:text-ink">
              {product.brand}
            </Link>{' '}
            · {product.category}
          </p>
          <h1 className="mt-1.5 font-display text-[clamp(30px,3.4vw,48px)] leading-none tracking-[0.01em]">
            {product.name}
          </h1>
          <a href="#reviews" className="mt-3 flex w-fit items-center gap-2" onClick={() => setTab('Reviews')}>
            <Stars rating={product.rating} size={16} />
            <span className="text-sm font-semibold">{product.rating}</span>
            <span className="text-sm text-gray-500 underline-offset-4 hover:underline">
              {product.reviewsCount} reviews
            </span>
          </a>
          <div className="mt-4 flex items-center gap-3">
            <Price price={product.price} oldPrice={product.oldPrice} size="lg" />
            <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold">SAVE {discount}%</span>
          </div>
          <p
            className={`mt-2 text-sm font-semibold ${
              product.stock === 0 ? 'text-red-500' : product.stock < 8 ? 'text-amber-500' : 'text-green-600'
            }`}
          >
            {product.stock === 0
              ? 'Out of stock — back in 2–3 weeks'
              : product.stock < 8
                ? `Low stock — only ${product.stock} left`
                : 'In stock, ready to ship'}
          </p>

          {/* options */}
          <div className="mt-6 flex flex-col gap-5">
            <div>
              <p className="text-sm font-semibold">
                Color: <span className="font-normal text-gray-500">{color}</span>
              </p>
              <div className="mt-2 flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    title={c.name}
                    aria-label={c.name}
                    onClick={() => setColor(c.name)}
                    className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-110 ${
                      color === c.name ? 'border-ink ring-2 ring-ink/20' : 'border-white shadow'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Material</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.materials.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMaterial(m)}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      material === m ? 'border-ink bg-ink text-white' : 'border-gray-200 hover:border-ink'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Size / Variant</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      size === s ? 'border-ink bg-ink text-white' : 'border-gray-200 hover:border-ink'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Qty value={qty} onChange={setQty} />
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => addToCart(false)}
              disabled={product.stock === 0}
              className="flex min-w-44 flex-1 items-center justify-center gap-2 rounded-full bg-lime py-4 text-[15px] font-semibold transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ShoppingBag size={17} /> Add to Cart
            </motion.button>
            <button
              onClick={() => addToCart(true)}
              disabled={product.stock === 0}
              className="flex min-w-36 items-center justify-center gap-2 rounded-full bg-ink py-4 px-6 text-[15px] font-semibold text-white transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Zap size={16} /> Buy Now
            </button>
          </div>
          <div className="mt-3 flex gap-2">
            {[
              {
                icon: <Heart size={15} className={wished ? 'fill-red-500 text-red-500' : ''} />,
                label: wished ? 'Wishlisted' : 'Wishlist',
                onClick: () => {
                  dispatch({ type: 'TOGGLE_WISHLIST', productId: product.id })
                  toast(wished ? 'Removed from wishlist' : 'Added to wishlist', 'info')
                },
                active: wished,
              },
              {
                icon: <Scale size={15} />,
                label: compared ? 'In compare' : 'Compare',
                onClick: () => {
                  dispatch({ type: 'TOGGLE_COMPARE', productId: product.id })
                  toast(compared ? 'Removed from compare' : 'Added to compare', 'info')
                },
                active: compared,
              },
              {
                icon: <Share2 size={15} />,
                label: 'Share',
                onClick: () => {
                  navigator.clipboard?.writeText(location.href).catch(() => {})
                  toast('Link copied to clipboard', 'info')
                },
                active: false,
              },
            ].map((a) => (
              <button
                key={a.label}
                onClick={a.onClick}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full border py-3 text-sm font-medium transition-colors ${
                  a.active ? 'border-ink bg-[#f0f0f0]' : 'border-gray-200 hover:border-ink'
                }`}
              >
                {a.icon} {a.label}
              </button>
            ))}
          </div>

          {/* trust strip */}
          <div className="mt-6 grid grid-cols-3 gap-3 rounded-[20px] bg-[#f7f7f7] p-4 text-center">
            {[
              { icon: <Truck size={18} />, t: 'Free shipping', s: 'On orders over $500' },
              { icon: <RefreshCcw size={18} />, t: '30-day returns', s: 'No questions asked' },
              { icon: <Shield size={18} />, t: '10-year warranty', s: 'On all frames' },
            ].map((f) => (
              <div key={f.t} className="flex flex-col items-center gap-1">
                <span className="text-gray-600">{f.icon}</span>
                <p className="text-xs font-semibold">{f.t}</p>
                <p className="text-[11px] text-gray-400">{f.s}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ----- frequently bought together ----- */}
      {boughtTogether.length > 0 && (
        <section className="mt-16 rounded-[24px] bg-[#f7f7f7] p-6 sm:p-8">
          <h2 className="font-display text-[26px] tracking-[0.02em]">FREQUENTLY BOUGHT TOGETHER</h2>
          <div className="mt-5 flex flex-col items-start gap-5 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-3">
              {[product, ...boughtTogether].map((p, i) => (
                <div key={p.id} className="flex items-center gap-3">
                  {i > 0 && <span className="font-display text-2xl text-gray-300">+</span>}
                  <Link to={`/product/${p.id}`} className="group text-center">
                    <img
                      src={p.img}
                      alt={p.name}
                      className="h-28 w-28 rounded-2xl bg-[#e9e7e6] object-cover transition-transform group-hover:scale-105"
                    />
                    <p className="mt-1.5 w-28 truncate text-xs font-medium">{titleCase(p.name)}</p>
                    <p className="text-xs font-bold">${p.price}</p>
                  </Link>
                </div>
              ))}
            </div>
            <div className="lg:ml-auto lg:text-right">
              <p className="text-sm text-gray-500">Bundle total</p>
              <p className="text-[26px] font-bold">${bundleTotal}</p>
              <button
                onClick={() => {
                  ;[product, ...boughtTogether].forEach((p) =>
                    dispatch({ type: 'ADD_TO_CART', productId: p.id }),
                  )
                  toast('Bundle added to cart')
                  setUi((u) => ({ ...u, cartOpen: true }))
                }}
                className="mt-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
              >
                Add all {boughtTogether.length + 1} to cart
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ----- tabs ----- */}
      <section className="mt-16" id="reviews">
        <div className="flex flex-wrap gap-1.5 rounded-full bg-[#f0f0f0] p-1.5 sm:w-fit">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                tab === t ? 'bg-ink text-white' : 'text-gray-500 hover:text-ink'
              }`}
            >
              {t}
              {t === 'Reviews' && ` (${reviews.length})`}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {tab === 'Description' && (
            <div className="max-w-3xl">
              <p className="text-[16px] leading-relaxed text-gray-600">{product.description}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[20px] bg-[#f7f7f7] p-5">
                  <h3 className="font-display text-[18px] tracking-[0.02em]">DIMENSIONS</h3>
                  <p className="mt-2 text-[15px] text-gray-600">{product.dimensions}</p>
                </div>
                <div className="rounded-[20px] bg-[#f7f7f7] p-5">
                  <h3 className="font-display text-[18px] tracking-[0.02em]">MATERIALS</h3>
                  <p className="mt-2 text-[15px] text-gray-600">{product.materials.join(', ')}</p>
                </div>
              </div>
            </div>
          )}
          {tab === 'Specifications' && (
            <div className="max-w-2xl overflow-hidden rounded-[20px] border border-gray-100">
              {Object.entries(product.specs).map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex justify-between gap-6 px-5 py-3.5 text-[15px] ${i % 2 === 0 ? 'bg-[#f7f7f7]' : ''}`}
                >
                  <span className="font-medium">{k}</span>
                  <span className="text-right text-gray-600">{v}</span>
                </div>
              ))}
              <div className="flex justify-between gap-6 px-5 py-3.5 text-[15px]">
                <span className="font-medium">Dimensions</span>
                <span className="text-gray-600">{product.dimensions}</span>
              </div>
            </div>
          )}
          {tab === 'Shipping & Returns' && (
            <div className="grid max-w-3xl gap-4 sm:grid-cols-3">
              {[
                {
                  icon: <Truck size={20} />,
                  t: 'Shipping',
                  body: 'Free white-glove delivery on orders over $500. Standard delivery $25, arrives in 3–7 business days.',
                },
                {
                  icon: <RefreshCcw size={20} />,
                  t: 'Returns',
                  body: '30-day no-questions returns. Items must be unused; we arrange pickup and full refund within 5 days.',
                },
                {
                  icon: <Shield size={20} />,
                  t: 'Warranty',
                  body: '10-year structural warranty on all frames, 2 years on upholstery and moving parts.',
                },
              ].map((c) => (
                <div key={c.t} className="rounded-[20px] bg-[#f7f7f7] p-5">
                  <span className="text-gray-700">{c.icon}</span>
                  <h3 className="mt-2 font-display text-[18px] tracking-[0.02em]">{c.t.toUpperCase()}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-gray-600">{c.body}</p>
                </div>
              ))}
            </div>
          )}
          {tab === 'Reviews' && (
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                {[0, 5, 4, 3].map((r) => (
                  <button
                    key={r}
                    onClick={() => setReviewFilter(r)}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      reviewFilter === r ? 'border-ink bg-ink text-white' : 'border-gray-200 hover:border-ink'
                    }`}
                  >
                    {r === 0 ? 'All reviews' : `${r} star${r > 1 ? 's' : ''}`}
                  </button>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-5">
                {filteredReviews.length === 0 && (
                  <p className="py-8 text-center text-gray-500">No reviews match this filter.</p>
                )}
                {filteredReviews.map((r) => (
                  <div key={r.id} className="rounded-[20px] bg-[#f7f7f7] p-5">
                    <div className="flex items-center gap-3">
                      <img src={r.avatar} alt={r.author} className="h-10 w-10 rounded-full object-cover" />
                      <div>
                        <p className="flex items-center gap-2 text-sm font-semibold">
                          {r.author}
                          {r.verified && (
                            <span className="flex items-center gap-1 rounded-full bg-lime/60 px-2 py-0.5 text-[10px] font-semibold">
                              <BadgeCheck size={11} /> Verified purchase
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-gray-400">{r.date}</p>
                      </div>
                      <span className="ml-auto">
                        <Stars rating={r.rating} />
                      </span>
                    </div>
                    <h4 className="mt-3 text-[15px] font-semibold">{r.title}</h4>
                    <p className="mt-1 text-[14px] leading-relaxed text-gray-600">{r.text}</p>
                    {r.images && (
                      <div className="mt-3 flex gap-2">
                        {r.images.map((src) => (
                          <img key={src} src={src} alt="Review" className="h-16 w-16 rounded-xl object-cover" />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <ProductRow title="RELATED PRODUCTS" products={related} viewAllTo={`/search?category=${product.category}`} />
      <ProductRow title="SIMILAR PRODUCTS" subtitle={`More from ${product.brand}.`} products={similar} />
      <RecentlyViewedRow />

      {/* fullscreen gallery */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-ink/95 p-6"
            onClick={() => setFullscreen(false)}
          >
            <button
              className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-ink"
              aria-label="Close gallery"
            >
              <X size={20} />
            </button>
            <motion.img
              key={img}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              src={product.images[img]}
              alt={product.name}
              className="max-h-[78vh] max-w-full rounded-[24px] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="mt-5 flex gap-3" onClick={(e) => e.stopPropagation()}>
              {product.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setImg(i)}
                  className={`overflow-hidden rounded-xl border-2 ${
                    i === img ? 'border-lime-soft' : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="h-16 w-16 object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
