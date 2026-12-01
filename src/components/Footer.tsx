import React from 'react'
import { Link } from 'react-router-dom'
import { STORE_CONFIG } from '../config/storeConfig'

const Footer: React.FC = () => (
  <footer className="bg-primary-dark text-white border-t-4 border-accent">
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Brand Column */}
      <div className="md:col-span-2">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-10 h-10 rounded-xl bg-accent text-primary-dark font-black text-2xl flex items-center justify-center shadow-md">
            🛒
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight text-white">{STORE_CONFIG.shopName}</h3>
            <p className="text-[11px] text-accent font-extrabold uppercase tracking-widest">N. Pudupatti, Namakkal, Tamil Nadu</p>
          </div>
        </div>

        <p className="text-green-100 text-sm max-w-sm mt-3 leading-relaxed">
          "{STORE_CONFIG.tagline}" — Premium Ponni rice, fresh cooking oils, authentic spices, pure dals alongside top school notebooks and stationery in N. Pudupatti, Namakkal.
        </p>

        {/* WhatsApp Button */}
        <div className="mt-5">
          <a
            href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=Hello%20${encodeURIComponent(STORE_CONFIG.shopName)},%20I%20would%20like%20to%20order.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-5 py-2.5 rounded-2xl text-xs transition duration-200 shadow-md"
          >
            <span className="text-base">💬</span> Order on WhatsApp ({STORE_CONFIG.phoneDisplay})
          </a>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="font-extrabold text-sm uppercase tracking-wider text-accent mb-4">
          Quick Shop Links
        </h4>
        <ul className="space-y-2 text-sm text-green-100 font-medium">
          <li><Link to="/" className="hover:text-accent transition">🏠 Home Store</Link></li>
          <li><Link to="/groceries" className="hover:text-accent transition">🥬 Groceries (மளிகை)</Link></li>
          <li><Link to="/stationery" className="hover:text-accent transition">✏️ School Stationery</Link></li>
          <li><Link to="/cart" className="hover:text-accent transition">🛒 Shopping Cart</Link></li>
          <li><a href="/#about" className="hover:text-accent transition">🏪 About Our Store</a></li>
          <li><a href="/#contact" className="hover:text-accent transition">📍 Store Location Map</a></li>
          <li><Link to="/admin" className="hover:text-accent transition">🔐 Admin Portal</Link></li>
        </ul>
      </div>

      {/* Contact & Store Timing */}
      <div>
        <h4 className="font-extrabold text-sm uppercase tracking-wider text-accent mb-4">
          Location & Hours
        </h4>
        <ul className="space-y-2 text-xs md:text-sm text-green-100 font-medium">
          <li>📍 <strong>Store Address:</strong> {STORE_CONFIG.address}</li>
          <li>📞 <strong>Helpline:</strong> {STORE_CONFIG.phoneDisplay}</li>
          <li>⏰ <strong>Shop Timings:</strong> {STORE_CONFIG.openingHours.dailySummary}</li>
          <li>🚚 <strong>Delivery:</strong> Free Local Home Delivery in N. Pudupatti & nearby areas</li>
          <li>💵 <strong>Payment:</strong> Cash on Delivery (COD) accepted</li>
        </ul>
      </div>
    </div>

    {/* Bottom Copyright */}
    <div className="border-t border-green-800/80 py-4 text-center text-xs text-green-300/80">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} {STORE_CONFIG.shopName}, N. Pudupatti, Namakkal. All Rights Reserved.</p>
        <p className="text-[11px] text-green-400 font-medium">Quality Groceries & Student Stationery Retailer</p>
      </div>
    </div>
  </footer>
)

export default Footer
