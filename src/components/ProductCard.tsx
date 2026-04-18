
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { useAppContext } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, wishlist, addToCart } = useAppContext();
  const isWishlisted = wishlist.includes(product.id);

  const discount = Math.round(((product.mrp - product.sellingPrice) / product.mrp) * 100);
  
  // Check if new arrival (added within 15 days)
  const isNew = (new Date().getTime() - new Date(product.createdAt).getTime()) < (15 * 24 * 60 * 60 * 1000);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {isNew && (
          <span className="bg-red-600 text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-lg -rotate-12">
            New Arrival
          </span>
        )}
        {discount > 0 && (
          <span className="bg-primary text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Image */}
      <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden">
        <img 
          src={product.colors[0]?.images[0] || 'https://via.placeholder.com/400x600'} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {product.colors[0]?.images[1] && (
          <img 
            src={product.colors[0].images[1]} 
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        )}
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6 gap-3">
          <button 
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            className={`p-3 rounded-full shadow-lg transform translate-y-10 group-hover:translate-y-0 transition-all duration-500 ${isWishlisted ? 'bg-primary text-white' : 'bg-white text-gray-900 hover:bg-primary hover:text-white'}`}
          >
            <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
          <button 
            onClick={(e) => {
              e.preventDefault();
              addToCart({ 
                productId: product.id, 
                name: product.name, 
                price: product.sellingPrice, 
                color: product.colors[0].name,
                size: product.sizes[0],
                quantity: 1,
                image: product.colors[0].images[0]
              });
            }}
            className="p-3 bg-white text-gray-900 rounded-full shadow-lg hover:bg-primary hover:text-white transform translate-y-10 group-hover:translate-y-0 transition-all duration-500 delay-75"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </Link>

      {/* Details */}
      <div className="p-5">
        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-1">{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-serif mb-2 line-clamp-1 hover:text-primary transition-colors">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-primary font-bold">₹{product.sellingPrice.toLocaleString()}</span>
          {product.mrp > product.sellingPrice && (
            <span className="text-sm text-gray-400 line-through">₹{product.mrp.toLocaleString()}</span>
          )}
        </div>
        
        {/* Color variants preview */}
        <div className="flex gap-1 mt-3">
          {product.colors.map(color => (
            <div 
              key={color.name}
              className="w-3 h-3 rounded-full border border-gray-200"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
