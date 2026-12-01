import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';

import { Product } from './models/Product.js';
import { Order } from './models/Order.js';
import { Admin } from './models/Admin.js';
import { initialProducts } from './seed.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/venugopal_groceries';
const JWT_SECRET = process.env.JWT_SECRET || 'venugopal_jwt_secret_key';

// Ensure data persistence directory exists
const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');

// File storage helpers for permanent persistence
function readJSON(filePath, defaultVal) {
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error reading file:', filePath, err);
  }
  return defaultVal;
}

function writeJSON(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing file:', filePath, err);
  }
}

// Initialise persistent storage
if (!fs.existsSync(PRODUCTS_FILE)) {
  writeJSON(PRODUCTS_FILE, initialProducts);
}
if (!fs.existsSync(ORDERS_FILE)) {
  writeJSON(ORDERS_FILE, []);
}

let isMongoConnected = false;

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(async () => {
    isMongoConnected = true;
    console.log('✅ Connected to MongoDB successfully!');
    // Seed Mongo if empty
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(initialProducts);
      console.log('✅ Initial products seeded to MongoDB');
    }
    // Seed Admin
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@venugopal.com';
    const adminPass = process.env.ADMIN_PASSWORD || 'admin123';
    const existingAdmin = await Admin.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const hashed = await bcrypt.hash(adminPass, 10);
      await Admin.create({ email: adminEmail, password: hashed, role: 'admin' });
      console.log('✅ Default admin seeded to MongoDB');
    }
  })
  .catch((err) => {
    isMongoConnected = false;
    console.warn('⚠️ MongoDB connection attempt failed:', err.message);
    console.log('📁 Using local persistent file database (data/*.json) - All changes and orders will be saved permanently!');
  });

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOADS_DIR);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'prod-' + uniqueSuffix + ext);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed!'), false);
  }
});

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(UPLOADS_DIR));

// Admin Auth Middleware
function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Admin authentication token required' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Forbidden: Invalid or expired token' });
  }
}

