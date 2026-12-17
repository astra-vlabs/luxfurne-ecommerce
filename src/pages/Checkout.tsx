import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  MapPin,
  Package,
  PartyPopper,
  ShoppingBag,
  Smartphone,
  Truck,
  User,
  Wallet,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { titleCase } from '../components/ProductCard'
import { EmptyState } from '../components/ui'
import { productById } from '../data'
import { useStore, type Order } from '../store'

const STEPS = ['Information', 'Shipping', 'Payment', 'Review', 'Success'] as const

const DELIVERY = [
  { key: 'standard', label: 'Standard Delivery', eta: '3–7 business days', price: 0, note: 'Free over $500, else $25' },
  { key: 'express', label: 'Express Delivery', eta: '1–2 business days', price: 49, note: 'Priority courier' },
  { key: 'whiteglove', label: 'White Glove', eta: 'Scheduled slot', price: 89, note: 'In-room setup + packaging removal' },
]

const PAY_METHODS = [
  { key: 'card', label: 'Credit / Debit Card', icon: <CreditCard size={18} /> },
  { key: 'paypal', label: 'PayPal', icon: <Wallet size={18} /> },
  { key: 'applepay', label: 'Apple Pay', icon: <Smartphone size={18} /> },
  { key: 'googlepay', label: 'Google Pay', icon: <Smartphone size={18} /> },
]

