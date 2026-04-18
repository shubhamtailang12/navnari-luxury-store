
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, ShoppingBag, Star, ShieldCheck, RefreshCcw, 
  ChevronRight, Ruler
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart, toggleWishlist, wishlist } = useAppContext();
  
  const product = products.find(p => p.id === id);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [activeTab, setActiveTab] = useState<'details' | 'reviews' | 'shipping'>('details');

  const selectedColor = product?.colors[selectedColorIndex];
  const isWishlisted = wishlist.includes(id || '');

  if (!product || !selectedColor) {
    return <div className="h-screen flex items-center justify-center">Product not found</div>;
  }

  const discount = Math.round(((product.mrp - product.sellingPrice) / product.mrp) * 100);

  return (
    <div className="container mx-auto px-4 py-10 lg:py-20">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Media Gallery */}
        <div className="w-full lg:w-3/5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {selectedColor.images.map((img, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`${i === 0 && !product.videoUrl ? 'col-span-2' : 'col-span-1'} aspect-[3/4] overflow-hidden rounded-2xl bg-gray-100`}
              >
                <img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </motion.div>
            ))}
            {product.videoUrl && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-2 aspect-video overflow-hidden rounded-2xl bg-black"
              >
                <video 
                  src={product.videoUrl} 
                  controls 
                  className="w-full h-full object-cover"
                  poster={selectedColor.images[0]}
                />
              </motion.div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="w-full lg:w-2/5 space-y-8">
          <div>
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight size={14} />
              <Link to={`/shop/${product.category}`} className="hover:text-primary transition-colors">{product.category}</Link>
              <ChevronRight size={14} />
              <span className="text-gray-900 truncate">{product.name}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif mb-4 leading-tight">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} />)}
              </div>
              <span className="text-sm text-gray-500">(24 Reviews)</span>
              {discount > 0 && (
                <span className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-bold">
                  {discount}% OFF
                </span>
              )}
            </div>

            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-3xl font-bold text-primary">₹{product.sellingPrice.toLocaleString()}</span>
              {product.mrp > product.sellingPrice && (
                <span className="text-xl text-gray-400 line-through">₹{product.mrp.toLocaleString()}</span>
              )}
            </div>
          </div>

          {/* Color Selection */}
          <div className="space-y-4">
            <h4 className="font-medium text-sm uppercase tracking-widest">Color: <span className="text-gray-400">{selectedColor.name}</span></h4>
            <div className="flex gap-3">
              {product.colors.map((color, i) => (
                <button 
                  key={color.name}
                  onClick={() => setSelectedColorIndex(i)}
                  className={`w-10 h-10 rounded-full border-2 p-1 transition-all ${selectedColorIndex === i ? 'border-primary' : 'border-transparent'}`}
                >
                  <div className="w-full h-full rounded-full border border-gray-100" style={{ backgroundColor: color.hex }} />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-medium text-sm uppercase tracking-widest">Select Size</h4>
              <button className="text-xs flex items-center gap-1 text-gray-400 hover:text-primary"><Ruler size={14} /> Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[50px] h-12 flex items-center justify-center rounded-lg border-2 transition-all ${selectedSize === size ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 hover:border-gray-300'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button 
              onClick={() => {
                if (!selectedSize) {
                  alert('Please select a size');
                  return;
                }
                addToCart({
                  productId: product.id,
                  name: product.name,
                  price: product.sellingPrice,
                  color: selectedColor.name,
                  size: selectedSize,
                  quantity: 1,
                  image: selectedColor.images[0]
                });
                alert('Added to cart!');
              }}
              className="flex-1 bg-black text-white h-14 rounded-full flex items-center justify-center gap-2 hover:bg-primary transition-all duration-300 shadow-xl"
            >
              <ShoppingBag size={20} /> Add to Cart
            </button>
            <button 
              onClick={() => toggleWishlist(product.id)}
              className={`w-14 h-14 flex items-center justify-center rounded-full border-2 transition-all ${isWishlisted ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 hover:border-gray-200'}`}
            >
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Product Details Tabs */}
          <div className="pt-8 border-t space-y-6">
            <div className="flex gap-8 border-b text-sm">
              {['details', 'reviews', 'shipping'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`pb-4 capitalize font-medium relative ${activeTab === tab ? 'text-primary' : 'text-gray-400'}`}
                >
                  {tab}
                  {activeTab === tab && <motion.div layoutId="tab" className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />}
                </button>
              ))}
            </div>
            
            <AnimatePresence mode="wait">
              {activeTab === 'details' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-y-4 text-sm">
                    <p className="text-gray-400">Product Type</p> <p className="font-medium">{product.typeOfProduct}</p>
                    <p className="text-gray-400">Fabric</p> <p className="font-medium">{product.fabric}</p>
                    <p className="text-gray-400">Print Type</p> <p className="font-medium">{product.printType}</p>
                    <p className="text-gray-400">Neck Type</p> <p className="font-medium">{product.neckType || product.collarType}</p>
                    <p className="text-gray-400">Length</p> <p className="font-medium">{product.length}</p>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed pt-4 border-t">
                    {product.description || 'This elegant set is crafted with precision to bring out the royal essence of traditional Indian wear. Perfect for celebrations and special occasions.'}
                  </p>
                </motion.div>
              )}
              {activeTab === 'reviews' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="space-y-6"
                >
                  {product.reviews.length === 0 ? (
                    <p className="text-gray-400 text-sm italic">No reviews yet. Be the first to share your experience!</p>
                  ) : (
                    product.reviews.map(review => (
                      <div key={review.id} className="border-b pb-6 last:border-0">
                        <div className="flex justify-between mb-2">
                          <p className="font-bold">{review.userName}</p>
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => <Star key={i} size={12} fill={i < review.rating ? "currentColor" : "none"} />)}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{review.comment}</p>
                      </div>
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Policy Badges */}
          <div className="grid grid-cols-2 gap-4 py-8 border-t">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-primary">
                <ShieldCheck size={18} />
              </div>
              <p className="text-[10px] leading-tight uppercase tracking-wider font-bold">Genuine<br/>Quality</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-primary">
                <RefreshCcw size={18} />
              </div>
              <p className="text-[10px] leading-tight uppercase tracking-wider font-bold">Video Required<br/>For Return</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Related Products */}
      <div className="mt-32">
        <h2 className="text-3xl font-serif mb-12">Complete The Look</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.filter(p => p.id !== id).slice(0, 4).map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
