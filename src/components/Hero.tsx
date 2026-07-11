import { motion } from 'motion/react';
import { Calendar, ArrowRight, Star, Clock, Phone, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden relative min-h-screen flex items-center bg-white">
      {/* Premium Animated Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div 
          animate={{ x: ["0%", "-80%"] }}
          transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          className="absolute inset-0 w-[500%] h-full flex will-change-transform"
        >
          <div className="w-1/5 h-full">
            <img 
              src="https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783271515/Gemini_Generated_Image_l25is7l25is7l25i_saroxs.png" 
              alt="Dental Background 1"
              className="w-full h-full object-cover opacity-100"
            />
          </div>
          <div className="w-1/5 h-full">
            <img 
              src="https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783271640/WhatsApp_Image_2026-07-02_at_6.45.55_PM_m6fj5y.jpg" 
              alt="Dental Background 2"
              className="w-full h-full object-cover opacity-100"
            />
          </div>
          <div className="w-1/5 h-full">
            <img 
              src="https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783271584/Gemini_Generated_Image_cdovxkcdovxkcdov_gf79iv.png" 
              alt="Dental Background 3"
              className="w-full h-full object-cover opacity-100"
            />
          </div>
          <div className="w-1/5 h-full">
            <img 
              src="https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783271514/Gemini_Generated_Image_dl5t19dl5t19dl5t_lwk4pt.png" 
              alt="Dental Background 4"
              className="w-full h-full object-cover opacity-100"
            />
          </div>
          <div className="w-1/5 h-full">
            <img 
              src="https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783271515/Gemini_Generated_Image_l25is7l25is7l25i_saroxs.png" 
              alt="Dental Background 1"
              className="w-full h-full object-cover opacity-100"
            />
          </div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
      </div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] w-12 bg-[#0d9488]"></div>
              <span className="text-[#0d9488] font-bold text-xs tracking-[0.2em] uppercase">Premium Dental Care</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-serif font-bold text-slate-900 leading-[1.05] mb-6 tracking-tight uppercase">
              BRIGHT DENTAL CLINIC
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-light max-w-xl">
              Experience world-class dentistry with state-of-the-art technology and a gentle touch. Your journey to a healthier, brighter smile starts here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <Link to="/book" className="bg-[#0d9488] hover:bg-slate-900 text-white px-8 py-4 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 group shadow-xl shadow-teal-500/20">
                Book Appointment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="/#services" className="bg-white/80 backdrop-blur-sm hover:bg-white text-slate-900 border border-slate-200 px-8 py-4 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 shadow-sm">
                Our Services
              </a>
              <a href="https://www.instagram.com/bright_dental_clinic_22/?hl=en" target="_blank" rel="noopener noreferrer" className="bg-white/80 backdrop-blur-sm hover:bg-white text-pink-600 border border-slate-200 px-6 py-4 flex items-center justify-center transition-all duration-300 shadow-sm hover:text-pink-700 hover:scale-105" title="Follow us on Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>

            <div className="flex items-center gap-8">
              <div className="text-left">
                <div className="flex items-center gap-1 text-[#0d9488] mb-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">200+ Happy Patients</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
