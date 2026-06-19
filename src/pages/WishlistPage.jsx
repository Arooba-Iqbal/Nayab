import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useWishlistStore } from '../store/cartStore'
import ProductCard from '../components/ui/ProductCard'

export default function WishlistPage() {
  const { items } = useWishlistStore()

  return (
    <div>
      <div className="bg-cream py-10">
        <div className="page-container">
          <h1 className="font-serif text-3xl text-charcoal">My Wishlist</h1>
          <p className="text-gray-500 text-sm mt-1">{items.length} saved items</p>
        </div>
      </div>

      <div className="page-container py-10">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={56} className="text-gray-200 mx-auto mb-4" />
            <h2 className="font-serif text-2xl text-charcoal mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 text-sm mb-8">Save items you love and come back to them anytime.</p>
            <Link to="/collections/women" className="btn-primary inline-block">Browse Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {items.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}
