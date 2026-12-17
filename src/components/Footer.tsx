import { Facebook, Linkedin, Youtube, Instagram, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import FadeUp from './FadeUp'

const socials = [
  { icon: Facebook, label: 'Facebook' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Youtube, label: 'YouTube' },
  { icon: Instagram, label: 'Instagram' },
]

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/blog/crafted-to-last' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/account' },
]

export default function Footer() {
  return (
    <FadeUp className="mt-16 sm:mt-24">
      <footer className="rounded-[28px] bg-[#f7f7f7] px-6 py-10 sm:px-12 sm:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <h2 className="font-display text-[clamp(34px,3.7vw,58px)] leading-none tracking-[0.01em]">
            LET&rsquo;S TALK WITH US
          </h2>
          <div className="flex shrink-0 items-center gap-1.5">
            <Link
              to="/search"
              className="flex h-[56px] items-center rounded-full bg-lime px-9 text-[17px] font-medium transition-transform hover:scale-105"
            >
              Shop Now
            </Link>
            <Link
              to="/search"
              className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-lime transition-transform hover:scale-105"
              aria-label="Shop now"
            >
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3">
          {socials.map(({ icon: Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-ink transition-colors hover:bg-ink hover:text-white"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        <hr className="my-10 border-gray-200" />

        <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
          <p className="max-w-[210px] text-center text-[15px] leading-relaxed text-gray-600 lg:text-left">
            © 2026 Lifestyle Centre Furniture. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="rounded-full border border-gray-300 px-8 py-3.5 text-base text-gray-700 transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="max-w-[260px] text-center text-[15px] leading-relaxed text-gray-600 lg:text-right">
            <p>141 A5 (Samora Ave), Harare</p>
            <p>
              <a href="tel:+263777070000" className="transition-colors hover:text-ink">
                077 707 0000
              </a>
            </p>
          </div>
        </div>
      </footer>
    </FadeUp>
  )
}
