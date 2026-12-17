import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { products } from '../data'
import FadeUp from './FadeUp'
import ProductCard from './ProductCard'

const PAGE = 3

export default function Featured() {
  const [page, setPage] = useState(0)
  const pages = Math.ceil(products.length / PAGE)
  const visible = products.slice(page * PAGE, page * PAGE + PAGE)

  return (
    <section className="mt-16 sm:mt-24">
      <FadeUp className="flex items-end justify-between">
        <h2 className="font-display text-[clamp(28px,3.4vw,52px)] leading-none tracking-[0.01em]">
          HANDMADE CRAFTED WITH CARE
        </h2>
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            onClick={() => setPage((p) => (p - 1 + pages) % pages)}
            className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-white shadow-[0_6px_20px_rgba(0,0,0,0.10)] transition-transform hover:scale-105"
            aria-label="Previous products"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            onClick={() => setPage((p) => (p + 1) % pages)}
            className="flex h-[58px] w-[96px] items-center justify-center rounded-full bg-lime transition-transform hover:scale-105"
            aria-label="Next products"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </FadeUp>

      <div className="relative mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
