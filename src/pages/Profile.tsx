
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Package, LogOut, Camera, RotateCcw, Upload, Play
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Profile: React.FC = () => {
  const { currentUser, setCurrentUser, orders } = useAppContext();
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'returns'>('profile');
  const [selectedOrderForReturn, setSelectedOrderForReturn] = useState<string | null>(null);

  if (!currentUser) {
    return (
      <div className="h-screen flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-serif">Please login to view your profile</h2>
        <a href="/login" className="bg-black text-white px-8 py-3 rounded-full">Login / Signup</a>
      </div>
    );
  }

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Profile updated successfully!');
  };

  return (
    <div className="container mx-auto px-4 py-10 lg:py-20">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <div className="w-full lg:w-1/4 space-y-4">
          <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-4xl font-serif overflow-hidden">
                {currentUser.profilePic ? (
                  <img src={currentUser.profilePic} alt="" className="w-full h-full object-cover" />
                ) : (
                  currentUser.name[0]
                )}
              </div>
              <button className="absolute bottom-0 right-0 bg-white shadow-lg p-2 rounded-full text-gray-500 hover:text-primary transition-colors">
                <Camera size={16} />
              </button>
            </div>
            <h3 className="text-xl font-serif font-bold">{currentUser.name}</h3>
            <p className="text-gray-400 text-sm mb-6">{currentUser.email}</p>
            <button 
              onClick={() => setCurrentUser(null)}
              className="flex items-center justify-center gap-2 w-full py-3 border border-gray-100 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {[
              { id: 'profile', label: 'My Profile', icon: User },
              { id: 'orders', label: 'My Orders', icon: Package },
              { id: 'returns', label: 'Return Requests', icon: RotateCcw },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-4 px-8 py-4 text-sm transition-colors ${activeTab === tab.id ? 'bg-primary/5 text-primary border-r-4 border-primary' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="w-full lg:w-3/4">
          <AnimatePresence mode="wait">
            {activeTab === 'profile' && (
              <motion.div 
                key="profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white p-10 rounded-2xl shadow-sm"
              >
                <h2 className="text-2xl font-serif mb-8">Personal Information</h2>
                <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Full Name</label>
                    <input type="text" defaultValue={currentUser.name} className="w-full p-3 border rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Mobile Number</label>
                    <input type="text" defaultValue={currentUser.mobile} className="w-full p-3 border rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Age</label>
                    <input type="number" defaultValue={currentUser.age || 25} className="w-full p-3 border rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Gender</label>
                    <select className="w-full p-3 border rounded-xl" defaultValue={currentUser.gender || 'Female'}>
                      <option>Female</option>
                      <option>Male</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="col-span-1 md:col-span-2 space-y-2">
                    <label className="text-sm text-gray-400">Store / Shipping Address</label>
                    <textarea defaultValue={currentUser.address} className="w-full p-3 border rounded-xl h-24" />
                  </div>
                  <button className="bg-black text-white px-10 py-3 rounded-full hover:bg-primary transition-colors w-max">
                    Save Changes
                  </button>
                </form>
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div 
                key="orders"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif mb-4">Order History</h2>
                {orders.length === 0 ? (
                  <div className="bg-white p-20 text-center rounded-2xl shadow-sm">
                    <p className="text-gray-400 mb-6 italic text-lg">No orders found.</p>
                    <a href="/shop" className="text-primary border-b border-primary pb-1">Start Shopping</a>
                  </div>
                ) : (
                  orders.map(order => (
                    <div key={order.id} className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                      <div className="p-6 border-b flex flex-wrap justify-between items-center gap-4 bg-gray-50/50">
                        <div className="flex gap-8">
                          <div>
                            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Order ID</p>
                            <p className="font-bold text-sm">#{order.id}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Date</p>
                            <p className="font-bold text-sm">{new Date(order.date).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Status</p>
                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter ${
                              order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 
                              order.status === 'Pending' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                            }`}>{order.status}</span>
                          </div>
                        </div>
                        <p className="font-bold text-lg text-primary">₹{order.totalAmount.toLocaleString()}</p>
                      </div>
                      <div className="p-6 space-y-4">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex gap-4">
                            <div className="w-16 h-20 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                              <img src="https://via.placeholder.com/100x120" alt="" className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{item.productName}</p>
                              <p className="text-xs text-gray-400">{item.color} • {item.size} • Qty {item.quantity}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      {order.status === 'Delivered' && !order.returnRequest && (
                        <div className="p-6 bg-gray-50 border-t flex justify-end">
                          <button 
                            onClick={() => setSelectedOrderForReturn(order.id)}
                            className="text-xs text-gray-500 hover:text-red-500 flex items-center gap-1 transition-colors"
                          >
                            <RotateCcw size={14} /> Request Return / Exchange
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </motion.div>
            )}

            {activeTab === 'returns' && (
              <motion.div 
                key="returns"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif mb-4">Return Requests</h2>
                <div className="p-8 bg-pink-50 rounded-2xl text-xs text-pink-800 flex gap-4 border border-pink-100 mb-6">
                  <Info size={24} className="shrink-0" />
                  <div>
                    <p className="font-bold mb-1 uppercase tracking-widest">Return Policy</p>
                    <p>Returns are only accepted for: Torn cloth, Wrong Print, Wrong Size, Stains, or Damage. <strong>Mandatory unboxing video required for approval.</strong></p>
                  </div>
                </div>
                {/* List of return requests would go here */}
                <p className="text-gray-400 italic text-center py-10">No active return requests.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Return Request Modal Simulation */}
      {selectedOrderForReturn && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedOrderForReturn(null)} />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-10 max-w-2xl w-full z-10 relative overflow-y-auto max-h-[90vh]"
          >
            <h2 className="text-2xl font-serif mb-6">Return Request for #{selectedOrderForReturn}</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Reason for Return</label>
                <select className="w-full p-3 border rounded-xl">
                  <option>Torn Cloth</option>
                  <option>Print Mismatch</option>
                  <option>Different Product Received</option>
                  <option>Different Size Received</option>
                  <option>Damage / Stains</option>
                </select>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border-2 border-dashed border-gray-100 rounded-2xl p-6 text-center space-y-2 hover:border-primary transition-colors cursor-pointer">
                  <Play className="mx-auto text-gray-300" size={32} />
                  <p className="text-xs font-bold uppercase tracking-widest">Unboxing Video</p>
                  <p className="text-[10px] text-gray-400">Required for verification</p>
                </div>
                <div className="border-2 border-dashed border-gray-100 rounded-2xl p-6 text-center space-y-2 hover:border-primary transition-colors cursor-pointer">
                  <Upload className="mx-auto text-gray-300" size={32} />
                  <p className="text-xs font-bold uppercase tracking-widest">Product Images</p>
                  <p className="text-[10px] text-gray-400">Box & Packaging photos</p>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  alert('Return request submitted for verification.');
                  setSelectedOrderForReturn(null);
                }}
                className="w-full bg-black text-white py-4 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-primary transition-all shadow-xl"
              >
                Submit Request
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

const Info = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);

export default Profile;
