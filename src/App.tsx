import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import QuickView from './components/QuickView'
import SearchOverlay from './components/SearchOverlay'
import CompareBar from './components/CompareBar'
import { Toasts } from './components/ui'
import Seo from './components/Seo'
import Home from './pages/Home'
import ProductPage from './pages/Product'
import SearchPage from './pages/Search'
import CartPage from './pages/Cart'
import CheckoutPage from './pages/Checkout'
import AccountPage from './pages/Account'
import TrackPage from './pages/Track'
import ComparePage from './pages/Compare'
import BlogPage from './pages/Blog'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-body text-ink">
      <ScrollToTop />
      <Seo />
      <Header />
      <div className="mx-auto max-w-[1840px] bg-white">
        <main className="px-5 pb-10 sm:px-12 lg:px-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/account/*" element={<AccountPage />} />
            <Route path="/track/:orderId" element={<TrackPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:postId" element={<BlogPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </main>
      </div>
      <CartDrawer />
      <QuickView />
      <SearchOverlay />
      <CompareBar />
      <Toasts />
    </div>
  )
}
