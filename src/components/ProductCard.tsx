import { motion } from 'framer-motion'
import { Eye, Heart, Scale, Share2, ShoppingBag, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../data'
import { useStore } from '../store'

export default function ProductCard({ product }: { product: Product }) {
  const { state, dispatch, toast, setUi } = useStore()
  const wished = state.wishlist.includes(product.id)
  const compared = state.compare.includes(product.id)

  const addToCart = () => {
    if (product.stock === 0) {
      toast('This item is currently out of stock', 'error')
      return
    }
    dispatch({ type: 'ADD_TO_CART', productId: product.id })
    toast(`${titleCase(product.name)} added to cart`)
    setUi((u) => ({ ...u, cartOpen: true }))
  }

  const actions = [
    {
      icon: <Eye size={16} />,
      label: 'Quick view',
      active: false,
      onClick: () => setUi((u) => ({ ...u, quickViewId: product.id })),
    },
    {
      icon: <Heart size={16} className={wished ? 'fill-red-500 text-red-500' : ''} />,
      label: wished ? 'Remove from wishlist' : 'Add to wishlist',
      active: wished,
      onClick: () => {
        dispatch({ type: 'TOGGLE_WISHLIST', productId: product.id })
        toast(wished ? 'Removed from wishlist' : 'Added to wishlist', wished ? 'info' : 'success')
      },
    },
    {
      icon: <Scale size={16} />,
      label: compared ? 'Remove from compare' : 'Compare',
      active: compared,
      onClick: () => {
        if (!compared && state.compare.length >= 4) {
          toast('You can compare up to 4 products', 'error')
          return
        }
        dispatch({ type: 'TOGGLE_COMPARE', productId: product.id })
        toast(compared ? 'Removed from compare' : 'Added to compare', 'info')
      },
    },
    {
      icon: <Share2 size={16} />,
      label: 'Share',
      active: false,
      onClick: () => {
        navigator.clipboard?.writeText(`${location.origin}/product/${product.id}`).catch(() => {})
        toast('Product link copied to clipboard', 'info')
      },
    },
  ]

  return (
    <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className="group">
      <div className="relative overflow-hidden rounded-[22px] bg-[#e9e7e6] [container-type:inline-size]">
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <img
            src={product.img}
            alt={product.name}
            className="aspect-[545/520] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </Link>

        {/* badges */}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.badges.map((b) => (
            <span
              key={b}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                b.startsWith('-') ? 'bg-lime text-ink' : 'bg-ink text-white'
              }`}
            >
              {b}
            </span>
          ))}
          {product.stock === 0 && (
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-red-500">
              Out of stock
            </span>
          )}
        </div>

        {/* hover action panel */}
        <div className="absolute right-3 top-3 flex translate-x-3 flex-col gap-1.5 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          {actions.map((a) => (
            <button
              key={a.label}
              title={a.label}
              aria-label={a.label}
              onClick={a.onClick}
              className={`flex h-9 w-9 items-center justify-center rounded-full shadow-md transition-all hover:scale-110 ${
                a.active ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-lime'
              }`}
            >
              {a.icon}
            </button>
          ))}
        </div>

        {/* cart notch */}
        <div className="absolute bottom-0 right-0 rounded-tl-[20px] bg-white pb-[1.2cqw] pl-[2cqw] pr-[1.2cqw] pt-[2cqw]">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={addToCart}
            className={`flex h-[17cqw] w-[17cqw] items-center justify-center rounded-[4.2cqw] transition-transform hover:scale-105 ${
              product.lime ? 'bg-lime text-ink' : 'bg-ink text-white'
            }`}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="h-[42%] w-[42%]" />
          </motion.button>
          <span className="curve-br bottom-0 right-full" />
          <span className="curve-br bottom-full right-0" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-display text-[20px] tracking-[0.02em] transition-colors hover:text-gray-500">
            {product.name}
          </h3>
        </Link>
        <Link
          to={`/product/${product.id}#reviews`}
          className="flex items-center gap-1.5"
          title={`${product.rating} stars · ${product.reviewsCount} reviews`}
        >
          <Star size={16} className="fill-amber-400 text-amber-400" />
          <span className="text-[14px] font-semibold">
            {String(product.reviewsCount).padStart(2, '0')}
          </span>
        </Link>
      </div>
      <div className="mt-1.5 flex items-center gap-2 text-[17px]">
        <span className="font-bold">${product.price}</span>
        <span className="text-gray-400 line-through">${product.oldPrice}</span>
      </div>
    </motion.div>
  )
}

export function titleCase(s: string) {
  return s
    .toLowerCase()
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}
