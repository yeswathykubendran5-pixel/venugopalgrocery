import axios from 'axios';
import { PRODUCTS, Product } from '../data/products';

const ENV_API_URL = import.meta.env.VITE_API_URL as string | undefined;
const IS_LOCALHOST =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

// On Vercel without VITE_API_URL configured, skip localhost calls for instant 0ms loading
const API_BASE = ENV_API_URL || (IS_LOCALHOST ? 'http://localhost:5000/api' : '');

const authHeader = () => {
  const token = localStorage.getItem('vg_admin_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// ==========================================
// Product APIs
// ==========================================
export const fetchProducts = async (section?: string, category?: string, search?: string): Promise<Product[]> => {
  if (!API_BASE) {
    return getFallbackProducts(section, category, search);
  }
  try {
    const params = new URLSearchParams();
    if (section) params.append('section', section);
    if (category && category !== 'all') params.append('category', category);
    if (search) params.append('search', search);

    const res = await axios.get(`${API_BASE}/products?${params.toString()}`, { timeout: 3000 });
    if (res.data && Array.isArray(res.data) && res.data.length > 0) {
      return res.data;
    }
    return getFallbackProducts(section, category, search);
  } catch {
    return getFallbackProducts(section, category, search);
  }
};

function getFallbackProducts(section?: string, category?: string, search?: string): Product[] {
  let list = PRODUCTS;
  const localSaved = localStorage.getItem('vg_products');
  if (localSaved) {
    try {
      const parsed = JSON.parse(localSaved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        list = parsed;
      }
    } catch {
      // ignore corrupted storage
    }
  }

  if (section) list = list.filter(p => p.section === section);
  if (category && category !== 'all') list = list.filter(p => p.category === category);
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      p => p.name.toLowerCase().includes(q) || (p.categoryLabel && p.categoryLabel.toLowerCase().includes(q))
    );
  }
  return list;
}

// Add Product (Admin)
export const addProductApi = async (productData: any) => {
  const addLocally = () => {
    const local = getFallbackProducts();
    const newP = { ...productData, id: 'p_' + Date.now() };
    local.unshift(newP);
    localStorage.setItem('vg_products', JSON.stringify(local));
    return newP;
  };

  if (!API_BASE) return addLocally();
  try {
    const res = await axios.post(`${API_BASE}/products`, productData, { headers: authHeader(), timeout: 3000 });
    return res.data;
  } catch {
    return addLocally();
  }
};

// Update Product (Admin)
export const updateProductApi = async (id: string, updates: any) => {
  const updateLocally = () => {
    const local = getFallbackProducts();
    const idx = local.findIndex(p => p.id === id);
    if (idx !== -1) {
      local[idx] = { ...local[idx], ...updates };
      localStorage.setItem('vg_products', JSON.stringify(local));
      return local[idx];
    }
    return null;
  };

  if (!API_BASE) return updateLocally();
  try {
    const res = await axios.put(`${API_BASE}/products/${id}`, updates, { headers: authHeader(), timeout: 3000 });
    return res.data;
  } catch {
    return updateLocally();
  }
};

// Delete Product (Admin)
export const deleteProductApi = async (id: string) => {
  const deleteLocally = () => {
    const local = getFallbackProducts().filter(p => p.id !== id);
    localStorage.setItem('vg_products', JSON.stringify(local));
    return true;
  };

  if (!API_BASE) return deleteLocally();
  try {
    await axios.delete(`${API_BASE}/products/${id}`, { headers: authHeader(), timeout: 3000 });
    return true;
  } catch {
    return deleteLocally();
  }
};

// Upload Image (Admin)
export const uploadImageApi = async (file: File): Promise<string> => {
  const toDataUrl = (): Promise<string> =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });

  if (!API_BASE) return toDataUrl();
  try {
    const formData = new FormData();
    formData.append('image', file);
    const res = await axios.post(`${API_BASE}/upload`, formData, {
      headers: { ...authHeader(), 'Content-Type': 'multipart/form-data' },
      timeout: 5000
    });
    return res.data.url;
  } catch {
    return toDataUrl();
  }
};

// ==========================================
// Order APIs
// ==========================================
export const placeOrderApi = async (orderData: any) => {
  const saveLocally = () => {
    const orders = JSON.parse(localStorage.getItem('vg_orders') || '[]');
    const newOrder = {
      ...orderData,
      orderId: 'VG' + Date.now().toString().slice(-8),
      date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      status: 'Placed'
    };
    orders.unshift(newOrder);
    localStorage.setItem('vg_orders', JSON.stringify(orders));
    return newOrder;
  };

  if (!API_BASE) return saveLocally();
  try {
    const res = await axios.post(`${API_BASE}/orders`, orderData, { timeout: 4000 });
    return res.data;
  } catch {
    return saveLocally();
  }
};

export const fetchOrdersApi = async () => {
  if (!API_BASE) return JSON.parse(localStorage.getItem('vg_orders') || '[]');
  try {
    const res = await axios.get(`${API_BASE}/orders`, { headers: authHeader(), timeout: 3000 });
    return res.data;
  } catch {
    return JSON.parse(localStorage.getItem('vg_orders') || '[]');
  }
};

export const updateOrderStatusApi = async (orderId: string, status: string) => {
  const updateLocally = () => {
    const orders = JSON.parse(localStorage.getItem('vg_orders') || '[]');
    const ord = orders.find((o: any) => o.orderId === orderId);
    if (ord) {
      ord.status = status;
      localStorage.setItem('vg_orders', JSON.stringify(orders));
    }
    return { success: true };
  };

  if (!API_BASE) return updateLocally();
  try {
    const res = await axios.put(`${API_BASE}/orders/${orderId}/status`, { status }, { headers: authHeader(), timeout: 3000 });
    return res.data;
  } catch {
    return updateLocally();
  }
};

// ==========================================
// Admin Auth APIs
// ==========================================
export const adminLoginApi = async (credentials: { email: string; password: string }) => {
  const fallbackLogin = () => {
    if (credentials.email === 'admin@venugopal.com' && credentials.password === 'admin123') {
      return {
        token: 'vg_demo_admin_token_2026',
        admin: { email: 'admin@venugopal.com', role: 'admin' }
      };
    }
    throw new Error('Invalid admin credentials');
  };

  if (!API_BASE) return fallbackLogin();
  try {
    const res = await axios.post(`${API_BASE}/auth/login`, credentials, { timeout: 3000 });
    return res.data;
  } catch {
    return fallbackLogin();
  }
};

export const verifyAdminTokenApi = async () => {
  const fallbackVerify = () => {
    const token = localStorage.getItem('vg_admin_token');
    if (token) return { admin: { email: 'admin@venugopal.com' } };
    throw new Error('Unauthorized');
  };

  if (!API_BASE) return fallbackVerify();
  try {
    const res = await axios.get(`${API_BASE}/auth/me`, { headers: authHeader(), timeout: 3000 });
    return res.data;
  } catch {
    return fallbackVerify();
  }
};

// Config
export const fetchConfigApi = async () => {
  const defaultCfg = {
    shopName: 'VENUGOPAL GROCERIES',
    tagline: 'Your Everyday Needs, Just One Click Away!',
    whatsappNumber: '919876543210'
  };

  if (!API_BASE) return defaultCfg;
  try {
    const res = await axios.get(`${API_BASE}/config`, { timeout: 2000 });
    return res.data;
  } catch {
    return defaultCfg;
  }
};
