import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchProducts } from '../services/api'
import { Product } from '../data/products'
import ProductCard from '../components/ProductCard'

const SearchPage: React.FC = () => {
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetchProducts(undefined, undefined, q).then(data => {
      setProducts(data)
      setLoading(false)
    })
  }, [q])

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">Search Results</span>
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 mt-1">
          Showing items for "<span className="text-primary">{q}</span>"
        </h1>
        <p className="text-gray-500 text-sm mt-1">{products.length} matching products found in store</p>
      </div>

      {loading ? (
        <div className="text-center py-20">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent"></div>
          <p className="text-gray-500 text-sm mt-2">Searching products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <span className="text-6xl">🔍</span>
          <h3 className="text-xl font-bold text-gray-700 mt-4">No matching products found</h3>
          <p className="text-gray-400 text-sm mt-1">
            We couldn't find anything matching "{q}". Try searching for rice, dal, oil, pen, or book.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </main>
  )
}

export default SearchPage
