import React, { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { fetchProducts } from '../services/api'
import { Product } from '../data/products'

const grocerySubcats = [
  { label: 'All Groceries', slug: 'all' },
  { label: 'Rice & Grains', slug: 'rice-grains' },
  { label: 'Pulses & Dals', slug: 'pulses-dals' },
  { label: 'Oils',          slug: 'oils' },
  { label: 'Spices & Masala', slug: 'spices-masala' },
  { label: 'Other Groceries', slug: 'other-grocery' },
]

const stationerySubcats = [
  { label: 'All Stationery', slug: 'all' },
  { label: 'Pens & Pencils', slug: 'writing' },
  { label: 'Notebooks', slug: 'notebooks' },
  { label: 'Paper & Books', slug: 'paper' },
  { label: 'Art & Craft', slug: 'art' },
  { label: 'Instruments', slug: 'instruments' },
  { label: 'Accessories', slug: 'accessories' },
  { label: 'Bags & Pads', slug: 'bags' },
]

interface Props { section: 'groceries' | 'stationery' }

const CategoryPage: React.FC<Props> = ({ section }) => {
  const isGrocery = section === 'groceries'
  const subcats = isGrocery ? grocerySubcats : stationerySubcats

  const [products, setProducts] = useState<Product[]>([])
  const [sub, setSub] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<'default' | 'price-asc' | 'price-desc' | 'rating'>('default')
  const [loading, setLoading] = useState(true)

  // Fetch from backend API
  useEffect(() => {
    let isMounted = true
    setLoading(true)
    fetchProducts(section, sub, search).then((data) => {
      if (isMounted) {
        setProducts(data)
        setLoading(false)
      }
    })
    return () => { isMounted = false }
  }, [section, sub, search])

  // Client sort
  let displayed = [...products]
  if (sort === 'price-asc') displayed.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') displayed.sort((a, b) => b.price - a.price)
  if (sort === 'rating') displayed.sort((a, b) => b.rating - a.rating)

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* Banner */}
      <div className={`rounded-3xl p-6 md:p-8 text-white mb-8 shadow-md ${isGrocery ? 'bg-gradient-to-r from-primary to-primary-dark' : 'bg-gradient-to-r from-secondary to-amber-600'}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="bg-white/20 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {isGrocery ? 'Fresh & Pure Food' : 'Quality School & Office'}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold mt-2">
              {isGrocery ? '🥬 Grocery & Maligai Items' : '✏️ School & Office Stationery'}
            </h1>
            <p className="text-green-100 text-sm mt-1">
              Best wholesale and retail prices at VENUGOPAL GROCERIES
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-center">
            <span className="text-2xl font-black">{displayed.length}</span>
            <span className="block text-xs uppercase font-medium">Items available</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {subcats.map(c => (
          <button
            key={c.slug}
            onClick={() => setSub(c.slug)}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold border transition duration-150 ${sub === c.slug ? 'bg-primary text-white border-primary shadow-sm' : 'bg-white text-gray-700 border-gray-200 hover:border-primary'}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Search & Sort Controls */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-3 mb-8 items-center justify-between">
        <div className="w-full md:w-80">
          <input
            type="text"
            placeholder={`Search in ${isGrocery ? 'groceries' : 'stationery'}...`}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <span className="text-xs text-gray-500 font-medium">Sort by:</span>
          <select
            value={sort}
            onChange={e => setSort(e.target.value as any)}
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none bg-white font-medium text-gray-700"
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High (₹)</option>
            <option value="price-desc">Price: High to Low (₹)</option>
            <option value="rating">Top Customer Ratings</option>
          </select>
        </div>
      </div>

      {/* Product grid */}
      {loading ? (
        <div className="text-center py-20">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent mb-3"></div>
          <p className="text-gray-500 text-sm">Loading products...</p>
        </div>
      ) : displayed.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <span className="text-5xl">🔍</span>
          <h3 className="text-lg font-bold text-gray-700 mt-3">No products match your search</h3>
          <p className="text-gray-400 text-sm mt-1">Try clearing filters or search term</p>
          <button
            onClick={() => { setSub('all'); setSearch('') }}
            className="mt-4 bg-primary text-white text-xs font-bold px-4 py-2 rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {displayed.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </main>
  )
}

export default CategoryPage
