import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Flame, Plus, ShoppingBag, Zap } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import {
  blogPosts,
  bundlePrice,
  bundles,
  inspirationRooms,
  productById,
  products,
} from '../data'
import { useStore } from '../store'
import FadeUp from './FadeUp'
import { titleCase } from './ProductCard'
import ProductRow from './ProductRow'
import { Price, SectionTitle } from './ui'

/* ---------- Featured Bundles ---------- */
export function Bundles() {
  const { dispatch, toast, setUi } = useStore()
  return (
    <section className="mt-16 scroll-mt-24 sm:mt-24" id="bundles">
      <FadeUp>
        <SectionTitle>FEATURED BUNDLES</SectionTitle>
        <p className="mt-3 max-w-xl text-[15px] text-gray-500">
          Complete room packages, styled by our designers and discounted as a set.
        </p>
      </FadeUp>
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {bundles.map((bundle, i) => {
          const { total, discounted } = bundlePrice(bundle)
          const items = bundle.productIds.map(productById).filter(Boolean)
          return (
            <motion.div
              key={bundle.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.12, ease: 'easeOut' }}
              className="group relative overflow-hidden rounded-[24px] bg-[#f0f0f0]"
            >
              <img
                src={bundle.img}
                alt={bundle.name}
                className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] sm:h-72"
              />
              <span className="absolute right-4 top-4 rounded-full bg-lime px-4 py-1.5 text-sm font-bold">
                SAVE {bundle.discount}%
              </span>
              <div className="p-6">
                <h3 className="font-display text-[26px] tracking-[0.02em]">{bundle.name}</h3>
                <p className="mt-1 text-[14px] text-gray-500">{bundle.tagline}</p>
                <div className="mt-4 flex items-center gap-2">
                  {items.map((p) => (
                    <Link key={p!.id} to={`/product/${p!.id}`} title={titleCase(p!.name)}>
                      <img
                        src={p!.img}
                        alt={p!.name}
                        className="h-12 w-12 rounded-xl border-2 border-white bg-[#e9e7e6] object-cover transition-transform hover:scale-110"
                      />
                    </Link>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <Price price={discounted} oldPrice={total} size="lg" />
                    <p className="text-xs text-gray-400">for {items.length} pieces</p>
                  </div>
                  <button
                    onClick={() => {
                      bundle.productIds.forEach((id) =>
                        dispatch({ type: 'ADD_TO_CART', productId: id }),
                      )
                      toast(`${titleCase(bundle.name)} added to cart`)
                      setUi((u) => ({ ...u, cartOpen: true }))
                    }}
                    className="flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-white transition-all hover:scale-105 hover:bg-ink/90"
                  >
                    <ShoppingBag size={16} /> Add Bundle
                  </button>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

/* ---------- Flash Offers ---------- */
function useCountdown() {
  const [end] = useState(() => {
    const d = new Date()
    d.setHours(23, 59, 59, 999)
    return d.getTime()
  })
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const diff = Math.max(0, end - now)
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return [h, m, s].map((v) => String(v).padStart(2, '0'))
}

export function FlashOffers() {
  const [h, m, s] = useCountdown()
  const flash = products.filter((p) => p.tags.includes('flash'))
  const { dispatch, toast, setUi } = useStore()
  const navigate = useNavigate()

  return (
    <FadeUp className="mt-16 sm:mt-24">
      <section className="rounded-[28px] bg-ink p-6 text-white sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-lime-soft">
              <Zap size={16} className="fill-lime-soft" /> Flash Offers
            </p>
            <h2 className="mt-2 font-display text-[clamp(26px,3vw,46px)] leading-none tracking-[0.01em]">
              TODAY ONLY — UP TO 26% OFF
            </h2>
          </div>
          <div className="flex items-center gap-2" aria-label="Offer countdown">
            {[
              { v: h, l: 'HRS' },
              { v: m, l: 'MIN' },
              { v: s, l: 'SEC' },
            ].map((t, i) => (
              <div key={t.l} className="flex items-center gap-2">
                <div className="flex h-[68px] w-[64px] flex-col items-center justify-center rounded-2xl bg-white/10">
                  <span className="font-display text-[26px] leading-none text-lime-soft">{t.v}</span>
                  <span className="mt-1 text-[10px] tracking-widest text-white/60">{t.l}</span>
                </div>
                {i < 2 && <span className="font-display text-xl text-white/40">:</span>}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {flash.map((p) => (
            <div
              key={p.id}
              className="group cursor-pointer rounded-[20px] bg-white/[0.06] p-4 transition-colors hover:bg-white/[0.12]"
              onClick={() => navigate(`/product/${p.id}`)}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={p.img}
                  alt={p.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-lime px-2.5 py-1 text-[11px] font-bold text-ink">
                  -{Math.round((1 - p.price / p.oldPrice) * 100)}%
                </span>
              </div>
              <h3 className="mt-3 font-display text-[17px] tracking-[0.02em]">{p.name}</h3>
              <div className="mt-1 flex items-center justify-between">
                <span className="flex items-center gap-2 text-[15px]">
                  <span className="font-bold text-lime-soft">${p.price}</span>
                  <span className="text-white/40 line-through">${p.oldPrice}</span>
                </span>
                <button
                  aria-label={`Add ${p.name} to cart`}
                  onClick={(e) => {
                    e.stopPropagation()
                    dispatch({ type: 'ADD_TO_CART', productId: p.id })
                    toast(`${titleCase(p.name)} added to cart`)
                    setUi((u) => ({ ...u, cartOpen: true }))
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-lime text-ink transition-transform hover:scale-110"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </FadeUp>
  )
}

/* ---------- Trending tabs ---------- */
const TABS = [
  { key: 'viewed', label: 'Most Viewed' },
  { key: 'purchased', label: 'Most Purchased' },
  { key: 'trending', label: 'Trending Now' },
] as const

export function Trending() {
  const [tab, setTab] = useState<(typeof TABS)[number]['key']>('trending')
  const list = useMemo(() => {
    if (tab === 'viewed') return [...products].sort((a, b) => b.views - a.views)
    if (tab === 'purchased') return [...products].sort((a, b) => b.sold - a.sold)
    return products.filter((p) => p.tags.includes('trending'))
  }, [tab])

  return (
    <section className="mt-16 sm:mt-24">
      <FadeUp className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <SectionTitle>
          <span className="flex items-center gap-3">
            <Flame className="text-lime" size={36} strokeWidth={2.4} /> TRENDING PRODUCTS
          </span>
        </SectionTitle>
        <div className="flex gap-1.5 rounded-full bg-[#f0f0f0] p-1.5">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                tab === t.key ? 'bg-ink text-white' : 'text-gray-500 hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </FadeUp>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.slice(0, 4).map((p, i) => (
          <Link
            key={`${tab}-${p.id}`}
            to={`/product/${p.id}`}
            className="group flex items-center gap-4 rounded-[20px] bg-[#f7f7f7] p-4 transition-all hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
          >
            <span className="font-display text-[30px] text-gray-300">
              {String(i + 1).padStart(2, '0')}
            </span>
            <img
              src={p.img}
              alt={p.name}
              className="h-16 w-16 rounded-2xl bg-[#e9e7e6] object-cover transition-transform group-hover:scale-105"
            />
            <div className="min-w-0">
              <h3 className="truncate font-display text-[16px] tracking-[0.02em]">{p.name}</h3>
              <Price price={p.price} oldPrice={p.oldPrice} size="sm" />
              <p className="mt-0.5 text-xs text-gray-400">
                {tab === 'purchased' ? `${p.sold.toLocaleString()} sold` : `${p.views.toLocaleString()} views`}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ---------- Inspiration Gallery ---------- */
export function Inspiration() {
  return (
    <section className="mt-16 sm:mt-24">
      <FadeUp>
        <SectionTitle>INSPIRATION GALLERY</SectionTitle>
        <p className="mt-3 max-w-xl text-[15px] text-gray-500">
          Real room setups, fully shoppable — tap a look to bring it home.
        </p>
      </FadeUp>
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {inspirationRooms.map((room, i) => {
          const items = room.productIds.map(productById).filter(Boolean)
          return (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: 'easeOut' }}
              className="group relative overflow-hidden rounded-[24px]"
            >
              <img
                src={room.img}
                alt={room.title}
                className="h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-[22px] tracking-[0.02em] text-white">
                  {room.title}
                </h3>
                <div className="mt-3 flex flex-col gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
                  {items.map((p) => (
                    <Link
                      key={p!.id}
                      to={`/product/${p!.id}`}
                      className="flex items-center gap-3 rounded-2xl bg-white/95 p-2.5 backdrop-blur transition-transform hover:scale-[1.02]"
                    >
                      <img src={p!.img} alt="" className="h-10 w-10 rounded-xl object-cover" />
                      <span className="flex-1 truncate text-[13px] font-semibold">
                        {titleCase(p!.name)}
                      </span>
                      <span className="text-[13px] font-bold">${p!.price}</span>
                      <ArrowUpRight size={14} className="shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

/* ---------- Blog & News ---------- */
export function BlogNews() {
  return (
    <section className="mt-16 sm:mt-24">
      <FadeUp>
        <SectionTitle
          right={
            <Link
              to="/blog"
              className="flex h-[52px] items-center gap-2 rounded-full bg-lime px-7 text-base font-medium transition-transform hover:scale-105"
            >
              All Articles <ArrowRight size={16} />
            </Link>
          }
        >
          BLOG &amp; NEWS
        </SectionTitle>
      </FadeUp>
      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {blogPosts.map((post, i) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.1, ease: 'easeOut' }}
          >
            <Link to={`/blog/${post.id}`} className="group block">
              <div className="overflow-hidden rounded-[22px]">
                <img
                  src={post.img}
                  alt={post.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
                {post.category} · {post.readTime}
              </p>
              <h3 className="mt-1.5 font-display text-[19px] leading-snug tracking-[0.02em] transition-colors group-hover:text-gray-500">
                {post.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-[14px] text-gray-500">{post.excerpt}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Recently viewed / recommendations (store-driven) ---------- */
export function RecentlyViewedRow() {
  const { state } = useStore()
  const list = state.recentlyViewed.map(productById).filter(Boolean) as NonNullable<
    ReturnType<typeof productById>
  >[]
  if (list.length === 0) return null
  return <ProductRow title="RECENTLY VIEWED" products={list} viewAllTo="/search" />
}

export function RecommendedRow() {
  const { state } = useStore()
  const interest = new Set(
    [...state.recentlyViewed, ...state.wishlist, ...state.cart.map((i) => i.productId)]
      .map(productById)
      .filter(Boolean)
      .map((p) => p!.category),
  )
  const seen = new Set([...state.recentlyViewed, ...state.wishlist])
  const recs =
    interest.size > 0
      ? products.filter((p) => interest.has(p.category) && !seen.has(p.id))
      : [...products].sort((a, b) => b.rating - a.rating)
  return (
    <ProductRow
      title="RECOMMENDED FOR YOU"
      subtitle={
        interest.size > 0
          ? 'Picked from your browsing history, wishlist and cart.'
          : 'Our highest-rated pieces, picked to start your collection.'
      }
      products={recs.slice(0, 3)}
    />
  )
}
