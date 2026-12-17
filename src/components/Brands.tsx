import { brands } from '../data'
import FadeUp from './FadeUp'

export default function Brands() {
  return (
    <FadeUp className="mt-16 sm:mt-20">
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 lg:justify-between">
        {brands.map((brand) => (
          <img
            key={brand.name + brand.img}
            src={brand.img}
            alt={brand.name}
            className={`${brand.h} w-auto`}
          />
        ))}
      </div>
    </FadeUp>
  )
}
