import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ArrowRight, Star } from 'lucide-react'
import ProductCard from '../components/ui/ProductCard'
import { products, heroSlides, categories, formatPrice } from '../data/products'

function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => go(1), 5000)
    return () => clearInterval(timer)
  }, [current])

  const go = (dir) => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrent(c => (c + dir + heroSlides.length) % heroSlides.length)
    setTimeout(() => setIsAnimating(false), 700)
  }

  const slide = heroSlides[current]

  return (
    <div className="relative h-[70vh] md:h-[85vh] overflow-hidden bg-charcoal">
      {heroSlides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? 'opacity-100' : 'opacity-0'}`}
        >
          <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="page-container">
          <div className="max-w-lg">
            <p className="text-gold-300 text-xs tracking-[0.35em] uppercase mb-3 animate-fade-in-up">{slide.subtitle}</p>
            <h1 className="font-serif text-5xl md:text-7xl text-white font-bold leading-tight mb-4 animate-fade-in-up">{slide.title}</h1>
            <p className="text-gray-200 text-base mb-8 animate-fade-in-up">{slide.description}</p>
            <Link to={slide.ctaLink} className="inline-block bg-white text-charcoal px-8 py-3.5 text-sm font-medium tracking-widest uppercase hover:bg-gold-500 hover:text-white transition-all duration-300 animate-fade-in-up">
              {slide.cta}
            </Link>
          </div>
        </div>
      </div>

      {/* Nav */}
      <button onClick={() => go(-1)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 flex items-center justify-center text-white backdrop-blur-sm transition-all">
        <ChevronLeft size={20} />
      </button>
      <button onClick={() => go(1)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 flex items-center justify-center text-white backdrop-blur-sm transition-all">
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-0.5 transition-all duration-300 ${i === current ? 'w-8 bg-white' : 'w-4 bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  )
}

function ShopCategories() {
  return (
    <section className="py-16 bg-cream">
      <div className="page-container">
        <h2 className="section-title">Three Ways to Wear Elegance</h2>
        <p className="section-subtitle">Unstitched · Ready to Wear · Freedom to Buy</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Unstitched', desc: 'Craft your perfect fit', path: '/collections/women?sub=unstitched', img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80' },
            { name: 'Ready to Wear', desc: 'Styled and ready for you', path: '/collections/women?sub=ready-to-wear', img: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80' },
            { name: 'Freedom to Buy', desc: 'Fabric by the meter', path: '/collections/women?sub=ftb', img: 'https://images.unsplash.com/photo-1594938298603-c8148c4b5696?w=600&q=80' },
          ].map(cat => (
            <Link key={cat.name} to={cat.path} className="group relative overflow-hidden block">
              <img src={cat.img} alt={cat.name} className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="font-serif text-2xl text-white font-semibold">{cat.name}</h3>
                <p className="text-gray-200 text-sm mt-1">{cat.desc}</p>
                <span className="inline-flex items-center gap-1 text-gold-300 text-xs uppercase tracking-wider mt-3 font-medium">
                  Shop Now <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturedProducts({ title, subtitle, prods }) {
  return (
    <section className="py-16">
      <div className="page-container">
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">{subtitle}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {prods.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="text-center mt-10">
          <Link to="/collections/women" className="btn-outline inline-block">View All Products</Link>
        </div>
      </div>
    </section>
  )
}

function PromoBanner() {
  return (
    <section className="py-20 bg-charcoal text-white text-center">
      <div className="page-container max-w-3xl">
        <p className="text-gold-400 text-xs tracking-[0.4em] uppercase mb-4">Limited Time</p>
        <h2 className="font-serif text-4xl md:text-5xl mb-4">Summer '26 Sale</h2>
        <p className="text-gray-300 text-base mb-8">Up to 40% off on selected collections. Free nationwide shipping on orders above Rs. 5,000.</p>
        <Link to="/collections/women?tag=SALE" className="btn-gold inline-block">Shop the Sale</Link>
      </div>
    </section>
  )
}

function CategoryGrid() {
  return (
    <section className="py-16 bg-cream">
      <div className="page-container">
        <h2 className="section-title">Step Into Fresh Looks</h2>
        <p className="section-subtitle">Discover curated collections for every occasion</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(cat => (
            <Link key={cat.id} to={`/collections/${cat.id}`} className="group relative overflow-hidden">
              <img src={cat.image} alt={cat.name} className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-xl text-white font-medium tracking-wide">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const reviews = [
    { name: 'Zainab M.', city: 'Lahore', rating: 5, text: 'Absolutely stunning quality! The lawn fabric is so soft and the print is gorgeous. Will definitely order again.' },
    { name: 'Sana A.', city: 'Karachi', rating: 5, text: 'My luxury pret arrived beautifully packaged. The embroidery work is breathtaking and the fitting is perfect.' },
    { name: 'Hina R.', city: 'Islamabad', rating: 4, text: 'Great collection this season. Fast delivery and the product matched the pictures exactly. Very happy!' },
  ]

  return (
    <section className="py-16">
      <div className="page-container">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">Trusted by thousands across Pakistan</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} size={14} fill="#d4941f" className="text-gold-500" />
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">"{r.text}"</p>
              <p className="text-sm font-semibold">{r.name}</p>
              <p className="text-xs text-gray-400">{r.city}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TrustBadges() {
  const badges = [
    { icon: '🚚', title: 'Free Shipping', desc: 'On orders above Rs. 5,000' },
    { icon: '↩️', title: 'Easy Returns', desc: '7-day hassle-free returns' },
    { icon: '🔒', title: 'Secure Payment', desc: '100% secure checkout' },
    { icon: '💬', title: '24/7 Support', desc: 'Always here to help' },
  ]

  return (
    <section className="border-y border-gray-100 py-10">
      <div className="page-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {badges.map(b => (
            <div key={b.title} className="text-center">
              <div className="text-3xl mb-2">{b.icon}</div>
              <h4 className="font-medium text-sm text-charcoal">{b.title}</h4>
              <p className="text-xs text-gray-500 mt-0.5">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const newArrivals = products.filter(p => p.tags?.includes('NEW IN')).slice(0, 4)
  const saleProducts = products.filter(p => p.tags?.includes('SALE')).slice(0, 4)
  const luxuryProducts = products.filter(p => p.category === 'luxury').slice(0, 4)

  return (
    <>
      <HeroCarousel />
      <TrustBadges />
      <ShopCategories />
      <FeaturedProducts title="New Arrivals" subtitle="Fresh styles just landed" prods={newArrivals} />
      <PromoBanner />
      <FeaturedProducts title="Sale Picks" subtitle="Up to 40% off — limited time" prods={saleProducts} />
      <CategoryGrid />
      <FeaturedProducts title="Luxury Collection" subtitle="Handcrafted elegance for every occasion" prods={luxuryProducts} />
      <Testimonials />
    </>
  )
}
