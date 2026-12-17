import { motion } from 'framer-motion'
import { Check, Copy, MapPin, Package, PackageSearch, Truck } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { titleCase } from '../components/ProductCard'
import { EmptyState } from '../components/ui'
import { productById, TRACKING_STAGES } from '../data'
import { useStore } from '../store'

export default function TrackPage() {
  const { orderId } = useParams()
  const { state, dispatch, toast } = useStore()
  const order = state.orders.find((o) => o.id === orderId)

  if (!order) {
    return (
      <div className="pt-12">
        <h1 className="font-display text-[clamp(32px,4vw,56px)] tracking-[0.01em]">ORDER TRACKING</h1>
        <EmptyState
          icon={<PackageSearch size={28} />}
          title="ORDER NOT FOUND"
          text="We couldn't find that order. Check your order history in your account."
          cta="My Orders"
          to="/account/orders"
        />
      </div>
    )
  }

  const progress = order.stageIndex / (TRACKING_STAGES.length - 1)
  const delivered = order.stageIndex === TRACKING_STAGES.length - 1

  return (
    <div className="pt-8 sm:pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">
            <Link to="/account/orders" className="hover:text-ink">My Orders</Link> / {order.id}
          </p>
          <h1 className="mt-1 font-display text-[clamp(32px,4vw,56px)] leading-none tracking-[0.01em]">
            TRACK ORDER
          </h1>
        </div>
        {!delivered && (
          <button
            onClick={() => {
              dispatch({ type: 'ADVANCE_ORDER', orderId: order.id })
              toast('Tracking updated')
            }}
            className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-105"
          >
            Simulate carrier update
          </button>
        )}
      </div>

      {/* status cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[20px] bg-[#f7f7f7] p-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
            <Package size={13} /> Tracking number
          </p>
          <button
            className="mt-2 flex items-center gap-2 font-bold underline-offset-4 hover:underline"
            onClick={() => {
              navigator.clipboard?.writeText(order.tracking).catch(() => {})
              toast('Tracking number copied', 'info')
            }}
          >
            {order.tracking} <Copy size={13} className="text-gray-400" />
          </button>
        </div>
        <div className="rounded-[20px] bg-[#f7f7f7] p-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
            <Truck size={13} /> Estimated delivery
          </p>
          <p className="mt-2 font-bold">{delivered ? 'Delivered 🎉' : order.eta}</p>
        </div>
        <div className="rounded-[20px] bg-[#f7f7f7] p-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
            <MapPin size={13} /> Shipping to
          </p>
          <p className="mt-2 text-sm font-medium">{order.address}</p>
        </div>
      </div>

      {/* timeline */}
      <div className="mt-12">
        <div className="relative hidden sm:block">
          <div className="absolute left-0 right-0 top-5 h-1 rounded-full bg-gray-200" />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute left-0 top-5 h-1 rounded-full bg-lime"
          />
          <div className="relative flex justify-between">
            {TRACKING_STAGES.map((stage, i) => {
              const done = i <= order.stageIndex
              const current = i === order.stageIndex
              return (
                <div key={stage} className="flex w-24 flex-col items-center text-center">
                  <motion.span
                    initial={false}
                    animate={{ scale: current ? 1.15 : 1 }}
                    className={`z-10 flex h-11 w-11 items-center justify-center rounded-full border-4 border-white shadow ${
                      done ? 'bg-lime' : 'bg-gray-200'
                    }`}
                  >
                    {done ? <Check size={16} /> : <span className="text-xs font-bold text-gray-500">{i + 1}</span>}
                  </motion.span>
                  <p className={`mt-2.5 text-xs font-semibold ${done ? 'text-ink' : 'text-gray-400'}`}>{stage}</p>
                  {current && !delivered && (
                    <span className="mt-1 rounded-full bg-ink px-2 py-0.5 text-[10px] font-semibold text-white">
                      Current
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* mobile vertical timeline */}
        <div className="flex flex-col gap-0 sm:hidden">
          {TRACKING_STAGES.map((stage, i) => {
            const done = i <= order.stageIndex
            return (
              <div key={stage} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${done ? 'bg-lime' : 'bg-gray-200'}`}>
                    {done ? <Check size={14} /> : <span className="text-xs font-bold text-gray-500">{i + 1}</span>}
                  </span>
                  {i < TRACKING_STAGES.length - 1 && (
                    <span className={`h-8 w-0.5 ${i < order.stageIndex ? 'bg-lime' : 'bg-gray-200'}`} />
                  )}
                </div>
                <p className={`pt-2 text-sm font-semibold ${done ? '' : 'text-gray-400'}`}>{stage}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* items */}
      <div className="mt-12 overflow-hidden rounded-[24px] border border-gray-100">
        <div className="bg-[#f7f7f7] px-6 py-4 font-display text-[20px] tracking-[0.02em]">
          ITEMS IN THIS ORDER
        </div>
        {order.items.map((i, idx) => {
          const p = productById(i.productId)
          if (!p) return null
          return (
            <div key={idx} className="flex items-center gap-4 border-t border-gray-100 px-6 py-4">
              <img src={p.img} alt="" className="h-16 w-16 rounded-2xl bg-[#e9e7e6] object-cover" />
              <div className="min-w-0 flex-1">
                <Link to={`/product/${p.id}`} className="font-semibold hover:underline">
                  {titleCase(p.name)}
                </Link>
                <p className="text-sm text-gray-500">{i.color} · {i.size} · Qty {i.qty}</p>
              </div>
              <span className="font-bold">${p.price * i.qty}</span>
            </div>
          )
        })}
        <div className="flex justify-between border-t border-gray-100 bg-[#f7f7f7] px-6 py-4 font-bold">
          <span>Total paid</span>
          <span>${order.total}</span>
        </div>
      </div>
    </div>
  )
}
