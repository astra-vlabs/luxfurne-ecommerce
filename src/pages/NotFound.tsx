import { Compass } from 'lucide-react'
import { EmptyState } from '../components/ui'

export default function NotFound() {
  return (
    <div className="pt-12">
      <h1 className="text-center font-display text-[clamp(64px,12vw,160px)] leading-none text-[#f0f0f0]">
        404
      </h1>
      <div className="-mt-10">
        <EmptyState
          icon={<Compass size={28} />}
          title="PAGE NOT FOUND"
          text="The page you're looking for moved, or never existed. Let's get you back to the good stuff."
          cta="Back to Home"
          to="/"
        />
      </div>
    </div>
  )
}
