import { Link } from 'react-router-dom'

export default function ReturnsPage() {
  return (
    <div>
      <div className="bg-cream py-14 text-center">
        <p className="text-gold-500 text-xs tracking-[0.4em] uppercase mb-3">Hassle-Free</p>
        <h1 className="font-serif text-4xl text-charcoal mb-3">Returns & Exchanges</h1>
        <p className="text-gray-500 text-sm">We want you to love your purchase. Here's our policy.</p>
      </div>

      <div className="page-container py-14 max-w-3xl">
        <div className="space-y-10">
          {[
            {
              title: 'Return Policy',
              content: [
                'We offer a 7-day return window from the date of delivery.',
                'Items must be in original, unworn, unwashed condition with all tags attached.',
                'Original packaging must be intact.',
                'Sale items are eligible for exchange only, not return.',
                'Customized or altered items cannot be returned.',
              ],
            },
            {
              title: 'How to Initiate a Return',
              content: [
                '1. Contact our support team at nishatonline@nishatmills.com or call +92 42 111 647 428',
                '2. Provide your order ID and reason for return',
                '3. Our team will arrange a pickup from your address within 2–3 business days',
                '4. Once received and quality-checked, your refund or exchange will be processed',
              ],
            },
            {
              title: 'Refund Processing',
              content: [
                'Refunds are processed within 5–7 business days after we receive the item.',
                'Refunds are credited to your original payment method.',
                'Cash on Delivery refunds are processed via bank transfer.',
                'Shipping charges are non-refundable unless the item is defective.',
              ],
            },
            {
              title: 'Exchanges',
              content: [
                'Exchanges are available for different sizes or colors, subject to availability.',
                'Contact us within 7 days of delivery to initiate an exchange.',
                'Exchanged items follow the same quality conditions as returns.',
              ],
            },
            {
              title: 'Defective or Wrong Items',
              content: [
                'If you receive a defective or incorrect item, please contact us immediately.',
                'We will arrange a free pickup and replacement or full refund.',
                'Please include photos of the defect when contacting support.',
              ],
            },
          ].map(section => (
            <div key={section.title} className="border-b border-gray-100 pb-8">
              <h2 className="font-serif text-xl text-charcoal mb-4">{section.title}</h2>
              <ul className="space-y-2">
                {section.content.map(line => (
                  <li key={line} className="text-sm text-gray-600 flex items-start gap-2 leading-relaxed">
                    <span className="text-gold-400 mt-0.5 flex-shrink-0">›</span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm mb-4">Have questions about returns?</p>
          <Link to="/contact" className="btn-primary inline-block">Contact Support</Link>
        </div>
      </div>
    </div>
  )
}
