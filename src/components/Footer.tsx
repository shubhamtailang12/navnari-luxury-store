
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold tracking-widest text-primary">Navnari</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Crafting elegance for the modern woman. Discover our handpicked collection of luxury ethnic wear, designed to make every occasion special.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">FB</a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">IG</a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">TW</a>
            </div>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] font-bold mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/shop/Ethnic Set" className="hover:text-primary transition-colors">Ethnic Sets</Link></li>
              <li><Link to="/shop/Kurta Set" className="hover:text-primary transition-colors">Kurta Sets</Link></li>
              <li><Link to="/shop/Co-ord Set" className="hover:text-primary transition-colors">Co-ord Sets</Link></li>
              <li><Link to="/shop/Dresses" className="hover:text-primary transition-colors">Dresses</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/profile" className="hover:text-primary transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-center gap-3"><MapPin size={16} /> Jaipur, Rajasthan, India</li>
              <li className="flex items-center gap-3"><Phone size={16} /> +91 98765 43210</li>
              <li className="flex items-center gap-3"><Mail size={16} /> care@navnari.com</li>
            </ul>
          </div>
        </div>

        {/* Partners */}
        <div className="border-t border-b py-10 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-4">Our Shipping Partners</p>
              <div className="flex items-center gap-6 opacity-30 grayscale">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b3/DHL_Express_logo.svg" alt="DHL" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/9/9d/FedEx_Express.svg" alt="FedEx" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/4/46/Blue_Dart_logo.svg" alt="BlueDart" className="h-6" />
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-4">Payment Partners</p>
              <div className="flex items-center gap-6 opacity-30 grayscale">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" alt="UPI" className="h-6" />
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-400 text-xs">
          © {new Date().getFullYear()} Navnari Luxury. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
