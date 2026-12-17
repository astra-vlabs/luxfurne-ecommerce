import { useState } from 'react'
import {
  Bell,
  CreditCard,
  Heart,
  LayoutDashboard,
  MapPin,
  Package,
  Plus,
  RotateCcw,
  Settings,
  ShoppingBag,
  Star,
  Trash2,
} from 'lucide-react'
import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { titleCase } from '../components/ProductCard'
import { EmptyState, Price, Stars } from '../components/ui'
import { productById, products, TRACKING_STAGES } from '../data'
import { useStore, type Address, type PaymentCard } from '../store'

const NAV = [
  { to: '/account', label: 'Dashboard', icon: <LayoutDashboard size={16} />, end: true },
  { to: '/account/orders', label: 'Orders', icon: <Package size={16} /> },
  { to: '/account/wishlist', label: 'Wishlist', icon: <Heart size={16} /> },
  { to: '/account/addresses', label: 'Addresses', icon: <MapPin size={16} /> },
  { to: '/account/payments', label: 'Payment Methods', icon: <CreditCard size={16} /> },
  { to: '/account/reviews', label: 'My Reviews', icon: <Star size={16} /> },
  { to: '/account/notifications', label: 'Notifications', icon: <Bell size={16} /> },
  { to: '/account/settings', label: 'Profile Settings', icon: <Settings size={16} /> },
]

