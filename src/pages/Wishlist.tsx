
import React from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const Wishlist: React.FC = () => {
  const { wishlist, products } = useAppContext();
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  if (wishlistedProducts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
          <Heart size={40} className="text-gray-200" />
        </div>
        <h2 className="text-4xl font-serif mb-6">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-10">Save your favorite pieces to buy them later.</p>
        <Link to="/shop" className="bg-black text-white px-10 py-4 rounded-full font-medium hover:bg-primary transition-all">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 lg:py-20">
      <h1 className="text-4xl font-serif mb-12">My Wishlist ({wishlistedProducts.length})</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {wishlistedProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
