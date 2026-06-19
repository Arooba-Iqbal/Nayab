import { Link } from 'react-router-dom'
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-charcoal text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="page-container py-12">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="font-serif text-2xl mb-2">Stay in the Loop</h3>
            <p className="text-gray-400 text-sm mb-6">Subscribe for exclusive offers, new arrivals, and style inspiration.</p>
            {subscribed ? (
              <p className="text-gold-400 font-medium">Thank you for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-gold-400 transition-colors"
                />
                <button type="submit" className="bg-gold-500 text-white px-6 py-3 text-sm font-medium tracking-wider uppercase hover:bg-gold-600 transition-colors whitespace-nowrap">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="page-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="font-serif text-2xl font-bold tracking-[0.2em] mb-1">NISHAT</div>
            <div className="text-[10px] tracking-[0.35em] text-gold-400 uppercase mb-5">Linen & Luxury</div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Pakistan's premier fashion house, offering timeless elegance through luxury pret, unstitched, and ready-to-wear collections since 1951.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-gold-400 hover:text-gold-400 transition-all">
                <Facebook size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-gold-400 hover:text-gold-400 transition-all">
                <Instagram size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-gold-400 hover:text-gold-400 transition-all">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-gold-400 mb-5">Shop</h4>
            <ul className="space-y-3">
              {[
                { name: 'Women', path: '/collections/women' },
                { name: 'Men', path: '/collections/men' },
                { name: 'Luxury', path: '/collections/luxury' },
                { name: 'Accessories', path: '/collections/accessories' },
                { name: "Summer '26 Sale", path: '/collections/women?tag=SALE' },
              ].map(l => (
                <li key={l.name}>
                  <Link to={l.path} className="text-sm text-gray-400 hover:text-white transition-colors">{l.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-gold-400 mb-5">Help</h4>
            <ul className="space-y-3">
              {[
                { name: 'Track Order', path: '/track-order' },
                { name: 'Returns & Exchanges', path: '/returns' },
                { name: 'Size Guide', path: '/size-guide' },
                { name: 'Store Locator', path: '/stores' },
                { name: 'FAQs', path: '/faq' },
                { name: 'Contact Us', path: '/contact' },
              ].map(l => (
                <li key={l.name}>
                  <Link to={l.path} className="text-sm text-gray-400 hover:text-white transition-colors">{l.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-gold-400 mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-gray-400">
                <MapPin size={15} className="text-gold-400 flex-shrink-0 mt-0.5" />
                <span>21 Km Ferozpur Road, Lahore, Pakistan</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-400">
                <Phone size={15} className="text-gold-400 flex-shrink-0 mt-0.5" />
                <span>+92 42 111 647 428</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-400">
                <Mail size={15} className="text-gold-400 flex-shrink-0 mt-0.5" />
                <span>nishatonline@nishatmills.com</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-400">
                <Clock size={15} className="text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p>Mon–Sat: 9AM – 10PM</p>
                  <p>Sun: 2PM – 10PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="page-container py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">© 2026 Nishat Mills Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="text-xs text-gray-500 hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-xs text-gray-500 hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">We accept:</span>
            <div className="flex gap-2">
              {['VISA', 'MC', 'JCB', 'COD'].map(p => (
                <span key={p} className="text-[10px] border border-white/20 px-2 py-0.5 text-gray-400">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
