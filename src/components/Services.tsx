import { motion } from 'motion/react';
import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

const services = [
  {
    title: 'Consultation & Check-ups',
    description: 'Comprehensive dental examinations and regular check-ups to maintain your oral health.',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    details: ['Comprehensive oral examination', 'Digital X-rays if required', 'Oral cancer screening', 'Personalized treatment planning', 'Preventive care advice'],
  },
  {
    title: 'Braces & Aligners',
    description: 'Traditional braces and invisible aligners to straighten your teeth and correct bite issues.',
    image: 'https://res.cloudinary.com/domuelr1f/image/upload/q_auto,f_auto,w_800/v1783246306/image_16_dtbziy.jpg',
    details: ['Traditional metal braces', 'Ceramic/clear braces', 'Clear aligners (Invisalign)', 'Orthodontic retainers', 'Bite correction'],
  },
  {
    title: 'Dental Implants',
    description: 'Permanent, natural-looking artificial tooth roots and crowns to restore your full smile.',
    image: 'https://res.cloudinary.com/domuelr1f/image/upload/q_auto,f_auto,w_800/v1783246304/image_5_fnidhs.jpg',
    details: ['Single tooth replacement', 'Multiple teeth replacement', 'Implant-supported dentures', 'Bone grafting if needed', '3D guided implant surgery'],
  },
  {
    title: 'Scaling & Polishing',
    description: 'Professional deep cleaning to remove plaque, tartar, and stains for a brighter, healthier smile.',
    image: 'https://res.cloudinary.com/domuelr1f/image/upload/q_auto,f_auto,w_800/v1783246304/image_2_zzkpbn.jpg',
    details: ['Removal of plaque and tartar', 'Deep cleaning (root planing)', 'Stain removal and polishing', 'Fluoride treatment', 'Oral hygiene instructions'],
  },
  {
    title: 'Dental Fillings',
    description: 'Aesthetic tooth-colored restorations that seamlessly repair cavities and damaged teeth.',
    image: 'https://res.cloudinary.com/domuelr1f/image/upload/q_auto,f_auto,w_800/v1783246305/image_11_jutztm.jpg',
    details: ['Tooth-colored composite fillings', 'Replacement of old silver fillings', 'Treatment for cavities', 'Minimally invasive techniques', 'Durable and aesthetic results'],
  },
  {
    title: 'Root Canal (RCT)',
    description: 'Advanced endodontic therapy to save infected teeth and relieve severe dental pain.',
    image: 'https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783264652/WhatsApp_Image_2026-07-05_at_8.39.31_PM_blwapn.jpg',
    details: ['Painless single-visit RCT', 'Treatment of infected pulp', 'Post and core build-up', 'Relief from severe toothache', 'Preservation of natural tooth'],
  },
  {
    title: 'Tooth Extractions',
    description: 'Safe and painless removal of severely decayed or damaged teeth under local anesthesia.',
    image: 'https://res.cloudinary.com/domuelr1f/image/upload/q_auto,f_auto,w_800/v1783246305/image_7_ld7fdd.jpg',
    details: ['Simple extractions', 'Surgical extractions', 'Painless procedure under local anesthesia', 'Post-extraction care instructions', 'Socket preservation'],
  },
  {
    title: 'Wisdom Tooth Removal',
    description: 'Expert surgical extraction of impacted or problematic wisdom teeth with minimal discomfort.',
    image: 'https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783517343/WhatsApp_Image_2026-07-05_at_8.39.31_PM_1_rio6k7.jpg',
    details: ['Extraction of impacted wisdom teeth', 'Management of pericoronitis', 'Minimal discomfort procedure', 'Surgical expertise', 'Quick recovery protocols'],
  },
  {
    title: 'Crown & Bridge',
    description: 'Custom-made prosthetic restorations to cover damaged teeth or replace missing ones.',
    image: 'https://res.cloudinary.com/domuelr1f/image/upload/q_auto,f_auto,w_800/v1783246305/image_10_kkbihr.jpg',
    details: ['Porcelain-fused-to-metal crowns', 'All-ceramic/zirconia crowns', 'Fixed dental bridges', 'Protection for weakened teeth', 'Restoration of chewing function'],
  },
  {
    title: "Children's Dentistry",
    description: 'Gentle and friendly pediatric dental care to protect your child\'s developing teeth.',
    image: 'https://res.cloudinary.com/domuelr1f/image/upload/q_auto,f_auto,w_800/v1783246304/image_1_sfxuye.jpg',
    details: ['Preventive treatments (sealants, fluoride)', 'Cavity management', 'Habit breaking appliances', 'Child-friendly environment', 'Dietary counseling for oral health'],
  },
  {
    title: 'Gum Treatment',
    description: 'Comprehensive periodontal therapy to treat and prevent gum disease and recession.',
    image: 'https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783266005/gum-treatments_uyw2aq.jpg',
    details: ['Treatment of gingivitis and periodontitis', 'Flap surgery for severe cases', 'Gum contouring/grafting', 'Management of bleeding gums', 'Splinting of mobile teeth'],
  },
  {
    title: 'Ulcer & Sensitivity',
    description: 'Targeted treatments for painful oral sores and chronic tooth sensitivity to hot and cold.',
    image: 'https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783266278/sore-and-swollen-gums-close-up_w1u9hl.jpg',
    details: ['Diagnosis of oral lesions', 'Topical medication for ulcers', 'Desensitizing treatments', 'Laser therapy for sensitivity', 'Identification of underlying causes'],
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<any>(null);

  return (
    <section id="services" className="py-24 bg-slate-900 text-slate-50 border-t-4 border-[#0d9488]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 uppercase tracking-tight">Our Premium <span className="text-[#0d9488] italic font-light lowercase">Services</span></h2>
            <p className="text-slate-400 text-lg font-light">We offer a wide range of dental services using the most advanced technologies in the field to give you the perfect smile.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              className="group flex flex-col bg-slate-800 overflow-hidden rounded-xl shadow-lg border border-slate-700 hover:border-teal-500/50 transition-colors cursor-pointer"
              onClick={() => setSelectedService(service)}
            >
              <div className="h-56 overflow-hidden relative bg-slate-900/50 flex items-center justify-center p-2">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-serif font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-grow">{service.description}</p>
                <button className="inline-flex items-center gap-2 text-xs font-bold text-[#0d9488] uppercase tracking-widest group-hover:text-teal-400 transition-colors mt-auto">
                  Learn more <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm" onClick={() => setSelectedService(null)}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 bg-slate-100 flex items-center justify-center p-6">
              <img 
                src={selectedService.image} 
                alt={selectedService.title}
                className="w-full h-full object-contain"
              />
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 bg-white/80 hover:bg-white text-slate-900 p-2 rounded-full transition-colors backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-8">
              <h3 className="text-3xl font-serif font-bold text-slate-900 mb-2">{selectedService.title}</h3>
              <p className="text-slate-600 text-lg mb-6">{selectedService.description}</p>
              
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-sm mb-4">Detailed Information</h4>
                <ul className="space-y-3">
                  {selectedService.details?.map((detail: string, i: number) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0d9488] shrink-0" />
                      <span className="text-slate-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-8 flex justify-end">
                <button 
                  onClick={() => setSelectedService(null)}
                  className="px-6 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>

  );
}
