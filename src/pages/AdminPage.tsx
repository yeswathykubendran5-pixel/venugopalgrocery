import React, { useState, useEffect } from 'react'
import {
  fetchProducts,
  addProductApi,
  updateProductApi,
  deleteProductApi,
  uploadImageApi,
  fetchOrdersApi,
  updateOrderStatusApi,
  adminLoginApi,
  verifyAdminTokenApi
} from '../services/api'
import { Product } from '../data/products'
import toast from 'react-hot-toast'

const AdminPage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [checkingAuth, setCheckingAuth] = useState(true)

  // Login credentials state
  const [email, setEmail] = useState('admin@venugopal.com')
  const [password, setPassword] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  // Dashboard state
  const [tab, setTab] = useState<'products' | 'orders' | 'add'>('products')
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<any[]>([])
  const [loadingData, setLoadingData] = useState(false)

  // Edit modal state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [uploadingImage, setUploadingImage] = useState(false)

  // Add product form state
  const [newProduct, setNewProduct] = useState({
    name: '',
    section: 'groceries' as 'groceries' | 'stationery',
    category: 'rice-grains',
    categoryLabel: 'Rice & Grains',
    price: 50,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    discount: 0,
    stock: 100
  })

  // Check existing session token on mount
  useEffect(() => {
    const token = localStorage.getItem('vg_admin_token')
    if (token) {
      verifyAdminTokenApi()
        .then(() => {
          setIsLoggedIn(true)
          loadDashboardData()
        })
        .catch(() => {
          localStorage.removeItem('vg_admin_token')
          setIsLoggedIn(false)
        })
        .finally(() => setCheckingAuth(false))
    } else {
      setCheckingAuth(false)
    }
  }, [])

  const loadDashboardData = async () => {
    setLoadingData(true)
    try {
      const [prods, ords] = await Promise.all([
        fetchProducts(),
        fetchOrdersApi()
      ])
      setProducts(prods)
      setOrders(ords)
    } catch {
      toast.error('Could not load some dashboard data')
    } finally {
      setLoadingData(false)
    }
  }

  // Handle Login via backend JWT endpoint
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      toast.error('Please enter email and password')
      return
    }

    setLoginLoading(true)
    try {
      const data = await adminLoginApi({ email, password })
      if (data.token) {
        localStorage.setItem('vg_admin_token', data.token)
        setIsLoggedIn(true)
        toast.success('Admin login successful! Welcome')
        loadDashboardData()
      }
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Invalid admin credentials')
    } finally {
      setLoginLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('vg_admin_token')
    setIsLoggedIn(false)
    toast.success('Logged out successfully')
  }

  // Handle Delete Product
  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return
    try {
      await deleteProductApi(id)
      setProducts(prev => prev.filter(p => p.id !== id))
      toast.success('Product deleted successfully')
    } catch {
      toast.error('Failed to delete product')
    }
  }

  // Handle Save Product Edit
  const handleSaveEdit = async () => {
    if (!editingProduct) return
    try {
      const updated = await updateProductApi(editingProduct.id, editingProduct)
      if (updated) {
        setProducts(prev => prev.map(p => p.id === editingProduct.id ? editingProduct : p))
        setEditingProduct(null)
        toast.success('Product updated successfully!')
      }
    } catch {
      toast.error('Failed to update product')
    }
  }

  // Handle Add New Product
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newProduct.name || !newProduct.price) {
      toast.error('Please fill required fields')
      return
    }

    try {
      const created = await addProductApi(newProduct)
      if (created) {
        setProducts(prev => [created, ...prev])
        toast.success('Product added successfully!')
        setTab('products')
        setNewProduct({
          name: '',
          section: 'groceries',
          category: 'rice-grains',
          categoryLabel: 'Rice & Grains',
          price: 50,
          unit: '1 kg',
          image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
          discount: 0,
          stock: 100
        })
      }
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to add product')
    }
  }

  // Handle Image Upload for new or editing product
  const handleImageFileChange = async (file: File, isEdit: boolean) => {
    setUploadingImage(true)
    try {
      const imageUrl = await uploadImageApi(file)
      if (isEdit && editingProduct) {
        setEditingProduct({ ...editingProduct, image: imageUrl })
      } else {
        setNewProduct(prev => ({ ...prev, image: imageUrl }))
      }
      toast.success('Image uploaded successfully!')
    } catch {
      toast.error('Failed to upload image')
    } finally {
      setUploadingImage(false)
    }
  }

  // Handle Order Status Update
  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      await updateOrderStatusApi(orderId, newStatus)
      setOrders(prev => prev.map(o => o.orderId === orderId ? { ...o, status: newStatus } : o))
      toast.success(`Order ${orderId} marked as ${newStatus}`)
    } catch {
      toast.error('Failed to update order status')
    }
  }

  if (checkingAuth) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent"></div>
      </div>
    )
  }

  // Admin Login Screen
  if (!isLoggedIn) {
    return (
      <main className="min-h-[75vh] flex items-center justify-center px-4 py-12 bg-gray-50">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-xl border border-gray-100">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary/10 text-primary text-3xl rounded-2xl flex items-center justify-center mx-auto mb-3">
              🔐
            </div>
            <h2 className="text-2xl font-black text-gray-800">Shop Admin Portal</h2>
            <p className="text-xs text-gray-500 mt-1">VENUGOPAL GROCERIES Store Management</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase block mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@venugopal.com"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-600 uppercase block mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition duration-200 shadow-md text-sm disabled:opacity-50"
            >
              {loginLoading ? 'Authenticating...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-6 p-3 bg-gray-50 rounded-xl text-center text-xs text-gray-400">
            Default credentials: <span className="font-semibold text-gray-600">admin@venugopal.com</span> / <span className="font-semibold text-gray-600">admin123</span>
          </div>
        </div>
      </main>
    )
  }

  // Admin Dashboard Screen
  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 mb-6">
        <div>
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-green-50 px-2.5 py-1 rounded-full">
            Admin Panel
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-gray-800 mt-1">
            Store Management
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadDashboardData}
            className="text-xs bg-gray-100 hover:bg-gray-200 font-bold px-3.5 py-2 rounded-xl text-gray-700 transition"
          >
            🔄 Refresh
          </button>
          <button
            onClick={handleLogout}
            className="text-xs bg-red-50 hover:bg-red-100 text-red-600 font-bold px-3.5 py-2 rounded-xl transition"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setTab('products')}
          className={`px-5 py-2 rounded-xl font-bold text-sm transition ${tab === 'products' ? 'bg-primary text-white shadow-sm' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          📦 Products ({products.length})
        </button>
        <button
          onClick={() => setTab('orders')}
          className={`px-5 py-2 rounded-xl font-bold text-sm transition ${tab === 'orders' ? 'bg-primary text-white shadow-sm' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          🧾 Customer Orders ({orders.length})
        </button>
        <button
          onClick={() => setTab('add')}
          className={`px-5 py-2 rounded-xl font-bold text-sm transition ${tab === 'add' ? 'bg-primary text-white shadow-sm' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          ➕ Add New Product
        </button>
      </div>

      {loadingData && (
        <div className="text-center py-6 text-xs text-gray-400">Loading store records...</div>
      )}

      {/* TAB 1: PRODUCTS LIST */}
      {tab === 'products' && (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[11px] border-b border-gray-100">
                <tr>
                  <th className="p-4">Item</th>
                  <th className="p-4">Section / Category</th>
                  <th className="p-4 text-right">Price</th>
                  <th className="p-4 text-center">Discount</th>
                  <th className="p-4 text-center">Stock</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50/60 transition">
                    <td className="p-4 flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-12 h-12 object-cover rounded-xl bg-gray-50 shrink-0" />
                      <div>
                        <p className="font-bold text-gray-800 text-sm">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.unit}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${p.section === 'groceries' ? 'bg-green-50 text-primary' : 'bg-amber-50 text-secondary'}`}>
                        {p.section}
                      </span>
                      <p className="text-xs text-gray-500 mt-0.5">{p.categoryLabel}</p>
                    </td>
                    <td className="p-4 text-right font-black text-gray-800">
                      ₹{p.price}
                    </td>
                    <td className="p-4 text-center">
                      {p.discount > 0 ? (
                        <span className="bg-red-50 text-red-600 font-bold text-xs px-2 py-0.5 rounded-full">
                          {p.discount}%
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs">—</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.stock <= 20 ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-700'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="p-4 text-center space-x-2">
                      <button
                        onClick={() => setEditingProduct({ ...p })}
                        className="bg-accent text-primary-dark font-bold text-xs px-3 py-1.5 rounded-lg hover:bg-yellow-400 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        className="bg-red-50 text-red-600 font-bold text-xs px-3 py-1.5 rounded-lg hover:bg-red-100 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS MANAGEMENT */}
      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-gray-100">
              <span className="text-5xl">📦</span>
              <p className="text-gray-500 font-medium mt-3">No customer orders recorded yet.</p>
            </div>
          ) : (
            orders.map(order => (
              <div key={order.orderId} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                  <div>
                    <span className="text-xs font-black text-primary bg-green-50 px-2.5 py-0.5 rounded-full">
                      {order.orderId}
                    </span>
                    <h3 className="font-bold text-base text-gray-800 mt-1">
                      {order.customer.name} — <span className="text-primary font-black">₹{order.total}</span>
                    </h3>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 font-medium">Status:</span>
                    <select
                      value={order.status}
                      onChange={e => handleStatusChange(order.orderId, e.target.value)}
                      className="border border-gray-200 rounded-xl px-3 py-1.5 text-xs font-bold bg-white outline-none focus:border-primary"
                    >
                      <option value="Placed">Placed</option>
                      <option value="Packing">Packing</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-gray-600">
                  <div><strong className="text-gray-800">📞 Mobile:</strong> +91 {order.customer.mobile}</div>
                  <div><strong className="text-gray-800">💳 Payment:</strong> {order.paymentMethod}</div>
                  <div><strong className="text-gray-800">📅 Date:</strong> {order.date}</div>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl text-xs text-gray-700">
                  <strong>📍 Address:</strong> {order.customer.address}
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Items Ordered:</p>
                  <div className="flex flex-wrap gap-2">
                    {order.items.map((item: any, idx: number) => (
                      <span key={idx} className="bg-white border border-gray-200 px-3 py-1 rounded-xl text-xs font-medium text-gray-800">
                        {item.name} ({item.unit}) × <strong>{item.qty}</strong>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: ADD NEW PRODUCT FORM */}
      {tab === 'add' && (
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm max-w-2xl mx-auto">
          <h2 className="text-xl font-extrabold text-gray-800 mb-6">➕ Add New Store Product</h2>

          <form onSubmit={handleAddProduct} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Product Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Premium Basmati Rice"
                value={newProduct.name}
                onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Section *</label>
                <select
                  value={newProduct.section}
                  onChange={e => {
                    const sec = e.target.value as 'groceries' | 'stationery'
                    setNewProduct({
                      ...newProduct,
                      section: sec,
                      category: sec === 'groceries' ? 'rice-grains' : 'writing',
                      categoryLabel: sec === 'groceries' ? 'Rice & Grains' : 'Pens & Pencils'
                    })
                  }}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none bg-white font-medium"
                >
                  <option value="groceries">Groceries / Maligai</option>
                  <option value="stationery">Stationery</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Category Label *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rice & Grains"
                  value={newProduct.categoryLabel}
                  onChange={e => setNewProduct({ ...newProduct, categoryLabel: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Price (₹) *</label>
                <input
                  type="number"
                  required
                  value={newProduct.price}
                  onChange={e => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Unit / Size *</label>
                <input
                  type="text"
                  required
                  placeholder="1 kg / 1 pc"
                  value={newProduct.unit}
                  onChange={e => setNewProduct({ ...newProduct, unit: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Discount (%)</label>
                <input
                  type="number"
                  value={newProduct.discount}
                  onChange={e => setNewProduct({ ...newProduct, discount: Number(e.target.value) })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Stock Quantity</label>
              <input
                type="number"
                value={newProduct.stock}
                onChange={e => setNewProduct({ ...newProduct, stock: Number(e.target.value) })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>

            {/* Image upload and URL */}
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Product Photograph</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Image URL"
                  value={newProduct.image}
                  onChange={e => setNewProduct({ ...newProduct, image: e.target.value })}
                  className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none"
                />
                <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl text-xs font-bold text-gray-700 flex items-center shrink-0">
                  {uploadingImage ? 'Uploading...' : '📁 Upload File'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={e => e.target.files?.[0] && handleImageFileChange(e.target.files[0], false)}
                  />
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl transition duration-200 shadow-md text-sm mt-4"
            >
              Save Product to Catalog
            </button>
          </form>
        </div>
      )}

      {/* EDIT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h3 className="font-extrabold text-lg text-gray-800">Edit Product: {editingProduct.name}</h3>
              <button onClick={() => setEditingProduct(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Name</label>
              <input
                type="text"
                value={editingProduct.name}
                onChange={e => setEditingProduct({ ...editingProduct, name: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Price (₹)</label>
                <input
                  type="number"
                  value={editingProduct.price}
                  onChange={e => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Unit</label>
                <input
                  type="text"
                  value={editingProduct.unit}
                  onChange={e => setEditingProduct({ ...editingProduct, unit: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Discount (%)</label>
                <input
                  type="number"
                  value={editingProduct.discount}
                  onChange={e => setEditingProduct({ ...editingProduct, discount: Number(e.target.value) })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Stock Availability</label>
              <input
                type="number"
                value={editingProduct.stock}
                onChange={e => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-600 uppercase block mb-1">Product Photograph</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={editingProduct.image}
                  onChange={e => setEditingProduct({ ...editingProduct, image: e.target.value })}
                  className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm"
                />
                <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl text-xs font-bold text-gray-700 flex items-center shrink-0">
                  {uploadingImage ? 'Uploading...' : '📁 Upload File'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={e => e.target.files?.[0] && handleImageFileChange(e.target.files[0], true)}
                  />
                </label>
              </div>
            </div>

            <div className="flex gap-3 pt-3">
              <button
                onClick={handleSaveEdit}
                className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition text-sm"
              >
                Save Changes
              </button>
              <button
                onClick={() => setEditingProduct(null)}
                className="flex-1 border border-gray-200 py-3 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default AdminPage
