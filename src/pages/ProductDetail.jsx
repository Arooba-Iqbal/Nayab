import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, ShoppingBag, Star, ChevronDown, ChevronUp, Share2, Truck, RotateCcw, Shield } from 'lucide-react'
import { products, formatPrice } from '../data/products'
import { useCartStore, useWishlistStore } from '../store/cartStore'
import ProductCard from '../components/ui/ProductCard'
import toast from 'react-hot-toast'

function ImageGallery({ images, name }) {
  const [selected, setSelected] = useState(0)
  const [zoomed, setZoomed] = useState(false)

  return (
    <div className="flex gap-4">
      <div className="flex flex-col gap-2 w-16">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`border-2 transition-colors ${selected === i ? 'border-charcoal' : 'border-transparent'}`}
          >
            <img src={img} alt={`${name} ${i + 1}`} className="w-full aspect-[3/4] object-cover" />
          </button>
        ))}
      </div>
      <div
        className="flex-1 relative overflow-hidden cursor-zoom-in"
        onClick={() => setZoomed(!zoomed)}
      >
        <img
          src={images[selected]}
          alt={name}
          className={`w-full aspect-[3/4] object-cover transition-transform duration-300 ${zoomed ? 'scale-150' : 'scale-100'}`}
        />
      </div>

      {/* Lightbox */}
      {zoomed && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-8"
          onClick={() => setZoomed(false)}
        >
          <img src={images[selected]} alt={name} className="max-h-full max-w-full object-contain" />
        </div>
      )}
    </div>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id))
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const addItem = useCartStore(s => s.addItem)
  const openCart = useCartStore(s => s.openCart)
  const { toggle, isWishlisted } = useWishlistStore()

  if (!product) {
    return (
      <div className="page-container py-20 text-center">
        <h2 className="font-serif text-3xl mb-4">Product Not Found</h2>
        <Link to="/collections/women" className="btn-primary inline-block">Browse Products</Link>
      </div>
    )
  }

  const wishlisted = isWishlisted(product.id)
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes?.length) {
      toast.error('Please select a size', { style: { fontSize: '13px' } })
      return
    }
    addItem(product, selectedSize || 'One Size', selectedColor || product.colors?.[0], qty)
    toast.success('Added to cart!', { style: { fontSize: '13px' }, duration: 2000 })
    openCart()
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-cream py-3">
        <div className="page-container">
          <nav className="text-xs text-gray-500 flex items-center gap-2">
            <Link to="/" className="hover:text-charcoal">Home</Link>
            <span>/</span>
            <Link to={`/collections/${product.category}`} className="hover:text-charcoal capitalize">{product.category}</Link>
            <span>/</span>
            <span className="text-charcoal line-clamp-1">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="page-container py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <ImageGallery images={product.images} name={product.name} />

          {/* Details */}
          <div>
            {/* Tags */}
            <div className="flex gap-2 mb-3">
              {product.tags?.map(t => (
                <span key={t} className="text-[10px] tracking-widest uppercase px-2 py-0.5 bg-cream text-gold-500 font-semibold">{t}</span>
              ))}
            </div>

            <h1 className="font-serif text-3xl text-charcoal mb-2">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} fill={i < Math.floor(product.rating) ? '#d4941f' : 'none'} className={i < Math.floor(product.rating) ? 'text-gold-500' : 'text-gray-300'} />
                ))}
              </div>
              <span className="text-xs text-gray-500">{product.rating} ({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-semibold">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-base text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="text-sm font-medium text-red-500 bg-red-50 px-2 py-0.5">Save {discount}%</span>
                </>
              )}
            </div>

            {/* Details */}
            <div className="border-t border-gray-100 py-4 space-y-2 mb-5">
              {product.fabric && <p className="text-sm text-gray-600"><span className="font-medium text-charcoal">Fabric:</span> {product.fabric}</p>}
              {product.pieces && <p className="text-sm text-gray-600"><span className="font-medium text-charcoal">Pieces:</span> {product.pieces}-Piece</p>}
              {product.shirtType && <p className="text-sm text-gray-600"><span className="font-medium text-charcoal">Style:</span> {product.shirtType}</p>}
            </div>

            {/* Color */}
            {product.colors?.length > 0 && (
              <div className="mb-5">
                <p className="text-sm font-medium mb-2">Color</p>
                <div className="flex gap-2">
                  {product.colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(c)}
                      title={c}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${selectedColor === c ? 'border-charcoal scale-110' : 'border-gray-200 hover:border-gray-400'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            {product.sizes?.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium">Size</p>
                  <Link to="/size-guide" className="text-xs text-gold-500 underline">Size Guide</Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`min-w-[44px] border text-xs px-3 py-2 transition-all ${selectedSize === s ? 'border-charcoal bg-charcoal text-white' : 'border-gray-200 hover:border-charcoal'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty + Actions */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center border border-gray-200">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-sm">−</button>
                <span className="w-10 text-center text-sm font-medium">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-sm">+</button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                <ShoppingBag size={16} /> Add to Cart
              </button>

              <button
                onClick={() => { toggle(product); toast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', { icon: wishlisted ? '💔' : '❤️', style: { fontSize: '13px' } }) }}
                className={`w-11 h-11 border flex items-center justify-center transition-all ${wishlisted ? 'border-red-400 text-red-500' : 'border-gray-200 hover:border-charcoal'}`}
              >
                <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Buy Now */}
            <Link
              to="/checkout"
              onClick={() => {
                const size = selectedSize || product.sizes?.[0] || 'One Size'
                addItem(product, size, selectedColor || product.colors?.[0], qty)
              }}
              className="btn-gold w-full text-center block mb-6"
            >
              Buy Now
            </Link>

            {/* Trust */}
            <div className="border border-gray-100 p-4 space-y-3">
              {[
                { icon: Truck, text: 'Free shipping on orders above Rs. 5,000' },
                { icon: RotateCcw, text: '7-day easy returns & exchanges' },
                { icon: Shield, text: '100% authentic & quality guaranteed' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon size={15} className="text-gold-500 flex-shrink-0" />
                  <span className="text-xs text-gray-600">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-14">
          <div className="flex border-b border-gray-200">
            {['description', 'reviews', 'size-guide'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-medium capitalize tracking-wide transition-colors border-b-2 -mb-px ${activeTab === tab ? 'border-charcoal text-charcoal' : 'border-transparent text-gray-500 hover:text-charcoal'}`}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className="max-w-2xl">
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
                <ul className="mt-6 space-y-2">
                  {product.fabric && <li className="text-sm text-gray-600 flex items-center gap-2"><span className="w-2 h-2 bg-gold-400 rounded-full flex-shrink-0"></span> Fabric: {product.fabric}</li>}
                  {product.pieces && <li className="text-sm text-gray-600 flex items-center gap-2"><span className="w-2 h-2 bg-gold-400 rounded-full flex-shrink-0"></span> {product.pieces}-piece suit</li>}
                  <li className="text-sm text-gray-600 flex items-center gap-2"><span className="w-2 h-2 bg-gold-400 rounded-full flex-shrink-0"></span> Dry clean recommended</li>
                  <li className="text-sm text-gray-600 flex items-center gap-2"><span className="w-2 h-2 bg-gold-400 rounded-full flex-shrink-0"></span> Colors may vary slightly from screen</li>
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="max-w-2xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-charcoal">{product.rating}</div>
                    <div className="flex justify-center gap-0.5 my-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} fill={i < product.rating ? '#d4941f' : 'none'} className={i < product.rating ? 'text-gold-500' : 'text-gray-300'} />
                      ))}
                    </div>
                    <div className="text-sm text-gray-500">{product.reviews} reviews</div>
                  </div>
                </div>
                <p className="text-gray-500 text-sm">Reviews are being collected. Be the first to leave a review!</p>
              </div>
            )}

            {activeTab === 'size-guide' && (
              <div className="max-w-2xl overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-charcoal text-white">
                    <tr>
                      {['Size', 'Chest (in)', 'Waist (in)', 'Hips (in)', 'Length (in)'].map(h => (
                        <th key={h} className="px-4 py-2 text-left text-xs tracking-wider font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      ['XS', '32–33', '26–27', '35–36', '40–41'],
                      ['S', '34–35', '28–29', '37–38', '41–42'],
                      ['M', '36–37', '30–31', '39–40', '42–43'],
                      ['L', '38–40', '32–34', '41–43', '43–44'],
                      ['XL', '41–43', '35–37', '44–46', '44–45'],
                    ].map(row => (
                      <tr key={row[0]} className="hover:bg-cream transition-colors">
                        {row.map((cell, i) => (
                          <td key={i} className={`px-4 py-2 ${i === 0 ? 'font-medium' : 'text-gray-600'}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-10 border-t border-gray-100 pt-14">
            <h2 className="section-title">You Might Also Like</h2>
            <p className="section-subtitle">More from this collection</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
