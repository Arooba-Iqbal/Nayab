import { Link } from 'react-router-dom'
import { Minus, Plus, X, ShoppingBag, Tag } from 'lucide-react'
import { useCartStore } from '../store/cartStore'
import { formatPrice, products } from '../data/products'
import ProductCard from '../components/ui/ProductCard'
import { useState } from 'react'

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart } = useCartStore()
  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponError, setCouponError] = useState('')

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const shipping = subtotal >= 5000 ? 0 : 250
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0
  const total = subtotal + shipping - discount

  const handleCoupon = (e) => {
    e.preventDefault()
    if (coupon.toUpperCase() === 'NISHAT10') {
      setCouponApplied(true)
      setCouponError('')
    } else {
      setCouponError('Invalid coupon code. Try NISHAT10')
      setCouponApplied(false)
    }
  }

  const featured = products.slice(0, 4)

  if (items.length === 0) {
    return (
      <div className="page-container py-20 text-center">
        <ShoppingBag size={64} className="text-gray-200 mx-auto mb-4" />
        <h2 className="font-serif text-3xl text-charcoal mb-2">Your cart is empty</h2>
        <p className="text-gray-500 text-sm mb-8">Add some products to get started</p>
        <Link to="/collections/women" className="btn-primary inline-block">Continue Shopping</Link>

        <div className="mt-16">
          <h3 className="section-title">You Might Like</h3>
          <p className="section-subtitle">Our bestsellers</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-6">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-container py-10">
      <h1 className="font-serif text-3xl mb-2">Shopping Cart</h1>
      <p className="text-sm text-gray-500 mb-8">{items.reduce((s, i) => s + i.quantity, 0)} items</p>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Items */}
        <div className="flex-1">
          <div className="hidden md:grid grid-cols-12 text-xs font-semibold tracking-widest uppercase text-gray-500 border-b pb-3 mb-4">
            <span className="col-span-6">Product</span>
            <span className="col-span-2 text-center">Price</span>
            <span className="col-span-2 text-center">Quantity</span>
            <span className="col-span-2 text-right">Total</span>
          </div>

          <div className="space-y-6">
            {items.map(item => (
              <div key={item.key} className="grid grid-cols-12 gap-4 items-center border-b pb-6">
                <div className="col-span-12 md:col-span-6 flex gap-4">
                  <Link to={`/products/${item.id}`}>
                    <img src={item.images[0]} alt={item.name} className="w-20 h-24 object-cover flex-shrink-0" />
                  </Link>
                  <div>
                    <Link to={`/products/${item.id}`}>
                      <h3 className="text-sm font-medium hover:text-gold-500 transition-colors leading-snug">{item.name}</h3>
                    </Link>
                    {item.selectedSize && <p className="text-xs text-gray-500 mt-1">Size: {item.selectedSize}</p>}
                    {item.fabric && <p className="text-xs text-gray-500">Fabric: {item.fabric}</p>}
                    <button
                      onClick={() => removeItem(item.key)}
                      className="text-xs text-red-400 hover:text-red-600 mt-2 flex items-center gap-1 transition-colors"
                    >
                      <X size={11} /> Remove
                    </button>
                  </div>
                </div>

                <div className="col-span-4 md:col-span-2 text-sm md:text-center font-medium">
                  {formatPrice(item.price)}
                </div>

                <div className="col-span-4 md:col-span-2 flex items-center md:justify-center">
                  <div className="flex items-center border border-gray-200">
                    <button onClick={() => updateQuantity(item.key, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors">
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.key, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors">
                      <Plus size={12} />
                    </button>
                  </div>
                </div>

                <div className="col-span-4 md:col-span-2 text-sm font-semibold md:text-right">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-6">
            <Link to="/collections/women" className="text-sm text-gray-500 hover:text-charcoal transition-colors underline">
              ← Continue Shopping
            </Link>
            <button onClick={clearCart} className="text-sm text-red-400 hover:text-red-600 transition-colors">
              Clear Cart
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:w-80 flex-shrink-0">
          <div className="border border-gray-100 p-6 space-y-4">
            <h2 className="font-serif text-xl mb-4">Order Summary</h2>

            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Shipping</span>
              <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
            </div>
            {couponApplied && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Coupon (NISHAT10)</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}
            {shipping > 0 && (
              <p className="text-xs text-gray-400 bg-cream p-2 rounded">
                Add {formatPrice(5000 - subtotal)} more for free shipping
              </p>
            )}

            <div className="border-t pt-4 flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            {/* Coupon */}
            <form onSubmit={handleCoupon} className="pt-2">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Tag size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Coupon code"
                    value={coupon}
                    onChange={e => setCoupon(e.target.value)}
                    className="w-full border border-gray-200 pl-8 pr-3 py-2.5 text-xs focus:outline-none focus:border-charcoal"
                  />
                </div>
                <button type="submit" className="border border-charcoal text-xs px-4 py-2.5 font-medium hover:bg-charcoal hover:text-white transition-all">
                  Apply
                </button>
              </div>
              {couponError && <p className="text-xs text-red-500 mt-1">{couponError}</p>}
              {couponApplied && <p className="text-xs text-green-600 mt-1">10% discount applied!</p>}
            </form>

            <Link to="/checkout" className="btn-primary w-full text-center block mt-2">
              Proceed to Checkout
            </Link>

            <div className="flex items-center justify-center gap-3 mt-3">
              {['VISA', 'MC', 'JCB', 'COD'].map(p => (
                <span key={p} className="text-[10px] border border-gray-200 px-2 py-0.5 text-gray-500">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
