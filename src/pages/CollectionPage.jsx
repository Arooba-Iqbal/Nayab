import { useState, useMemo } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { SlidersHorizontal, X, ChevronDown, ChevronUp, Grid2X2, Grid3X3 } from 'lucide-react'
import ProductCard from '../components/ui/ProductCard'
import { products, categories, formatPrice } from '../data/products'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'name-asc', label: 'Name: A–Z' },
]

const FABRICS = ['Lawn', 'Cambric', 'Linen', 'Silk', 'Organza', 'Cotton', 'Velvet', 'Chiffon', 'Blended', 'Jacquard']
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const PIECES = [1, 2, 3]

function FilterAccordion({ title, children }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="border-b border-gray-100 py-4">
      <button
        className="flex items-center justify-between w-full text-left"
        onClick={() => setOpen(o => !o)}
      >
        <span className="text-xs font-semibold uppercase tracking-widest text-charcoal">{title}</span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  )
}

function Sidebar({ filters, setFilters, onClose }) {
  const toggle = (key, value) => {
    setFilters(f => {
      const arr = f[key] || []
      return { ...f, [key]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value] }
    })
  }

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-serif text-lg">Filter</h3>
        {onClose && <button onClick={onClose}><X size={18} /></button>}
      </div>

      {/* Price */}
      <FilterAccordion title="Price">
        <div className="space-y-3">
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice || ''}
              onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value ? Number(e.target.value) : '' }))}
              className="w-full border border-gray-200 px-2 py-1.5 text-xs focus:outline-none focus:border-charcoal"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice || ''}
              onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value ? Number(e.target.value) : '' }))}
              className="w-full border border-gray-200 px-2 py-1.5 text-xs focus:outline-none focus:border-charcoal"
            />
          </div>
        </div>
      </FilterAccordion>

      {/* Fabric */}
      <FilterAccordion title="Fabric">
        <div className="space-y-2">
          {FABRICS.map(f => (
            <label key={f} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={(filters.fabrics || []).includes(f)}
                onChange={() => toggle('fabrics', f)}
                className="w-3 h-3 accent-charcoal"
              />
              <span className="text-sm text-gray-600">{f}</span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      {/* Size */}
      <FilterAccordion title="Size">
        <div className="flex flex-wrap gap-2">
          {SIZES.map(s => (
            <button
              key={s}
              onClick={() => toggle('sizes', s)}
              className={`border text-xs px-3 py-1.5 transition-all ${(filters.sizes || []).includes(s) ? 'border-charcoal bg-charcoal text-white' : 'border-gray-200 hover:border-charcoal'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterAccordion>

      {/* Pieces */}
      <FilterAccordion title="Pieces">
        <div className="flex gap-3">
          {PIECES.map(p => (
            <button
              key={p}
              onClick={() => toggle('pieces', p)}
              className={`border text-xs px-3 py-1.5 transition-all ${(filters.pieces || []).includes(p) ? 'border-charcoal bg-charcoal text-white' : 'border-gray-200 hover:border-charcoal'}`}
            >
              {p}-Piece
            </button>
          ))}
        </div>
      </FilterAccordion>

      {/* In Stock */}
      <FilterAccordion title="Availability">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStock || false}
            onChange={e => setFilters(f => ({ ...f, inStock: e.target.checked }))}
            className="w-3 h-3 accent-charcoal"
          />
          <span className="text-sm text-gray-600">In Stock Only</span>
        </label>
      </FilterAccordion>

      {/* Reset */}
      <button
        onClick={() => setFilters({})}
        className="w-full mt-4 text-xs text-gray-500 hover:text-red-500 transition-colors underline text-left"
      >
        Clear all filters
      </button>
    </div>
  )
}

export default function CollectionPage() {
  const { category } = useParams()
  const [searchParams] = useSearchParams()
  const sub = searchParams.get('sub')
  const tagFilter = searchParams.get('tag')
  const fabricFilter = searchParams.get('fabric')
  const query = searchParams.get('q')

  const [filters, setFilters] = useState({})
  const [sort, setSort] = useState('featured')
  const [grid, setGrid] = useState(4)
  const [mobileFilter, setMobileFilter] = useState(false)

  const catInfo = categories.find(c => c.id === category)

  const filtered = useMemo(() => {
    let list = products.filter(p => {
      if (category && p.category !== category) return false
      if (sub && p.subcategory !== sub) return false
      if (tagFilter && !p.tags?.includes(tagFilter)) return false
      if (fabricFilter && p.fabric !== fabricFilter) return false
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false
      if (filters.minPrice && p.price < filters.minPrice) return false
      if (filters.maxPrice && p.price > filters.maxPrice) return false
      if (filters.fabrics?.length && !filters.fabrics.includes(p.fabric)) return false
      if (filters.sizes?.length && !p.sizes?.some(s => filters.sizes.includes(s))) return false
      if (filters.pieces?.length && !filters.pieces.includes(p.pieces)) return false
      if (filters.inStock && !p.inStock) return false
      return true
    })

    switch (sort) {
      case 'price-asc': return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price)
      case 'newest': return [...list].sort((a, b) => b.id - a.id)
      case 'name-asc': return [...list].sort((a, b) => a.name.localeCompare(b.name))
      default: return list
    }
  }, [category, sub, tagFilter, fabricFilter, query, filters, sort])

  const activeFilterCount = Object.values(filters).filter(v => v && (Array.isArray(v) ? v.length > 0 : true)).length

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-cream py-4">
        <div className="page-container">
          <nav className="text-xs text-gray-500 flex items-center gap-2">
            <Link to="/" className="hover:text-charcoal">Home</Link>
            <span>/</span>
            <Link to="/collections" className="hover:text-charcoal">Shop</Link>
            {catInfo && (
              <>
                <span>/</span>
                <span className="text-charcoal capitalize">{catInfo.name}</span>
              </>
            )}
          </nav>
        </div>
      </div>

      {/* Hero Banner */}
      {catInfo && (
        <div className="relative h-48 overflow-hidden">
          <img src={catInfo.image} alt={catInfo.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h1 className="font-serif text-4xl text-white font-semibold">{catInfo.name}</h1>
          </div>
        </div>
      )}

      <div className="page-container py-8">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileFilter(true)}
              className="md:hidden flex items-center gap-2 text-sm border border-gray-200 px-3 py-2"
            >
              <SlidersHorizontal size={14} />
              Filter {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
            <span className="text-sm text-gray-500">{filtered.length} products</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1">
              <button onClick={() => setGrid(4)} className={`p-1.5 ${grid === 4 ? 'text-charcoal' : 'text-gray-300'}`}><Grid2X2 size={16} /></button>
              <button onClick={() => setGrid(3)} className={`p-1.5 ${grid === 3 ? 'text-charcoal' : 'text-gray-300'}`}><Grid3X3 size={16} /></button>
            </div>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="text-sm border border-gray-200 px-3 py-2 focus:outline-none focus:border-charcoal cursor-pointer"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-56 flex-shrink-0">
            <Sidebar filters={filters} setFilters={setFilters} />
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg mb-4">No products found</p>
                <button onClick={() => setFilters({})} className="btn-outline text-sm">Clear Filters</button>
              </div>
            ) : (
              <div className={`grid grid-cols-2 gap-4 ${grid === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'} md:gap-6`}>
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilter && (
        <div className="fixed inset-0 z-50 flex">
          <div className="bg-white w-72 h-full overflow-y-auto p-5 shadow-xl">
            <Sidebar filters={filters} setFilters={setFilters} onClose={() => setMobileFilter(false)} />
            <button onClick={() => setMobileFilter(false)} className="btn-primary w-full mt-6 text-center">
              Apply Filters ({filtered.length})
            </button>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileFilter(false)} />
        </div>
      )}
    </div>
  )
}
