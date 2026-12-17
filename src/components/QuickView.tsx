import { useEffect, useState } from 'react'
import { ArrowRight, Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { productById } from '../data'
import { useStore } from '../store'
import { titleCase } from './ProductCard'
import { Modal, Price, Qty, Stars } from './ui'

export default function QuickView() {
  const { state, dispatch, ui, setUi, toast } = useStore()
  const product = ui.quickViewId ? productById(ui.quickViewId) : null
  const [qty, setQty] = useState(1)
  const [img, setImg] = useState(0)
  const close = () => {
    setUi((u) => ({ ...u, quickViewId: null }))
    setQty(1)
    setImg(0)
  }

  useEffect(() => {
    setQty(1)
    setImg(0)
  }, [ui.quickViewId])

  if (!product) return <Modal open={false} onClose={close} children={null} wide />
  const wished = state.wishlist.includes(product.id)

  return (
    <Modal open onClose={close} wide>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <img
            src={product.images[img]}
            alt={product.name}
            className="aspect-square w-full rounded-[22px] bg-[#e9e7e6] object-cover"
          />
          <div className="mt-3 flex gap-2">
            {product.images.map((src, i) => (
              <button
                key={src}
                onClick={() => setImg(i)}
                className={`overflow-hidden rounded-xl border-2 transition-colors ${
                  i === img ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={src} alt="" className="h-16 w-16 object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col">
          <p className="text-sm text-gray-500">
            {product.brand} · {product.category}
          </p>
          <h2 className="mt-1 font-display text-[30px] leading-tight tracking-[0.02em]">
            {product.name}
          </h2>
          <div className="mt-2 flex items-center gap-2">
            <Stars rating={product.rating} />
            <span className="text-sm text-gray-500">
              {product.rating} ({product.reviewsCount} reviews)
            </span>
          </div>
          <div className="mt-3">
            <Price price={product.price} oldPrice={product.oldPrice} size="lg" />
          </div>
          <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-gray-500">
            {product.description}
          </p>
          <p
            className={`mt-3 text-sm font-semibold ${
              product.stock === 0
                ? 'text-red-500'
                : product.stock < 8
                  ? 'text-amber-500'
                  : 'text-green-600'
            }`}
          >
            {product.stock === 0
              ? 'Out of stock'
              : product.stock < 8
                ? `Only ${product.stock} left in stock`
                : 'In stock, ready to ship'}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <Qty value={qty} onChange={setQty} />
            <button
              disabled={product.stock === 0}
              onClick={() => {
                dispatch({ type: 'ADD_TO_CART', productId: product.id, qty })
                toast(`${titleCase(product.name)} added to cart`)
                close()
                setUi((u) => ({ ...u, cartOpen: true, quickViewId: null }))
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-lime py-3.5 text-[15px] font-medium transition-transform hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ShoppingBag size={17} /> Add to Cart
            </button>
            <button
              aria-label="Toggle wishlist"
              onClick={() => {
                dispatch({ type: 'TOGGLE_WISHLIST', productId: product.id })
                toast(wished ? 'Removed from wishlist' : 'Added to wishlist', 'info')
              }}
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors ${
                wished ? 'border-red-200 bg-red-50 text-red-500' : 'border-gray-200 hover:bg-[#f0f0f0]'
              }`}
            >
              <Heart size={18} className={wished ? 'fill-red-500' : ''} />
            </button>
          </div>
          <Link
            to={`/product/${product.id}`}
            onClick={close}
            className="mt-4 flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            View full details <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </Modal>
  )
}
