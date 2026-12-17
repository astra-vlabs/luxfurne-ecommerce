import { useState } from 'react'
import { ArrowRight, ShoppingBag, Tag, Trash2, Truck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { titleCase } from '../components/ProductCard'
import ProductRow from '../components/ProductRow'
import { EmptyState, Price, Qty } from '../components/ui'
import { productById, products, promoCodes } from '../data'
import { useStore } from '../store'

export default function CartPage() {
  const { state, dispatch, cartTotals, toast } = useStore()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [zip, setZip] = useState('')
  const [shippingEstimated, setShippingEstimated] = useState(false)

  const inCart = new Set(state.cart.map((i) => i.productId))
  const crossSell = products.filter((p) => !inCart.has(p.id) && p.stock > 0).slice(0, 3)

  const applyPromo = () => {
    const c = code.trim().toUpperCase()
    if (promoCodes[c]) {
      dispatch({ type: 'SET_PROMO', code: c })
      toast(`Promo applied — ${promoCodes[c].label}`)
    } else {
      toast('Invalid promo code. Try LUXE10.', 'error')
    }
  }

  if (state.cart.length === 0 && state.savedForLater.length === 0) {
    return (
      <div className="pt-12">
        <h1 className="font-display text-[clamp(32px,4vw,56px)] tracking-[0.01em]">YOUR CART</h1>
        <EmptyState
          icon={<ShoppingBag size={28} />}
          title="NOTHING HERE YET"
          text="Your cart is empty. Find something that makes your space feel like home."
          cta="Start Shopping"
          to="/search"
        />
        <ProductRow title="POPULAR RIGHT NOW" products={[...products].sort((a, b) => b.views - a.views).slice(0, 3)} />
      </div>
    )
  }

  return (
    <div className="pt-8 sm:pt-12">
      <h1 className="font-display text-[clamp(32px,4vw,56px)] tracking-[0.01em]">
        YOUR CART ({state.cart.length})
      </h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          {/* items */}
          <div className="overflow-hidden rounded-[24px] border border-gray-100">
            {state.cart.map((item, i) => {
              const p = productById(item.productId)
              if (!p) return null
              return (
                <div
                  key={`${item.productId}-${item.color}-${item.size}`}
                  className={`flex flex-col gap-4 p-5 sm:flex-row sm:items-center ${i > 0 ? 'border-t border-gray-100' : ''}`}
                >
                  <Link to={`/product/${p.id}`} className="shrink-0">
                    <img src={p.img} alt={p.name} className="h-28 w-28 rounded-2xl bg-[#e9e7e6] object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link to={`/product/${p.id}`}>
                      <h3 className="font-display text-[19px] tracking-[0.02em]">{p.name}</h3>
                    </Link>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {item.color} · {item.size} · {p.brand}
                    </p>
                    <Price price={p.price} oldPrice={p.oldPrice} size="sm" />
                  </div>
                  <div className="flex items-center gap-5">
                    <Qty value={item.qty} onChange={(v) => dispatch({ type: 'SET_QTY', index: i, qty: v })} />
                    <span className="w-20 text-right text-[17px] font-bold">${p.price * item.qty}</span>
                    <div className="flex flex-col items-end gap-1.5">
                      <button
                        onClick={() => dispatch({ type: 'REMOVE_FROM_CART', index: i })}
                        aria-label="Remove"
                        className="text-gray-400 transition-colors hover:text-red-500"
                      >
                        <Trash2 size={17} />
                      </button>
                      <button
                        onClick={() => {
                          dispatch({ type: 'SAVE_FOR_LATER', index: i })
                          toast('Saved for later', 'info')
                        }}
                        className="whitespace-nowrap text-xs text-gray-500 underline-offset-2 hover:underline"
                      >
                        Save for later
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
            {state.cart.length === 0 && (
              <p className="p-8 text-center text-gray-500">All items moved to “Saved for later”.</p>
            )}
          </div>

          {/* saved for later */}
          {state.savedForLater.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-[26px] tracking-[0.02em]">
                SAVED FOR LATER ({state.savedForLater.length})
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {state.savedForLater.map((item, i) => {
                  const p = productById(item.productId)
                  if (!p) return null
                  return (
                    <div key={`${item.productId}-${i}`} className="flex items-center gap-4 rounded-[20px] bg-[#f7f7f7] p-4">
                      <img src={p.img} alt={p.name} className="h-16 w-16 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{titleCase(p.name)}</p>
                        <Price price={p.price} size="sm" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <button
                          onClick={() => dispatch({ type: 'MOVE_TO_CART', index: i })}
                          className="rounded-full bg-lime px-4 py-1.5 text-xs font-semibold transition-transform hover:scale-105"
                        >
                          Move to cart
                        </button>
                        <button
                          onClick={() => dispatch({ type: 'REMOVE_SAVED', index: i })}
                          className="text-xs text-gray-400 hover:text-red-500"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* summary */}
        <aside className="h-fit rounded-[24px] bg-[#f7f7f7] p-6 lg:sticky lg:top-6">
          <h2 className="font-display text-[24px] tracking-[0.02em]">ORDER SUMMARY</h2>

          <div className="mt-5">
            <label className="flex items-center gap-2 text-sm font-semibold">
              <Tag size={14} /> Promo code
            </label>
            <div className="mt-2 flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="LUXE10"
                className="w-full rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-ink"
              />
              <button onClick={applyPromo} className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-105">
                Apply
              </button>
            </div>
            {state.promo && (
              <p className="mt-2 flex items-center justify-between text-xs font-medium text-green-600">
                {state.promo}: {promoCodes[state.promo].label}
                <button onClick={() => dispatch({ type: 'SET_PROMO', code: null })} className="text-gray-400 hover:text-red-500">
                  Remove
                </button>
              </p>
            )}
          </div>

          <div className="mt-5">
            <label className="flex items-center gap-2 text-sm font-semibold">
              <Truck size={14} /> Estimate shipping
            </label>
            <div className="mt-2 flex gap-2">
              <input
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                placeholder="ZIP code"
                className="w-full rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-ink"
              />
              <button
                onClick={() => {
                  if (zip.trim().length >= 4) {
                    setShippingEstimated(true)
                    toast('Shipping estimated for your area', 'info')
                  } else toast('Enter a valid ZIP code', 'error')
                }}
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-105"
              >
                Check
              </button>
            </div>
            {shippingEstimated && (
              <p className="mt-2 text-xs text-green-600">
                {cartTotals.shipping === 0 ? 'Free shipping to your area 🎉' : `Standard delivery to ${zip}: $25 (3–7 days)`}
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-gray-200 pt-5 text-[15px]">
            <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="font-semibold">${cartTotals.subtotal}</span></div>
            {cartTotals.discount > 0 && (
              <div className="flex justify-between text-green-600"><span>Discount</span><span>-${cartTotals.discount}</span></div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-500">Shipping</span>
              <span className="font-semibold">{cartTotals.shipping === 0 ? 'Free' : `$${cartTotals.shipping}`}</span>
            </div>
            <div className="flex justify-between"><span className="text-gray-500">Tax (8%)</span><span className="font-semibold">${cartTotals.tax}</span></div>
            <div className="flex justify-between border-t border-gray-200 pt-3 text-[19px] font-bold">
              <span>Total</span><span>${cartTotals.total}</span>
            </div>
          </div>

          {cartTotals.subtotal > 0 && cartTotals.subtotal - cartTotals.discount < 500 && (
            <p className="mt-3 rounded-2xl bg-lime/40 px-4 py-2.5 text-xs">
              Add <b>${500 - (cartTotals.subtotal - cartTotals.discount)}</b> more for free shipping.
            </p>
          )}

          <button
            disabled={state.cart.length === 0}
            onClick={() => navigate('/checkout')}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-lime py-4 text-[15px] font-semibold transition-transform hover:scale-[1.02] disabled:opacity-40"
          >
            Proceed to Checkout <ArrowRight size={16} />
          </button>
          <Link to="/search" className="mt-3 block text-center text-sm text-gray-500 underline-offset-4 hover:underline">
            Continue shopping
          </Link>
        </aside>
      </div>

      <ProductRow title="CUSTOMERS ALSO BOUGHT" subtitle="Frequently added alongside the items in your cart." products={crossSell} />
    </div>
  )
}
