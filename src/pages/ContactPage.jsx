import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, MessageSquare, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      {/* Hero */}
      <div className="bg-cream py-14 text-center">
        <p className="text-gold-500 text-xs tracking-[0.4em] uppercase mb-3">We're Here for You</p>
        <h1 className="font-serif text-4xl text-charcoal mb-3">Contact Us</h1>
        <p className="text-gray-500 text-sm max-w-md mx-auto">Our support team is available 24/7 to assist you with orders, styling advice, and any queries.</p>
      </div>

      <div className="page-container py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info Cards */}
          <div className="space-y-6">
            {[
              { icon: Phone, title: 'Call Us', lines: ['+92 42 111 647 428', 'Mon–Sat: 9AM–10PM', 'Sun: 2PM–10PM'] },
              { icon: Mail, title: 'Email Us', lines: ['nishatonline@nishatmills.com', 'We reply within 24 hours'] },
              { icon: MapPin, title: 'Head Office', lines: ['21 Km Ferozpur Road', 'Lahore, Pakistan'] },
              { icon: MessageSquare, title: 'Live Chat', lines: ['Available 24/7', 'Click the chat icon below'] },
            ].map(({ icon: Icon, title, lines }) => (
              <div key={title} className="border border-gray-100 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 bg-gold-50 flex items-center justify-center">
                    <Icon size={16} className="text-gold-500" />
                  </div>
                  <h3 className="font-medium text-sm">{title}</h3>
                </div>
                {lines.map(l => <p key={l} className="text-sm text-gray-500">{l}</p>)}
              </div>
            ))}

            {/* Quick Links */}
            <div className="border border-gray-100 p-5">
              <h3 className="font-medium text-sm mb-4">Quick Help</h3>
              <div className="space-y-2">
                {[
                  { label: 'Track My Order', path: '/track-order' },
                  { label: 'Returns & Refunds', path: '/returns' },
                  { label: 'Size Guide', path: '/size-guide' },
                  { label: 'FAQs', path: '/faq' },
                  { label: 'Store Locator', path: '/stores' },
                ].map(l => (
                  <Link key={l.label} to={l.path} className="block text-sm text-gold-500 hover:text-gold-600 transition-colors">
                    → {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <CheckCircle size={56} className="text-green-500 mb-4" />
                <h2 className="font-serif text-2xl text-charcoal mb-2">Message Sent!</h2>
                <p className="text-gray-500 text-sm">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="btn-outline mt-6 text-sm">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-serif text-2xl mb-6">Send Us a Message</h2>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Your Name *</label>
                    <input required type="text" placeholder="Fatima Khan" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" />
                  </div>
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Email Address *</label>
                    <input required type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Subject *</label>
                  <select required value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} className="input-field">
                    <option value="">Select a subject</option>
                    <option>Order Inquiry</option>
                    <option>Return / Exchange</option>
                    <option>Product Information</option>
                    <option>Delivery Issue</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Message *</label>
                  <textarea required rows={6} placeholder="Describe your query in detail..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} className="input-field resize-none" />
                </div>
                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
