import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Mail, Lock, ShieldCheck, ArrowRight, Loader2, Globe } from 'lucide-react';
import { register } from '../services/authService';

const Register = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(formData);
      navigate('/login');
    } catch (err) {
      setError("Institutional deployment failed. Check network or credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans selection:bg-emerald-100 pt-[88px] lg:pt-0">
     {/* Left: The Powerhouse Branding */}
<div className="hidden lg:flex w-5/12 bg-slate-950 p-16 pt-40 flex-col justify-between relative overflow-hidden sticky top-0 h-screen">
  {/* 1. Background Elements stay the same */}
  <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-emerald-500 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-80 h-80 bg-blue-500 rounded-full blur-[120px]" />
  </div>

  <div className="relative z-10">
    {/* REMOVE THE LOGO DIV THAT WAS HERE */}
    
    <motion.div 
      initial={{ opacity: 0, x: -20 }} 
      animate={{ opacity: 1, x: 0 }} 
      className="space-y-6"
    >
      <h2 className="text-6xl font-black text-white leading-tight tracking-tighter">
        Institutional <br />
        <span className="text-emerald-400">Excellence.</span>
      </h2>
      <p className="text-slate-400 text-xl leading-relaxed max-w-md">
        Deploy the leading administrative engine for democratic NGOs and educational initiatives. 
      </p>
    </motion.div>
  </div>

</div>

      {/* Right: The Clean Admin Form */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-8 md:p-24 bg-[#F8FAF9]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full"
        >
          <div className="mb-12">
            <h3 className="text-4xl font-black text-slate-900 tracking-tight">Register Organization</h3>
            <p className="text-slate-500 mt-3 font-medium text-lg">Initialize your administrative dashboard.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-bold uppercase tracking-widest">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
               <CustomInput 
                 label="First Name" 
                 placeholder="Jane" 
                 value={formData.firstName}
                 onChange={(e) => setFormData({...formData, firstName: e.target.value})} 
               />
               <CustomInput 
                 label="Last Name" 
                 placeholder="Doe" 
                 value={formData.lastName}
                 onChange={(e) => setFormData({...formData, lastName: e.target.value})} 
               />
            </div>
            <CustomInput 
              label="Institutional Email" 
              type="email" 
              placeholder="admin@ngo-global.org" 
              icon={<Mail size={18}/>} 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
            />
            <CustomInput 
              label="Access Password" 
              type="password" 
              placeholder="••••••••" 
              icon={<Lock size={18}/>} 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
            />
            
            <button 
                disabled={loading} 
                className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-emerald-800 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3 group active:scale-95 disabled:opacity-70"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>Deploy Account <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></>}
            </button>
          </form>

          <div className="mt-10 pt-10 border-t border-slate-200">
            <p className="text-center text-slate-500 font-bold">
              Already initialized? <Link to="/login" className="text-emerald-600 hover:text-emerald-700 underline underline-offset-4 transition-colors">Sign In</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const ValueItem = ({ icon, title, desc }) => (
    <div className="flex gap-4 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/5">
        <div className="mt-1">{icon}</div>
        <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">{title}</h4>
            <p className="text-slate-500 text-sm leading-snug">{desc}</p>
        </div>
    </div>
);

const CustomInput = ({ label, icon, ...props }) => (
  <div className="space-y-1.5">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">{label}</label>
    <div className="relative">
      {icon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
      <input 
        required
        {...props}
        className={`w-full ${icon ? 'pl-11' : 'pl-5'} pr-5 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all placeholder:text-slate-300 font-medium text-slate-800`}
      />
    </div>
  </div>
);

export default Register;