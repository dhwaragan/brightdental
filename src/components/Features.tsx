import { motion } from 'motion/react';
import { Shield, Clock, Smile, Activity } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Advanced Technology',
    description: 'We use the latest dental equipment to ensure precise and painless treatments.',
    color: 'bg-slate-50 text-[#0d9488] border border-[#0d9488]/20'
  },
  {
    icon: Smile,
    title: 'Comfort First',
    description: 'Our relaxing environment and gentle approach makes dental visits stress-free.',
    color: 'bg-slate-50 text-[#0d9488] border border-[#0d9488]/20'
  },
  {
    icon: Activity,
    title: 'Comprehensive Care',
    description: 'From regular checkups to complex surgeries, all your needs under one roof.',
    color: 'bg-slate-50 text-[#0d9488] border border-[#0d9488]/20'
  },
  {
    icon: Clock,
    title: 'Flexible Hours',
    description: 'We offer evening and weekend appointments to fit your busy schedule.',
    color: 'bg-slate-50 text-[#0d9488] border border-[#0d9488]/20'
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-4 uppercase tracking-tight">Why Choose <span className="italic text-[#0d9488] font-light lowercase">Bright Dental?</span></h2>
          <p className="text-slate-600 font-light text-lg">We combine decades of experience with modern technology to provide you the best dental care possible.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 bg-white hover:shadow-2xl hover:-translate-y-1 transition-all border border-slate-100 group cursor-pointer"
            >
              <div className={`w-14 h-14 ${feature.color} flex items-center justify-center mb-8 group-hover:bg-[#0d9488] group-hover:text-white transition-colors duration-500`}>
                <feature.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
