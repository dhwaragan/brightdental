import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[#0d9488] font-bold text-xs tracking-[0.2em] uppercase mb-4">The Physical Sanctuary Coords</p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-slate-900 tracking-tight">
            Bright Dental Clinic
          </h2>
          <p className="text-slate-500 text-sm tracking-widest uppercase">Walk-in visits and consultations accepted.</p>
        </div>

        <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group">
          {/* We use an iframe to embed the Google Map in satellite mode */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1942.3662584102927!2d80.19896881958614!3d13.14083930000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52652102ade3f9%3A0x79e20ab7cbec030e!2sBright%20Dental%20Clinic!5e1!3m2!1sen!2sin!4v1714152541245!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 z-0"
          ></iframe>
          
          {/* Overlay Info Box */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="absolute top-8 left-8 bg-white/95 backdrop-blur-md p-8 rounded-xl shadow-xl w-[400px] max-w-[calc(100%-4rem)] z-10 border border-slate-200"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0d9488] mb-4">Visit Our Clinic</p>
            <h3 className="text-3xl font-serif font-bold text-slate-900 mb-8 leading-tight">Bright Dental Clinic</h3>

            <div className="space-y-6 mb-8">
              <div className="flex gap-4 items-start">
                <MapPin className="w-5 h-5 text-[#0d9488] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  Landmark- Near Surapet Main Rd,<br/>
                  Mukambika Nagar, Lakshmipuram,<br/>
                  Kadirvedu, Chennai, Tamil Nadu 600099
                </p>
              </div>

              <div className="flex gap-4 items-start">
                <Clock className="w-5 h-5 text-[#0d9488] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-slate-900 mb-1">Clinic Visiting Hours</p>
                  <p className="text-sm text-slate-600">All days<br/><span className="font-medium text-[#0d9488]">09:00 AM to 09:00 PM</span></p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <Phone className="w-5 h-5 text-[#0d9488] flex-shrink-0" />
                <p className="text-sm text-slate-700 font-medium">+91 8610718556</p>
              </div>
            </div>

            <a 
              href="https://www.google.com/maps/place/Bright+Dental+Clinic/@13.1408393,80.1985905,17z/data=!3m1!4b1!4m6!3m5!1s0x3a52652102ade3f9:0x79e20ab7cbec030e!8m2!3d13.1408393!4d80.2000519!16s%2Fg%2F11tjb_43td?authuser=0&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#0d9488] hover:bg-teal-700 text-white px-6 py-4 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-3 transition-colors rounded-lg shadow-md shadow-teal-500/20"
            >
              <Navigation className="w-4 h-4 fill-current" /> Get Google Map Coordinates
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
