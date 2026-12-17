import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { productById, products } from '../data'
import { useStore } from '../store'
import { titleCase } from './ProductCard'
import { Drawer, EmptyState, Price, Qty } from './ui'

export default function CartDrawer() {
  const { state, dispatch, ui, setUi, cartTotals, toast } = useStore()
  const navigate = useNavigate()
  const close = () => setUi((u) => ({ ...u, cartOpen: false }))

  const inCart = new Set(state.cart.map((i) => i.productId))
  const recommended = products.filter((p) => !inCart.has(p.id) && p.stock > 0).slice(0, 2)

  return (
    <Drawer open={ui.cartOpen} onClose={close} title={`YOUR CART (${state.cart.length})`}>
      {state.cart.length === 0 ? (
        <div className="px-6">
          <EmptyState
            icon={<ShoppingBag size={28} />}
            title="YOUR CART IS EMPTY"
            text="Browse the collection and add something beautiful to your space."
          />
          <button
            onClick={() => {
              close()
              navigate('/search')
            }}
            className="mx-auto -mt-8 mb-8 block rounded-full bg-lime px-7 py-3.5 text-[15px] font-medium transition-transform hover:scale-105"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {state.cart.map((item, i) => {
              const p = productById(item.productId)
              if (!p) return null
              return (
                <div key={`${item.productId}-${item.color}-${item.size}`} className="flex gap-4 border-b border-gray-100 py-4">
                  <Link to={`/product/${p.id}`} onClick={close} className="shrink-0">
                    <img
                      src={p.img}
                      alt={p.name}
                      className="h-24 w-24 rounded-2xl bg-[#e9e7e6] object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link to={`/product/${p.id}`} onClick={close}>
                        <h4 className="font-display text-[16px] tracking-[0.02em]">{p.name}</h4>
                      </Link>
                      <button
                        onClick={() => dispatch({ type: 'REMOVE_FROM_CART', index: i })}
                        aria-label="Remove item"
                        className="text-gray-400 transition-colors hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {item.color} · {item.size}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <Qty
                        value={item.qty}
                        onChange={(v) => dispatch({ type: 'SET_QTY', index: i, qty: v })}
                      />
                      <Price price={p.price * item.qty} size="sm" />
                    </div>
                    <button
                      onClick={() => {
                        dispatch({ type: 'SAVE_FOR_LATER', index: i })
                        toast('Saved for later', 'info')
                      }}
                      className="mt-2 self-start text-xs font-medium text-gray-500 underline-offset-2 hover:underline"
                    >
                      Save for later
                    </button>
                  </div>
                </div>
              )
            })}

            {recommended.length > 0 && (
              <div className="mt-6">
                <h4 className="font-display text-[16px] tracking-[0.02em]">YOU MIGHT ALSO LIKE</h4>
                <div className="mt-3 flex flex-col gap-3">
                  {recommended.map((p) => (
                    <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-[#f7f7f7] p-3">
                      <img src={p.img} alt={p.name} className="h-14 w-14 rounded-xl object-cover" />
                      <div className="flex-1">
                        <p className="text-[13px] font-semibold">{titleCase(p.name)}</p>
                        <Price price={p.price} oldPrice={p.oldPrice} size="sm" />
                      </div>
                      <button
                        onClick={() => {
                          dispatch({ type: 'ADD_TO_CART', productId: p.id })
                          toast(`${titleCase(p.name)} added to cart`)
                        }}
                        className="rounded-full bg-lime px-4 py-2 text-xs font-semibold transition-transform hover:scale-105"
                      >
                        Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-gray-100 px-6 py-5">
            <div className="flex items-center justify-between text-[15px]">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-bold">${cartTotals.subtotal}</span>
            </div>
            <p className="mt-1 text-xs text-gray-400">
              Shipping, taxes and promo codes calculated at checkout.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => {
                  close()
                  navigate('/cart')
                }}
                className="flex-1 rounded-full border border-ink py-3.5 text-[15px] font-medium transition-colors hover:bg-ink hover:text-white"
              >
                View Cart
              </button>
              <button
                onClick={() => {
                  close()
                  navigate('/checkout')
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-lime py-3.5 text-[15px] font-medium transition-transform hover:scale-[1.03]"
              >
                Checkout <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </>
      )}
    </Drawer>
  )
}
