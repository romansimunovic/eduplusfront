import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#FDFDFD] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-10 grid lg:grid-cols-2 gap-20">
        
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
          <div>
            <span className="text-emerald-600 font-black uppercase tracking-[0.3em] text-xs">Support Terminal</span>
            <h1 className="text-6xl font-black text-slate-900 tracking-tighter mt-4 leading-tight">We’re here to help <br/>your <span className="text-emerald-600">Impact.</span></h1>
            <p className="text-xl text-slate-500 mt-6 leading-relaxed font-medium">Need help with automation or democracy-scaling tools? Our institutional support team is standing by.</p>
          </div>

          <div className="space-y-6">
            <ContactInfo icon={<MapPin/>} title="Global Headquarters" detail="Osijek, Croatia - Tech Hub" />
            <ContactInfo icon={<MessageSquare/>} title="Response Time" detail="Within 24 Institutional Hours" />
            <ContactInfo icon={<ShieldCheck/>} title="Data Privacy" detail="GDPR & Civic Rights Compliant" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/60"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
                <Input label="Name" placeholder="Alex Reed" />
                <Input label="Organization" placeholder="Green Future NGO" />
            </div>
            <Input label="Subject" placeholder="Inquiry about API Integration" />
            <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message</label>
                <textarea rows="4" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all placeholder:text-slate-300 font-medium" placeholder="How can we assist your mission?"></textarea>
            </div>
            <button className="w-full py-5 bg-emerald-900 text-white rounded-2xl font-black text-lg hover:bg-black transition-all shadow-xl shadow-emerald-100 flex items-center justify-center gap-3">
                Send Transmission <Send size={20} />
            </button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};

const ContactInfo = ({ icon, title, detail }) => (
    <div className="flex gap-5 items-center">
        <div className="bg-emerald-50 text-emerald-700 p-4 rounded-2xl">{icon}</div>
        <div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</p>
            <p className="text-lg font-bold text-slate-800">{detail}</p>
        </div>
    </div>
);

const Input = ({ label, ...props }) => (
    <div className="space-y-1.5 text-left">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
      <input {...props} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all placeholder:text-slate-300 font-medium" />
    </div>
);

export default Contact;