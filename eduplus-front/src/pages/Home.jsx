import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, BarChart3, Users } from 'lucide-react';

const slides = [
  {
    title: "Workshop Management,",
    highlight: "Automated.",
    desc: "The professional administrative engine for modern NGOs. Transition from manual logs to high-precision tracking.",
    bg: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Community Impact,",
    highlight: "Visualized.",
    desc: "Harness real-time attendance data and demographic insights to drive your liberal and ecological missions forward.",
    bg: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop"
  }
];

const Home = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 font-sans overflow-hidden">
      {/* Navigation - Forced to Top */}
      <nav className="fixed top-0 w-full z-[100] px-10 py-6 flex justify-between items-center bg-white/95 backdrop-blur-md shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-800 p-2 rounded-xl text-white shadow-lg shadow-emerald-200">
            <Leaf size={22} fill="currentColor" />
          </div>
          <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase">
            EduPlus <span className="text-emerald-600 font-light lowercase italic tracking-normal">admin</span>
          </span>
        </div>
        <div className="flex items-center gap-8">
          <Link to="/login" className="text-sm font-bold text-slate-600 hover:text-emerald-700 transition-colors">Sign In</Link>
          <Link to="/register" className="px-7 py-3 bg-emerald-900 text-white rounded-2xl font-bold text-sm hover:bg-black transition-all shadow-xl shadow-emerald-100">
            Register NGO
          </Link>
        </div>
      </nav>

      {/* Main Slider Container */}
      <div className="relative h-screen w-full flex items-center">
        <AnimatePresence mode="wait">
          <motion.div 
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* 1. Background Image */}
            <img 
              src={slides[current].bg} 
              className="absolute inset-0 w-full h-full object-cover" 
              alt="NGO Dashboard Context" 
            />
            
            {/* 2. Gradient Overlay (Ensures text visibility) */}
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950 via-slate-900/70 to-transparent" />
            
            {/* 3. Text Content - High Z-Index */}
            <div className="relative z-20 max-w-7xl mx-auto px-10 h-full flex flex-col justify-center">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="max-w-3xl space-y-8"
              >
                <div className="flex gap-4">
                  <Badge icon={<ShieldCheck size={14}/>} text="Enterprise Security" />
                  <Badge icon={<BarChart3 size={14}/>} text="Automated Analytics" />
                </div>

                <h1 className="text-7xl md:text-8xl font-black text-white leading-[1.05] tracking-tighter">
                  {slides[current].title} <br />
                  <span className="text-emerald-400 drop-shadow-sm">{slides[current].highlight}</span>
                </h1>

                <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-medium max-w-2xl">
                  {slides[current].desc}
                </p>

                <div className="pt-10">
                  <Link to="/register" className="group px-12 py-6 bg-white text-slate-900 rounded-[2rem] font-black text-xl flex items-center gap-4 w-fit hover:bg-emerald-50 transition-all shadow-2xl">
                    Deploy Platform <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Progress Indicator */}
        <div className="absolute bottom-12 left-10 z-30 flex items-center gap-4 text-white/50 font-bold text-xs tracking-widest uppercase">
          <span>0{current + 1}</span>
          <div className="w-24 h-[2px] bg-white/20 relative">
            <motion.div 
              key={current}
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 6, ease: "linear" }}
              className="absolute h-full bg-emerald-500"
            />
          </div>
          <span>0{slides.length}</span>
        </div>
      </div>
    </div>
  );
};

const Badge = ({ icon, text }) => (
  <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-white text-[10px] font-black uppercase tracking-widest">
    {icon} {text}
  </div>
);

export default Home;