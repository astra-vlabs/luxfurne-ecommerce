import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { categories } from '../data'
import FadeUp from './FadeUp'

export default function Categories() {
  return (
    <section className="mt-16 sm:mt-24">
      <FadeUp>
        <h2 className="text-center font-display text-[clamp(28px,3.4vw,52px)] leading-none tracking-[0.01em]">
          OUR PRODUCT CATEGORY
        </h2>
      </FadeUp>

      <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-10">
        {categories.map((category, i) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
          >
            <Link to={`/search?category=${category.value}`} className="group block cursor-pointer">
              <div className="flex aspect-[294/274] items-center justify-center rounded-[20px] bg-[#f0f0f0] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_14px_30px_rgba(0,0,0,0.10)]">
                <img
                  src={category.icon}
                  alt={category.name}
                  className="w-[64%] transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="mt-4 text-center font-display text-[20px] tracking-[0.02em]">
                {category.name}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
