
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Order, Customer, Coupon } from '../types';
import { initialProducts } from '../data/mockData';

interface AppContextType {
  products: Product[];
  orders: Order[];
  customers: Customer[];
  coupons: Coupon[];
  currentUser: Customer | null;
  cart: any[];
  wishlist: string[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addOrder: (order: Order) => void;
  updateOrder: (order: Order) => void;
  addCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;
  addToCart: (item: any) => void;
  removeFromCart: (index: number) => void;
  toggleWishlist: (productId: string) => void;
  setCurrentUser: (user: Customer | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('navnari-products');
    return (saved && JSON.parse(saved).length > 0) ? JSON.parse(saved) : initialProducts;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('navnari-orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('navnari-customers');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        name: 'Admin User',
        email: 'admin@navnari.com',
        mobile: '9876543210',
        address: '123 Luxury Lane, Jaipur',
        wishlist: []
      }
    ];
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('navnari-coupons');
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<Customer | null>(null);

  useEffect(() => {
    localStorage.setItem('navnari-products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('navnari-orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('navnari-customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('navnari-coupons', JSON.stringify(coupons));
  }, [coupons]);

  const addProduct = (p: Product) => setProducts([...products, p]);
  const updateProduct = (p: Product) => setProducts(products.map(x => x.id === p.id ? p : x));
  const deleteProduct = (id: string) => setProducts(products.filter(x => x.id !== id));
  
  const addOrder = (o: Order) => setOrders([...orders, o]);
  const updateOrder = (o: Order) => setOrders(orders.map(x => x.id === o.id ? o : x));

  const addCoupon = (c: Coupon) => setCoupons([...coupons, c]);
  const deleteCoupon = (code: string) => setCoupons(coupons.filter(x => x.code !== code));

  const addToCart = (item: any) => setCart([...cart, item]);
  const removeFromCart = (index: number) => setCart(cart.filter((_, i) => i !== index));

  const toggleWishlist = (productId: string) => {
    if (!currentUser) return;
    const newWishlist = currentUser.wishlist.includes(productId)
      ? currentUser.wishlist.filter(id => id !== productId)
      : [...currentUser.wishlist, productId];
    
    const updatedUser = { ...currentUser, wishlist: newWishlist };
    setCurrentUser(updatedUser);
    setCustomers(customers.map(c => c.id === updatedUser.id ? updatedUser : c));
  };

  return (
    <AppContext.Provider value={{
      products, orders, customers, coupons, currentUser, cart, wishlist: currentUser?.wishlist || [],
      addProduct, updateProduct, deleteProduct, addOrder, updateOrder, addCoupon, deleteCoupon,
      addToCart, removeFromCart, toggleWishlist, setCurrentUser
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
