
import React, { useState } from 'react';

import { ShoppingBag, Trash2, ArrowRight, Tag, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Cart: React.FC = () => {
  const { cart, removeFromCart, coupons, addOrder, currentUser } = useAppContext();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountAmount = appliedCoupon ? (appliedCoupon.type === 'Percentage' ? (subtotal * appliedCoupon.discount) / 100 : appliedCoupon.discount) : 0;
  const total = subtotal - discountAmount;

  const handleApplyCoupon = () => {
    const coupon = coupons.find(c => c.code === couponCode);
    if (coupon) {
      if (subtotal >= coupon.minAmount) {
        setAppliedCoupon(coupon);
        alert('Coupon applied successfully!');
      } else {
        alert(`Minimum order amount of ₹${coupon.minAmount} required for this coupon.`);
      }
    } else {
      alert('Invalid coupon code.');
    }
  };

  const handleCheckout = () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    const order = {
      id: Math.random().toString(36).substr(2, 9),
      customerId: currentUser.id,
      customerName: currentUser.name,
      mobile: currentUser.mobile,
      address: currentUser.address,
      items: cart,
      totalAmount: total,
      status: 'Pending' as any,
      paymentMode: 'UPI' as any,
      date: new Date().toISOString()
    };
    addOrder(order);
    alert('Order placed successfully!');
    navigate('/profile');
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag size={40} className="text-gray-200" />
        </div>
        <h2 className="text-4xl font-serif mb-6">Your shopping bag is empty</h2>
        <p className="text-gray-500 mb-10">Discover our latest collection and find something beautiful.</p>
        <Link to="/shop" className="bg-black text-white px-10 py-4 rounded-full font-medium hover:bg-primary transition-all">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 lg:py-20">
      <h1 className="text-4xl font-serif mb-12">Shopping Bag ({cart.length})</h1>
      
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Items List */}
        <div className="w-full lg:w-3/5 space-y-8">
          {cart.map((item, index) => (
            <div key={index} className="flex gap-6 pb-8 border-b">
              <div className="w-24 h-32 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-serif font-bold">{item.name}</h3>
                  <button onClick={() => removeFromCart(index)} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
                <p className="text-sm text-gray-500">{item.color} • {item.size}</p>
                <p className="font-bold">₹{item.price.toLocaleString()}</p>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-gray-400">Qty: {item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="w-full lg:w-2/5">
          <div className="bg-gray-50 p-8 rounded-3xl space-y-8">
            <h3 className="text-xl font-serif">Order Summary</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount ({appliedCoupon.code})</span>
                  <span>-₹{discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className="text-green-600 uppercase font-bold text-[10px] tracking-widest">Free</span>
              </div>
              <div className="pt-4 border-t flex justify-between items-end">
                <span className="text-lg font-serif">Total</span>
                <span className="text-2xl font-bold text-primary">₹{total.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Coupon Code" 
                  className="w-full bg-white border-transparent focus:border-primary border p-4 pl-12 rounded-xl text-sm"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button 
                  onClick={handleApplyCoupon}
                  className="absolute right-2 top-2 bottom-2 bg-black text-white px-4 rounded-lg text-xs font-bold uppercase tracking-widest"
                >
                  Apply
                </button>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full bg-black text-white py-5 rounded-full flex items-center justify-center gap-2 hover:bg-primary transition-all duration-300 shadow-xl group"
            >
              Checkout <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 uppercase tracking-widest">
              <ShieldCheck size={14} /> Secure Payment Integration
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
