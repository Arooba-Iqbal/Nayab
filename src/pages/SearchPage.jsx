import { useSearchParams } from 'react-router-dom'
import { useMemo } from 'react'
import ProductCard from '../components/ui/ProductCard'
import { products } from '../data/products'
import { Link } from 'react-router-dom'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''

  const results = useMemo(() => {
    if (!q.trim()) return []
    const lower = q.toLowerCase()
    return products.filter(p =>
      p.name.toLowerCase().includes(lower) ||
      p.fabric?.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower) ||
      p.subcategory?.toLowerCase().includes(lower) ||
      p.tags?.some(t => t.toLowerCase().includes(lower))
    )
  }, [q])

  return (
    <div>
      <div className="bg-cream py-10">
        <div className="page-container">
          <p className="text-sm text-gray-500 mb-1">Search results for</p>
          <h1 className="font-serif text-3xl text-charcoal">"{q}"</h1>
          <p className="text-gray-500 text-sm mt-1">{results.length} results found</p>
        </div>
      </div>
      <div className="page-container py-10">
        {results.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg mb-2">No results for "{q}"</p>
            <p className="text-sm text-gray-500 mb-8">Try searching for something else or browse our collections.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              {['Women', 'Men', 'Luxury', 'Accessories'].map(cat => (
                <Link key={cat} to={`/collections/${cat.toLowerCase()}`} className="btn-outline text-sm">{cat}</Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {results.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}
