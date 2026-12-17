import FadeUp from './FadeUp'

export default function Banner() {
  return (
    <FadeUp className="mt-16 sm:mt-24">
      <div className="relative [container-type:inline-size]">
        <div className="overflow-hidden rounded-[24px] sm:rounded-[28px]">
          <img
            src="/images/banner-elegant.jpg"
            alt="Gray sofa in an elegant living room"
            className="h-[280px] w-full object-cover sm:h-auto sm:aspect-[1740/640]"
          />
        </div>

        {/* Title notch — top right */}
        <div className="absolute right-0 top-0 rounded-bl-[28px] bg-white pb-3 pl-7 text-right">
          <h2 className="font-display text-[clamp(18px,4.3cqw,68px)] leading-[1.08] tracking-[0.01em]">
            ELEGANTLY CRAFTED FOR
            <br />
            BEAUTY AND FUNCTION
          </h2>
          <span className="curve-tr right-full top-0" />
          <span className="curve-tr right-0 top-full" />
        </div>

        {/* Caption notch — bottom left */}
        <div className="absolute bottom-0 left-0 hidden max-w-[32%] rounded-tr-[24px] bg-white pr-6 pt-4 sm:block">
          <p className="text-[clamp(10px,1.05cqw,17px)] leading-relaxed text-gray-500">
            Home is where comfort meets style, and every piece of furniture tells
            your story.
          </p>
          <span className="curve-bl bottom-full left-0" />
          <span className="curve-bl bottom-0 left-full" />
        </div>
      </div>
    </FadeUp>
  )
}
