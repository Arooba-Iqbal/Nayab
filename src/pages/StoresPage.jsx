const stores = [
  { city: 'Lahore', branches: ['Main Boulevard Gulberg', 'MM Alam Road', 'DHA Phase 5', 'Fortress Stadium', 'Johar Town'] },
  { city: 'Karachi', branches: ['Dolmen City', 'Clifton Block 5', 'Lucky One Mall', 'Packages Mall'] },
  { city: 'Islamabad', branches: ['Centaurus Mall', 'F-7 Markaz', 'Blue Area'] },
  { city: 'Rawalpindi', branches: ['Saddar', 'Bahria Town Phase 7'] },
  { city: 'Faisalabad', branches: ['Susan Road', 'D-Ground'] },
  { city: 'Multan', branches: ['Chungi No. 9', 'New Multan'] },
  { city: 'Peshawar', branches: ['Saddar Road', 'University Town'] },
  { city: 'Sialkot', branches: ['Kashmir Road'] },
]

export default function StoresPage() {
  return (
    <div>
      <div className="bg-cream py-14 text-center">
        <p className="text-gold-500 text-xs tracking-[0.4em] uppercase mb-3">Nationwide</p>
        <h1 className="font-serif text-4xl text-charcoal mb-3">Store Locator</h1>
        <p className="text-gray-500 text-sm">Find a Nishat store near you — 200+ locations across Pakistan</p>
      </div>

      <div className="page-container py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {stores.map(store => (
            <div key={store.city} className="border border-gray-100 p-5 hover:shadow-md transition-shadow">
              <h3 className="font-serif text-lg text-charcoal mb-3 pb-2 border-b border-gray-100">{store.city}</h3>
              <ul className="space-y-2">
                {store.branches.map(branch => (
                  <li key={branch} className="text-sm text-gray-600 flex items-start gap-2">
                    <span className="text-gold-400 mt-0.5">›</span>
                    {branch}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-charcoal text-white p-8 text-center">
          <h2 className="font-serif text-2xl mb-3">Can't Find a Store Near You?</h2>
          <p className="text-gray-300 text-sm mb-6">Shop online with free nationwide delivery on orders above Rs. 5,000</p>
          <a href="/collections/women" className="btn-gold inline-block">Shop Online</a>
        </div>
      </div>
    </div>
  )
}
