import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Eye } from 'lucide-react'
import { useCartStore, useWishlistStore } from '../../store/cartStore'
import { formatPrice } from '../../data/products'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const [imgIndex, setImgIndex] = useState(0)
  const { toggle, isWishlisted } = useWishlistStore()
  const addItem = useCartStore(s => s.addItem)
  const openCart = useCartStore(s => s.openCart)
  const wishlisted = isWishlisted(product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    const defaultSize = product.sizes?.[2] || product.sizes?.[0]
    const defaultColor = product.colors?.[0]
    addItem(product, defaultSize, defaultColor)
    toast.success(`${product.name} added to cart`, {
      style: { fontFamily: 'Inter, sans-serif', fontSize: '13px' },
      duration: 2000,
    })
    openCart()
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggle(product)
    toast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', {
      icon: wishlisted ? '💔' : '❤️',
      style: { fontFamily: 'Inter, sans-serif', fontSize: '13px' },
      duration: 1500,
    })
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  return (
    <div className="product-card">
      {/* Image */}
      <div className="relative overflow-hidden">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.images[imgIndex]}
            alt={product.name}
            className="product-card-img"
            onMouseEnter={() => product.images[1] && setImgIndex(1)}
            onMouseLeave={() => setImgIndex(0)}
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.tags?.includes('NEW IN') && (
            <span className="badge bg-charcoal text-white">New</span>
          )}
          {discount && (
            <span className="badge bg-red-500 text-white">-{discount}%</span>
          )}
          {product.tags?.includes('LUXURY') && (
            <span className="badge bg-gold-500 text-white">Luxury</span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={handleWishlist}
            className={`w-8 h-8 rounded-full bg-white shadow flex items-center justify-center hover:bg-charcoal hover:text-white transition-all ${wishlisted ? 'text-red-500' : 'text-gray-600'}`}
            aria-label="Wishlist"
          >
            <Heart size={14} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          <Link
            to={`/products/${product.id}`}
            className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-gray-600 hover:bg-charcoal hover:text-white transition-all"
            aria-label="Quick view"
          >
            <Eye size={14} />
          </Link>
        </div>

        {/* Add to Cart overlay */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 left-0 right-0 bg-charcoal text-white text-xs tracking-widest uppercase py-3 font-medium translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2"
        >
          <ShoppingBag size={14} /> Quick Add
        </button>
      </div>

      {/* Info */}
      <div className="pt-3 pb-1 px-1">
        {product.tags?.length > 0 && (
          <p className="text-[10px] tracking-widest uppercase text-gold-500 font-medium mb-1">
            {product.tags[0]}
          </p>
        )}
        <Link to={`/products/${product.id}`}>
          <h3 className="text-sm font-medium text-charcoal hover:text-gold-500 transition-colors leading-snug line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-sm font-semibold">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </div>
  )
}
