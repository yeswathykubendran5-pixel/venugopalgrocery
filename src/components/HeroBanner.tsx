import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const HeroBanner: React.FC = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-primary via-emerald-700 to-primary-dark text-white">
    {/* Background Pattern Overlay */}
    <div
      className="absolute inset-0 opacity-15 bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80')" }}
    />

    <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-10">
      {/* Text Info */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 text-center md:text-left max-w-xl"
      >
        <div className="inline-flex items-center gap-2 bg-accent text-primary-dark text-xs font-black px-4 py-1.5 rounded-full mb-4 shadow-md uppercase tracking-wider">
          <span>📍</span> N. Pudupatti, Namakkal, Tamil Nadu
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-4 tracking-tight">
          Welcome to <br />
          <span className="text-accent">Venugopal Groceries</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-green-100 font-medium mb-8 leading-relaxed">
          Your One-Stop Shop for Groceries & Stationery. Quality household provisions and student stationery delivered right to your home.
        </p>

        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <Link
            to="/groceries"
            className="bg-accent hover:bg-yellow-400 text-primary-dark font-black px-8 py-3.5 rounded-2xl shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center gap-2 text-sm md:text-base"
          >
            <span>🥬</span> Shop Now
          </Link>
          <Link
            to="/stationery"
            className="bg-white/10 hover:bg-white/20 border-2 border-white/40 text-white font-extrabold px-8 py-3.5 rounded-2xl shadow-md transition-all duration-200 transform hover:scale-105 flex items-center gap-2 text-sm md:text-base backdrop-blur-xs"
          >
            <span>✏️</span> Explore Products
          </Link>
        </div>
      </motion.div>

      {/* Hero Visual Collage */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex-1 grid grid-cols-2 gap-3 max-w-md w-full"
      >
        {[
          { img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80', label: 'Ponni Rice' },
          { img: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=400&q=80', label: 'School Pens' },
          { img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80', label: 'Cooking Oil' },
          { img: 'https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?auto=format&fit=crop&w=400&q=80', label: 'Notebooks' },
        ].map((item, i) => (
          <div key={i} className="relative rounded-2xl overflow-hidden shadow-xl h-36 group">
            <img
              src={item.img}
              alt={item.label}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-2.5">
              <span className="text-white text-xs font-bold">{item.label}</span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>

    {/* Bottom Curve */}
    <svg className="w-full h-6 md:h-10 text-gray-50 fill-current" viewBox="0 0 1440 40" preserveAspectRatio="none">
      <path d="M0,0 C480,40 960,40 1440,0 L1440,40 L0,40 Z" />
    </svg>
  </section>
)

export default HeroBanner
