import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import HeroBanner from '../components/HeroBanner'
import ProductCard from '../components/ProductCard'
import ContactSection from '../components/ContactSection'
import AboutAndReviews from '../components/AboutAndReviews'
import { fetchProducts } from '../services/api'
import { Product } from '../data/products'
import { Link } from 'react-router-dom'

const categories = [
  {
    label: 'Grocery / மளிகை பொருட்கள்',
    sub: 'Rice, Dal, Spices, Oils, Biscuits, Soaps',
    emoji: '🥬',
    to: '/groceries',
    count: '21 items',
    color: 'bg-green-50/90 border-green-200 hover:border-primary',
    text: 'text-primary'
  },
  {
    label: 'Stationery & School Needs',
    sub: 'Notebooks, Pens, Bags, A4 Paper, Colours',
    emoji: '✏️',
    to: '/stationery',
    count: '17 items',
    color: 'bg-amber-50/90 border-amber-200 hover:border-secondary',
    text: 'text-secondary'
  },
]

const Home: React.FC = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts().then(data => {
      setAllProducts(data)
      setLoading(false)
    })
  }, [])

  const offers = allProducts.filter(p => p.discount > 0).slice(0, 4)
  const popularGrocery = allProducts.filter(p => p.section === 'groceries').slice(0, 4)
  const popularStationery = allProducts.filter(p => p.section === 'stationery').slice(0, 4)

  return (
    <main>
      <HeroBanner />

      {/* Categories Banner */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-primary">Explore Our Store</span>
            <h2 className="text-2xl md:text-3xl font-black text-gray-800 mt-1">Shop by Department</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map(c => (
            <Link key={c.to} to={c.to} className="group">
              <motion.div
                whileHover={{ y: -4 }}
                className={`${c.color} border-2 rounded-3xl p-8 flex items-center justify-between shadow-sm hover:shadow-xl transition-all duration-300`}
              >
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{c.count}</span>
                  <h3 className={`text-2xl font-black ${c.text} mt-1`}>{c.label}</h3>
                  <p className="text-xs text-gray-600 mt-1.5 font-medium">{c.sub}</p>
                  <span className="inline-block mt-3 text-xs font-bold underline">Explore Section →</span>
                </div>
                <span className="text-6xl group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
                  {c.emoji}
                </span>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="bg-gradient-to-br from-amber-500 via-secondary to-primary py-12 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 text-white gap-4">
            <div>
              <span className="bg-white/20 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Special Discount Offers
              </span>
              <h2 className="text-3xl md:text-4xl font-black mt-2">🔥 Today's Best Deals & Savings</h2>
              <p className="text-white/90 text-sm mt-1">Direct savings on top groceries and school stationery items</p>
            </div>
            <Link to="/groceries" className="self-start md:self-auto bg-white text-secondary font-black px-6 py-2.5 rounded-full hover:bg-yellow-50 text-sm shadow-md transition">
              View All Offers →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {offers.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Popular Grocery Items */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-primary">Fresh & Pure</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">🥬 Popular Grocery Items (மளிகை)</h2>
          </div>
          <Link to="/groceries" className="text-primary font-bold text-sm hover:underline">
            View All 21 Items →
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {popularGrocery.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* Popular Stationery Items */}
      <section className="bg-white border-y border-gray-100 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-secondary">School & Office</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">✏️ Popular Stationery Items</h2>
            </div>
            <Link to="/stationery" className="text-secondary font-bold text-sm hover:underline">
              View All 17 Items →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {popularStationery.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* About Us & Customer Reviews */}
      <AboutAndReviews />

      {/* Store Location & Google Map */}
      <ContactSection />
    </main>
  )
}

export default Home