// ==========================================
// 1. AUTH ROUTES
// ==========================================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const defaultEmail = process.env.ADMIN_EMAIL || 'admin@venugopal.com';
    const defaultPass = process.env.ADMIN_PASSWORD || 'admin123';

    let isValid = false;
    let adminRecord = null;

    if (isMongoConnected) {
      adminRecord = await Admin.findOne({ email });
      if (adminRecord) {
        isValid = await bcrypt.compare(password, adminRecord.password);
      }
    } else {
      let localAdmins = readJSON(ADMIN_FILE, []);
      if (localAdmins.length === 0) {
        const hashed = bcrypt.hashSync(defaultPass, 10);
        localAdmins = [{ email: defaultEmail, password: hashed, role: 'admin' }];
        writeJSON(ADMIN_FILE, localAdmins);
      }
      adminRecord = localAdmins.find(a => a.email.toLowerCase() === email.toLowerCase());
      if (adminRecord) {
        isValid = bcrypt.compareSync(password, adminRecord.password);
      }
    }

    if (!isValid) {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }

    const token = jwt.sign(
      { email: adminRecord.email, role: adminRecord.role || 'admin' },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      admin: { email: adminRecord.email, role: 'admin' }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Verify token check
app.get('/api/auth/me', requireAdmin, (req, res) => {
  res.json({ admin: req.admin });
});

// ==========================================
// 2. PRODUCT ROUTES
// ==========================================

// GET all products
app.get('/api/products', async (req, res) => {
  try {
    const { section, category, search } = req.query;

    let products = [];
    if (isMongoConnected) {
      const filter = {};
      if (section) filter.section = section;
      if (category && category !== 'all') filter.category = category;
      if (search) filter.name = { $regex: search, $options: 'i' };
      products = await Product.find(filter);
    } else {
      products = readJSON(PRODUCTS_FILE, initialProducts);
      if (section) products = products.filter(p => p.section === section);
      if (category && category !== 'all') products = products.filter(p => p.category === category);
      if (search) {
        const q = search.toLowerCase();
        products = products.filter(p => p.name.toLowerCase().includes(q) || (p.categoryLabel && p.categoryLabel.toLowerCase().includes(q)));
      }
    }

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single product
app.get('/api/products/:id', async (req, res) => {
  try {
    if (isMongoConnected) {
      const product = await Product.findOne({ id: req.params.id });
      if (!product) return res.status(404).json({ error: 'Product not found' });
      return res.json(product);
    }
    const products = readJSON(PRODUCTS_FILE, initialProducts);
    const p = products.find(x => x.id === req.params.id);
    if (!p) return res.status(404).json({ error: 'Product not found' });
    res.json(p);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add new product (Admin)
app.post('/api/products', requireAdmin, async (req, res) => {
  try {
    const { name, category, categoryLabel, section, price, unit, image, discount, stock } = req.body;
    if (!name || !price || !unit || !category || !section) {
      return res.status(400).json({ error: 'Missing required product fields' });
    }

    const newProd = {
      id: req.body.id || (section === 'groceries' ? 'p_' : 's_') + Date.now(),
      name,
      category,
      categoryLabel: categoryLabel || category,
      section,
      price: Number(price),
      unit,
      image: image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80',
      discount: Number(discount) || 0,
      stock: Number(stock) || 100,
      rating: 4.5,
      reviews: 0
    };

    if (isMongoConnected) {
      const created = await Product.create(newProd);
      return res.status(201).json(created);
    }

    const products = readJSON(PRODUCTS_FILE, initialProducts);
    products.unshift(newProd);
    writeJSON(PRODUCTS_FILE, products);
    res.status(201).json(newProd);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update product (Admin)
app.put('/api/products/:id', requireAdmin, async (req, res) => {
  try {
    if (isMongoConnected) {
      const updated = await Product.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
      if (!updated) return res.status(404).json({ error: 'Product not found' });
      return res.json(updated);
    }

    const products = readJSON(PRODUCTS_FILE, initialProducts);
    const idx = products.findIndex(p => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Product not found' });

    products[idx] = { ...products[idx], ...req.body };
    writeJSON(PRODUCTS_FILE, products);
    res.json(products[idx]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE product (Admin)
app.delete('/api/products/:id', requireAdmin, async (req, res) => {
  try {
    if (isMongoConnected) {
      const del = await Product.findOneAndDelete({ id: req.params.id });
      if (!del) return res.status(404).json({ error: 'Product not found' });
      return res.json({ success: true, message: 'Product deleted' });
    }

    let products = readJSON(PRODUCTS_FILE, initialProducts);
    products = products.filter(p => p.id !== req.params.id);
    writeJSON(PRODUCTS_FILE, products);
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST upload product image (Admin)
app.post('/api/upload', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file uploaded' });
  }
  const fileUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;
  res.json({ url: fileUrl });
});

// ==========================================
// 3. ORDER ROUTES
// ==========================================

// GET all orders (Admin)
app.get('/api/orders', requireAdmin, async (req, res) => {
  try {
    if (isMongoConnected) {
      const orders = await Order.find().sort({ createdAt: -1 });
      return res.json(orders);
    }
    const orders = readJSON(ORDERS_FILE, []);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST place order (Public)
app.post('/api/orders', async (req, res) => {
  try {
    const { customer, items, total, paymentMethod } = req.body;

    if (!customer || !customer.name || !customer.mobile || !customer.address) {
      return res.status(400).json({ error: 'Customer name, mobile and address are required' });
    }
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    const orderData = {
      orderId: 'VG' + Date.now().toString().slice(-8),
      customer,
      items,
      total: Number(total),
      paymentMethod: paymentMethod || 'Cash on Delivery',
      status: 'Placed',
      date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    };

    if (isMongoConnected) {
      const created = await Order.create(orderData);
      return res.status(201).json(created);
    }

    const orders = readJSON(ORDERS_FILE, []);
    orders.unshift(orderData);
    writeJSON(ORDERS_FILE, orders);

    res.status(201).json(orderData);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update order status (Admin)
app.put('/api/orders/:orderId/status', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: 'Status is required' });

    if (isMongoConnected) {
      const updated = await Order.findOneAndUpdate(
        { orderId: req.params.orderId },
        { status },
        { new: true }
      );
      if (!updated) return res.status(404).json({ error: 'Order not found' });
      return res.json(updated);
    }

    const orders = readJSON(ORDERS_FILE, []);
    const ord = orders.find(o => o.orderId === req.params.orderId);
    if (!ord) return res.status(404).json({ error: 'Order not found' });
    ord.status = status;
    writeJSON(ORDERS_FILE, orders);
    res.json(ord);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// System info & WhatsApp config
app.get('/api/config', (req, res) => {
  res.json({
    shopName: 'VENUGOPAL GROCERIES',
    tagline: 'Your Everyday Needs, Just One Click Away!',
    whatsappNumber: process.env.SHOP_WHATSAPP_NUMBER || '919876543210',
    isMongoConnected
  });
});

app.get('/', (req, res) => {
  res.send('🛒 VENUGOPAL GROCERIES API is running on port ' + PORT);
});

app.listen(PORT, () => {
  console.log(`🚀 Venugopal Groceries Backend running on http://localhost:${PORT}`);
});