export default function AccountPage() {
  const { state } = useStore()
  const unread = state.notifications.filter((n) => !n.read).length

  return (
    <div className="pt-8 sm:pt-12">
      <h1 className="font-display text-[clamp(32px,4vw,56px)] tracking-[0.01em]">MY ACCOUNT</h1>
      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:gap-12">
        <aside className="lg:w-60 lg:shrink-0">
          <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium transition-colors ${
                    isActive ? 'bg-ink text-white' : 'bg-[#f7f7f7] text-gray-600 hover:bg-[#ededed]'
                  }`
                }
              >
                {n.icon} {n.label}
                {n.label === 'Notifications' && unread > 0 && (
                  <span className="ml-auto rounded-full bg-lime px-2 py-0.5 text-[10px] font-bold text-ink">
                    {unread}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </aside>
        <div className="min-w-0 flex-1">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="orders" element={<Orders />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="addresses" element={<Addresses />} />
            <Route path="payments" element={<Payments />} />
            <Route path="reviews" element={<MyReviews />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<ProfileSettings />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

/* ---------- Dashboard ---------- */
function Dashboard() {
  const { state } = useStore()
  const stats = [
    { label: 'Orders placed', value: state.orders.length, to: '/account/orders' },
    { label: 'Wishlist items', value: state.wishlist.length, to: '/account/wishlist' },
    { label: 'Reviews written', value: state.myReviews.length, to: '/account/reviews' },
    { label: 'Saved addresses', value: state.addresses.length, to: '/account/addresses' },
  ]
  return (
    <div>
      <div className="rounded-[24px] bg-ink p-6 text-white sm:p-8">
        <p className="text-sm text-white/60">Welcome back,</p>
        <h2 className="mt-1 font-display text-[clamp(26px,3vw,40px)] tracking-[0.01em]">
          {state.profile.name.toUpperCase()}
        </h2>
        <p className="mt-2 text-sm text-white/70">
          {state.profile.email} · Member since 2024 · <span className="text-lime-soft">Gold tier</span>
        </p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="rounded-[20px] bg-[#f7f7f7] p-5 transition-all hover:-translate-y-1 hover:shadow-md">
            <p className="font-display text-[34px] leading-none">{s.value}</p>
            <p className="mt-1.5 text-xs text-gray-500">{s.label}</p>
          </Link>
        ))}
      </div>
      <h3 className="mt-8 font-display text-[24px] tracking-[0.02em]">RECENT ORDERS</h3>
      {state.orders.length === 0 ? (
        <p className="mt-3 rounded-2xl bg-[#f7f7f7] p-5 text-sm text-gray-500">
          No orders yet — your purchases will appear here.{' '}
          <Link to="/search" className="font-medium text-ink underline-offset-2 hover:underline">Start shopping</Link>
        </p>
      ) : (
        <div className="mt-3 flex flex-col gap-3">
          {state.orders.slice(0, 3).map((o) => (
            <OrderCard key={o.id} orderId={o.id} />
          ))}
        </div>
      )}
    </div>
  )
}

/* ---------- Orders ---------- */
function OrderCard({ orderId }: { orderId: string }) {
  const { state, dispatch, toast, setUi } = useStore()
  const navigate = useNavigate()
  const o = state.orders.find((x) => x.id === orderId)
  if (!o) return null
  const delivered = o.stageIndex === TRACKING_STAGES.length - 1
  return (
    <div className="rounded-[20px] border border-gray-100 p-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex -space-x-3">
          {o.items.slice(0, 3).map((i, idx) => {
            const p = productById(i.productId)
            return p ? (
              <img key={idx} src={p.img} alt="" className="h-12 w-12 rounded-xl border-2 border-white bg-[#e9e7e6] object-cover" />
            ) : null
          })}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-bold">{o.id}</p>
          <p className="text-xs text-gray-500">
            {new Date(o.placedAt).toLocaleDateString()} · {o.items.length} item(s) · ${o.total}
          </p>
        </div>
        <span className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${delivered ? 'bg-lime' : 'bg-[#f0f0f0]'}`}>
          {TRACKING_STAGES[o.stageIndex]}
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/track/${o.id}`)}
            className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-105"
          >
            Track
          </button>
          <button
            onClick={() => {
              o.items.forEach((i) => dispatch({ type: 'ADD_TO_CART', productId: i.productId, qty: i.qty, color: i.color, size: i.size }))
              toast('Order items added to cart')
              setUi((u) => ({ ...u, cartOpen: true }))
            }}
            className="flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-xs font-semibold transition-colors hover:border-ink"
          >
            <RotateCcw size={12} /> Reorder
          </button>
        </div>
      </div>
    </div>
  )
}

function Orders() {
  const { state } = useStore()
  if (state.orders.length === 0)
    return (
      <EmptyState
        icon={<Package size={28} />}
        title="NO ORDERS YET"
        text="When you place an order it will show up here with live tracking."
        cta="Start Shopping"
        to="/search"
      />
    )
  return (
    <div className="flex flex-col gap-3">
      {state.orders.map((o) => (
        <OrderCard key={o.id} orderId={o.id} />
      ))}
    </div>
  )
}

/* ---------- Wishlist ---------- */
function Wishlist() {
  const { state, dispatch, toast, setUi } = useStore()
  const items = state.wishlist.map(productById).filter(Boolean) as NonNullable<ReturnType<typeof productById>>[]
  if (items.length === 0)
    return (
      <EmptyState
        icon={<Heart size={28} />}
        title="YOUR WISHLIST IS EMPTY"
        text="Tap the heart on any product to save it here for later."
        cta="Discover Products"
        to="/search"
      />
    )
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((p) => (
        <div key={p.id} className="flex items-center gap-4 rounded-[20px] border border-gray-100 p-4">
          <Link to={`/product/${p.id}`}>
            <img src={p.img} alt={p.name} className="h-20 w-20 rounded-2xl bg-[#e9e7e6] object-cover" />
          </Link>
          <div className="min-w-0 flex-1">
            <Link to={`/product/${p.id}`} className="block truncate font-display text-[17px] tracking-[0.02em]">
              {p.name}
            </Link>
            <Price price={p.price} oldPrice={p.oldPrice} size="sm" />
            <p className={`mt-0.5 text-xs ${p.stock === 0 ? 'text-red-500' : 'text-green-600'}`}>
              {p.stock === 0 ? 'Out of stock' : 'In stock'}
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <button
              disabled={p.stock === 0}
              onClick={() => {
                dispatch({ type: 'ADD_TO_CART', productId: p.id })
                dispatch({ type: 'TOGGLE_WISHLIST', productId: p.id })
                toast(`${titleCase(p.name)} moved to cart`)
                setUi((u) => ({ ...u, cartOpen: true }))
              }}
              className="flex items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-xs font-semibold transition-transform hover:scale-105 disabled:opacity-40"
            >
              <ShoppingBag size={12} /> Move to cart
            </button>
            <button
              onClick={() => {
                dispatch({ type: 'TOGGLE_WISHLIST', productId: p.id })
                toast('Removed from wishlist', 'info')
              }}
              className="text-xs text-gray-400 hover:text-red-500"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ---------- Addresses ---------- */
function Addresses() {
  const { state, dispatch, toast } = useStore()
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ label: '', name: '', line1: '', city: '', state: '', zip: '', phone: '' })
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {state.addresses.map((a) => (
          <div key={a.id} className={`rounded-[20px] border-2 p-5 ${a.default ? 'border-ink' : 'border-gray-100'}`}>
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 font-bold">
                <MapPin size={14} /> {a.label}
                {a.default && <span className="rounded-full bg-lime px-2.5 py-0.5 text-[10px] font-bold">Default</span>}
              </p>
              <button
                onClick={() => {
                  dispatch({ type: 'REMOVE_ADDRESS', id: a.id })
                  toast('Address removed', 'info')
                }}
                aria-label="Remove address"
                className="text-gray-400 hover:text-red-500"
              >
                <Trash2 size={15} />
              </button>
            </div>
            <p className="mt-2.5 text-sm text-gray-600">
              {a.name}<br />{a.line1}<br />{a.city}, {a.state} {a.zip}<br />{a.phone}
            </p>
            {!a.default && (
              <button
                onClick={() => dispatch({ type: 'SET_DEFAULT_ADDRESS', id: a.id })}
                className="mt-3 text-xs font-semibold underline-offset-2 hover:underline"
              >
                Set as default
              </button>
            )}
          </div>
        ))}
        <button
          onClick={() => setAdding(true)}
          className="flex min-h-44 flex-col items-center justify-center gap-2 rounded-[20px] border-2 border-dashed border-gray-200 text-gray-400 transition-colors hover:border-ink hover:text-ink"
        >
          <Plus size={22} /> <span className="text-sm font-medium">Add new address</span>
        </button>
      </div>
      {adding && (
        <form
          className="mt-5 grid gap-3 rounded-[20px] bg-[#f7f7f7] p-5 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault()
            if (!form.label || !form.line1 || !form.city) {
              toast('Fill in label, address and city', 'error')
              return
            }
            dispatch({ type: 'ADD_ADDRESS', address: { ...form, id: `addr-${Date.now()}` } as Address })
            toast('Address added')
            setAdding(false)
            setForm({ label: '', name: '', line1: '', city: '', state: '', zip: '', phone: '' })
          }}
        >
          {(
            [
              ['label', 'Label (Home, Office…)'],
              ['name', 'Recipient name'],
              ['line1', 'Street address'],
              ['city', 'City'],
              ['state', 'State'],
              ['zip', 'ZIP'],
              ['phone', 'Phone'],
            ] as const
          ).map(([k, ph]) => (
            <input
              key={k}
              value={form[k]}
              onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              placeholder={ph}
              className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-ink"
            />
          ))}
          <div className="flex gap-2 sm:col-span-2">
            <button type="submit" className="rounded-full bg-lime px-6 py-3 text-sm font-semibold transition-transform hover:scale-105">
              Save address
            </button>
            <button type="button" onClick={() => setAdding(false)} className="rounded-full border border-gray-200 px-6 py-3 text-sm font-medium">
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

/* ---------- Payments ---------- */
function Payments() {
  const { state, dispatch, toast } = useStore()
  const [adding, setAdding] = useState(false)
  const [num, setNum] = useState('')
  const [exp, setExp] = useState('')
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {state.cards.map((c) => (
          <div key={c.id} className="relative overflow-hidden rounded-[20px] bg-ink p-5 text-white">
            <div className="flex items-center justify-between">
              <CreditCard size={20} className="text-lime-soft" />
              <button
                onClick={() => {
                  dispatch({ type: 'REMOVE_CARD', id: c.id })
                  toast('Card removed', 'info')
                }}
                aria-label="Remove card"
                className="text-white/50 hover:text-red-400"
              >
                <Trash2 size={15} />
              </button>
            </div>
            <p className="mt-6 font-display text-[22px] tracking-[0.12em]">•••• •••• •••• {c.last4}</p>
            <div className="mt-3 flex justify-between text-xs text-white/60">
              <span>{c.brand}{c.default ? ' · Default' : ''}</span>
              <span>Exp {c.expiry}</span>
            </div>
          </div>
        ))}
        <button
          onClick={() => setAdding(true)}
          className="flex min-h-36 flex-col items-center justify-center gap-2 rounded-[20px] border-2 border-dashed border-gray-200 text-gray-400 transition-colors hover:border-ink hover:text-ink"
        >
          <Plus size={22} /> <span className="text-sm font-medium">Add new card</span>
        </button>
      </div>
      {adding && (
        <form
          className="mt-5 flex flex-wrap gap-3 rounded-[20px] bg-[#f7f7f7] p-5"
          onSubmit={(e) => {
            e.preventDefault()
            const clean = num.replace(/\s/g, '')
            if (clean.length < 12 || !exp) {
              toast('Enter a valid card number and expiry', 'error')
              return
            }
            dispatch({
              type: 'ADD_CARD',
              card: { id: `card-${Date.now()}`, brand: clean.startsWith('5') ? 'Mastercard' : 'Visa', last4: clean.slice(-4), expiry: exp } as PaymentCard,
            })
            toast('Card added')
            setAdding(false)
            setNum('')
            setExp('')
          }}
        >
          <input value={num} onChange={(e) => setNum(e.target.value)} placeholder="Card number" className="min-w-52 flex-1 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-ink" />
          <input value={exp} onChange={(e) => setExp(e.target.value)} placeholder="MM/YY" className="w-28 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-ink" />
          <button type="submit" className="rounded-full bg-lime px-6 py-3 text-sm font-semibold transition-transform hover:scale-105">Save</button>
          <button type="button" onClick={() => setAdding(false)} className="rounded-full border border-gray-200 px-6 py-3 text-sm font-medium">Cancel</button>
        </form>
      )}
    </div>
  )
}

/* ---------- My Reviews ---------- */
function MyReviews() {
  const { state, dispatch, toast } = useStore()
  const [productId, setProductId] = useState(products[0].id)
  const [rating, setRating] = useState(5)
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  return (
    <div>
      <form
        className="rounded-[20px] bg-[#f7f7f7] p-5"
        onSubmit={(e) => {
          e.preventDefault()
          if (!title.trim() || !text.trim()) {
            toast('Add a title and review text', 'error')
            return
          }
          dispatch({
            type: 'ADD_REVIEW',
            review: { productId, rating, title, text, date: new Date().toLocaleDateString() },
          })
          toast('Review submitted — thank you!')
          setTitle('')
          setText('')
        }}
      >
        <h3 className="font-display text-[20px] tracking-[0.02em]">WRITE A REVIEW</h3>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className="rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none"
            aria-label="Product to review"
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>{titleCase(p.name)}</option>
            ))}
          </select>
          <span className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((r) => (
              <button key={r} type="button" onClick={() => setRating(r)} aria-label={`${r} stars`}>
                <Star size={20} className={r <= rating ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'} />
              </button>
            ))}
          </span>
        </div>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Review title" className="mt-3 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-ink" />
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Share your experience…" rows={3} className="mt-3 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-ink" />
        <button type="submit" className="mt-3 rounded-full bg-lime px-6 py-3 text-sm font-semibold transition-transform hover:scale-105">
          Submit review
        </button>
      </form>

      <div className="mt-6 flex flex-col gap-3">
        {state.myReviews.length === 0 ? (
          <p className="rounded-2xl border border-gray-100 p-5 text-sm text-gray-500">
            You haven't written any reviews yet.
          </p>
        ) : (
          state.myReviews.map((r, i) => {
            const p = productById(r.productId)
            return (
              <div key={i} className="flex gap-4 rounded-[20px] border border-gray-100 p-4">
                {p && <img src={p.img} alt="" className="h-16 w-16 rounded-2xl bg-[#e9e7e6] object-cover" />}
                <div>
                  <p className="text-xs text-gray-400">{p ? titleCase(p.name) : r.productId} · {r.date}</p>
                  <Stars rating={r.rating} size={13} />
                  <p className="mt-1 text-sm font-semibold">{r.title}</p>
                  <p className="text-sm text-gray-600">{r.text}</p>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

/* ---------- Notifications ---------- */
function Notifications() {
  const { state, dispatch } = useStore()
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{state.notifications.filter((n) => !n.read).length} unread</p>
        <button
          onClick={() => dispatch({ type: 'MARK_NOTIFICATIONS_READ' })}
          className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium transition-colors hover:border-ink"
        >
          Mark all as read
        </button>
      </div>
      <div className="mt-4 flex flex-col gap-3">
        {state.notifications.map((n) => (
          <div key={n.id} className={`flex gap-4 rounded-[20px] p-5 ${n.read ? 'border border-gray-100' : 'bg-lime/25'}`}>
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${n.type === 'order' ? 'bg-ink text-lime' : 'bg-lime text-ink'}`}>
              {n.type === 'order' ? <Package size={17} /> : <Bell size={17} />}
            </span>
            <div>
              <p className="text-sm font-bold">{n.title}</p>
              <p className="mt-0.5 text-sm text-gray-600">{n.text}</p>
              <p className="mt-1 text-xs text-gray-400">{new Date(n.date).toLocaleString()}</p>
            </div>
            {!n.read && <span className="ml-auto mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-ink" />}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Profile settings ---------- */
