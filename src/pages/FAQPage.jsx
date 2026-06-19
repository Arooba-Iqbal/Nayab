import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const faqs = [
  {
    category: 'Orders & Shipping',
    items: [
      { q: 'How long does delivery take?', a: 'Standard delivery takes 3–5 business days within Pakistan. Express delivery (1–2 business days) is also available at an additional charge.' },
      { q: 'Do you offer free shipping?', a: 'Yes! We offer free nationwide shipping on all orders above Rs. 5,000. Orders below Rs. 5,000 have a flat shipping fee of Rs. 250.' },
      { q: 'Can I track my order?', a: 'Absolutely. Once your order is dispatched, you\'ll receive a tracking number via SMS and email. You can also track it on our Track Order page.' },
      { q: 'Do you deliver outside Pakistan?', a: 'Currently, we only deliver within Pakistan. International shipping will be available soon.' },
    ],
  },
  {
    category: 'Returns & Exchanges',
    items: [
      { q: 'What is your return policy?', a: 'We offer a 7-day return policy from the date of delivery. Items must be unworn, unwashed, and in original packaging with all tags attached.' },
      { q: 'How do I initiate a return?', a: 'Contact our customer support team via email or phone, provide your order ID, and our team will guide you through the return process.' },
      { q: 'Can I exchange for a different size?', a: 'Yes, exchanges for different sizes are available subject to stock availability. Please contact us within 7 days of receiving your order.' },
      { q: 'When will I receive my refund?', a: 'Once the returned item is received and quality-checked, refunds are processed within 5–7 business days to your original payment method.' },
    ],
  },
  {
    category: 'Products',
    items: [
      { q: 'Are the colors accurate to what I see on screen?', a: 'We do our best to display accurate colors. However, colors may vary slightly due to different screen calibrations. Please read the product description carefully.' },
      { q: 'What does "unstitched" mean?', a: '"Unstitched" means the fabric is sold as cut pieces (shirt, trouser, dupatta) that need to be stitched by a tailor to your measurements.' },
      { q: 'What is "Freedom to Buy" (FTB)?', a: 'FTB is fabric sold by the meter, giving you the freedom to buy as much as you need and create your own custom designs.' },
      { q: 'How do I care for my lawn suit?', a: 'We recommend hand washing or gentle machine wash in cold water. Dry in shade. For embroidered pieces, dry cleaning is recommended.' },
    ],
  },
  {
    category: 'Payment',
    items: [
      { q: 'What payment methods do you accept?', a: 'We accept Visa, Mastercard, JCB, EasyPaisa, JazzCash, and Cash on Delivery (COD).' },
      { q: 'Is online payment secure?', a: 'Yes, all online transactions are encrypted using SSL technology. We never store your card details on our servers.' },
      { q: 'Can I pay cash on delivery?', a: 'Yes, Cash on Delivery is available across Pakistan. A small COD handling fee of Rs. 50 may apply.' },
    ],
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-100 py-4">
      <button className="flex items-start justify-between w-full text-left gap-4" onClick={() => setOpen(o => !o)}>
        <span className="text-sm font-medium text-charcoal leading-relaxed">{q}</span>
        {open ? <ChevronUp size={16} className="text-gold-500 flex-shrink-0 mt-0.5" /> : <ChevronDown size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />}
      </button>
      {open && <p className="mt-3 text-sm text-gray-600 leading-relaxed">{a}</p>}
    </div>
  )
}

export default function FAQPage() {
  return (
    <div>
      <div className="bg-cream py-14 text-center">
        <p className="text-gold-500 text-xs tracking-[0.4em] uppercase mb-3">Help Center</p>
        <h1 className="font-serif text-4xl text-charcoal mb-3">Frequently Asked Questions</h1>
        <p className="text-gray-500 text-sm">Can't find your answer? <a href="/contact" className="text-gold-500 underline">Contact our support team</a></p>
      </div>

      <div className="page-container py-14 max-w-3xl">
        {faqs.map(section => (
          <div key={section.category} className="mb-10">
            <h2 className="font-serif text-xl text-charcoal mb-5 pb-3 border-b border-gray-200">{section.category}</h2>
            {section.items.map(item => <FAQItem key={item.q} q={item.q} a={item.a} />)}
          </div>
        ))}
      </div>
    </div>
  )
}
