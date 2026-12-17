import { Scale, ShoppingBag, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { titleCase } from '../components/ProductCard'
import { EmptyState, Price, Stars } from '../components/ui'
import { productById } from '../data'
import { useStore } from '../store'

export default function ComparePage() {
  const { state, dispatch, toast, setUi } = useStore()
  const items = state.compare.map(productById).filter(Boolean) as NonNullable<ReturnType<typeof productById>>[]

  if (items.length === 0) {
    return (
      <div className="pt-12">
        <h1 className="font-display text-[clamp(32px,4vw,56px)] tracking-[0.01em]">COMPARE PRODUCTS</h1>
        <EmptyState
          icon={<Scale size={28} />}
          title="NOTHING TO COMPARE"
          text="Add up to 4 products to compare side by side — use the scale icon on any product card."
          cta="Browse Products"
          to="/search"
        />
      </div>
    )
  }

  const rows: { label: string; render: (p: (typeof items)[number]) => React.ReactNode }[] = [
    { label: 'Price', render: (p) => <Price price={p.price} oldPrice={p.oldPrice} size="sm" /> },
    { label: 'Rating', render: (p) => <span className="flex items-center gap-1.5"><Stars rating={p.rating} size={13} /><span className="text-xs text-gray-500">({p.reviewsCount})</span></span> },
    { label: 'Brand', render: (p) => p.brand },
    { label: 'Category', render: (p) => p.category },
    { label: 'Colors', render: (p) => (
      <span className="flex gap-1.5">{p.colors.map((c) => <span key={c.name} title={c.name} className="h-5 w-5 rounded-full border border-white shadow" style={{ backgroundColor: c.hex }} />)}</span>
    )},
    { label: 'Materials', render: (p) => p.materials.join(', ') },
    { label: 'Sizes', render: (p) => p.sizes.join(', ') },
    { label: 'Dimensions', render: (p) => p.dimensions },
    { label: 'Availability', render: (p) => (
      <span className={p.stock === 0 ? 'font-medium text-red-500' : 'font-medium text-green-600'}>
        {p.stock === 0 ? 'Out of stock' : `${p.stock} in stock`}
      </span>
    )},
    { label: 'Sold', render: (p) => p.sold.toLocaleString() },
  ]

  return (
    <div className="pt-8 sm:pt-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-[clamp(32px,4vw,56px)] tracking-[0.01em]">
          COMPARE ({items.length})
        </h1>
        <button
          onClick={() => dispatch({ type: 'CLEAR_COMPARE' })}
          className="rounded-full border border-gray-200 px-6 py-3 text-sm font-medium transition-colors hover:border-ink"
        >
          Clear all
        </button>
      </div>

      <div className="mt-8 overflow-x-auto pb-4">
        <table className="w-full min-w-[640px] border-separate border-spacing-0">
          <thead>
            <tr>
              <th className="w-36 min-w-36" />
              {items.map((p) => (
                <th key={p.id} className="min-w-52 p-3 text-left align-top">
                  <div className="relative">
                    <button
                      onClick={() => dispatch({ type: 'TOGGLE_COMPARE', productId: p.id })}
                      aria-label="Remove from compare"
                      className="absolute -right-1 -top-1 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow transition-colors hover:bg-red-500 hover:text-white"
                    >
                      <X size={13} />
                    </button>
                    <Link to={`/product/${p.id}`}>
                      <img src={p.img} alt={p.name} className="aspect-square w-full rounded-[20px] bg-[#e9e7e6] object-cover" />
                      <p className="mt-3 font-display text-[17px] tracking-[0.02em]">{p.name}</p>
                    </Link>
                    <button
                      onClick={() => {
                        dispatch({ type: 'ADD_TO_CART', productId: p.id })
                        toast(`${titleCase(p.name)} added to cart`)
                        setUi((u) => ({ ...u, cartOpen: true }))
                      }}
                      disabled={p.stock === 0}
                      className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full bg-lime py-2.5 text-sm font-semibold transition-transform hover:scale-[1.03] disabled:opacity-40"
                    >
                      <ShoppingBag size={14} /> Add to Cart
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label}>
                <td className={`px-3 py-3.5 text-sm font-semibold ${i % 2 === 0 ? 'bg-[#f7f7f7]' : ''} ${i === 0 ? 'rounded-tl-2xl' : ''} ${i === rows.length - 1 ? 'rounded-bl-2xl' : ''}`}>
                  {row.label}
                </td>
                {items.map((p) => (
                  <td key={p.id} className={`px-3 py-3.5 text-sm text-gray-600 ${i % 2 === 0 ? 'bg-[#f7f7f7]' : ''}`}>
                    {row.render(p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
