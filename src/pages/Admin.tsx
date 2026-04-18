
import React, { useState } from 'react';

import { 
  Plus, Trash2, Package, Users, Tag, ShoppingCart, BarChart3, 
  Settings, MessageCircle, XCircle, Play
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { Product, Customer } from '../types';

const Admin: React.FC = () => {
  const { 
    products, addProduct, deleteProduct,
    orders,
    customers,
  } = useAppContext();
  const { settings, updateSettings } = useTheme();
  const [activeTab, setActiveTab] = useState<'stats' | 'products' | 'orders' | 'returns' | 'customers' | 'coupons' | 'theme'>('stats');

  // Stats Logic
  const totalRevenue = orders.filter(o => o.status === 'Delivered').reduce((acc, curr) => acc + curr.totalAmount, 0);
  const rtoCount = orders.filter(o => o.status === 'RTO').length;
  const rvpCount = orders.filter(o => o.status === 'RVP').length;
  const returnRate = orders.length > 0 ? ((rtoCount + rvpCount) / orders.length) * 100 : 0;

  // New Product State
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    category: 'Ethnic Set',
    mrp: 0,
    sellingPrice: 0,
    typeOfProduct: '',
    neckType: '',
    length: '',
    colors: [{ name: 'Default', hex: '#000000', images: ['', '', '', '', ''] }],
    videoUrl: '',
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: '',
    printType: '',
    collarType: '',
    description: '',
    reviews: [],
    createdAt: new Date().toISOString()
  });

  const handleAddProduct = () => {
    // Fill empty image slots with placeholders if needed or just filter them
    const updatedColors = newProduct.colors?.map(c => ({
      ...c,
      images: c.images.filter(img => img !== '')
    })) || [];

    const product = {
      ...newProduct,
      colors: updatedColors.length > 0 ? updatedColors : [{ name: 'Default', hex: '#000000', images: [] }],
      id: Math.random().toString(36).substr(2, 9),
    } as Product;
    addProduct(product);
    alert('Product added successfully!');
  };

  const sendWhatsAppCoupon = (customer: Customer) => {
    const couponCode = `VIP${Math.floor(Math.random() * 1000)}`;
    const message = `Hello ${customer.name}! Exclusive for you from Navnari: Use code ${couponCode} for 15% off. Shop now!`;
    window.open(`https://wa.me/${customer.mobile}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-4xl font-serif mb-10">Admin Dashboard</h1>
      
      <div className="flex flex-wrap gap-4 mb-10 border-b">
        {[
          { id: 'stats', label: 'Analytics', icon: BarChart3 },
          { id: 'products', label: 'Inventory', icon: Package },
          { id: 'orders', label: 'Orders', icon: ShoppingCart },
          { id: 'returns', label: 'Returns', icon: XCircle },
          { id: 'customers', label: 'Customers', icon: Users },
          { id: 'coupons', label: 'Coupons', icon: Tag },
          { id: 'theme', label: 'Branding', icon: Settings },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${activeTab === tab.id ? 'border-primary text-primary font-bold' : 'border-transparent text-gray-500'}`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm min-h-[500px]">
        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 bg-pink-50 rounded-xl">
              <p className="text-gray-500 text-sm">Total Revenue</p>
              <h3 className="text-2xl font-bold">₹{totalRevenue.toLocaleString()}</h3>
            </div>
            <div className="p-6 bg-blue-50 rounded-xl">
              <p className="text-gray-500 text-sm">Total Orders</p>
              <h3 className="text-2xl font-bold">{orders.length}</h3>
            </div>
            <div className="p-6 bg-red-50 rounded-xl">
              <p className="text-gray-500 text-sm">RTO Rate</p>
              <h3 className="text-2xl font-bold text-red-600">{returnRate.toFixed(1)}%</h3>
            </div>
            <div className="p-6 bg-green-50 rounded-xl">
              <p className="text-gray-500 text-sm">Total Customers</p>
              <h3 className="text-2xl font-bold">{customers.length}</h3>
            </div>
          </div>
        )}

        {activeTab === 'theme' && (
          <div className="max-w-2xl space-y-6">
            <h2 className="text-2xl font-serif mb-6">Brand Customization</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-2 font-medium">Primary Color</label>
                <input 
                  type="color" 
                  value={settings.primaryColor}
                  onChange={(e) => updateSettings({ ...settings, primaryColor: e.target.value })}
                  className="w-full h-12 rounded-lg cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm mb-2 font-medium">Accent Color</label>
                <input 
                  type="color" 
                  value={settings.accentColor}
                  onChange={(e) => updateSettings({ ...settings, accentColor: e.target.value })}
                  className="w-full h-12 rounded-lg cursor-pointer"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm mb-2 font-medium">Brand Text Logo</label>
                <input 
                  type="text" 
                  value={settings.logo}
                  onChange={(e) => updateSettings({ ...settings, logo: e.target.value })}
                  className="w-full p-3 border rounded-lg"
                  placeholder="Enter brand name"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm mb-2 font-medium">Brand Image Logo URL (PNG/JPG)</label>
                <input 
                  type="text" 
                  value={settings.logoImageUrl || ''}
                  onChange={(e) => updateSettings({ ...settings, logoImageUrl: e.target.value })}
                  className="w-full p-3 border rounded-lg"
                  placeholder="Paste PNG/JPG URL (replaces text logo)"
                />
                {settings.logoImageUrl && (
                  <div className="mt-4 p-4 border rounded-xl bg-gray-50 flex items-center justify-center">
                    <img src={settings.logoImageUrl} alt="Preview" className="h-16 object-contain" />
                  </div>
                )}
              </div>
              <div className="col-span-2">
                <label className="block text-sm mb-2 font-medium">Favicon URL</label>
                <input 
                  type="text" 
                  value={settings.favicon}
                  onChange={(e) => updateSettings({ ...settings, favicon: e.target.value })}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-10">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1 p-6 border rounded-xl bg-gray-50">
                <h3 className="text-xl font-serif mb-6 text-primary">Add New Luxury Product</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-xs text-gray-400 mb-1 block">Product Name</label>
                    <input 
                      placeholder="e.g. Zinnia Blush Chanderi Set" 
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                      onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Category</label>
                    <select 
                      className="w-full p-3 border rounded-lg"
                      onChange={(e) => setNewProduct({...newProduct, category: e.target.value as any})}
                    >
                      <option>Ethnic Set</option>
                      <option>Kurta Set</option>
                      <option>Co-ord Set</option>
                      <option>Dresses</option>
                      <option>Kurta</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Type of Product</label>
                    <input 
                      placeholder="e.g. Ethnic Wear" 
                      className="w-full p-3 border rounded-lg"
                      onChange={(e) => setNewProduct({...newProduct, typeOfProduct: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">MRP (₹)</label>
                    <input 
                      type="number" 
                      placeholder="12500" 
                      className="w-full p-3 border rounded-lg"
                      onChange={(e) => setNewProduct({...newProduct, mrp: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Selling Price (₹)</label>
                    <input 
                      type="number" 
                      placeholder="8500" 
                      className="w-full p-3 border rounded-lg"
                      onChange={(e) => setNewProduct({...newProduct, sellingPrice: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Fabric</label>
                    <input 
                      placeholder="e.g. Chanderi Silk" 
                      className="w-full p-3 border rounded-lg"
                      onChange={(e) => setNewProduct({...newProduct, fabric: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Print Type</label>
                    <input 
                      placeholder="e.g. Hand Block" 
                      className="w-full p-3 border rounded-lg"
                      onChange={(e) => setNewProduct({...newProduct, printType: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Collar/Neck Type</label>
                    <input 
                      placeholder="e.g. Mandarin" 
                      className="w-full p-3 border rounded-lg"
                      onChange={(e) => setNewProduct({...newProduct, neckType: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Length</label>
                    <input 
                      placeholder="e.g. Knee Length" 
                      className="w-full p-3 border rounded-lg"
                      onChange={(e) => setNewProduct({...newProduct, length: e.target.value})}
                    />
                  </div>
                  
                  <div className="col-span-2 space-y-2 mt-4">
                    <label className="text-sm font-medium border-b pb-1 block">Product Images (Add up to 5 URLs)</label>
                    {[0, 1, 2, 3, 4].map(idx => (
                      <div key={idx} className="flex gap-2 items-center">
                        <span className="text-gray-400 w-4 text-xs">{idx + 1}.</span>
                        <input 
                          placeholder={`Image URL ${idx + 1}`} 
                          className="flex-1 p-2 text-sm border rounded-lg"
                          onChange={(e) => {
                            const colors = [...(newProduct.colors || [{ name: 'Default', hex: '#000000', images: ['', '', '', '', ''] }])];
                            if (!colors[0].images) colors[0].images = ['', '', '', '', ''];
                            colors[0].images[idx] = e.target.value;
                            setNewProduct({...newProduct, colors});
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="col-span-2">
                    <label className="text-xs text-gray-400 mb-1 block">Product Video URL</label>
                    <input 
                      placeholder="e.g. https://www.w3schools.com/html/mov_bbb.mp4" 
                      className="w-full p-3 border rounded-lg"
                      onChange={(e) => setNewProduct({...newProduct, videoUrl: e.target.value})}
                    />
                  </div>

                  <div className="col-span-2 mt-4">
                    <label className="text-xs text-gray-400 mb-1 block">Description</label>
                    <textarea 
                      placeholder="Product storytelling..." 
                      className="w-full p-3 border rounded-lg h-24"
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                    />
                  </div>
                </div>
                
                <button 
                  onClick={handleAddProduct}
                  className="mt-8 w-full bg-black text-white px-10 py-4 rounded-xl hover:bg-primary transition-all active:scale-95 shadow-lg shadow-black/10"
                >
                  Publish Luxury Product
                </button>
              </div>

              {/* Real-time Preview */}
              <div className="w-full lg:w-80">
                <h3 className="text-sm font-medium mb-4 text-gray-400 uppercase tracking-widest">Live Preview</h3>
                <div className="sticky top-10 border rounded-2xl overflow-hidden bg-white shadow-2xl">
                  <div className="aspect-[3/4] bg-gray-100 relative group overflow-hidden">
                    {newProduct.videoUrl ? (
                      <video 
                        src={newProduct.videoUrl} 
                        className="w-full h-full object-cover"
                        autoPlay muted loop
                      />
                    ) : newProduct.colors?.[0]?.images?.[0] ? (
                      <img 
                        src={newProduct.colors[0].images[0]} 
                        alt="Preview" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                        <Package size={48} strokeWidth={1} />
                        <p className="text-xs mt-2 uppercase tracking-tighter font-medium">Media Preview</p>
                      </div>
                    )}
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      <div className="bg-white/90 backdrop-blur p-2 rounded-full shadow-sm">
                        <Plus size={16} className="text-gray-400" />
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">New Arrival</span>
                    </div>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">{newProduct.category || 'Category'}</p>
                        <h4 className="font-serif text-lg leading-tight">{newProduct.name || 'Product Name'}</h4>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-2">
                      <span className="text-lg font-bold">₹{newProduct.sellingPrice || 0}</span>
                      {newProduct.mrp && newProduct.mrp > (newProduct.sellingPrice || 0) && (
                        <>
                          <span className="text-sm text-gray-400 line-through">₹{newProduct.mrp}</span>
                          <span className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full">
                            {Math.round((1 - (newProduct.sellingPrice || 0) / newProduct.mrp) * 100)}% OFF
                          </span>
                        </>
                      )}
                    </div>
                    <div className="pt-3 border-t grid grid-cols-2 gap-2 text-[10px] text-gray-500 uppercase font-medium">
                      <p>Fabric: <span className="text-black">{newProduct.fabric || '-'}</span></p>
                      <p>Neck: <span className="text-black">{newProduct.neckType || '-'}</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <h3 className="text-xl font-serif">Existing Inventory ({products.length})</h3>
              {products.map(p => (
                <div key={p.id} className="flex items-center justify-between p-4 border rounded-xl hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <img src={p.colors[0].images[0]} alt="" className="w-16 h-16 object-cover rounded-lg" />
                    <div>
                      <h4 className="font-bold">{p.name}</h4>
                      <p className="text-sm text-gray-500">{p.category} • {p.typeOfProduct} • ₹{p.sellingPrice}</p>
                      <p className="text-[10px] text-gray-400">Neck: {p.neckType} | Len: {p.length}</p>
                    </div>
                  </div>
                  <button onClick={() => deleteProduct(p.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg">
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-4 font-serif">Customer</th>
                  <th className="py-4 font-serif">Mobile</th>
                  <th className="py-4 font-serif">Address</th>
                  <th className="py-4 font-serif">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map(c => (
                  <tr key={c.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                          {c.name[0]}
                        </div>
                        <div>
                          <p className="font-bold">{c.name}</p>
                          <p className="text-xs text-gray-500">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-sm">{c.mobile}</td>
                    <td className="py-4 text-sm max-w-xs truncate">{c.address}</td>
                    <td className="py-4">
                      <button 
                        onClick={() => sendWhatsAppCoupon(c)}
                        className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full text-xs hover:bg-green-600 transition-colors"
                      >
                        <MessageCircle size={14} />
                        Personal Coupon
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'returns' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif">Return Requests (Evidence Verification)</h2>
            {orders.filter(o => o.returnRequest).length === 0 ? (
              <p className="text-gray-500">No pending return requests.</p>
            ) : (
              orders.filter(o => o.returnRequest).map(order => (
                <div key={order.id} className="p-6 border rounded-2xl space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-lg">Order #{order.id}</h4>
                      <p className="text-sm text-red-600 font-medium">Reason: {order.returnRequest?.reason}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm">Approve</button>
                      <button className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm">Reject</button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="aspect-video bg-black rounded-xl overflow-hidden relative group">
                      <video src={order.returnRequest?.unboxingVideo} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="text-white" size={40} />
                      </div>
                      <p className="absolute bottom-2 left-2 text-[10px] text-white bg-black/50 px-2 py-1 rounded">Unboxing Video</p>
                    </div>
                    {order.returnRequest?.productImages.map((img, i) => (
                      <div key={i} className="aspect-video bg-gray-100 rounded-xl overflow-hidden">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
