import React, { useState } from 'react';
import { login } from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, Leaf, ArrowRight, Loader2 } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError('System authentication failed. Verify institutional credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAF9] px-6">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[10%] left-[5%] w-96 h-96 bg-emerald-400 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-10">
          <div className="inline-flex bg-emerald-900 p-3 rounded-2xl text-white mb-6 shadow-xl shadow-emerald-100">
            <Leaf size={28} fill="currentColor" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">EduPlus <span className="text-emerald-600 font-light lowercase italic tracking-normal">admin</span></h2>
          <p className="text-slate-500 mt-2 font-medium">Access your administrative terminal</p>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-bold uppercase tracking-wider">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <CustomInput 
              label="Institutional Email" 
              type="email" 
              icon={<Mail size={18}/>} 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="admin@ngo.org"
            />
            <CustomInput 
              label="Access Password" 
              type="password" 
              icon={<Lock size={18}/>} 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="••••••••"
            />

            <button
              disabled={loading}
              type="submit"
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-emerald-800 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3 active:scale-95 group"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>Sign In <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-50 text-center">
            <p className="text-slate-500 font-bold text-sm">
              New organization? <Link to="/register" className="text-emerald-600 hover:underline underline-offset-4">Initialize Platform</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Reusable Input for consistency
const CustomInput = ({ label, icon, ...props }) => (
    <div className="space-y-1.5 text-left">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
        <input 
          required
          {...props}
          className={`w-full ${icon ? 'pl-11' : 'pl-5'} pr-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all placeholder:text-slate-300 font-medium text-slate-800`}
        />
      </div>
    </div>
);

export default Login;