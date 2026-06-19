import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, ShoppingBag, User, Heart, X, Menu, ChevronDown } from 'lucide-react'
import { useCartStore } from '../../store/cartStore'
import { categories } from '../../data/products'

const navItems = [
  {
    label: 'Women',
    path: '/collections/women',
    mega: [
      { heading: 'Shop By Type', links: [
        { name: 'Ready to Wear', path: '/collections/women?sub=ready-to-wear' },
        { name: 'Unstitched', path: '/collections/women?sub=unstitched' },
        { name: 'Freedom to Buy', path: '/collections/women?sub=ftb' },
        { name: 'Bottoms', path: '/collections/women?sub=bottoms' },
      ]},
      { heading: 'Shop By Fabric', links: [
        { name: 'Lawn', path: '/collections/women?fabric=Lawn' },
        { name: 'Cambric', path: '/collections/women?fabric=Cambric' },
        { name: 'Linen', path: '/collections/women?fabric=Linen' },
        { name: 'Silk', path: '/collections/women?fabric=Silk' },
      ]},
      { heading: 'Collections', links: [
        { name: 'Summer \'26', path: '/collections/women?tag=NEW+IN' },
        { name: 'MONO Edit', path: '/collections/women?q=mono' },
        { name: 'On Sale', path: '/collections/women?tag=SALE' },
        { name: 'New Arrivals', path: '/collections/women?tag=NEW+IN' },
      ]},
    ],
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80',
  },
  {
    label: 'Luxury',
    path: '/collections/luxury',
    mega: [
      { heading: 'Luxury', links: [
        { name: 'Luxury Pret', path: '/collections/luxury?sub=luxury-pret' },
        { name: 'Ready to Stitch', path: '/collections/luxury?sub=ready-to-stitch' },
        { name: 'Loungewear', path: '/collections/luxury?sub=loungewear' },
        { name: 'Luxe Pair', path: '/collections/luxury?sub=luxe-pair' },
      ]},
      { heading: 'Occasions', links: [
        { name: 'Formal', path: '/collections/luxury' },
        { name: 'Bridal', path: '/collections/luxury' },
        { name: 'Party Wear', path: '/collections/luxury' },
        { name: 'Evening Wear', path: '/collections/luxury' },
      ]},
    ],
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80',
  },
  {
    label: 'Men',
    path: '/collections/men',
    mega: [
      { heading: 'Men\'s Collection', links: [
        { name: 'Luxury', path: '/collections/men?sub=luxury' },
        { name: 'Unstitched', path: '/collections/men?sub=unstitched' },
        { name: 'Stitched', path: '/collections/men?sub=stitched' },
      ]},
      { heading: 'Fabric', links: [
        { name: 'Blended', path: '/collections/men?fabric=Blended' },
        { name: 'Jacquard', path: '/collections/men?fabric=Jacquard' },
        { name: 'Cotton', path: '/collections/men?fabric=Cotton' },
      ]},
    ],
    image: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=400&q=80',
  },
  {
    label: 'Accessories',
    path: '/collections/accessories',
    mega: [
      { heading: 'Accessories', links: [
        { name: 'Bags', path: '/collections/accessories?sub=bags' },
        { name: 'Footwear', path: '/collections/accessories?sub=footwear' },
        { name: 'Wraps', path: '/collections/accessories?sub=wraps' },
        { name: 'Camisoles', path: '/collections/accessories?sub=camisoles' },
      ]},
    ],
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80',
  },
  {
    label: "Summer'26 Sale",
    path: '/collections/women?tag=SALE',
    sale: true,
    mega: null,
  },
]

