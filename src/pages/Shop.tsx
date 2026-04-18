
import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const Shop: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';
  
  const { products } = useAppContext();
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange] = useState([0, 20000]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = !category || p.category === category;
      const matchesSearch = p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);
      const matchesPrice = p.sellingPrice >= priceRange[0] && p.sellingPrice <= priceRange[1];
      return matchesCategory && matchesSearch && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.sellingPrice - b.sellingPrice;
      if (sortBy === 'price-high') return b.sellingPrice - a.sellingPrice;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [products, category, query, priceRange, sortBy]);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-serif mb-2">{category || 'All Collection'}</h1>
          <p className="text-gray-500">{filteredProducts.length} beautiful items found</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white border border-gray-200 px-6 py-3 rounded-full pr-12 focus:outline-none focus:border-primary cursor-pointer text-sm"
            >
              <option value="newest">Newest Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <ChevronDown size={16} className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
          </div>
          
          <button className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full text-sm hover:bg-primary transition-colors">
            <Filter size={16} /> Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-gray-500 text-xl font-serif">We couldn't find what you're looking for.</p>
          <button 
            onClick={() => window.location.href = '/shop'}
            className="mt-6 text-primary border-b border-primary pb-1"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Shop;
