export default function SizeGuidePage() {
  return (
    <div>
      <div className="bg-cream py-14 text-center">
        <p className="text-gold-500 text-xs tracking-[0.4em] uppercase mb-3">Perfect Fit</p>
        <h1 className="font-serif text-4xl text-charcoal mb-3">Size Guide</h1>
        <p className="text-gray-500 text-sm">Find your perfect size with our comprehensive size charts</p>
      </div>

      <div className="page-container py-14 max-w-4xl">
        {/* How to Measure */}
        <div className="mb-12">
          <h2 className="font-serif text-2xl mb-6">How to Measure</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Chest/Bust', desc: 'Measure around the fullest part of your chest, keeping the tape parallel to the floor.' },
              { title: 'Waist', desc: 'Measure around the narrowest part of your waist, usually about 1 inch above your belly button.' },
              { title: 'Hips', desc: 'Measure around the fullest part of your hips and buttocks, keeping the tape parallel to the floor.' },
            ].map(m => (
              <div key={m.title} className="border border-gray-100 p-5">
                <h3 className="font-medium text-sm mb-2">{m.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Women's Size Chart */}
        <div className="mb-12">
          <h2 className="font-serif text-2xl mb-6">Women's Size Chart</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-charcoal text-white">
                  {['Size', 'Chest (in)', 'Waist (in)', 'Hips (in)', 'Shirt Length (in)'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs tracking-wider font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ['XS', '32–33', '26–27', '35–36', '40–41'],
                  ['S', '34–35', '28–29', '37–38', '41–42'],
                  ['M', '36–37', '30–31', '39–40', '42–43'],
                  ['L', '38–40', '32–34', '41–43', '43–44'],
                  ['XL', '41–43', '35–37', '44–46', '44–45'],
                ].map((row, i) => (
                  <tr key={row[0]} className={i % 2 === 0 ? 'bg-cream' : 'bg-white'}>
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-3 ${j === 0 ? 'font-semibold' : 'text-gray-600'}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Men's Size Chart */}
        <div>
          <h2 className="font-serif text-2xl mb-6">Men's Size Chart</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-charcoal text-white">
                  {['Size', 'Chest (in)', 'Waist (in)', 'Kurta Length (in)', 'Shalwar Inseam (in)'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs tracking-wider font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ['S', '36–38', '30–32', '42–43', '36'],
                  ['M', '38–40', '32–34', '43–44', '37'],
                  ['L', '40–42', '34–36', '44–45', '38'],
                  ['XL', '42–44', '36–38', '45–46', '39'],
                  ['XXL', '44–46', '38–40', '46–47', '40'],
                ].map((row, i) => (
                  <tr key={row[0]} className={i % 2 === 0 ? 'bg-cream' : 'bg-white'}>
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-3 ${j === 0 ? 'font-semibold' : 'text-gray-600'}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 bg-cream p-5 text-sm text-gray-600">
          <p className="font-medium mb-1">Tips:</p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>If you're between sizes, size up for a comfortable fit</li>
            <li>For unstitched suits, the fabric accommodates all sizes as it's tailored to fit</li>
            <li>Our team is happy to assist with size recommendations — contact us anytime</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
