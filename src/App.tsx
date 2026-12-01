import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import CategoryPage from './pages/CategoryPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import AdminPage from './pages/AdminPage'
import SearchPage from './pages/SearchPage'

const App: React.FC = () => (
  <BrowserRouter>
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/groceries" element={<CategoryPage section="groceries" />} />
            <Route path="/stationery" element={<CategoryPage section="stationery" />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="*" element={
              <div className="text-center py-24">
                <div className="text-7xl mb-6">🔍</div>
                <h2 className="text-2xl font-bold text-gray-700">Page not found</h2>
              </div>
            } />
          </Routes>
        </div>
        <Footer />
      </div>
    </CartProvider>
  </BrowserRouter>
)

export default App
