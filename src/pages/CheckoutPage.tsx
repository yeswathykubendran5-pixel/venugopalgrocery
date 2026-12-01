import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import { placeOrderApi } from '../services/api'
import { STORE_CONFIG } from '../config/storeConfig'
import toast from 'react-hot-toast'

const CheckoutPage: React.FC = () => {
  const { cart, total, clear } = useCart()
  const [form, setForm] = useState({ name: '', mobile: '', address: '' })
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('cod')
  const [onlineGatewayMsg, setOnlineGatewayMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [confirmedOrder, setConfirmedOrder] = useState<any | null>(null)
  const [errors, setErrors] = useState<{ [k: string]: string }>({})

  const validate = () => {
    const e: { [k: string]: string } = {}
    if (!form.name.trim()) e.name = 'Please enter your full name'
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      e.mobile = 'Enter a valid 10-digit Indian mobile number (e.g. 9876543210)'
    }
    if (!form.address.trim() || form.address.trim().length < 8) {
      e.address = 'Please provide a complete delivery address with door no, street & area'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    if (paymentMethod === 'online') {
      setOnlineGatewayMsg('Online Payment Gateway (Razorpay/UPI) is currently in Sandbox mode. Please choose Cash on Delivery for instant home order processing.')
      return
    }

    setLoading(true)
    try {
      const orderPayload = {
        customer: {
          name: form.name.trim(),
          mobile: form.mobile.trim(),
          address: form.address.trim()
        },
        items: cart.map(i => {
          const unitPrice = i.discount ? Math.round(i.price * (1 - i.discount / 100)) : i.price
          return {
            id: i.id,
            name: i.name,
            price: unitPrice,
            qty: i.qty,
            unit: i.unit,
            image: i.image
          }
        }),
        total: Math.round(total),
        paymentMethod: 'Cash on Delivery'
      }

      const res = await placeOrderApi(orderPayload)
      setConfirmedOrder(res)
      clear()
      toast.success('Order placed successfully! 🎉', { duration: 4000 })
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Generate WhatsApp Order Message
  const getWhatsAppOrderUrl = (order: any) => {
    const itemsText = order.items
      .map((item: any, idx: number) => `${idx + 1}. ${item.name} (${item.unit}) x ${item.qty} = ₹${item.price * item.qty}`)
      .join('%0A')

    const message =
      `*🛒 NEW ORDER - ${STORE_CONFIG.shopName}*%0A` +
      `*Order ID:* ${order.orderId}%0A` +
      `*Customer:* ${order.customer.name}%0A` +
      `*Mobile:* ${order.customer.mobile}%0A` +
      `*Address:* ${order.customer.address}%0A%0A` +
      `*Items Ordered:*%0A${itemsText}%0A%0A` +
      `*Total Amount:* ₹${order.total}%0A` +
      `*Payment:* ${order.paymentMethod}%0A%0A` +
      `_Please confirm my order and share delivery timing. Thank you!_`

    return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${message}`
  }

  // Confirmation screen
  if (confirmedOrder) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-xl">
          <div className="w-20 h-20 bg-green-100 text-primary rounded-full flex items-center justify-center text-4xl mx-auto mb-5 shadow-sm">
            ✅
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-primary bg-green-50 px-3 py-1 rounded-full">
            Order Confirmed
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mt-3 mb-2">
            Thank you, {confirmedOrder.customer.name}!
          </h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            Your order has been recorded in the store database. We are packing your items for delivery.
          </p>

          <div className="bg-gray-50 rounded-2xl p-4 my-6 text-left border border-gray-100">
            <div className="flex justify-between text-sm py-1 border-b border-gray-200">
              <span className="text-gray-500 font-medium">Order ID</span>
              <span className="font-extrabold text-primary">{confirmedOrder.orderId}</span>
            </div>
            <div className="flex justify-between text-sm py-1 border-b border-gray-200">
              <span className="text-gray-500 font-medium">Payment Mode</span>
              <span className="font-semibold text-gray-800">{confirmedOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between text-sm py-1 border-b border-gray-200">
              <span className="text-gray-500 font-medium">Contact Number</span>
              <span className="font-semibold text-gray-800">+91 {confirmedOrder.customer.mobile}</span>
            </div>
            <div className="flex justify-between text-sm py-1 border-b border-gray-200">
              <span className="text-gray-500 font-medium">Deliver To</span>
              <span className="font-semibold text-gray-800 text-right max-w-[200px] truncate">{confirmedOrder.customer.address}</span>
            </div>
            <div className="flex justify-between text-base pt-2 font-black">
              <span>Total Payable</span>
              <span className="text-primary font-black">₹{confirmedOrder.total}</span>
            </div>
          </div>

          <div className="space-y-3">
            {/* WhatsApp notification CTA */}
            <a
              href={getWhatsAppOrderUrl(confirmedOrder)}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-2xl font-bold shadow-md transition"
            >
              📲 Send Order Summary to Shop WhatsApp
            </a>

            <Link
              to="/"
              className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-2xl font-bold transition text-sm"
            >
              Back to Home Store
            </Link>
          </div>
        </div>
      </main>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center py-24 px-4">
        <span className="text-6xl">🛒</span>
        <h2 className="text-2xl font-extrabold text-gray-800 mt-4 mb-2">Cart is empty</h2>
        <p className="text-gray-500 text-sm mb-6">Please add items to your cart before proceeding to checkout.</p>
        <Link to="/groceries" className="bg-primary text-white px-8 py-3 rounded-2xl font-bold inline-block">
          Browse Store
        </Link>
      </div>
    )
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-8">
        🧾 Complete Your Order
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Delivery & Payment Form */}
        <form onSubmit={handlePlaceOrder} className="flex-1 space-y-6">
          {/* Customer Details Box */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-3 flex items-center gap-2">
              <span>📍</span> Delivery Address Details
            </h2>

            <div>
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider block mb-1">
                Full Name *
              </label>
              <input
                type="text"
                placeholder="e.g. Ramesh Kumar"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none ${errors.name ? 'border-red-400 bg-red-50/30' : 'border-gray-200 focus:border-primary'}`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider block mb-1">
                Mobile Number *
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-gray-200 bg-gray-50 text-gray-500 text-sm font-semibold">
                  +91
                </span>
                <input
                  type="tel"
                  placeholder="9876543210"
                  maxLength={10}
                  value={form.mobile}
                  onChange={e => setForm(f => ({ ...f, mobile: e.target.value }))}
                  className={`w-full border rounded-r-xl px-4 py-2.5 text-sm outline-none ${errors.mobile ? 'border-red-400 bg-red-50/30' : 'border-gray-200 focus:border-primary'}`}
                />
              </div>
              {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
            </div>

            <div>
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider block mb-1">
                Complete Delivery Address *
              </label>
              <textarea
                placeholder="Door No, Street Name, Landmark, Area, City, Pin Code"
                value={form.address}
                rows={3}
                onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                className={`w-full border rounded-xl p-3 text-sm outline-none ${errors.address ? 'border-red-400 bg-red-50/30' : 'border-gray-200 focus:border-primary'}`}
              />
              {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
            </div>
          </div>

          {/* Payment Method Box */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-3 flex items-center gap-2">
              <span>💳</span> Payment Method
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`border-2 rounded-2xl p-4 flex items-center gap-3 cursor-pointer transition ${paymentMethod === 'cod' ? 'border-primary bg-green-50/50' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'cod'}
                  onChange={() => { setPaymentMethod('cod'); setOnlineGatewayMsg('') }}
                  className="accent-primary"
                />
                <div>
                  <span className="font-bold text-sm text-gray-800 block">💵 Cash on Delivery</span>
                  <span className="text-xs text-gray-500">Pay cash or scan QR when items arrive</span>
                </div>
              </label>

              <label
                className={`border-2 rounded-2xl p-4 flex items-center gap-3 cursor-pointer transition ${paymentMethod === 'online' ? 'border-secondary bg-amber-50/50' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'online'}
                  onChange={() => setPaymentMethod('online')}
                  className="accent-secondary"
                />
                <div>
                  <span className="font-bold text-sm text-gray-800 block">🌐 Online Payment</span>
                  <span className="text-xs text-gray-500">UPI / Cards / Net Banking</span>
                </div>
              </label>
            </div>

            {onlineGatewayMsg && (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs p-3 rounded-xl">
                ⚠️ {onlineGatewayMsg}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-dark text-white text-lg font-extrabold py-4 rounded-2xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? 'Processing Order...' : `✅ Confirm & Place Order (₹${Math.round(total)})`}
          </button>
        </form>

        {/* Order Items Review Sidebar */}
        <div className="lg:w-80 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm h-fit sticky top-24">
          <h2 className="font-extrabold text-lg text-gray-800 mb-4 border-b border-gray-100 pb-3">
            Order Summary ({cart.length})
          </h2>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {cart.map(item => {
              const unitPrice = item.discount ? Math.round(item.price * (1 - item.discount / 100)) : item.price
              return (
                <div key={item.id} className="flex items-center gap-3 text-xs">
                  <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg shrink-0 bg-gray-50" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-800 truncate">{item.name}</p>
                    <p className="text-gray-400">{item.unit} × {item.qty}</p>
                  </div>
                  <span className="font-black text-gray-800">₹{unitPrice * item.qty}</span>
                </div>
              )
            })}
          </div>

          <div className="border-t border-gray-100 mt-4 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₹{Math.round(total)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Home Delivery</span>
              <span className="text-primary font-bold">FREE</span>
            </div>
            <div className="flex justify-between text-base font-black text-gray-800 border-t border-gray-100 pt-3">
              <span>Total Amount</span>
              <span className="text-primary text-xl">₹{Math.round(total)}</span>
            </div>
          </div>

          <div className="mt-4 p-3 bg-green-50 rounded-xl text-primary text-xs font-semibold flex items-center gap-2">
            <span>🛡️</span>
            <span>100% Genuine Shop Packaging Guaranteed</span>
          </div>
        </div>
      </div>
    </main>
  )
}

export default CheckoutPage
