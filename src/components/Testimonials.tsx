import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Dharini Pillai',
    role: 'Patient',
    content: "Five stars but would have given more if it was an option for Dr.Shoban, I had two badly decayed teeth that needed urgent attention. The doctor performed the surgery instantly and with such a steady hand that I felt completely at ease. The recovery has been great thanks to the smooth procedure. Truly a professional who knows his craft."
  },
  {
    name: 'Priya Deenadayalan',
    role: 'Patient',
    content: "Highly recommended. I wanted to take a moment to express my heartfelt gratitude for the exceptional dental care I received from you. You took time to explain everything clearly, addressed all my concerns, and made me feel comfortable throughout the treatment. Your commitment to patient care is truly impressive. Your clinic's warm and welcoming atmosphere added to the positive experience. Thank you again for your excellent service. I'm grateful 😊"
  },
  {
    name: 'Deepan',
    role: 'Patient',
    content: "I visted Dr. Shoban for wisdom tooth pain, and he treated me with exceptional care and warmth, like a friend. His expertise and patient-first approach made the experience both comforting and effective."
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white text-slate-900 relative overflow-hidden border-t border-slate-100">
      {/* Abstract Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-slate-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0d9488]/10 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-slate-900 uppercase tracking-tight">Loved By <span className="italic text-[#0d9488] font-light lowercase">Our Patients</span></h2>
          <p className="text-slate-500 text-lg font-light">Don't just take our word for it. Here's what our patients have to say about their experience.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 p-10 border border-slate-100 relative group hover:border-[#0d9488]/30 transition-colors"
            >
              <Quote className="w-10 h-10 text-[#0d9488]/20 mb-6 absolute top-6 right-6 group-hover:text-[#0d9488]/40 transition-colors" />
              <div className="flex items-center gap-1 mb-6 text-[#0d9488]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-slate-600 mb-8 leading-relaxed italic">"{testimonial.content}"</p>
              
              <div className="flex items-center gap-4 border-t border-slate-200 pt-6">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm tracking-wide uppercase">{testimonial.name}</h4>
                  <p className="text-[#0d9488] text-xs font-bold uppercase tracking-widest">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
