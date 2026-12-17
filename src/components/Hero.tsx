import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const float = (duration: number, distance = 7) => ({
  animate: { y: [0, -distance, 0] },
  transition: { repeat: Infinity, duration, ease: 'easeInOut' as const },
})

export default function Hero() {
  const navigate = useNavigate()
  return (
    <section className="pt-10 sm:pt-14">
      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="font-display text-center text-[clamp(16px,3.6vw,68px)] leading-[1.08] tracking-tight"
      >
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <motion.img
            {...float(4.2)}
            src="/images/imgi_29_649512169_18447380491110619_8633188732586729976_n.webp"
            alt=""
            className="hidden h-[90px] w-[88px] rounded-2xl object-cover md:block lg:h-[118px] lg:w-[116px] lg:rounded-3xl"
          />
          <h1 className="whitespace-nowrap">ELEVATE YOUR SPACE WITH</h1>
          <motion.img
            {...float(5)}
            src="/images/imgi_31_649548577_18447380482110619_4966206646554508587_n.webp"
            alt=""
            className="hidden h-[76px] w-[94px] rounded-2xl object-cover md:block lg:h-[98px] lg:w-[122px] lg:rounded-3xl"
          />
        </div>
        <div className="mt-2 flex items-center justify-center gap-4 sm:gap-6">
          <motion.img
            {...float(4.6)}
            src="/images/imgi_30_649542305_18447380500110619_9051079576003591326_n.webp"
            alt=""
            className="hidden h-[86px] w-[86px] rounded-2xl object-cover md:block lg:h-[112px] lg:w-[112px] lg:rounded-3xl"
          />
          <h1 className="flex items-center gap-2 whitespace-nowrap sm:gap-6">
            CLASSIC
            <span className="flex h-[26px] w-[40px] shrink-0 items-center justify-center rounded-full border-2 border-ink sm:h-[40px] sm:w-[64px] sm:border-[3px] lg:h-[56px] lg:w-[96px]">
              <ArrowRight className="h-3.5 w-3.5 sm:h-6 sm:w-6 lg:h-9 lg:w-9" strokeWidth={2.2} />
            </span>
            TIMELESS FURNITURE
          </h1>
          <motion.img
            {...float(5.4)}
            src="/images/unsplash-side-table.jpg"
            alt=""
            className="hidden h-[100px] w-[91px] translate-y-3 rounded-2xl object-cover md:block lg:h-[130px] lg:w-[118px] lg:rounded-3xl"
          />
        </div>
      </motion.div>

      {/* Avatars row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
        className="mt-8 w-fit rounded-full bg-white p-1 shadow-[0_10px_30px_rgba(0,0,0,0.10)]"
      >
        <img
          src="/images/imgi_53_635284071_18444046750110619_3335080894048800068_n.webp"
          alt="Happy customers"
          className="h-[54px] w-[120px] rounded-full object-cover sm:h-[64px] sm:w-[140px]"
        />
      </motion.div>

      {/* Hero image with corner notches */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
        className="relative mt-5 [container-type:inline-size]"
      >
        <div className="overflow-hidden rounded-[24px] sm:rounded-[28px]">
          <img
            src="/images/hero-living-room.jpg"
            alt="Classic timeless living room furniture"
            className="h-[300px] w-full object-cover sm:h-auto sm:aspect-[1730/612]"
          />
        </div>

        {/* 200+ notch — top right */}
        <div className="absolute right-0 top-0 hidden rounded-bl-[26px] bg-white pb-4 pl-7 pr-1 text-right sm:block">
          <p className="-mt-1 text-[clamp(20px,3.2cqw,52px)] font-bold leading-tight tracking-tight">
            200+
          </p>
          <p className="text-[clamp(10px,1.05cqw,17px)] text-gray-500">
            Unique Assortments
          </p>
          <span className="curve-tr right-full top-0" />
          <span className="curve-tr right-0 top-full" />
        </div>

        {/* 800+ notch — bottom left */}
        <div className="absolute bottom-0 left-0 rounded-tr-[26px] bg-white pb-1 pr-8 pt-3">
          <p className="text-[clamp(20px,3.2cqw,52px)] font-bold leading-tight tracking-tight">
            800+
          </p>
          <p className="text-[clamp(10px,1.05cqw,17px)] text-gray-500">
            Models Finished
          </p>
          <span className="curve-bl bottom-full left-0" />
          <span className="curve-bl bottom-0 left-full" />
        </div>

        {/* Start Shopping notch — bottom right */}
        <div className="absolute bottom-0 right-0 rounded-tl-[26px] bg-white pl-3 pt-3">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => navigate('/search')}
              className="h-[clamp(36px,3.6cqw,56px)] rounded-full bg-lime px-[clamp(14px,1.8cqw,30px)] text-[clamp(12px,1.05cqw,17px)] font-medium transition-transform hover:scale-105"
            >
              Start Shopping
            </button>
            <button
              onClick={() => navigate('/search')}
              className="flex h-[clamp(36px,3.6cqw,56px)] w-[clamp(36px,3.6cqw,56px)] items-center justify-center rounded-full bg-lime transition-transform hover:scale-105"
              aria-label="Start shopping"
            >
              <ArrowUpRight className="h-[40%] w-[40%]" />
            </button>
          </div>
          <span className="curve-br bottom-0 right-full" />
          <span className="curve-br bottom-full right-0" />
        </div>
      </motion.div>
    </section>
  )
}
