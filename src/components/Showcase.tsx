import FadeUp from './FadeUp'

export default function Showcase() {
  return (
    <FadeUp className="mt-16 sm:mt-24">
      <div className="relative [container-type:inline-size]">
        <div className="overflow-hidden rounded-[24px] sm:rounded-[28px]">
          <img
            src="/images/crafter-of-origin.jpg"
            alt="Crafted gray sofa with white shelving"
            className="h-[320px] w-full object-cover sm:h-auto sm:aspect-[1685/760]"
          />
        </div>

        {/* Badge notch — top right */}
        <div className="absolute right-0 top-0 rounded-bl-[28px] bg-white pb-3 pl-7">
          <h2 className="font-display text-[clamp(18px,4.7cqw,76px)] leading-none tracking-[0.01em]">
            CRAFTER OF ORIGIN
          </h2>
          <span className="curve-tr right-full top-0" />
          <span className="curve-tr right-0 top-full" />
        </div>

        {/* Vertical floating label — left */}
        <div className="absolute left-0 top-[32%] hidden -translate-x-1/2 rounded-full border border-gray-200 bg-white px-3 py-7 shadow-[0_8px_24px_rgba(0,0,0,0.10)] sm:block">
          <span className="vertical-text text-[15px] font-medium">Wood Design</span>
        </div>

        {/* Floating pill — bottom (covers the baked-in pill position) */}
        <div className="absolute bottom-[1.1%] left-[21.7%] flex h-[9.5%] w-[15.2%] items-center justify-center rounded-full border border-ink/70 bg-white text-[clamp(10px,1.2cqw,19px)]">
          Building Better
        </div>
      </div>
    </FadeUp>
  )
}
