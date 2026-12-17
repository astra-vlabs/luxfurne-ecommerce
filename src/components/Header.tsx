import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Armchair,
  ArrowUpRight,
  Hammer,
  Heart,
  House,
  Leaf,
  Menu,
  Newspaper,
  Search,
  Shield,
  ShoppingCart,
  Sparkles,
  Truck,
  User,
  X,
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../store'

const navLinks = [
  { label: 'Home', to: '/', icon: House },
  { label: 'Product', to: '/search', icon: Armchair },
  { label: 'About', to: '/blog/crafted-to-last', icon: Sparkles },
  { label: 'Blog', to: '/blog', icon: Newspaper },
]

const STORIES = [
  { icon: Hammer, text: 'Handcrafted in small batches since 2014' },
  { icon: Truck, text: 'Free white-glove delivery on orders over $500' },
  { icon: Shield, text: '10-year warranty on every frame we build' },
  { icon: Leaf, text: 'Sustainably sourced oak, linen & boucle' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [story, setStory] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const { state, cartCount, setUi } = useStore()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const t = setInterval(() => setStory((s) => (s + 1) % STORIES.length), 4000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to))
  const StoryIcon = STORIES[story].icon

  const badge = (n: number) =>
    n > 0 && (
      <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-lime px-1 text-[10px] font-bold">
        {n}
      </span>
    )

  return (
    <div className="sticky top-0 z-[60]">
      {/* storytelling ticker */}
      <div className="flex h-9 items-center justify-center overflow-hidden bg-ink text-white">
        <AnimatePresence mode="wait">
          <motion.p
            key={story}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex items-center gap-2 text-[12.5px] font-medium tracking-wide"
          >
            <StoryIcon size={13} className="text-lime-soft" />
            {STORIES[story].text}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* floating navbar */}
      <header
        className={`border-b backdrop-blur-md transition-all duration-300 ${
          scrolled ? 'border-gray-100 bg-white/85 shadow-[0_8px_30px_rgba(0,0,0,0.06)]' : 'border-transparent bg-white'
        }`}
      >
        <div className="relative mx-auto flex max-w-[1840px] items-center gap-4 px-5 py-3.5 sm:px-12">
          <Link to="/" className="group shrink-0 leading-none" aria-label="Lifestyle Centre Furniture — home">
            <span className="block font-display text-[13px] leading-[1.02] tracking-[0.02em] transition-transform group-hover:scale-105 sm:text-[15px]">
              <span className="block whitespace-nowrap">LIFESTYLE CENTRE</span>
              <span className="block whitespace-nowrap text-lime">FURNITURE</span>
            </span>
          </Link>

          <nav className="mx-auto hidden shrink-0 items-center gap-1 rounded-full border border-gray-100 bg-white p-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.to)
              const Icon = link.icon
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors ${
                    active ? 'text-white' : 'text-gray-600 hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <Icon size={15} className={`relative ${active ? 'text-lime-soft' : ''}`} />
                  <span className="relative">{link.label}</span>
                </Link>
              )
            })}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0 xl:gap-3">
            <button
              aria-label="Search"
              onClick={() => setUi((u) => ({ ...u, searchOpen: true }))}
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#f0f0f0]"
            >
              <Search size={20} strokeWidth={2} />
            </button>
            <button
              className="relative hidden h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#f0f0f0] sm:flex"
              aria-label="Cart"
              onClick={() => setUi((u) => ({ ...u, cartOpen: true }))}
            >
              <ShoppingCart size={20} strokeWidth={2} />
              {badge(cartCount)}
            </button>
            <Link
              to="/account/wishlist"
              className="relative hidden h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#f0f0f0] sm:flex"
              aria-label="Wishlist"
            >
              <Heart size={20} strokeWidth={2} />
              {badge(state.wishlist.length)}
            </Link>
            <Link
              to="/account"
              className="hidden h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#f0f0f0] sm:flex"
              aria-label="My account"
            >
              <User size={20} strokeWidth={2} />
            </Link>
            <span className="hidden h-6 w-px bg-gray-200 xl:block" />
            <div className="hidden items-center gap-1.5 xl:flex">
              <button
                onClick={() => navigate('/account')}
                className="h-[48px] rounded-full bg-lime px-7 text-[15px] font-semibold transition-transform hover:scale-105"
              >
                Contact Us
              </button>
              <button
                onClick={() => navigate('/account')}
                className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-lime transition-transform hover:scale-105"
                aria-label="Contact"
              >
                <ArrowUpRight size={18} />
              </button>
            </div>
            <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {open && (
            <nav className="absolute left-5 right-5 top-full z-50 mt-2 flex flex-col gap-1 rounded-3xl border border-gray-100 bg-white p-5 shadow-xl lg:hidden">
              {navLinks.map((link) => {
                const Icon = link.icon
                const active = isActive(link.to)
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-full px-5 py-3 text-[15px] font-semibold ${
                      active ? 'bg-ink text-white' : 'hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={16} className={active ? 'text-lime-soft' : ''} /> {link.label}
                  </Link>
                )
              })}
              <div className="mt-1 flex gap-2">
                <button
                  onClick={() => {
                    setOpen(false)
                    setUi((u) => ({ ...u, cartOpen: true }))
                  }}
                  className="flex-1 rounded-full bg-[#f0f0f0] py-3 text-[15px] font-semibold"
                >
                  Cart ({cartCount})
                </button>
                <Link
                  to="/account"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-[#f0f0f0] py-3 text-center text-[15px] font-semibold"
                >
                  Account
                </Link>
              </div>
              <button className="mt-2 h-12 rounded-full bg-lime text-[15px] font-semibold">
                Contact Us
              </button>
            </nav>
          )}
        </div>
      </header>
    </div>
  )
}