export default function Header() {
  const [activeMenu, setActiveMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const searchRef = useRef(null)
  const items = useCartStore(s => s.items)
  const openCart = useCartStore(s => s.openCart)
  const totalItems = items.reduce((s, i) => s + i.quantity, 0)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <>
      <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
        {/* Top bar */}
        <div className="page-container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <div className="font-serif text-2xl md:text-3xl font-bold tracking-[0.2em] text-charcoal">
                NISHAT
              </div>
              <div className="text-[9px] tracking-[0.35em] text-gold-500 uppercase -mt-1 text-center">
                Linen & Luxury
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8" onMouseLeave={() => setActiveMenu(null)}>
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveMenu(item.label)}
                >
                  <Link
                    to={item.path}
                    className={`nav-link flex items-center gap-1 py-6 ${item.sale ? 'text-red-600 hover:text-red-700' : ''}`}
                  >
                    {item.label}
                    {item.mega && <ChevronDown size={13} className={`transition-transform duration-200 ${activeMenu === item.label ? 'rotate-180' : ''}`} />}
                  </Link>
                </div>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <button onClick={() => setSearchOpen(true)} className="p-1 hover:text-gold-500 transition-colors" aria-label="Search">
                <Search size={20} />
              </button>
              <Link to="/wishlist" className="p-1 hover:text-gold-500 transition-colors hidden md:block" aria-label="Wishlist">
                <Heart size={20} />
              </Link>
              <Link to="/account" className="p-1 hover:text-gold-500 transition-colors hidden md:block" aria-label="Account">
                <User size={20} />
              </Link>
              <button onClick={openCart} className="p-1 hover:text-gold-500 transition-colors relative" aria-label="Cart">
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-charcoal text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mega Menu */}
        {navItems.map((item) =>
          item.mega && activeMenu === item.label ? (
            <div
              key={item.label}
              className="absolute left-0 right-0 bg-white shadow-xl border-t border-gray-100 z-50"
              onMouseEnter={() => setActiveMenu(item.label)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <div className="page-container py-8">
                <div className="flex gap-12">
                  <div className="flex gap-12 flex-1">
                    {item.mega.map((col) => (
                      <div key={col.heading}>
                        <h4 className="text-xs font-semibold tracking-widest uppercase text-gold-500 mb-4">{col.heading}</h4>
                        <ul className="space-y-2">
                          {col.links.map((link) => (
                            <li key={link.name}>
                              <Link
                                to={link.path}
                                className="text-sm text-gray-600 hover:text-charcoal hover:font-medium transition-all duration-150"
                                onClick={() => setActiveMenu(null)}
                              >
                                {link.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  {item.image && (
                    <div className="w-56 flex-shrink-0">
                      <img src={item.image} alt={item.label} className="w-full h-44 object-cover" />
                      <Link
                        to={item.path}
                        className="block mt-3 text-xs tracking-widest uppercase font-medium text-charcoal hover:text-gold-500 transition-colors"
                        onClick={() => setActiveMenu(null)}
                      >
                        View All {item.label} →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : null
        )}
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-start justify-center pt-24 px-4">
          <div className="bg-white w-full max-w-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl">Search</h3>
              <button onClick={() => setSearchOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                ref={searchRef}
                type="text"
                placeholder="Search for products, categories..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="input-field flex-1"
              />
              <button type="submit" className="btn-primary px-5">
                <Search size={18} />
              </button>
            </form>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Lawn Suits', 'Embroidered', 'Men\'s Kurta', 'Luxury Pret', 'Sale'].map(t => (
                <button
                  key={t}
                  onClick={() => { setSearchQuery(t); }}
                  className="text-xs border border-gray-200 px-3 py-1 hover:border-charcoal transition-colors"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex">
          <div className="bg-white w-80 h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="font-serif text-xl font-bold">NISHAT</span>
              <button onClick={() => setMobileOpen(false)}><X size={22} /></button>
            </div>
            <nav className="flex-1 py-4">
              {navItems.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between px-5 py-3">
                    <Link
                      to={item.path}
                      className={`text-sm font-medium uppercase tracking-wider ${item.sale ? 'text-red-600' : ''}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                    {item.mega && (
                      <button onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}>
                        <ChevronDown size={16} className={`transition-transform ${mobileExpanded === item.label ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>
                  {item.mega && mobileExpanded === item.label && (
                    <div className="bg-gray-50 px-8 py-3 space-y-2">
                      {item.mega.flatMap(col => col.links).map(link => (
                        <Link
                          key={link.name}
                          to={link.path}
                          className="block text-sm text-gray-600 py-1"
                          onClick={() => setMobileOpen(false)}
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className="border-t p-4 space-y-3">
              <Link to="/account" className="flex items-center gap-2 text-sm" onClick={() => setMobileOpen(false)}>
                <User size={16} /> My Account
              </Link>
              <Link to="/wishlist" className="flex items-center gap-2 text-sm" onClick={() => setMobileOpen(false)}>
                <Heart size={16} /> Wishlist
              </Link>
              <Link to="/track-order" className="flex items-center gap-2 text-sm" onClick={() => setMobileOpen(false)}>
                Track Order
              </Link>
            </div>
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
        </div>
      )}
    </>
  )
}
