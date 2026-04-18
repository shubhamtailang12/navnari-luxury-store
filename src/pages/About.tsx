
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto space-y-20">
        <div className="text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-serif mb-8"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-500 leading-relaxed font-light"
          >
            Born in the heart of Jaipur, Navnari is a celebration of the modern woman's connection to her roots.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <img 
            src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=1000" 
            alt="Heritage" 
            className="rounded-3xl shadow-2xl"
          />
          <div className="space-y-6">
            <h2 className="text-3xl font-serif">Preserving Craftsmanship</h2>
            <p className="text-gray-600 leading-relaxed">
              Every piece in our collection is a testament to the skill of our master artisans. From hand-block printing to intricate zardosi work, we ensure that every stitch tells a story of heritage and luxury.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We work directly with weaving clusters in Rajasthan and Gujarat to bring you authentic textiles that are as sustainable as they are beautiful.
            </p>
          </div>
        </div>

        <div className="bg-pink-50 p-16 rounded-[3rem] text-center space-y-8">
          <h2 className="text-4xl font-serif italic text-primary">"Fashion is the armor to survive the reality of everyday life."</h2>
          <p className="text-gray-500 max-w-2xl mx-auto uppercase tracking-[0.3em] text-xs font-bold">— The Navnari Philosophy</p>
        </div>
      </div>
    </div>
  );
};

export default About;
