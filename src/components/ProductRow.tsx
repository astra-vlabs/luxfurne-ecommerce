import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../data'
import ProductCard from './ProductCard'
import { SectionTitle } from './ui'

export default function ProductRow({
  title,
  products,
  viewAllTo,
  subtitle,
}: {
  title: string
  products: Product[]
  viewAllTo?: string
  subtitle?: string
}) {
  if (products.length === 0) return null
  return (
    <section className="mt-16 sm:mt-24">
      <SectionTitle
        right={
          viewAllTo && (
            <div className="flex items-center gap-1.5">
              <Link
                to={viewAllTo}
                className="flex h-[52px] items-center rounded-full bg-lime px-7 text-base font-medium transition-transform hover:scale-105"
              >
                View All
              </Link>
              <Link
                to={viewAllTo}
                className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-lime transition-transform hover:scale-105"
                aria-label={`View all ${title}`}
              >
                <ArrowUpRight size={18} />
              </Link>
            </div>
          )
        }
      >
        {title}
      </SectionTitle>
      {subtitle && <p className="mt-3 max-w-xl text-[15px] text-gray-500">{subtitle}</p>}
      <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {products.slice(0, 6).map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.12, ease: 'easeOut' }}
          >
            <ProductCard product={p} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
