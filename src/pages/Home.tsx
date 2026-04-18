
import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const { products } = useAppContext();
  const featuredProducts = products.slice(0, 8);

  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=2000',
      title: 'The Royal Collection',
      subtitle: 'Experience the elegance of hand-crafted ethnic wear'
    },
    {
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2000',
      title: 'Modern Minimalism',
      subtitle: 'Clean silhouettes for the contemporary woman'
    },
    {
      image: 'https://images.unsplash.com/photo-1617175548993-470a9979cc05?q=80&w=2000',
      title: 'Summer Serenity',
      subtitle: 'Soft pastels and breathable fabrics'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5000 }}
          loop
          className="h-full w-full"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="relative h-full w-full">
                <div className="absolute inset-0 bg-black/20 z-10" />
                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center px-4">
                  <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-6xl md:text-8xl font-serif mb-6"
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.p 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="text-xl md:text-2xl font-light tracking-widest max-w-2xl"
                  >
                    {slide.subtitle}
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="mt-10"
                  >
                    <Link to="/shop" className="bg-white text-gray-900 px-10 py-4 rounded-full font-medium hover:bg-primary hover:text-white transition-all duration-300">
                      Explore Collection
                    </Link>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 animate-bounce">
          <ChevronDown className="text-white" size={32} />
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Ethnic Sets', img: 'https://images.unsplash.com/photo-1610030469668-93510cb67c8e?q=80&w=800', path: '/shop/Ethnic Set' },
            { name: 'Kurta Sets', img: 'https://images.unsplash.com/photo-1599452388335-130d7cc9d390?q=80&w=800', path: '/shop/Kurta Set' },
            { name: 'Co-ord Sets', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800', path: '/shop/Co-ord Set' },
          ].map((cat, i) => (
            <Link key={i} to={cat.path} className="group relative h-[500px] overflow-hidden rounded-2xl">
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
                <h3 className="text-white text-3xl font-serif mb-2">{cat.name}</h3>
                <div className="flex items-center text-white/80 gap-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  Shop Now <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <p className="text-primary tracking-[0.3em] uppercase text-sm mb-2">Our Selection</p>
              <h2 className="text-4xl md:text-5xl font-serif">Featured Products</h2>
            </div>
            <Link to="/shop" className="text-gray-900 border-b border-gray-900 pb-1 hover:text-primary hover:border-primary transition-colors">
              View All Products
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.length > 0 ? (
              featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center text-gray-500 italic">
                Our new collection is arriving soon. Stay tuned!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-32 container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000" 
                alt="Brand Story" 
                className="rounded-2xl shadow-2xl z-10 relative"
              />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-2xl -z-10" />
            </motion.div>
          </div>
          <div className="w-full lg:w-1/2 space-y-8">
            <h2 className="text-5xl font-serif leading-tight">Crafting Elegance for the Modern Indian Woman</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              At Navnari, we believe that fashion is a language of self-expression. Our collections are a tribute to the timeless beauty of Indian textiles, reimagined for the contemporary woman who values both tradition and trend.
            </p>
            <div className="flex gap-4">
              <Link to="/about" className="bg-black text-white px-8 py-3 rounded-full">Our Story</Link>
              <Link to="/contact" className="border border-black px-8 py-3 rounded-full">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
