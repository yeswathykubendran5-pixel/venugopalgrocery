import React from 'react'
import { STORE_CONFIG } from '../config/storeConfig'

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 py-14">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-black uppercase tracking-widest text-primary bg-green-50 px-3 py-1 rounded-full">
          Store Information & Location
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-2">
          Visit Us at N. Pudupatti, Namakkal
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          Fresh groceries, genuine spices, quality pulses and complete school stationery at honest wholesale & retail prices.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact & Hours Card */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <h3 className="font-extrabold text-lg text-gray-800 border-b border-gray-100 pb-3 flex items-center gap-2">
              <span>📍</span> Shop Address
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              <strong>{STORE_CONFIG.shopName}</strong><br />
              {STORE_CONFIG.address}
            </p>
            <div className="pt-2">
              <a
                href={`https://maps.google.com/?q=${STORE_CONFIG.mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <span>🗺️</span> Open in Google Maps App →
              </a>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-3">
            <h3 className="font-extrabold text-lg text-gray-800 border-b border-gray-100 pb-3 flex items-center gap-2">
              <span>⏰</span> Opening Hours (கடை நேரங்கள்)
            </h3>
            <ul className="text-xs space-y-2 text-gray-600 font-medium">
              <li className="flex justify-between py-1 border-b border-gray-50">
                <span>Monday – Saturday:</span>
                <strong className="text-gray-800">{STORE_CONFIG.openingHours.weekdays}</strong>
              </li>
              <li className="flex justify-between py-1 border-b border-gray-50">
                <span>Sunday:</span>
                <strong className="text-gray-800">{STORE_CONFIG.openingHours.sunday}</strong>
              </li>
              <li className="flex justify-between pt-1">
                <span>Doorstep Delivery:</span>
                <strong className="text-primary">{STORE_CONFIG.openingHours.delivery}</strong>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-emerald-600 to-primary rounded-3xl p-6 text-white space-y-3 shadow-md">
            <h4 className="font-black text-base flex items-center gap-2">
              <span>💬</span> Quick WhatsApp Order Desk
            </h4>
            <p className="text-xs text-green-100 leading-relaxed">
              Send your grocery list or stationery requirements directly on WhatsApp for quick packing and delivery.
            </p>
            <a
              href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=Hello%20${encodeURIComponent(STORE_CONFIG.shopName)},%20I%20would%20like%20to%20order.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent hover:bg-yellow-400 text-primary-dark font-black px-5 py-2.5 rounded-xl text-xs transition duration-200 shadow-sm"
            >
              <span>📱</span> {STORE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Embedded Google Maps View for N. Pudupatti, Namakkal */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-3 border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-3 pb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></span>
              <span className="text-xs font-bold text-gray-700">Live Map: N. Pudupatti, Namakkal</span>
            </div>
            <span className="text-xs text-gray-400 font-medium">Tamil Nadu 637020</span>
          </div>

          <div className="w-full flex-1 min-h-[360px] rounded-2xl overflow-hidden border border-gray-100">
            <iframe
              title="Venugopal Groceries Location Map"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '360px' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={STORE_CONFIG.mapsEmbedUrl}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
