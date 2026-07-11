import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-20 border-t-4 border-[#0d9488]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-12 h-12 flex items-center justify-center overflow-hidden rounded-full">
                <img src="https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783242661/Gemini_Generated_Image_wcgm7jwcgm7jwcgm_a9rx9t.png" alt="Logo" className="w-full h-full object-cover scale-[1.5]" />
              </div>
              <span className="text-xl font-serif font-bold tracking-tight text-white uppercase">
                Bright <span className="text-[#0d9488]">Dental</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8 text-sm">
              Providing premium dental care in a comfortable and relaxing environment. Your perfect smile is our priority.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 border border-slate-800 flex items-center justify-center hover:bg-[#0d9488] hover:border-[#0d9488] hover:text-white transition-all text-slate-400">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-slate-800 flex items-center justify-center hover:bg-[#0d9488] hover:border-[#0d9488] hover:text-white transition-all text-slate-400">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-slate-800 flex items-center justify-center hover:bg-[#0d9488] hover:border-[#0d9488] hover:text-white transition-all text-slate-400">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-serif font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm tracking-wide">
              <li><a href="/#home" className="hover:text-[#0d9488] transition-colors">Home</a></li>
              <li><a href="/#about" className="hover:text-[#0d9488] transition-colors">About Us</a></li>
              <li><a href="/#services" className="hover:text-[#0d9488] transition-colors">Services</a></li>
              <li><a href="/#testimonials" className="hover:text-[#0d9488] transition-colors">Patient Reviews</a></li>
              <li><a href="/#contact" className="hover:text-[#0d9488] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-serif font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-4 text-sm tracking-wide">
              <li><a href="#" className="hover:text-[#0d9488] transition-colors">General Dentistry</a></li>
              <li><a href="#" className="hover:text-[#0d9488] transition-colors">Cosmetic Dentistry</a></li>
              <li><a href="#" className="hover:text-[#0d9488] transition-colors">Orthodontics</a></li>
              <li><a href="#" className="hover:text-[#0d9488] transition-colors">Dental Implants</a></li>
              <li><a href="#" className="hover:text-[#0d9488] transition-colors">Teeth Whitening</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-serif font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0d9488] mt-1 flex-shrink-0" />
                <a 
                  href="https://www.google.com/maps/place/Bright+Dental+Clinic/@13.140897,80.1947379,16.36z/data=!4m10!1m2!2m1!1sBright+Dental+Clinic!3m6!1s0x3a52652102ade3f9:0x79e20ab7cbec030e!8m2!3d13.1408393!4d80.2000519!15sChRCcmlnaHQgRGVudGFsIENsaW5pY1oWIhRicmlnaHQgZGVudGFsIGNsaW5pY5IBDWRlbnRhbF9jbGluaWPgAQA!16s%2Fg%2F11tjb_43td?authuser=0&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#0d9488] transition-colors leading-relaxed"
                >
                  Bright Dental Clinic<br/>View on Maps
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#0d9488] flex-shrink-0" />
                <span className="tracking-wide">+91 8610718556</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#0d9488] flex-shrink-0" />
                <span>brightdent95@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-slate-900 text-center text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-wider uppercase">
          <p>© {new Date().getFullYear()} Bright Dental Clinic. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#0d9488] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#0d9488] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
