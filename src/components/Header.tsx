import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../context/CartContext'

const Header: React.FC = () => {
  const { count } = useCart()
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search.trim())}`)
      setSearch('')
      setMenuOpen(false)
    }
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/groceries', label: 'Groceries / மளிகை' },
    { to: '/stationery', label: 'Stationery' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-primary text-white shadow-md">
      {/* Top Location Bar */}
      <div className="bg-primary-dark/90 text-[11px] py-1.5 text-center font-semibold text-green-100 border-b border-white/10 px-4 flex flex-wrap justify-center items-center gap-2 sm:gap-6">
        <span>📍 N. Pudupatti, Namakkal, Tamil Nadu</span>
        <span className="hidden sm:inline">•</span>
        <span>⏰ Open 7:00 AM – 9:30 PM Everyday</span>
        <span className="hidden sm:inline">•</span>
        <span>🚚 Free Local Doorstep Delivery</span>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-10 h-10 rounded-xl bg-accent text-primary-dark font-black text-2xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            🛒
          </div>
          <div className="leading-tight">
            <span className="font-black text-lg md:text-xl tracking-tight text-white block">
              VENUGOPAL
            </span>
            <span className="text-[10px] md:text-xs text-accent font-extrabold tracking-widest block -mt-1">
              GROCERIES
            </span>
          </div>
        </Link>

        {/* Global Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-lg hidden md:flex relative">
          <input
            type="text"
            placeholder="Search rice, dal, tea, pens, notebooks, oil..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-4 pr-12 py-2 rounded-full text-gray-800 text-sm outline-none border border-transparent focus:border-accent bg-white shadow-inner"
          />
          <button
            type="submit"
            className="absolute right-1 top-1/2 -translate-y-1/2 bg-accent text-primary-dark w-8 h-8 rounded-full flex items-center justify-center font-bold hover:bg-yellow-400 transition"
          >
            🔍
          </button>
        </form>

        {/* Actions (Cart & Admin) */}
        <div className="ml-auto flex items-center gap-4 md:gap-6">
          <a
            href="/#contact"
            className="hidden lg:flex items-center gap-1 text-xs text-green-100 hover:text-white font-semibold"
          >
            <span>📍</span> Map
          </a>

          {/* Cart Icon */}
          <Link
            to="/cart"
            className="relative flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full transition-all border border-white/15"
          >
            <span className="text-xl">🛒</span>
            <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Cart</span>
            {count > 0 && (
              <span className="bg-secondary text-white text-[11px] rounded-full min-w-5 h-5 px-1.5 flex items-center justify-center font-black shadow-md">
                {count}
              </span>
            )}
          </Link>

          {/* Admin link */}
          <Link
            to="/admin"
            className="text-xs font-bold text-green-100 hover:text-white transition flex items-center gap-1 bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-lg"
          >
            <span>🔐</span>
            <span className="hidden sm:inline">Admin</span>
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-2xl focus:outline-none p-1"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle Menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex max-w-7xl mx-auto px-4 pb-2.5 gap-8 text-sm font-bold">
        {navLinks.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className={({ isActive }) =>
              isActive
                ? 'text-accent border-b-2 border-accent pb-1 transition-all'
                : 'text-green-100 hover:text-white pb-1 transition-colors'
            }
          >
            {l.label}
          </NavLink>
        ))}
        <a href="/#about" className="text-green-100 hover:text-white pb-1 transition-colors">
          About Us
        </a>
        <a href="/#contact" className="text-green-100 hover:text-white pb-1 transition-colors">
          Store Location
        </a>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden bg-primary-dark border-t border-green-700/60"
          >
            <div className="p-4 space-y-3">
              <form onSubmit={handleSearch} className="flex">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full px-4 py-2 rounded-l-xl text-gray-800 text-sm outline-none bg-white"
                />
                <button type="submit" className="bg-accent text-primary-dark px-4 rounded-r-xl font-bold">
                  🔍
                </button>
              </form>

              <div className="flex flex-col space-y-2 pt-2">
                {navLinks.map(l => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-lg text-sm font-semibold transition ${isActive ? 'bg-white/10 text-accent font-bold' : 'text-green-100 hover:bg-white/5'}`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
                <a
                  href="/#about"
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-semibold text-green-100 hover:bg-white/5"
                >
                  About Store
                </a>
                <a
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-semibold text-green-100 hover:bg-white/5"
                >
                  Store Location & Hours
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header
