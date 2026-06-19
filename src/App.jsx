import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import CartDrawer from './components/cart/CartDrawer'
import Home from './pages/Home'
import CollectionPage from './pages/CollectionPage'
import ProductDetail from './pages/ProductDetail'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import FAQPage from './pages/FAQPage'
import TrackOrderPage from './pages/TrackOrderPage'
import WishlistPage from './pages/WishlistPage'
import SearchPage from './pages/SearchPage'
import AccountPage from './pages/AccountPage'
import StoresPage from './pages/StoresPage'
import SizeGuidePage from './pages/SizeGuidePage'
import ReturnsPage from './pages/ReturnsPage'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <div className="page-container py-28 text-center">
      <p className="text-gold-500 text-xs tracking-[0.4em] uppercase mb-3">Error 404</p>
      <h1 className="font-serif text-5xl text-charcoal mb-4">Page Not Found</h1>
      <p className="text-gray-500 text-sm mb-8">The page you're looking for doesn't exist or has moved.</p>
      <a href="/" className="btn-primary inline-block">Back to Home</a>
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Toaster position="bottom-right" />
      <CartDrawer />

      <div className="flex flex-col min-h-screen">
        <AnnouncementBar />
        <Header />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collections/:category" element={<CollectionPage />} />
            <Route path="/collections" element={<CollectionPage />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/track-order" element={<TrackOrderPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/stores" element={<StoresPage />} />
            <Route path="/size-guide" element={<SizeGuidePage />} />
            <Route path="/returns" element={<ReturnsPage />} />
            <Route path="/privacy-policy" element={
              <div className="page-container py-14 max-w-3xl">
                <h1 className="font-serif text-4xl mb-8">Privacy Policy</h1>
                <div className="prose text-sm text-gray-600 space-y-4">
                  <p>Nishat Mills Limited is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our website or services.</p>
                  <h3 className="font-serif text-xl text-charcoal">Information We Collect</h3>
                  <p>We collect information you provide directly to us, including name, email address, phone number, shipping address, and payment information when placing an order.</p>
                  <h3 className="font-serif text-xl text-charcoal">How We Use Your Information</h3>
                  <p>We use your information to process orders, provide customer support, send promotional communications (with your consent), and improve our services.</p>
                  <h3 className="font-serif text-xl text-charcoal">Data Security</h3>
                  <p>We implement industry-standard security measures including SSL encryption to protect your personal and payment information.</p>
                  <h3 className="font-serif text-xl text-charcoal">Contact Us</h3>
                  <p>For privacy concerns, contact us at nishatonline@nishatmills.com</p>
                </div>
              </div>
            } />
            <Route path="/terms" element={
              <div className="page-container py-14 max-w-3xl">
                <h1 className="font-serif text-4xl mb-8">Terms of Service</h1>
                <div className="text-sm text-gray-600 space-y-4">
                  <p>By using the Nishat online store, you agree to these Terms of Service. Please read them carefully.</p>
                  <h3 className="font-serif text-xl text-charcoal">Use of Website</h3>
                  <p>You may use this website for lawful purposes only. Unauthorized use may give rise to a claim for damages and/or a criminal offense.</p>
                  <h3 className="font-serif text-xl text-charcoal">Product Information</h3>
                  <p>We make every effort to display accurate product information. However, colors may vary slightly due to monitor settings.</p>
                  <h3 className="font-serif text-xl text-charcoal">Pricing</h3>
                  <p>All prices are in Pakistani Rupees (PKR). We reserve the right to modify prices without prior notice.</p>
                  <h3 className="font-serif text-xl text-charcoal">Governing Law</h3>
                  <p>These terms are governed by the laws of Pakistan. Any disputes shall be subject to the jurisdiction of courts in Lahore, Pakistan.</p>
                </div>
              </div>
            } />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </>
  )
}
