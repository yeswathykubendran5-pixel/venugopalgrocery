import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Product } from '../data/products'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

interface Props { product: Product }

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80'

const ProductCard: React.FC<Props> = ({ product }) => {
  const { add } = useCart()
  const navigate = useNavigate()
  const [imgSrc, setImgSrc] = useState(product.image)

  const discPrice = product.discount
    ? Math.round(product.price * (1 - product.discount / 100))
    : product.price

  const handleAddToCart = () => {
    add(product)
    toast.success(`${product.name} added to cart!`, { icon: '🛒' })
  }

  const handleBuyNow = () => {
    add(product)
    navigate('/checkout')
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="product-card bg-white rounded-2xl shadow-sm hover:shadow-lg overflow-hidden border border-gray-100 flex flex-col transition-all duration-300"
    >
      {/* Product Image with Fallback handling */}
      <div className="relative bg-gray-50 h-48 overflow-hidden group">
        <img
          src={imgSrc}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={() => {
            if (imgSrc !== FALLBACK_IMAGE) setImgSrc(FALLBACK_IMAGE)
          }}
        />
        {product.discount > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-secondary text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-sm">
            {product.discount}% OFF
          </span>
        )}
        <span className="absolute top-2.5 right-2.5 bg-white/95 text-gray-700 text-xs font-medium px-2 py-0.5 rounded-full shadow-sm">
          {product.unit}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col gap-1.5 flex-1 justify-between">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
            {product.categoryLabel || product.category}
          </span>
          <h3 className="font-bold text-gray-800 text-sm md:text-base leading-tight mt-0.5 line-clamp-1" title={product.name}>
            {product.name}
          </h3>

          {/* Star Rating & Reviews */}
          <div className="flex items-center gap-1.5 text-xs text-amber-500 mt-1">
            <span>{'★'.repeat(Math.round(product.rating || 4.5))}</span>
            <span className="text-gray-500 text-[11px]">({product.reviews || 45})</span>
          </div>
        </div>

        <div>
          {/* Price */}
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-lg md:text-xl font-extrabold text-primary">₹{discPrice}</span>
            {product.discount > 0 && (
              <span className="text-xs text-gray-400 line-through">₹{product.price}</span>
            )}
          </div>

          {/* Stock alert */}
          {product.stock <= 20 && (
            <p className="text-[11px] text-red-500 font-medium mt-0.5">
              Only {product.stock} items left!
            </p>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 mt-3">
            <button
              onClick={handleAddToCart}
              className="w-full bg-green-50 text-primary border border-primary/30 py-2 rounded-xl text-xs md:text-sm font-bold hover:bg-primary hover:text-white transition duration-200"
            >
              + Cart
            </button>
            <button
              onClick={handleBuyNow}
              className="w-full bg-accent text-primary-dark py-2 rounded-xl text-xs md:text-sm font-bold hover:bg-yellow-400 transition duration-200 shadow-sm"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard
