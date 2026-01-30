import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import { Leaf } from 'lucide-react';

// A wrapper to handle showing/hiding Nav based on the page
// inside App.jsx
const Layout = ({ children }) => {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <>
      {!isDashboard && (
        <nav className={`fixed top-0 w-full z-[100] px-10 py-6 flex justify-between items-center transition-all duration-300 ${
          isAuthPage ? 'bg-transparent' : 'bg-white/95 backdrop-blur-md shadow-sm'
        }`}>
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-emerald-800 p-2 rounded-xl text-white shadow-lg">
              <Leaf size={22} fill="currentColor" />
            </div>
            <span className={`text-2xl font-black tracking-tighter uppercase ${
              isAuthPage ? 'text-white' : 'text-slate-900'
            }`}>
              EduPlus <span className="text-emerald-600 font-light lowercase italic tracking-normal">admin</span>
            </span>
          </Link>
          
          <div className="flex items-center gap-8">
            <Link to="/about" className={`text-sm font-bold ${isAuthPage ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-emerald-700'}`}>About</Link>
            <Link to="/contact" className={`text-sm font-bold ${isAuthPage ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-emerald-700'}`}>Contact</Link>
            <Link to="/login" className={`text-sm font-bold ${isAuthPage ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-emerald-700'}`}>Sign In</Link>
            <Link to="/register" className="px-7 py-3 bg-emerald-900 text-white rounded-2xl font-bold text-sm hover:bg-black transition-all shadow-xl shadow-emerald-900/20">
              Register NGO
            </Link>
          </div>
        </nav>
      )}
      <main>{children}</main>
    </>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;