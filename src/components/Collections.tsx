import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data'
import FadeUp from './FadeUp'
import ProductCard from './ProductCard'

export default function Collections() {
  return (
    <section className="mt-16 sm:mt-24">
      <FadeUp className="flex items-center justify-between">
        <h2 className="font-display text-[clamp(28px,3.4vw,52px)] leading-none tracking-[0.01em]">
          OUR COLLECTIONS
        </h2>
        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            to="/search"
            className="flex h-[52px] items-center rounded-full bg-lime px-7 text-base font-medium transition-transform hover:scale-105"
          >
            View All
          </Link>
          <Link
            to="/search"
            className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-lime transition-transform hover:scale-105"
            aria-label="View all collections"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </FadeUp>

      <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {products.slice(0, 6).map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.12, ease: 'easeOut' }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
