import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  categoryLabel: { type: String, required: true },
  section: { type: String, enum: ['groceries', 'stationery'], required: true },
  price: { type: Number, required: true },
  unit: { type: String, required: true },
  image: { type: String, required: true },
  discount: { type: Number, default: 0 },
  stock: { type: Number, default: 100 },
  rating: { type: Number, default: 4.5 },
  reviews: { type: Number, default: 50 }
}, { timestamps: true });

export const Product = mongoose.model('Product', productSchema);
