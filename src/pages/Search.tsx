import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Search as SearchIcon, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { EmptyState, ProductCardSkeleton, Stars } from '../components/ui'
import { products } from '../data'

const SORTS = [
  { key: 'newest', label: 'Newest' },
  { key: 'price-asc', label: 'Price: Low → High' },
  { key: 'price-desc', label: 'Price: High → Low' },
  { key: 'bestselling', label: 'Best Selling' },
  { key: 'popular', label: 'Most Popular' },
  { key: 'rating', label: 'Highest Rated' },
]

const allBrands = [...new Set(products.map((p) => p.brand))]
const allCategories = [...new Set(products.map((p) => p.category))]
const allColors = [...new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values()]
const allMaterials = [...new Set(products.flatMap((p) => p.materials))]
const maxPrice = Math.max(...products.map((p) => p.price))

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const sort = params.get('sort') ?? 'popular'
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  const [brand, setBrand] = useState<string[]>([])
  const [category, setCategory] = useState<string[]>(
    params.get('category') ? [params.get('category')!] : [],
  )
  const [color, setColor] = useState<string[]>([])
  const [material, setMaterial] = useState<string[]>([])
  const [minRating, setMinRating] = useState(0)
  const [priceMax, setPriceMax] = useState(maxPrice)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [saleOnly, setSaleOnly] = useState(false)

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 450)
    return () => clearTimeout(t)
  }, [q, sort, brand, category, color, material, minRating, priceMax, inStockOnly, saleOnly])

  useEffect(() => {
    const c = params.get('category')
    if (c) setCategory([c])
  }, [params])

  const results = useMemo(() => {
    const term = q.toLowerCase()
    let list = products.filter((p) => {
      if (
        term &&
        ![p.name, p.brand, p.category, ...p.materials, ...p.tags].some((s) =>
          s.toLowerCase().includes(term),
        )
      )
        return false
      if (brand.length && !brand.includes(p.brand)) return false
      if (category.length && !category.includes(p.category)) return false
      if (color.length && !p.colors.some((c) => color.includes(c.name))) return false
      if (material.length && !p.materials.some((m) => material.includes(m))) return false
      if (p.rating < minRating) return false
      if (p.price > priceMax) return false
      if (inStockOnly && p.stock === 0) return false
      if (saleOnly && p.oldPrice <= p.price) return false
      return true
    })
    switch (sort) {
      case 'newest':
        list = [...list].sort((a, b) => +new Date(b.addedAt) - +new Date(a.addedAt))
        break
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price)
        break
      case 'bestselling':
        list = [...list].sort((a, b) => b.sold - a.sold)
        break
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating)
        break
      default:
        list = [...list].sort((a, b) => b.views - a.views)
    }
    return list
  }, [q, sort, brand, category, color, material, minRating, priceMax, inStockOnly, saleOnly])

  const activeFilters =
    brand.length + category.length + color.length + material.length +
    (minRating > 0 ? 1 : 0) + (priceMax < maxPrice ? 1 : 0) + (inStockOnly ? 1 : 0) + (saleOnly ? 1 : 0)

  const clearAll = () => {
    setBrand([]); setCategory([]); setColor([]); setMaterial([])
    setMinRating(0); setPriceMax(maxPrice); setInStockOnly(false); setSaleOnly(false)
  }

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

  const FilterBlock = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="border-b border-gray-100 py-5">
      <h4 className="text-sm font-semibold">{title}</h4>
      <div className="mt-3">{children}</div>
    </div>
  )

  const filterPanel = (
    <>
      <FilterBlock title="Price range">
        <input
          type="range"
          min={50}
          max={maxPrice}
          value={priceMax}
          onChange={(e) => setPriceMax(+e.target.value)}
          className="w-full accent-ink"
        />
        <div className="mt-1 flex justify-between text-xs text-gray-500">
          <span>$50</span>
          <span className="font-semibold text-ink">Up to ${priceMax}</span>
        </div>
      </FilterBlock>
      <FilterBlock title="Category">
        <div className="flex flex-wrap gap-2">
          {allCategories.map((c) => (
            <button
              key={c}
              onClick={() => toggle(category, setCategory, c)}
              className={`rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${
                category.includes(c) ? 'border-ink bg-ink text-white' : 'border-gray-200 hover:border-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </FilterBlock>
      <FilterBlock title="Brand">
        <div className="flex flex-col gap-2">
          {allBrands.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-2.5 text-[14px]">
              <input
                type="checkbox"
                checked={brand.includes(b)}
                onChange={() => toggle(brand, setBrand, b)}
                className="h-4 w-4 accent-ink"
              />
              {b}
            </label>
          ))}
        </div>
      </FilterBlock>
      <FilterBlock title="Color">
        <div className="flex flex-wrap gap-2">
          {allColors.map((c) => (
            <button
              key={c.name}
              title={c.name}
              onClick={() => toggle(color, setColor, c.name)}
              className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                color.includes(c.name) ? 'border-ink ring-2 ring-ink/20' : 'border-white shadow'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </FilterBlock>
      <FilterBlock title="Material">
        <div className="flex flex-wrap gap-2">
          {allMaterials.slice(0, 8).map((m) => (
            <button
              key={m}
              onClick={() => toggle(material, setMaterial, m)}
              className={`rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${
                material.includes(m) ? 'border-ink bg-ink text-white' : 'border-gray-200 hover:border-ink'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </FilterBlock>
      <FilterBlock title="Rating">
        <div className="flex flex-col gap-2">
          {[4.5, 4, 0].map((r) => (
            <label key={r} className="flex cursor-pointer items-center gap-2.5 text-[14px]">
              <input
                type="radio"
                name="rating"
                checked={minRating === r}
                onChange={() => setMinRating(r)}
                className="h-4 w-4 accent-ink"
              />
              {r === 0 ? 'Any rating' : <span className="flex items-center gap-1.5"><Stars rating={r} size={13} /> &amp; up</span>}
            </label>
          ))}
        </div>
      </FilterBlock>
      <FilterBlock title="Availability">
        <label className="flex cursor-pointer items-center gap-2.5 text-[14px]">
          <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="h-4 w-4 accent-ink" />
          In stock only
        </label>
        <label className="mt-2 flex cursor-pointer items-center gap-2.5 text-[14px]">
          <input type="checkbox" checked={saleOnly} onChange={(e) => setSaleOnly(e.target.checked)} className="h-4 w-4 accent-ink" />
          On sale
        </label>
      </FilterBlock>
      {activeFilters > 0 && (
        <button onClick={clearAll} className="mt-4 w-full rounded-full border border-ink py-2.5 text-sm font-medium transition-colors hover:bg-ink hover:text-white">
          Clear all filters ({activeFilters})
        </button>
      )}
    </>
  )

  return (
    <div className="pt-8 sm:pt-12">
      <h1 className="font-display text-[clamp(32px,4vw,56px)] leading-none tracking-[0.01em]">
        {q ? `RESULTS FOR “${q.toUpperCase()}”` : 'ALL PRODUCTS'}
      </h1>
      <p className="mt-2 text-[15px] text-gray-500">
        {results.length} product{results.length === 1 ? '' : 's'}
        {category.length > 0 && ` in ${category.join(', ')}`}
      </p>

      <div className="mt-8 flex gap-10">
        {/* sidebar filters */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <SlidersHorizontal size={15} /> Filters
          </div>
          {filterPanel}
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium lg:hidden"
            >
              <SlidersHorizontal size={15} /> Filters {activeFilters > 0 && `(${activeFilters})`}
            </button>
            <div className="relative ml-auto">
              <select
                value={sort}
                onChange={(e) => {
                  params.set('sort', e.target.value)
                  setParams(params, { replace: true })
                }}
                className="appearance-none rounded-full border border-gray-200 bg-white py-2.5 pl-5 pr-10 text-sm font-medium outline-none transition-colors hover:border-ink"
                aria-label="Sort products"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    Sort: {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={15} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
          </div>

          {loading ? (
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : results.length === 0 ? (
            <EmptyState
              icon={<SearchIcon size={28} />}
              title="NO PRODUCTS FOUND"
              text="Try a different search term or loosen the filters."
              cta="Clear filters"
              to="/search"
            />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3"
            >
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[80] bg-ink/50 lg:hidden" onClick={() => setFiltersOpen(false)}>
          <div
            className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-[28px] bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[22px]">FILTERS</h3>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close filters" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f0f0]">
                <X size={18} />
              </button>
            </div>
            {filterPanel}
            <button onClick={() => setFiltersOpen(false)} className="mt-5 w-full rounded-full bg-lime py-3.5 font-medium">
              Show {results.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
