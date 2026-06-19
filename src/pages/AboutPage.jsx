import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <div className="relative h-72 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1600&q=80" alt="About Nayab" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white">
            <p className="text-gold-300 text-xs tracking-[0.4em] uppercase mb-3">Our Story</p>
            <h1 className="font-serif text-5xl font-semibold">About NAYAB</h1>
          </div>
        </div>
      </div>

      {/* Story */}
      <section className="py-16">
        <div className="page-container max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-gold-500 text-xs tracking-[0.4em] uppercase mb-3">Rare by Design</p>
            <h2 className="font-serif text-3xl text-charcoal mb-6">A Fashion House Built on Rarity</h2>
            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              <p>NAYAB — meaning "rare" in Urdu — was born from a singular belief: that fashion should feel as exceptional as the woman wearing it. We are a premium Pakistani fashion house dedicated to creating garments that stand apart from the ordinary.</p>
              <p>Our collections bring together centuries of South Asian craftsmanship with contemporary design sensibilities. Each piece is a celebration of Pakistan's rich textile heritage — from hand-embroidered luxury pret to premium unstitched lawns woven with modern aesthetics.</p>
              <p>We believe fashion is more than clothing — it's an expression of identity, culture, and artistry. Every thread, every stitch, and every print in our collections tells a story of our homeland's vibrant traditions and our vision for the future.</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 text-center">
            {[
              { num: '70+', label: 'Years of Heritage' },
              { num: '200+', label: 'Retail Stores' },
              { num: '10,000+', label: 'Products' },
              { num: '1M+', label: 'Happy Customers' },
            ].map(({ num, label }) => (
              <div key={label} className="border border-gray-100 p-6">
                <div className="font-serif text-3xl font-bold text-gold-500">{num}</div>
                <div className="text-xs text-gray-500 mt-1 uppercase tracking-wide">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-14 bg-cream">
        <div className="page-container">
          <h2 className="section-title">Our Values</h2>
          <p className="section-subtitle">What drives everything we do</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {[
              { title: 'Quality First', icon: '✦', desc: 'Every fabric undergoes rigorous quality checks to ensure the finest textures, colors, and durability reach your hands.' },
              { title: 'Heritage & Craft', icon: '❋', desc: 'We honor Pakistan\'s rich weaving and embroidery traditions, ensuring artisan craftsmanship lives on in modern fashion.' },
              { title: 'Sustainable Fashion', icon: '❁', desc: 'Committed to responsible production, we continuously work towards eco-friendly processes and ethical manufacturing.' },
            ].map(v => (
              <div key={v.title} className="text-center">
                <div className="text-3xl text-gold-400 mb-4">{v.icon}</div>
                <h3 className="font-serif text-xl mb-3">{v.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="page-container">
          <h2 className="font-serif text-3xl mb-4">Experience the Collection</h2>
          <p className="text-gray-500 text-sm mb-8">Discover our latest designs crafted with care, tradition, and style.</p>
          <Link to="/collections/women" className="btn-primary inline-block">Shop Now</Link>
        </div>
      </section>
    </div>
  )
}
