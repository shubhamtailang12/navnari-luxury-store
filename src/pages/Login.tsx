
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Login: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const { setCurrentUser, customers } = useAppContext();
  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth - find existing user or use admin
    const user = customers[0];
    setCurrentUser(user);
    alert(`${isLogin ? 'Login' : 'Signup'} successful!`);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-20 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-10 md:p-16 rounded-3xl shadow-xl max-w-lg w-full"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl font-serif mb-4">{isLogin ? 'Welcome Back' : 'Join Navnari'}</h1>
          <p className="text-gray-500">Experience luxury ethnic wear like never before.</p>
        </div>

        {/* Social Login */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {['Google', 'Facebook', 'Instagram'].map(social => (
            <button key={social} className="flex flex-col items-center justify-center p-4 border rounded-2xl hover:bg-gray-50 transition-colors">
              <span className="text-[10px] uppercase tracking-widest font-bold">{social}</span>
            </button>
          ))}
        </div>

        <div className="relative mb-10">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t"></div></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-4 text-gray-400 tracking-[0.3em]">Or continue with</span></div>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="email" required className="w-full p-4 pl-12 border rounded-xl focus:border-primary outline-none" placeholder="name@example.com" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type={showPassword ? 'text' : 'password'} 
                required 
                className="w-full p-4 pl-12 border rounded-xl focus:border-primary outline-none" 
                placeholder="••••••••" 
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button className="w-full bg-black text-white py-4 rounded-full flex items-center justify-center gap-2 hover:bg-primary transition-all duration-300 shadow-xl font-bold uppercase tracking-widest text-xs">
            {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
          </button>
        </form>

        <p className="text-center mt-10 text-sm text-gray-500">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <button onClick={() => setIsLogin(!isLogin)} className="text-primary font-bold hover:underline">
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
