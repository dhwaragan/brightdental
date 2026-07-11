import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Settings as SettingsIcon, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'bright') {
      setShowAdminLogin(false);
      setPassword('');
      setError(false);
      navigate('/admin');
    } else {
      setError(true);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled ? 'bg-slate-900 shadow-sm py-3' : 'bg-slate-900 py-5'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-12 h-12 flex items-center justify-center overflow-hidden rounded-full">
              <img src="https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783242661/Gemini_Generated_Image_wcgm7jwcgm7jwcgm_a9rx9t.png" alt="Logo" className="w-full h-full object-cover scale-[1.5]" />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight text-white uppercase">
              Bright <span className="text-[#0d9488]">Dental</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-slate-300 text-sm tracking-wide uppercase">
            <a href="/#home" className="hover:text-white transition-colors">Home</a>
            <a href="/#about" className="hover:text-white transition-colors">About</a>
            <a href="/#services" className="hover:text-white transition-colors">Services</a>
            <a href="/#testimonials" className="hover:text-white transition-colors">Reviews</a>
            <a href="/#location" className="hover:text-white transition-colors">Locate Us</a>
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 text-slate-300">
              <Phone className="w-4 h-4 text-[#0d9488]" />
              <span className="font-semibold text-sm tracking-wide">+91 8610718556</span>
            </div>
            <Link to="/book" className="bg-[#0d9488] hover:bg-white text-white hover:text-slate-900 px-6 py-2.5 font-bold transition-colors text-sm tracking-wider uppercase">
              Book Online
            </Link>
            <button 
              onClick={() => setShowAdminLogin(true)}
              className="text-slate-400 hover:text-white transition-colors p-2"
              title="Admin Login"
            >
              <SettingsIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setShowAdminLogin(true)}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <SettingsIcon className="w-5 h-5" />
            </button>
            <button 
              className="text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-white shadow-lg border-t border-slate-100 p-4 flex flex-col gap-4 md:hidden uppercase tracking-wider text-sm"
          >
            <a href="/#home" onClick={() => setMobileMenuOpen(false)} className="font-medium text-slate-700 p-2 hover:bg-slate-50">Home</a>
            <a href="/#about" onClick={() => setMobileMenuOpen(false)} className="font-medium text-slate-700 p-2 hover:bg-slate-50">About</a>
            <a href="/#services" onClick={() => setMobileMenuOpen(false)} className="font-medium text-slate-700 p-2 hover:bg-slate-50">Services</a>
            <a href="/#testimonials" onClick={() => setMobileMenuOpen(false)} className="font-medium text-slate-700 p-2 hover:bg-slate-50">Reviews</a>
            <a href="/#location" onClick={() => setMobileMenuOpen(false)} className="font-medium text-slate-700 p-2 hover:bg-slate-50">Locate Us</a>
            <Link to="/book" onClick={() => setMobileMenuOpen(false)} className="bg-slate-900 text-white w-full py-3 font-medium mt-2 hover:bg-[#0d9488] transition-colors text-center inline-block block">
              Book Appointment
            </Link>
          </motion.div>
        )}
      </header>

      {/* Admin Login Modal */}
      <AnimatePresence>
        {showAdminLogin && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setShowAdminLogin(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }} 
              className="bg-white rounded-2xl p-8 shadow-2xl relative z-10 w-full max-w-md border border-slate-100"
            >
              <button 
                onClick={() => setShowAdminLogin(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center mb-6">
                <Lock className="w-6 h-6 text-[#0d9488]" />
              </div>
              
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">Admin Access</h3>
              <p className="text-slate-500 font-light mb-6 text-sm">Please enter the admin password to access the dashboard.</p>
              
              <form onSubmit={handleAdminLogin}>
                <div className="mb-6">
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(false); }}
                    placeholder="Enter password" 
                    className={`w-full bg-slate-50 border ${error ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:ring-[#0d9488]/20 focus:border-[#0d9488]'} text-slate-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition-all`}
                    autoFocus
                  />
                  {error && <p className="text-red-500 text-xs mt-2 font-medium">Incorrect password. Please try again.</p>}
                </div>
                <button 
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-[#0d9488] text-white px-6 py-3 font-bold uppercase tracking-widest text-sm rounded-xl transition-colors shadow-lg shadow-slate-900/10"
                >
                  Access Dashboard
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