function ProfileSettings() {
  const { state, dispatch, toast } = useStore()
  const [form, setForm] = useState(state.profile)
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  return (
    <div className="flex max-w-xl flex-col gap-6">
      <form
        className="rounded-[20px] bg-[#f7f7f7] p-5"
        onSubmit={(e) => {
          e.preventDefault()
          if (!form.name.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
            toast('Enter a valid name and email', 'error')
            return
          }
          dispatch({ type: 'UPDATE_PROFILE', profile: form })
          toast('Profile updated')
        }}
      >
        <h3 className="font-display text-[20px] tracking-[0.02em]">PERSONAL DETAILS</h3>
        <div className="mt-4 grid gap-3">
          {(
            [
              ['name', 'Full name'],
              ['email', 'Email'],
              ['phone', 'Phone'],
            ] as const
          ).map(([k, ph]) => (
            <input
              key={k}
              value={form[k]}
              onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              placeholder={ph}
              className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-ink"
            />
          ))}
        </div>
        <button type="submit" className="mt-4 rounded-full bg-lime px-6 py-3 text-sm font-semibold transition-transform hover:scale-105">
          Save changes
        </button>
      </form>

      <form
        className="rounded-[20px] bg-[#f7f7f7] p-5"
        onSubmit={(e) => {
          e.preventDefault()
          if (pw.next.length < 8) {
            toast('New password must be at least 8 characters', 'error')
            return
          }
          if (pw.next !== pw.confirm) {
            toast('Passwords do not match', 'error')
            return
          }
          setPw({ current: '', next: '', confirm: '' })
          toast('Password updated')
        }}
      >
        <h3 className="font-display text-[20px] tracking-[0.02em]">PASSWORD</h3>
        <div className="mt-4 grid gap-3">
          {(
            [
              ['current', 'Current password'],
              ['next', 'New password'],
              ['confirm', 'Confirm new password'],
            ] as const
          ).map(([k, ph]) => (
            <input
              key={k}
              type="password"
              value={pw[k]}
              onChange={(e) => setPw({ ...pw, [k]: e.target.value })}
              placeholder={ph}
              className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-ink"
            />
          ))}
        </div>
        <button type="submit" className="mt-4 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105">
          Update password
        </button>
      </form>
    </div>
  )
}
