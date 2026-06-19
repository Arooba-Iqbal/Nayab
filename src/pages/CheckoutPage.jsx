import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, Lock, CheckCircle } from 'lucide-react'
import { useCartStore } from '../store/cartStore'
import { formatPrice } from '../data/products'
import toast from 'react-hot-toast'

const STEPS = ['Information', 'Shipping', 'Payment']

function StepIndicator({ current }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {STEPS.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <div className={`flex items-center gap-1.5 ${i <= current ? 'text-charcoal' : 'text-gray-400'}`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${i < current ? 'bg-charcoal text-white' : i === current ? 'border-2 border-charcoal text-charcoal' : 'border border-gray-300 text-gray-400'}`}>
              {i < current ? '✓' : i + 1}
            </div>
            <span className="text-sm hidden sm:block">{step}</span>
          </div>
          {i < STEPS.length - 1 && <ChevronRight size={14} className="text-gray-300 mx-1" />}
        </div>
      ))}
    </div>
  )
}

function OrderSummary({ items }) {
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const shipping = subtotal >= 5000 ? 0 : 250
  const total = subtotal + shipping

  return (
    <div className="bg-cream p-6 border border-gray-100">
      <h3 className="font-serif text-lg mb-5">Order Summary</h3>
      <div className="space-y-4 mb-5">
        {items.map(item => (
          <div key={item.key} className="flex gap-3">
            <div className="relative">
              <img src={item.images[0]} alt={item.name} className="w-14 h-16 object-cover" />
              <span className="absolute -top-1.5 -right-1.5 bg-charcoal text-white text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center w-5 h-5">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium line-clamp-1">{item.name}</p>
              {item.selectedSize && <p className="text-xs text-gray-500">Size: {item.selectedSize}</p>}
            </div>
            <p className="text-sm font-semibold flex-shrink-0">{formatPrice(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-200 pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
        </div>
        <div className="border-t pt-2 flex justify-between font-semibold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [processing, setProcessing] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId] = useState(() => `NL-${Date.now().toString().slice(-8)}`)

  const [info, setInfo] = useState({ email: '', firstName: '', lastName: '', phone: '' })
  const [shipping, setShippingInfo] = useState({ address: '', city: '', province: '', postal: '' })
  const [payment, setPayment] = useState({ method: 'card', cardNumber: '', expiry: '', cvv: '', nameOnCard: '' })

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const shippingCost = subtotal >= 5000 ? 0 : 250
  const total = subtotal + shippingCost

  const handleNext = (e) => {
    e.preventDefault()
    if (step < STEPS.length - 1) setStep(s => s + 1)
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    setProcessing(true)

    // Simulate payment processing
    await new Promise(r => setTimeout(r, 2000))

    setProcessing(false)
    setOrderPlaced(true)
    clearCart()
  }

  const formatCardNumber = (val) => {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const formatExpiry = (val) => {
    return val.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(?=\d)/, '$1/')
  }

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="page-container py-20 text-center">
        <h2 className="font-serif text-3xl mb-4">Your cart is empty</h2>
        <Link to="/collections/women" className="btn-primary inline-block">Browse Products</Link>
      </div>
    )
  }

  if (orderPlaced) {
    return (
      <div className="page-container py-20 max-w-lg mx-auto text-center">
        <div className="flex justify-center mb-6">
          <CheckCircle size={64} className="text-green-500" />
        </div>
        <h2 className="font-serif text-3xl text-charcoal mb-2">Order Confirmed!</h2>
        <p className="text-gray-600 text-sm mb-1">Thank you, {info.firstName || 'Customer'}!</p>
        <p className="text-gray-600 text-sm mb-6">
          Your order <strong>{orderId}</strong> has been placed successfully.
          A confirmation will be sent to <strong>{info.email || 'your email'}</strong>.
        </p>
        <div className="bg-cream p-5 text-left mb-8 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">What's next?</p>
          <p className="text-sm text-gray-600">📦 Your order is being prepared</p>
          <p className="text-sm text-gray-600">🚚 Expected delivery: 3–5 business days</p>
          <p className="text-sm text-gray-600">📱 You'll receive SMS & email updates</p>
        </div>
        <div className="flex gap-4 justify-center">
          <Link to="/" className="btn-outline text-sm">Back to Home</Link>
          <Link to="/track-order" className="btn-primary text-sm">Track Order</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page-container py-10">
      {/* Breadcrumb */}
      <nav className="text-xs text-gray-500 flex items-center gap-2 mb-8">
        <Link to="/cart" className="hover:text-charcoal">Cart</Link>
        <ChevronRight size={12} />
        <span className="text-charcoal capitalize">{STEPS[step]}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Form */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <div className="font-serif text-2xl font-bold tracking-[0.15em]">NISHAT</div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Lock size={12} /> Secure Checkout
            </div>
          </div>

          <StepIndicator current={step} />

          {/* Step 0: Contact Info */}
          {step === 0 && (
            <form onSubmit={handleNext} className="space-y-5">
              <div>
                <h2 className="font-serif text-xl mb-5">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="you@email.com"
                      value={info.email}
                      onChange={e => setInfo(i => ({ ...i, email: e.target.value }))}
                      className="input-field"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">First Name *</label>
                      <input type="text" required placeholder="Fatima" value={info.firstName} onChange={e => setInfo(i => ({ ...i, firstName: e.target.value }))} className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Last Name *</label>
                      <input type="text" required placeholder="Khan" value={info.lastName} onChange={e => setInfo(i => ({ ...i, lastName: e.target.value }))} className="input-field" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Phone Number *</label>
                    <input type="tel" required placeholder="+92 300 1234567" value={info.phone} onChange={e => setInfo(i => ({ ...i, phone: e.target.value }))} className="input-field" />
                  </div>
                </div>
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                Continue to Shipping <ChevronRight size={16} />
              </button>
            </form>
          )}

          {/* Step 1: Shipping */}
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-5">
              <h2 className="font-serif text-xl mb-5">Shipping Address</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Street Address *</label>
                  <input type="text" required placeholder="House #, Street, Area" value={shipping.address} onChange={e => setShippingInfo(s => ({ ...s, address: e.target.value }))} className="input-field" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">City *</label>
                    <select required value={shipping.city} onChange={e => setShippingInfo(s => ({ ...s, city: e.target.value }))} className="input-field">
                      <option value="">Select City</option>
                      {['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Province *</label>
                    <select required value={shipping.province} onChange={e => setShippingInfo(s => ({ ...s, province: e.target.value }))} className="input-field">
                      <option value="">Select Province</option>
                      {['Punjab', 'Sindh', 'KPK', 'Balochistan', 'Islamabad Capital Territory', 'Gilgit-Baltistan'].map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Postal Code</label>
                  <input type="text" placeholder="54000" value={shipping.postal} onChange={e => setShippingInfo(s => ({ ...s, postal: e.target.value }))} className="input-field" />
                </div>
              </div>

              {/* Shipping Method */}
              <div>
                <h3 className="text-sm font-semibold mb-3">Shipping Method</h3>
                <div className="space-y-2">
                  {[
                    { id: 'standard', label: 'Standard Delivery', time: '3–5 business days', price: subtotal >= 5000 ? 'FREE' : 'Rs. 250' },
                    { id: 'express', label: 'Express Delivery', time: '1–2 business days', price: 'Rs. 500' },
                  ].map(method => (
                    <label key={method.id} className="flex items-center justify-between border border-gray-200 p-4 cursor-pointer hover:border-charcoal transition-colors">
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shipping" defaultChecked={method.id === 'standard'} className="accent-charcoal" />
                        <div>
                          <p className="text-sm font-medium">{method.label}</p>
                          <p className="text-xs text-gray-500">{method.time}</p>
                        </div>
                      </div>
                      <span className={`text-sm font-semibold ${method.price === 'FREE' ? 'text-green-600' : ''}`}>{method.price}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(0)} className="btn-outline flex-1">Back</button>
                <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
                  Continue to Payment <ChevronRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <form onSubmit={handlePlaceOrder} className="space-y-5">
              <h2 className="font-serif text-xl mb-5">Payment</h2>

              {/* Payment Methods */}
              <div>
                <div className="flex gap-3 mb-5">
                  {[
                    { id: 'card', label: 'Credit/Debit Card' },
                    { id: 'cod', label: 'Cash on Delivery' },
                    { id: 'easypaisa', label: 'EasyPaisa' },
                  ].map(m => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPayment(p => ({ ...p, method: m.id }))}
                      className={`flex-1 border text-xs py-2.5 px-2 text-center transition-all ${payment.method === m.id ? 'border-charcoal bg-charcoal text-white' : 'border-gray-200 hover:border-charcoal'}`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {payment.method === 'card' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium uppercase tracking-wider text-gray-600">Card Details</span>
                      <div className="flex gap-2">
                        {['VISA', 'MC', 'JCB'].map(c => (
                          <span key={c} className="text-[10px] border border-gray-200 px-2 py-0.5 text-gray-500">{c}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-gray-600 block mb-1.5">Name on Card *</label>
                      <input required placeholder="Fatima Khan" value={payment.nameOnCard} onChange={e => setPayment(p => ({ ...p, nameOnCard: e.target.value }))} className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600 block mb-1.5">Card Number *</label>
                      <input
                        required
                        placeholder="4242 4242 4242 4242"
                        value={payment.cardNumber}
                        onChange={e => setPayment(p => ({ ...p, cardNumber: formatCardNumber(e.target.value) }))}
                        maxLength={19}
                        className="input-field font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-gray-600 block mb-1.5">Expiry Date *</label>
                        <input required placeholder="MM/YY" value={payment.expiry} onChange={e => setPayment(p => ({ ...p, expiry: formatExpiry(e.target.value) }))} maxLength={5} className="input-field font-mono" />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 block mb-1.5">CVV *</label>
                        <input required placeholder="123" value={payment.cvv} onChange={e => setPayment(p => ({ ...p, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))} className="input-field font-mono" />
                      </div>
                    </div>
                  </div>
                )}

                {payment.method === 'cod' && (
                  <div className="bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800">
                    <p className="font-medium mb-1">Cash on Delivery</p>
                    <p className="text-xs">Pay when your order arrives. An additional fee of Rs. 50 may apply for COD orders.</p>
                  </div>
                )}

                {payment.method === 'easypaisa' && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-600 block mb-1.5">EasyPaisa Account Number *</label>
                      <input required placeholder="03XX XXXXXXX" className="input-field" />
                    </div>
                    <p className="text-xs text-gray-500">You'll receive a payment confirmation SMS on your EasyPaisa number.</p>
                  </div>
                )}
              </div>

              <div className="border-t pt-4 text-xs text-gray-500 flex items-center gap-2">
                <Lock size={12} />
                Your payment information is encrypted and secure. We never store your card details.
              </div>

              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1">Back</button>
                <button
                  type="submit"
                  disabled={processing}
                  className={`btn-primary flex-1 flex items-center justify-center gap-2 ${processing ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {processing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>Place Order — {formatPrice(total)}</>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Summary Sidebar */}
        <div className="lg:w-96 flex-shrink-0">
          <OrderSummary items={items} />
        </div>
      </div>
    </div>
  )
}
