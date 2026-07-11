import { motion } from 'motion/react';
import { Calendar as CalendarIcon, Clock, User, Phone, Mail, CheckCircle, ArrowRight } from 'lucide-react';
import React, { useState } from 'react';

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    notes: ''
  });

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!formData.service || !formData.date || !formData.time) {
      alert("Please select a service, date, and time first.");
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          patientName: `${formData.firstName} ${formData.lastName}`,
          patientEmail: formData.email,
          patientPhone: formData.phone,
          date: formData.date,
          time: formData.time,
          service: formData.service,
          notes: formData.notes
        })
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert("There was an error booking your appointment. Please try again.");
      }
    } catch (error) {
      console.error("Failed to book appointment:", error);
      alert("Network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="pt-32 pb-20 md:pt-40 md:pb-32 min-h-screen bg-[#fafafa] flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full text-center border border-slate-100"
        >
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4 tracking-tight">Appointment Confirmed</h2>
          <p className="text-slate-600 mb-8 font-light">
            Thank you for booking with us. We have sent the confirmation details to your email.<br /><br />
            <strong className="font-bold text-slate-900">(We have sent the details to your whatsapp number check it)</strong>
          </p>
          <a 
            href="/"
            className="inline-block bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 text-sm font-bold uppercase tracking-widest transition-colors w-full"
          >
            Return to Home
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 md:pt-40 md:pb-32 min-h-screen bg-[#fafafa]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-8 bg-[#0d9488]"></div>
            <span className="text-[#0d9488] font-bold text-xs tracking-[0.2em] uppercase">Schedule A Visit</span>
            <div className="h-[1px] w-8 bg-[#0d9488]"></div>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 tracking-tight">
            Book Your Appointment
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
        >
          <div className="flex flex-col md:flex-row">
            {/* Left side info */}
            <div className="bg-slate-900 text-white p-10 md:w-1/3 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-serif font-bold mb-6">Contact Info</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4 text-slate-300">
                    <Phone className="w-5 h-5 text-[#0d9488] mt-1 shrink-0" />
                    <div>
                      <div className="font-bold text-white mb-1">Phone</div>
                      <div>+91 8610718556</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 text-slate-300">
                    <Mail className="w-5 h-5 text-[#0d9488] mt-1 shrink-0" />
                    <div>
                      <div className="font-bold text-white mb-1">Email</div>
                      <div>brightdent95@gmail.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 text-slate-300">
                    <Clock className="w-5 h-5 text-[#0d9488] mt-1 shrink-0" />
                    <div>
                      <div className="font-bold text-white mb-1">Hours</div>
                      <div>All days: 9am - 9pm</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-12 pt-8 border-t border-slate-800">
                <div className="text-sm text-slate-400 font-light">
                  Need immediate assistance? Call our emergency line available 24/7.
                </div>
              </div>
            </div>

            {/* Right side form */}
            <div className="p-10 md:w-2/3">
              <form onSubmit={handleSubmit}>
                
                {step === 1 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-100 pb-4">1. Select Service & Time</h3>
                    
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Treatment Type</label>
                      <select required className="w-full bg-slate-50 border border-slate-200 text-slate-900 p-4 rounded-xl focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] outline-none transition-all" value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})}>
                        <option value="">Select a service</option>
                        <option value="Braces & Aligners">Braces & Aligners</option>
                        <option value="Dental Implants">Dental Implants</option>
                        <option value="Consultation & Check-ups">Consultation & Check-ups</option>
                        <option value="Scaling & Polishing">Scaling & Polishing</option>
                        <option value="Dental Fillings">Dental Fillings</option>
                        <option value="Root Canal (RCT)">Root Canal (RCT)</option>
                        <option value="Tooth Extractions">Tooth Extractions</option>
                        <option value="Wisdom Tooth Removal">Wisdom Tooth Removal</option>
                        <option value="Crown & Bridge">Crown & Bridge</option>
                        <option value="Children's Dentistry">Children's Dentistry</option>
                        <option value="Gum Treatment">Gum Treatment</option>
                        <option value="Ulcer & Sensitivity">Ulcer & Sensitivity</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Preferred Date</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <CalendarIcon className="h-5 w-5 text-slate-400" />
                          </div>
                          <input required type="date" className="w-full bg-slate-50 border border-slate-200 text-slate-900 p-4 pl-12 rounded-xl focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] outline-none transition-all" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Preferred Time</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Clock className="h-5 w-5 text-slate-400" />
                          </div>
                          <select required className="w-full bg-slate-50 border border-slate-200 text-slate-900 p-4 pl-12 rounded-xl focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] outline-none transition-all" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})}>
                            <option value="">Select time</option>
                            <option value="morning">Morning (9am - 1pm)</option>
                            <option value="afternoon">Afternoon (1pm - 5pm)</option>
                            <option value="evening">Evening (5pm - 9pm)</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6">
                      <button 
                        onClick={handleNext}
                        className="w-full bg-slate-900 hover:bg-[#0d9488] text-white px-8 py-4 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-3 transition-colors rounded-xl"
                      >
                        Continue to Details
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-4">
                      <h3 className="text-xl font-bold text-slate-900">2. Patient Details</h3>
                      <button 
                        type="button" 
                        onClick={() => setStep(1)}
                        className="text-sm font-bold text-slate-500 hover:text-slate-900 uppercase tracking-wider"
                      >
                        Back
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-slate-400" />
                          </div>
                          <input required type="text" placeholder="John" className="w-full bg-slate-50 border border-slate-200 text-slate-900 p-4 pl-12 rounded-xl focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] outline-none transition-all" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                        <input required type="text" placeholder="Doe" className="w-full bg-slate-50 border border-slate-200 text-slate-900 p-4 rounded-xl focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] outline-none transition-all" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-slate-400" />
                          </div>
                          <input required type="email" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-200 text-slate-900 p-4 pl-12 rounded-xl focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] outline-none transition-all" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Phone className="h-5 w-5 text-slate-400" />
                          </div>
                          <input required type="tel" placeholder="(555) 123-4567" className="w-full bg-slate-50 border border-slate-200 text-slate-900 p-4 pl-12 rounded-xl focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] outline-none transition-all" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Special Requests / Notes</label>
                      <textarea rows={3} placeholder="Any specific concerns?" className="w-full bg-slate-50 border border-slate-200 text-slate-900 p-4 rounded-xl focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] outline-none transition-all" value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})}></textarea>
                    </div>

                    <div className="pt-6">
                      <button 
                        type="submit"
                        className="w-full bg-[#0d9488] hover:bg-teal-700 text-white px-8 py-4 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-3 transition-colors rounded-xl shadow-lg shadow-teal-500/20 disabled:opacity-50"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Booking..." : "Confirm Booking"}
                      </button>
                    </div>
                  </motion.div>
                )}

              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
