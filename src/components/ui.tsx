import { AnimatePresence, motion } from 'framer-motion'
import { Check, Info, Minus, Plus, Star, X, AlertCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'

/* ---------- Modal ---------- */
export function Modal({
  open,
  onClose,
  children,
  wide,
}: {
  open: boolean
  onClose: () => void
  children: ReactNode
  wide?: boolean
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`relative max-h-[90vh] w-full overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl sm:p-8 ${
              wide ? 'max-w-4xl' : 'max-w-lg'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f0f0] transition-colors hover:bg-ink hover:text-white"
            >
              <X size={18} />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ---------- Drawer ---------- */
export function Drawer({
  open,
  onClose,
  children,
  title,
}: {
  open: boolean
  onClose: () => void
  children: ReactNode
  title: ReactNode
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-ink/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl sm:right-3 sm:top-3 sm:h-[calc(100%-24px)] sm:rounded-[28px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <h2 className="font-display text-[24px] tracking-[0.02em]">{title}</h2>
              <button
                onClick={onClose}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f0f0] transition-colors hover:bg-ink hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            {children}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ---------- Toasts ---------- */
export function Toasts() {
  const { toasts } = useStore()
  const icons = {
    success: <Check size={15} />,
    error: <AlertCircle size={15} />,
    info: <Info size={15} />,
  }
  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[100] flex w-full max-w-sm -translate-x-1/2 flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm text-white shadow-xl"
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                t.type === 'error' ? 'bg-red-400 text-ink' : 'bg-lime text-ink'
              }`}
            >
              {icons[t.type]}
            </span>
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

/* ---------- Stars ---------- */
export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'
          }
        />
      ))}
    </span>
  )
}

/* ---------- Quantity control ---------- */
export function Qty({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center rounded-full border border-gray-200">
      <button
        onClick={() => onChange(value - 1)}
        aria-label="Decrease quantity"
        className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#f0f0f0] disabled:opacity-40"
        disabled={value <= 1}
      >
        <Minus size={14} />
      </button>
      <span className="w-8 text-center text-sm font-semibold">{value}</span>
      <button
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
        className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#f0f0f0]"
      >
        <Plus size={14} />
      </button>
    </div>
  )
}

/* ---------- Empty state ---------- */
export function EmptyState({
  icon,
  title,
  text,
  cta,
  to = '/',
}: {
  icon: ReactNode
  title: string
  text: string
  cta?: string
  to?: string
}) {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f0f0f0] text-gray-400">
        {icon}
      </div>
      <h3 className="mt-5 font-display text-[26px] tracking-[0.02em]">{title}</h3>
      <p className="mt-2 max-w-xs text-[15px] text-gray-500">{text}</p>
      {cta && (
        <Link
          to={to}
          className="mt-6 rounded-full bg-lime px-7 py-3.5 text-[15px] font-medium transition-transform hover:scale-105"
        >
          {cta}
        </Link>
      )}
    </div>
  )
}

/* ---------- Skeleton ---------- */
export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-2xl bg-gray-200/70 ${className}`} />
}

export function ProductCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-[545/520] w-full rounded-[22px]" />
      <Skeleton className="mt-4 h-5 w-2/3" />
      <Skeleton className="mt-2 h-4 w-1/3" />
    </div>
  )
}

/* ---------- Section title (Anton style) ---------- */
export function SectionTitle({
  children,
  center,
  right,
}: {
  children: ReactNode
  center?: boolean
  right?: ReactNode
}) {
  return (
    <div
      className={`flex items-end justify-between gap-4 ${center ? 'justify-center text-center' : ''}`}
    >
      <h2 className="font-display text-[clamp(28px,3.4vw,52px)] leading-none tracking-[0.01em]">
        {children}
      </h2>
      {right && <div className="flex shrink-0 items-center gap-2">{right}</div>}
    </div>
  )
}

/* ---------- Price ---------- */
export function Price({
  price,
  oldPrice,
  size = 'md',
}: {
  price: number
  oldPrice?: number
  size?: 'sm' | 'md' | 'lg'
}) {
  const cls = { sm: 'text-[15px]', md: 'text-[17px]', lg: 'text-[26px]' }[size]
  return (
    <span className={`flex items-center gap-2 ${cls}`}>
      <span className="font-bold">${price}</span>
      {oldPrice !== undefined && oldPrice > price && (
        <span className="font-normal text-gray-400 line-through">${oldPrice}</span>
      )}
    </span>
  )
}
