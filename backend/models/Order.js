import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customer: {
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    address: { type: String, required: true }
  },
  items: [
    {
      id: String,
      name: String,
      price: Number,
      qty: Number,
      unit: String,
      image: String
    }
  ],
  total: { type: Number, required: true },
  status: { type: String, default: 'Placed' },
  paymentMethod: { type: String, default: 'Cash on Delivery' },
  date: { type: String, default: () => new Date().toLocaleString() }
}, { timestamps: true });

export const Order = mongoose.model('Order', orderSchema);
