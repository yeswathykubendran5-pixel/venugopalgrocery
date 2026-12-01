import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

const CartPage: React.FC = () => {
  const { cart, inc, dec, remove, total, count } = useCart()

  if (cart.length === 0)
    return (
      <div className="max-w-2xl mx-auto text-center py-24 px-4">
        <div className="w-24 h-24 mx-auto mb-6 bg-green-50 rounded-full flex items-center justify-center text-5xl">
          🛒
        </div>
        <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Your Shopping Cart is Empty</h2>
        <p className="text-gray-500 text-sm mb-8">Looks like you haven't added any fresh groceries or stationery items yet.</p>
        <Link to="/groceries" className="bg-primary text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-primary-dark transition shadow-md inline-block">
          Explore Groceries & Provisions
        </Link>
      </div>
    )

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800">🛒 Shopping Cart</h1>
          <p className="text-sm text-gray-500 mt-1">{count} items in your basket</p>
        </div>
        <Link to="/groceries" className="text-primary font-bold text-sm hover:underline">
          + Add more items
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart items */}
        <div className="flex-1 space-y-3">
          <AnimatePresence>
            {cart.map(item => {
              const discPrice = item.discount
                ? Math.round(item.price * (1 - item.discount / 100))
                : item.price

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  className="bg-white rounded-2xl p-4 flex items-center gap-4 border border-gray-100 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-xl shrink-0 bg-gray-50"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-semibold text-primary uppercase">
                      {item.categoryLabel || item.category}
                    </span>
                    <h3 className="font-bold text-gray-800 text-sm md:text-base truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-500">{item.unit}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-extrabold text-primary text-base">₹{discPrice}</span>
                      {item.discount > 0 && (
                        <span className="text-xs text-gray-400 line-through">₹{item.price}</span>
                      )}
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 bg-gray-50 px-2 py-1 rounded-xl border border-gray-200">
                    <button
                      onClick={() => dec(item.id)}
                      className="w-7 h-7 rounded-lg bg-white shadow-xs font-bold text-gray-700 hover:bg-red-50 hover:text-red-600 transition flex items-center justify-center text-sm"
                    >
                      −
                    </button>
                    <span className="font-bold w-6 text-center text-sm text-gray-800">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => inc(item.id)}
                      className="w-7 h-7 rounded-lg bg-white shadow-xs font-bold text-gray-700 hover:bg-green-50 hover:text-green-600 transition flex items-center justify-center text-sm"
                    >
                      +
                    </button>
                  </div>

                  {/* Line Total & Remove */}
                  <div className="text-right shrink-0">
                    <p className="font-black text-gray-800 text-base">₹{discPrice * item.qty}</p>
                    <button
                      onClick={() => remove(item.id)}
                      className="text-xs text-red-500 hover:underline mt-1 block ml-auto font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {/* Price Summary */}
        <div className="lg:w-80 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm h-fit sticky top-24">
          <h2 className="font-extrabold text-lg text-gray-800 mb-4">Bill Summary</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Item Total</span>
              <span className="font-semibold text-gray-800">₹{Math.round(total)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="text-primary font-bold">FREE (Local Shop)</span>
            </div>
            <div className="flex justify-between text-xs text-gray-400">
              <span>GST & Taxes</span>
              <span>Included</span>
            </div>
          </div>

          <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between font-black text-xl text-gray-800">
            <span>To Pay</span>
            <span className="text-primary">₹{Math.round(total)}</span>
          </div>

          <Link
            to="/checkout"
            className="block mt-6 w-full bg-primary hover:bg-primary-dark text-white text-center py-3.5 rounded-2xl font-bold shadow-md transition-all duration-200"
          >
            Proceed to Checkout →
          </Link>

          <Link to="/" className="block mt-3 text-center text-xs text-gray-500 hover:text-primary font-medium">
            ← Continue Browsing Store
          </Link>
        </div>
      </div>
    </main>
  )
}

export default CartPage
