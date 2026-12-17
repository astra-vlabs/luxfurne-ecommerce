import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Clock, Search, TrendingUp, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { blogPosts, bundles, popularSearches, products } from '../data'
import { useStore } from '../store'
import { titleCase } from './ProductCard'
import { Price } from './ui'

export default function SearchOverlay() {
  const { state, dispatch, ui, setUi } = useStore()
  const [q, setQ] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const close = () => {
    setUi((u) => ({ ...u, searchOpen: false }))
    setQ('')
  }

  useEffect(() => {
    if (ui.searchOpen) setTimeout(() => inputRef.current?.focus(), 80)
  }, [ui.searchOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setUi((u) => ({ ...u, searchOpen: !u.searchOpen }))
      }
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const term = q.trim().toLowerCase()
  const results = useMemo(() => {
    if (!term) return null
    const match = (s: string) => s.toLowerCase().includes(term)
    return {
      products: products
        .filter(
          (p) =>
            match(p.name) || match(p.brand) || match(p.category) || p.materials.some(match),
        )
        .slice(0, 5),
      bundles: bundles.filter((b) => match(b.name) || match(b.tagline)).slice(0, 2),
      posts: blogPosts.filter((b) => match(b.title) || match(b.category)).slice(0, 2),
    }
  }, [term])

  const submit = (value: string) => {
    const v = value.trim()
    if (!v) return
    dispatch({ type: 'ADD_SEARCH', term: v })
    close()
    navigate(`/search?q=${encodeURIComponent(v)}`)
  }

  return (
    <AnimatePresence>
      {ui.searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] bg-ink/50 p-4 backdrop-blur-sm sm:p-8"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mx-auto max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[28px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <form
              className="flex items-center gap-3 border-b border-gray-100 px-6 py-5"
              onSubmit={(e) => {
                e.preventDefault()
                submit(q)
              }}
            >
              <Search size={20} className="shrink-0 text-gray-400" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products, bundles, brands, blog…"
                className="w-full bg-transparent text-[17px] outline-none placeholder:text-gray-400"
              />
              <button type="button" onClick={close} aria-label="Close search">
                <X size={20} className="text-gray-400 transition-colors hover:text-ink" />
              </button>
            </form>

            <div className="px-6 py-5">
              {!results ? (
                <>
                  {state.searchHistory.length > 0 && (
                    <div className="mb-6">
                      <div className="flex items-center justify-between">
                        <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                          <Clock size={14} /> Recent searches
                        </h4>
                        <button
                          onClick={() => dispatch({ type: 'CLEAR_SEARCH_HISTORY' })}
                          className="text-xs text-gray-400 hover:text-ink"
                        >
                          Clear
                        </button>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {state.searchHistory.map((t) => (
                          <button
                            key={t}
                            onClick={() => submit(t)}
                            className="rounded-full border border-gray-200 px-4 py-2 text-sm transition-colors hover:border-ink"
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                    <TrendingUp size={14} /> Popular searches
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {popularSearches.map((t) => (
                      <button
                        key={t}
                        onClick={() => submit(t)}
                        className="rounded-full bg-[#f0f0f0] px-4 py-2 text-sm transition-colors hover:bg-lime"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {results.products.length === 0 &&
                  results.bundles.length === 0 &&
                  results.posts.length === 0 ? (
                    <p className="py-8 text-center text-[15px] text-gray-500">
                      No results for “{q}”. Try “chair”, “sofa” or “oak”.
                    </p>
                  ) : (
                    <div className="flex flex-col gap-5">
                      {results.products.length > 0 && (
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Products
                          </h4>
                          <div className="mt-2 flex flex-col">
                            {results.products.map((p) => (
                              <button
                                key={p.id}
                                onClick={() => {
                                  dispatch({ type: 'ADD_SEARCH', term: q.trim() })
                                  close()
                                  navigate(`/product/${p.id}`)
                                }}
                                className="flex items-center gap-3 rounded-2xl px-2 py-2 text-left transition-colors hover:bg-[#f7f7f7]"
                              >
                                <img
                                  src={p.img}
                                  alt=""
                                  className="h-12 w-12 rounded-xl bg-[#e9e7e6] object-cover"
                                />
                                <span className="flex-1">
                                  <span className="block text-[14px] font-semibold">
                                    {titleCase(p.name)}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    {p.brand} · {p.category}
                                  </span>
                                </span>
                                <Price price={p.price} size="sm" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      {results.bundles.length > 0 && (
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Bundles
                          </h4>
                          {results.bundles.map((b) => (
                            <button
                              key={b.id}
                              onClick={() => {
                                close()
                                navigate('/#bundles')
                              }}
                              className="mt-2 flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left transition-colors hover:bg-[#f7f7f7]"
                            >
                              <img src={b.img} alt="" className="h-12 w-12 rounded-xl object-cover" />
                              <span className="flex-1">
                                <span className="block text-[14px] font-semibold">
                                  {titleCase(b.name)}
                                </span>
                                <span className="text-xs text-gray-500">{b.tagline}</span>
                              </span>
                              <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold">
                                -{b.discount}%
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                      {results.posts.length > 0 && (
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Blog posts
                          </h4>
                          {results.posts.map((b) => (
                            <button
                              key={b.id}
                              onClick={() => {
                                close()
                                navigate(`/blog/${b.id}`)
                              }}
                              className="mt-2 flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left transition-colors hover:bg-[#f7f7f7]"
                            >
                              <img src={b.img} alt="" className="h-12 w-12 rounded-xl object-cover" />
                              <span className="flex-1">
                                <span className="block text-[14px] font-semibold">{b.title}</span>
                                <span className="text-xs text-gray-500">{b.category}</span>
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                      <button
                        onClick={() => submit(q)}
                        className="flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-sm font-medium text-white transition-colors hover:bg-ink/80"
                      >
                        See all results for “{q}” <ArrowRight size={14} />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
