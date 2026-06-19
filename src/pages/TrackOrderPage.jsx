import { useState } from 'react'
import { Search, Package, Truck, CheckCircle, Clock } from 'lucide-react'

const MOCK_ORDER = {
  id: 'NL-12345678',
  date: 'June 15, 2026',
  status: 'in-transit',
  items: [{ name: 'Zara Embroidered 3-Piece', qty: 1, price: 8990 }],
  timeline: [
    { status: 'Order Placed', date: 'June 15, 9:30 AM', done: true, icon: Package },
    { status: 'Processing', date: 'June 15, 2:00 PM', done: true, icon: Clock },
    { status: 'Shipped', date: 'June 16, 10:00 AM', done: true, icon: Truck },
    { status: 'Out for Delivery', date: 'Estimated: June 18', done: false, icon: Truck },
    { status: 'Delivered', date: 'Estimated: June 18', done: false, icon: CheckCircle },
  ],
}

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('')
  const [email, setEmail] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleTrack = (e) => {
    e.preventDefault()
    if (orderId.toUpperCase() === 'NL-12345678') {
      setResult(MOCK_ORDER)
      setError('')
    } else {
      setError('Order not found. Try NL-12345678 for a demo.')
      setResult(null)
    }
  }

  return (
    <div>
      <div className="bg-cream py-14 text-center">
        <p className="text-gold-500 text-xs tracking-[0.4em] uppercase mb-3">Track Your Package</p>
        <h1 className="font-serif text-4xl text-charcoal mb-3">Track Order</h1>
        <p className="text-gray-500 text-sm">Enter your order ID and email to track your shipment</p>
      </div>

      <div className="page-container py-14 max-w-xl">
        <form onSubmit={handleTrack} className="bg-white border border-gray-100 shadow-sm p-8 space-y-5 mb-8">
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Order ID *</label>
            <input
              required
              type="text"
              placeholder="e.g. NL-12345678"
              value={orderId}
              onChange={e => setOrderId(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Email Address *</label>
            <input
              required
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="input-field"
            />
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
          <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
            <Search size={16} /> Track Order
          </button>
        </form>

        {result && (
          <div className="border border-gray-100 shadow-sm p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Order ID</p>
                <p className="font-medium">{result.id}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 mb-0.5">Placed On</p>
                <p className="font-medium text-sm">{result.date}</p>
              </div>
            </div>

            {/* Items */}
            <div className="border-t border-gray-100 py-4 mb-6">
              {result.items.map(item => (
                <div key={item.name} className="flex justify-between items-center">
                  <span className="text-sm">{item.name} × {item.qty}</span>
                  <span className="text-sm font-semibold">Rs. {item.price.toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <h3 className="text-sm font-semibold mb-5">Shipment Status</h3>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200" />
              <div className="space-y-6">
                {result.timeline.map(({ status, date, done, icon: Icon }, i) => (
                  <div key={status} className="flex items-start gap-4 relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${done ? 'bg-charcoal text-white' : 'bg-white border-2 border-gray-200 text-gray-300'}`}>
                      <Icon size={14} />
                    </div>
                    <div className={done ? 'text-charcoal' : 'text-gray-400'}>
                      <p className="text-sm font-medium">{status}</p>
                      <p className="text-xs mt-0.5">{date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