export default function CheckoutPage() {
  const { state, dispatch, cartTotals, toast } = useStore()
  const [step, setStep] = useState(0)
  const [placing, setPlacing] = useState(false)
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null)

  const defaultAddr = state.addresses.find((a) => a.default) ?? state.addresses[0]
  const [info, setInfo] = useState({
    name: state.profile.name,
    email: state.profile.email,
    phone: state.profile.phone,
  })
  const [addr, setAddr] = useState({
    line1: defaultAddr?.line1 ?? '',
    city: defaultAddr?.city ?? '',
    state: defaultAddr?.state ?? '',
    zip: defaultAddr?.zip ?? '',
  })
  const [delivery, setDelivery] = useState('standard')
  const [pay, setPay] = useState('card')
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const deliveryFee = DELIVERY.find((d) => d.key === delivery)?.price ?? 0
  const shipping = delivery === 'standard' ? cartTotals.shipping : deliveryFee
  const total = cartTotals.subtotal - cartTotals.discount + shipping + cartTotals.tax

  const items = useMemo(
    () => state.cart.map((i) => ({ ...i, product: productById(i.productId)! })).filter((i) => i.product),
    [state.cart],
  )

  if (state.cart.length === 0 && !placedOrder) {
    return (
      <div className="pt-12">
        <h1 className="font-display text-[clamp(32px,4vw,56px)] tracking-[0.01em]">CHECKOUT</h1>
        <EmptyState
          icon={<ShoppingBag size={28} />}
          title="YOUR CART IS EMPTY"
          text="Add something to your cart before checking out."
          cta="Browse Products"
          to="/search"
        />
      </div>
    )
  }

  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (step === 0) {
      if (!info.name.trim()) e.name = 'Name is required'
      if (!/\S+@\S+\.\S+/.test(info.email)) e.email = 'Valid email is required'
      if (info.phone.trim().length < 7) e.phone = 'Valid phone is required'
    }
    if (step === 1) {
      if (!addr.line1.trim()) e.line1 = 'Address is required'
      if (!addr.city.trim()) e.city = 'City is required'
      if (!addr.zip.trim()) e.zip = 'ZIP is required'
    }
    if (step === 2 && pay === 'card') {
      if (card.number.replace(/\s/g, '').length < 12) e.number = 'Enter a valid card number'
      if (!/^\d{2}\s*\/\s*\d{2}$/.test(card.expiry)) e.expiry = 'MM/YY'
      if (card.cvc.length < 3) e.cvc = 'CVC'
    }
    setErrors(e)
    if (Object.keys(e).length > 0) toast('Please fix the highlighted fields', 'error')
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (!validate()) return
    setStep((s) => Math.min(s + 1, 3))
    window.scrollTo({ top: 0 })
  }

  const placeOrder = () => {
    setPlacing(true)
    setTimeout(() => {
      const order: Order = {
        id: `LQ-${String(Math.floor(100000 + Math.random() * 900000))}`,
        items: state.cart,
        subtotal: cartTotals.subtotal,
        discount: cartTotals.discount,
        shipping,
        tax: cartTotals.tax,
        total,
        placedAt: new Date().toISOString(),
        stageIndex: 0,
        tracking: `1Z${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
        eta: new Date(Date.now() + 5 * 86400000).toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        }),
        address: `${addr.line1}, ${addr.city}, ${addr.state} ${addr.zip}`,
      }
      dispatch({ type: 'PLACE_ORDER', order })
      setPlacedOrder(order)
      setPlacing(false)
      setStep(4)
      window.scrollTo({ top: 0 })
    }, 1400)
  }

  const field = (
    label: string,
    value: string,
    onChange: (v: string) => void,
    key: string,
    placeholder = '',
    type = 'text',
  ) => (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-1.5 w-full rounded-2xl border bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-ink ${
          errors[key] ? 'border-red-400' : 'border-gray-200'
        }`}
      />
      {errors[key] && <span className="mt-1 block text-xs text-red-500">{errors[key]}</span>}
    </label>
  )

  const stepIcons = [<User size={15} key="u" />, <Truck size={15} key="t" />, <CreditCard size={15} key="c" />, <Package size={15} key="p" />, <Check size={15} key="ck" />]

  return (
    <div className="pt-8 sm:pt-12">
      <h1 className="font-display text-[clamp(32px,4vw,56px)] tracking-[0.01em]">CHECKOUT</h1>

      {/* stepper */}
      <div className="mt-7 flex items-center gap-1 overflow-x-auto pb-2 sm:gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              disabled={i >= step || step === 4}
              onClick={() => i < step && step < 4 && setStep(i)}
              className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                i === step
                  ? 'bg-ink text-white'
                  : i < step
                    ? 'bg-lime text-ink'
                    : 'bg-[#f0f0f0] text-gray-400'
              }`}
            >
              {i < step ? <Check size={14} /> : stepIcons[i]} {s}
            </button>
            {i < STEPS.length - 1 && <span className="h-px w-4 bg-gray-300 sm:w-8" />}
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <section className="rounded-[24px] border border-gray-100 p-6 sm:p-8">
                <h2 className="font-display text-[26px] tracking-[0.02em]">CUSTOMER INFORMATION</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {field('Full name', info.name, (v) => setInfo({ ...info, name: v }), 'name', 'Jane Cooper')}
                  {field('Email', info.email, (v) => setInfo({ ...info, email: v }), 'email', 'jane@example.com', 'email')}
                  {field('Phone', info.phone, (v) => setInfo({ ...info, phone: v }), 'phone', '077 707 0000', 'tel')}
                </div>
              </section>
            )}

            {step === 1 && (
              <section className="rounded-[24px] border border-gray-100 p-6 sm:p-8">
                <h2 className="font-display text-[26px] tracking-[0.02em]">SHIPPING</h2>
                {state.addresses.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {state.addresses.map((a) => (
                      <button
                        key={a.id}
                        onClick={() => setAddr({ line1: a.line1, city: a.city, state: a.state, zip: a.zip })}
                        className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm transition-colors hover:border-ink"
                      >
                        <MapPin size={13} /> {a.label}: {a.line1}
                      </button>
                    ))}
                  </div>
                )}
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    {field('Street address', addr.line1, (v) => setAddr({ ...addr, line1: v }), 'line1', '141 A5 (Samora Ave)')}
                  </div>
                  {field('City', addr.city, (v) => setAddr({ ...addr, city: v }), 'city', 'Harare')}
                  <div className="grid grid-cols-2 gap-4">
                    {field('Province', addr.state, (v) => setAddr({ ...addr, state: v }), 'state', 'Harare')}
                    {field('Postal code', addr.zip, (v) => setAddr({ ...addr, zip: v }), 'zip', '00263')}
                  </div>
                </div>
                <h3 className="mt-7 text-sm font-semibold">Delivery option</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {DELIVERY.map((d) => (
                    <button
                      key={d.key}
                      onClick={() => setDelivery(d.key)}
                      className={`rounded-[20px] border-2 p-4 text-left transition-colors ${
                        delivery === d.key ? 'border-ink bg-[#f7f7f7]' : 'border-gray-100 hover:border-gray-300'
                      }`}
                    >
                      <p className="text-sm font-bold">{d.label}</p>
                      <p className="mt-0.5 text-xs text-gray-500">{d.eta}</p>
                      <p className="mt-2 text-[15px] font-bold">{d.price === 0 ? 'Free*' : `$${d.price}`}</p>
                      <p className="text-[11px] text-gray-400">{d.note}</p>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {step === 2 && (
              <section className="rounded-[24px] border border-gray-100 p-6 sm:p-8">
                <h2 className="font-display text-[26px] tracking-[0.02em]">PAYMENT</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {PAY_METHODS.map((m) => (
                    <button
                      key={m.key}
                      onClick={() => setPay(m.key)}
                      className={`flex items-center gap-3 rounded-[20px] border-2 p-4 text-left transition-colors ${
                        pay === m.key ? 'border-ink bg-[#f7f7f7]' : 'border-gray-100 hover:border-gray-300'
                      }`}
                    >
                      <span className={`flex h-10 w-10 items-center justify-center rounded-full ${pay === m.key ? 'bg-lime' : 'bg-[#f0f0f0]'}`}>
                        {m.icon}
                      </span>
                      <span className="text-sm font-semibold">{m.label}</span>
                      {pay === m.key && <Check size={16} className="ml-auto" />}
                    </button>
                  ))}
                </div>
                {pay === 'card' ? (
                  <div className="mt-6 grid gap-4">
                    {state.cards.length > 0 && (
                      <button
                        onClick={() => setCard({ number: `4242 4242 4242 ${state.cards[0].last4}`, expiry: state.cards[0].expiry, cvc: '123' })}
                        className="w-fit rounded-full border border-gray-200 px-4 py-2 text-sm transition-colors hover:border-ink"
                      >
                        Use saved {state.cards[0].brand} •••• {state.cards[0].last4}
                      </button>
                    )}
                    {field('Card number', card.number, (v) => setCard({ ...card, number: v }), 'number', '4242 4242 4242 4242')}
                    <div className="grid grid-cols-2 gap-4">
                      {field('Expiry', card.expiry, (v) => setCard({ ...card, expiry: v }), 'expiry', 'MM/YY')}
                      {field('CVC', card.cvc, (v) => setCard({ ...card, cvc: v }), 'cvc', '•••')}
                    </div>
                  </div>
                ) : (
                  <p className="mt-6 rounded-2xl bg-[#f7f7f7] p-4 text-sm text-gray-600">
                    You'll be redirected to {PAY_METHODS.find((m) => m.key === pay)?.label} to complete payment securely after reviewing your order.
                  </p>
                )}
              </section>
            )}

            {step === 3 && (
              <section className="rounded-[24px] border border-gray-100 p-6 sm:p-8">
                <h2 className="font-display text-[26px] tracking-[0.02em]">REVIEW ORDER</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    { t: 'Contact', body: `${info.name}\n${info.email}\n${info.phone}`, edit: 0 },
                    { t: 'Ship to', body: `${addr.line1}\n${addr.city}, ${addr.state} ${addr.zip}\n${DELIVERY.find((d) => d.key === delivery)?.label}`, edit: 1 },
                    { t: 'Payment', body: pay === 'card' ? `Card ending ${card.number.slice(-4)}` : PAY_METHODS.find((m) => m.key === pay)?.label ?? '', edit: 2 },
                  ].map((b) => (
                    <div key={b.t} className="rounded-[20px] bg-[#f7f7f7] p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{b.t}</p>
                        <button onClick={() => setStep(b.edit)} className="text-xs font-medium underline-offset-2 hover:underline">
                          Edit
                        </button>
                      </div>
                      <p className="mt-2 whitespace-pre-line text-sm">{b.body}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 overflow-hidden rounded-[20px] border border-gray-100">
                  {items.map((i, idx) => (
                    <div key={idx} className={`flex items-center gap-4 p-4 ${idx > 0 ? 'border-t border-gray-100' : ''}`}>
                      <img src={i.product.img} alt="" className="h-14 w-14 rounded-xl bg-[#e9e7e6] object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{titleCase(i.product.name)}</p>
                        <p className="text-xs text-gray-500">{i.color} · {i.size} · Qty {i.qty}</p>
                      </div>
                      <span className="font-bold">${i.product.price * i.qty}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {step === 4 && placedOrder && (
              <section className="rounded-[24px] bg-[#f7f7f7] p-8 text-center sm:p-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-lime"
                >
                  <PartyPopper size={32} />
                </motion.div>
                <h2 className="mt-6 font-display text-[clamp(28px,3.4vw,46px)] leading-none tracking-[0.01em]">
                  ORDER CONFIRMED!
                </h2>
                <p className="mt-3 text-[15px] text-gray-600">
                  Thank you, {info.name.split(' ')[0]}. Your order is on its way to being crafted &amp; packed.
                </p>
                <div className="mx-auto mt-6 grid max-w-md gap-3 text-left">
                  <div className="flex justify-between rounded-2xl bg-white px-5 py-3.5 text-sm">
                    <span className="text-gray-500">Order number</span>
                    <span className="font-bold">{placedOrder.id}</span>
                  </div>
                  <div className="flex justify-between rounded-2xl bg-white px-5 py-3.5 text-sm">
                    <span className="text-gray-500">Tracking number</span>
                    <span className="font-bold">{placedOrder.tracking}</span>
                  </div>
                  <div className="flex justify-between rounded-2xl bg-white px-5 py-3.5 text-sm">
                    <span className="text-gray-500">Estimated delivery</span>
                    <span className="font-bold">{placedOrder.eta}</span>
                  </div>
                </div>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    to={`/track/${placedOrder.id}`}
                    className="rounded-full bg-ink px-7 py-3.5 text-[15px] font-medium text-white transition-transform hover:scale-105"
                  >
                    Track Order
                  </Link>
                  <Link
                    to="/search"
                    className="rounded-full bg-lime px-7 py-3.5 text-[15px] font-medium transition-transform hover:scale-105"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>

        {/* order summary sidebar */}
        {step < 4 && (
          <aside className="h-fit rounded-[24px] bg-[#f7f7f7] p-6 lg:sticky lg:top-6">
            <h2 className="font-display text-[22px] tracking-[0.02em]">YOUR ORDER</h2>
            <div className="mt-4 flex flex-col gap-3">
              {items.map((i, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="relative">
                    <img src={i.product.img} alt="" className="h-14 w-14 rounded-xl bg-white object-cover" />
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-white">
                      {i.qty}
                    </span>
                  </div>
                  <p className="min-w-0 flex-1 truncate text-sm font-medium">{titleCase(i.product.name)}</p>
                  <span className="text-sm font-bold">${i.product.price * i.qty}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-2 border-t border-gray-200 pt-4 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="font-semibold">${cartTotals.subtotal}</span></div>
              {cartTotals.discount > 0 && <div className="flex justify-between text-green-600"><span>Discount ({state.promo})</span><span>-${cartTotals.discount}</span></div>}
              <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span className="font-semibold">{shipping === 0 ? 'Free' : `$${shipping}`}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Tax</span><span className="font-semibold">${cartTotals.tax}</span></div>
              <div className="flex justify-between border-t border-gray-200 pt-3 text-[18px] font-bold"><span>Total</span><span>${total}</span></div>
            </div>

            <div className="mt-5 flex gap-2">
              {step > 0 && (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-gray-300 transition-colors hover:border-ink"
                  aria-label="Back"
                >
                  <ArrowLeft size={17} />
                </button>
              )}
              {step < 3 ? (
                <button
                  onClick={next}
                  className="flex h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-lime text-[15px] font-semibold transition-transform hover:scale-[1.02]"
                >
                  Continue <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  onClick={placeOrder}
                  disabled={placing}
                  className="flex h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-lime text-[15px] font-semibold transition-transform hover:scale-[1.02] disabled:opacity-60"
                >
                  {placing ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />
                      Placing order…
                    </>
                  ) : (
                    <>Place Order — ${total}</>
                  )}
                </button>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
