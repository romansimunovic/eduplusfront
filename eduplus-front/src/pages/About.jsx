import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Users2, Database } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-[#F8FAF9] pt-40 pb-20 px-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <span className="text-emerald-600 font-black uppercase tracking-[0.3em] text-xs">Our Purpose</span>
            <h1 className="text-7xl font-black text-slate-900 tracking-tighter mt-6 mb-8 leading-[0.95]">
              Administrative <br/><span className="text-emerald-600">Integrity.</span>
            </h1>
            <p className="text-xl text-slate-500 font-medium leading-relaxed">
              EduPlus provides the digital infrastructure for modern civil society. We automate the boring stuff—attendance, workshop tracking, and reporting—so NGOs can focus on their actual mission.
            </p>
          </motion.div>
          <div className="relative">
            <div className="aspect-square bg-slate-200 rounded-[4rem] overflow-hidden rotate-3 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80" className="object-cover h-full w-full grayscale hover:grayscale-0 transition-all duration-700" alt="Team Meeting" />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-emerald-900 text-white p-10 rounded-[3rem] shadow-2xl hidden md:block">
               <p className="text-4xl font-black italic">100%</p>
               <p className="text-xs uppercase font-bold tracking-widest opacity-60">Transparency Focus</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <StatBox icon={<Zap/>} label="Efficiency" title="Automated Logs" />
          <StatBox icon={<Shield/>} label="Trust" title="Secure Data" />
          <StatBox icon={<Users2/>} label="Community" title="Diverse Reach" />
          <StatBox icon={<Database/>} label="Insight" title="Live Analytics" />
        </div>
      </div>
    </div>
  );
};

const StatBox = ({ icon, label, title }) => (
  <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
    <div className="text-emerald-600 mb-4">{icon}</div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
    <p className="text-lg font-bold text-slate-800">{title}</p>
  </div>
);

export default About;