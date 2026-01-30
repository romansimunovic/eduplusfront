import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  BarChart3, 
  Settings, 
  LogOut, 
  Plus, 
  Search,
  Bell
} from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex min-h-screen bg-[#F8FAF9] font-sans">
      {/* 1. Institutional Sidebar */}
      <aside className="w-72 bg-slate-950 text-white flex flex-col sticky top-0 h-screen z-50">
        <div className="p-8 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 p-2 rounded-lg">
              <BarChart3 size={20} />
            </div>
            <span className="font-black tracking-tighter text-xl uppercase">EduPlus</span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          <NavItem 
            icon={<LayoutDashboard size={20}/>} 
            label="Overview" 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')} 
          />
          <NavItem 
            icon={<Calendar size={20}/>} 
            label="Workshops" 
            active={activeTab === 'workshops'} 
            onClick={() => setActiveTab('workshops')} 
          />
          <NavItem 
            icon={<Users size={20}/>} 
            label="Attendees" 
            active={activeTab === 'attendees'} 
            onClick={() => setActiveTab('attendees')} 
          />
          <NavItem 
            icon={<BarChart3 size={20}/>} 
            label="Impact Reports" 
            active={activeTab === 'reports'} 
            onClick={() => setActiveTab('reports')} 
          />
        </nav>

        <div className="p-4 border-t border-white/5 space-y-2">
          <NavItem icon={<Settings size={20}/>} label="Settings" />
          <button className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all font-bold text-sm">
            <LogOut size={20} /> Sign Out
          </button>
        </div>
      </aside>

      {/* 2. Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-slate-100 px-10 py-6 flex justify-between items-center sticky top-0 z-40">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight capitalize">{activeTab}</h1>
            <p className="text-slate-500 text-sm font-medium">Institutional Dashboard / {activeTab}</p>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500/20 w-64"
              />
            </div>
            <button className="p-2 text-slate-400 hover:text-emerald-600 transition-colors relative">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2" />
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-black text-slate-900 leading-none">Admin User</p>
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-1">Super Admin</p>
              </div>
              <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden">
                <img src="https://ui-avatars.com/api/?name=Admin+User&background=10b981&color=fff" alt="avatar" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content Grid */}
        <div className="p-10 max-w-7xl mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard label="Total Impact" value="12,402" trend="+12%" />
            <StatCard label="Active Workshops" value="24" trend="Live" color="text-emerald-600" />
            <StatCard label="Citizen Engagement" value="89%" trend="+3%" />
          </div>

          <section className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-black text-slate-900">Recent Workshop Deployments</h2>
              <button className="flex items-center gap-2 px-6 py-3 bg-emerald-900 text-white rounded-xl font-bold text-sm hover:bg-black transition-all shadow-lg shadow-emerald-100">
                <Plus size={18} /> Deploy New Track
              </button>
            </div>
            
            {/* Table Mockup */}
            <div className="w-full border-t border-slate-50 pt-4">
               <div className="text-slate-400 text-center py-20 font-medium italic">
                 Initialize workshop data to populate this terminal.
               </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold text-sm transition-all ${
      active 
        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/40' 
        : 'text-slate-400 hover:text-white hover:bg-white/5'
    }`}
  >
    {icon} {label}
  </button>
);

const StatCard = ({ label, value, trend, color = "text-slate-900" }) => (
  <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
    <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">{label}</p>
    <div className="flex items-end justify-between">
      <h3 className={`text-4xl font-black ${color} tracking-tighter`}>{value}</h3>
      <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black">{trend}</span>
    </div>
  </div>
);

export default Dashboard;