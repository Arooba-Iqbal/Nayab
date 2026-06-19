import { X, Plus, Minus, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'
import { formatPrice } from '../../data/products'

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem } = useCartStore()
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[55]"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-[60] flex flex-col transition-transform duration-300 ease-in-out shadow-2xl ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="font-serif text-lg">Your Cart ({items.reduce((s, i) => s + i.quantity, 0)})</h2>
          <button onClick={closeCart} className="p-1 hover:text-gold-500 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 px-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <ShoppingBag size={48} className="text-gray-200" />
              <p className="text-gray-500 text-sm">Your cart is empty</p>
              <button onClick={closeCart}>
                <Link to="/collections/women" className="btn-primary text-xs">
                  Continue Shopping
                </Link>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div key={item.key} className="flex gap-4">
                  <Link to={`/products/${item.id}`} onClick={closeCart}>
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-20 h-24 object-cover flex-shrink-0"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/products/${item.id}`} onClick={closeCart}>
                      <h4 className="text-sm font-medium leading-snug hover:text-gold-500 transition-colors line-clamp-2">
                        {item.name}
                      </h4>
                    </Link>
                    {item.selectedSize && (
                      <p className="text-xs text-gray-500 mt-0.5">Size: {item.selectedSize}</p>
                    )}
                    <p className="text-sm font-semibold mt-1">{formatPrice(item.price)}</p>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-gray-200">
                        <button
                          className="w-7 h-7 flex items-center justify-center hover:bg-gray-50 transition-colors"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          className="w-7 h-7 flex items-center justify-center hover:bg-gray-50 transition-colors"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.key)}
                        className="text-xs text-gray-400 hover:text-red-500 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t px-5 py-5 space-y-4">
            {subtotal < 5000 && (
              <div className="bg-cream text-xs text-center p-2">
                Add <strong>{formatPrice(5000 - subtotal)}</strong> more for free shipping!
              </div>
            )}
            {subtotal >= 5000 && (
              <div className="bg-green-50 text-green-700 text-xs text-center p-2 font-medium">
                You qualify for FREE shipping!
              </div>
            )}
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-gray-400">Taxes and shipping calculated at checkout</p>
            <Link
              to="/checkout"
              onClick={closeCart}
              className="btn-primary w-full text-center block"
            >
              Proceed to Checkout
            </Link>
            <button
              onClick={closeCart}
              className="w-full text-center text-sm text-gray-500 hover:text-charcoal transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}
