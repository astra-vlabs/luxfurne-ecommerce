import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Scale, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { productById } from '../data'
import { useStore } from '../store'

export default function CompareBar() {
  const { state, dispatch } = useStore()
  const navigate = useNavigate()

  return (
    <AnimatePresence>
      {state.compare.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          className="fixed bottom-5 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-3 rounded-full bg-ink py-2.5 pl-4 pr-2.5 text-white shadow-2xl"
        >
          <Scale size={18} className="shrink-0 text-lime-soft" />
          <div className="flex items-center gap-1.5">
            {state.compare.map((id) => {
              const p = productById(id)
              if (!p) return null
              return (
                <div key={id} className="group/c relative">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="h-10 w-10 rounded-xl border border-white/20 object-cover"
                  />
                  <button
                    onClick={() => dispatch({ type: 'TOGGLE_COMPARE', productId: id })}
                    aria-label={`Remove ${p.name} from compare`}
                    className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-opacity group-hover/c:opacity-100"
                  >
                    <X size={10} />
                  </button>
                </div>
              )
            })}
          </div>
          <button
            onClick={() => navigate('/compare')}
            className="flex items-center gap-1.5 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:scale-105"
          >
            Compare ({state.compare.length}) <ArrowRight size={14} />
          </button>
          <button
            onClick={() => dispatch({ type: 'CLEAR_COMPARE' })}
            aria-label="Clear compare"
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
