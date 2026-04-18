
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, Heart, Mic, Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const Navbar: React.FC = () => {
  const { cart, wishlist, currentUser } = useAppContext();
  const { settings } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Voice search is not supported in your browser.');
      return;
    }
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      setIsListening(false);
      navigate(`/shop?q=${transcript}`);
      setIsSearchOpen(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { 
      name: 'Shop', 
      path: '/shop',
      subLinks: [
        { name: 'Ethnic Set', path: '/shop/Ethnic Set' },
        { name: 'Kurta Set', path: '/shop/Kurta Set' },
        { name: 'Co-ord Set', path: '/shop/Co-ord Set' },
        { name: 'Dresses', path: '/shop/Dresses' },
        { name: 'Kurta', path: '/shop/Kurta' },
      ]
    },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${
      isScrolled 
        ? 'bg-white/70 backdrop-blur-2xl border-b border-white/20 shadow-lg py-3' 
        : 'bg-transparent py-10'
    }`}>
      <div className="container mx-auto px-4 relative flex items-center justify-between">
        {/* Left Side: Desktop Links (visible when scrolled) */}
        <div className="flex items-center space-x-8">
          <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
          
          <div className={`hidden lg:flex items-center space-x-8 transition-opacity duration-500 ${isScrolled ? 'opacity-100' : 'opacity-0'}`}>
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link 
                  to={link.path} 
                  className="text-xs uppercase tracking-[0.2em] hover:text-primary transition-colors flex items-center gap-1 font-medium"
                >
                  {link.name}
                  {link.subLinks && <ChevronDown size={12} />}
                </Link>
                {link.subLinks && (
                  <div className="absolute top-full left-0 bg-white/95 backdrop-blur-xl shadow-2xl py-6 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100 mt-2">
                    {link.subLinks.map(sub => (
                      <Link 
                        key={sub.name} 
                        to={sub.path} 
                        className="block px-8 py-3 text-[11px] uppercase tracking-widest hover:bg-primary/5 hover:text-primary transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Animated Brand Logo */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            animate={{
              x: isScrolled ? (window.innerWidth < 1024 ? -120 : -560) : 0,
              y: isScrolled ? 0 : 0,
              scale: isScrolled ? 0.8 : 1.5,
            }}
            transition={{ type: 'spring', stiffness: 80, damping: 15 }}
            className="pointer-events-auto"
          >
            <Link 
              to="/" 
              className="flex items-center justify-center"
            >
              {settings.logoImageUrl ? (
                <img 
                  src={settings.logoImageUrl} 
                  alt={settings.brandName} 
                  className="h-12 w-auto object-contain"
                />
              ) : (
                <span 
                  className="text-3xl font-serif font-bold tracking-[0.4em] text-primary uppercase whitespace-nowrap"
                  style={{ color: settings.primaryColor }}
                >
                  {settings.brandName}
                </span>
              )}
            </Link>
          </motion.div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-6">
          <button onClick={() => setIsSearchOpen(true)} className="hover:text-primary transition-colors">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <Link to="/wishlist" className="hover:text-primary transition-colors relative hidden sm:block">
            <Heart size={20} strokeWidth={1.5} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[8px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="hover:text-primary transition-colors relative">
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[8px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </Link>
          <Link to={currentUser ? "/profile" : "/login"} className="hover:text-primary transition-colors">
            <User size={20} strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full bg-white shadow-xl py-10 px-4 z-50"
          >
            <div className="container mx-auto max-w-2xl relative">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full border-b-2 border-gray-200 py-3 text-xl focus:border-primary outline-none pr-20"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <div className="absolute right-0 top-3 flex items-center space-x-4">
                <button 
                  onClick={handleVoiceSearch} 
                  className={`${isListening ? 'text-primary animate-pulse' : 'text-gray-400'}`}
                >
                  <Mic size={24} />
                </button>
                <button onClick={() => setIsSearchOpen(false)}>
                  <X size={24} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="fixed inset-0 bg-white z-[60] p-10 flex flex-col"
          >
            <button className="self-end mb-10" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col space-y-6 text-2xl font-serif">
              {navLinks.map(link => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="text-sm uppercase tracking-widest text-gray-400 mt-10">
                Admin Panel
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
