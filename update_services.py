import re

with open('src/components/Services.tsx', 'r') as f:
    content = f.read()

# 1. Update imports
content = content.replace("import { ArrowRight } from 'lucide-react';", "import { useState } from 'react';\nimport { ArrowRight, X } from 'lucide-react';")

# 2. Add details to services
details_map = {
    'Consultation & Check-ups': "['Comprehensive oral examination', 'Digital X-rays if required', 'Oral cancer screening', 'Personalized treatment planning', 'Preventive care advice']",
    'Braces & Aligners': "['Traditional metal braces', 'Ceramic/clear braces', 'Clear aligners (Invisalign)', 'Orthodontic retainers', 'Bite correction']",
    'Dental Implants': "['Single tooth replacement', 'Multiple teeth replacement', 'Implant-supported dentures', 'Bone grafting if needed', '3D guided implant surgery']",
    'Scaling & Polishing': "['Removal of plaque and tartar', 'Deep cleaning (root planing)', 'Stain removal and polishing', 'Fluoride treatment', 'Oral hygiene instructions']",
    'Dental Fillings': "['Tooth-colored composite fillings', 'Replacement of old silver fillings', 'Treatment for cavities', 'Minimally invasive techniques', 'Durable and aesthetic results']",
    'Root Canal (RCT)': "['Painless single-visit RCT', 'Treatment of infected pulp', 'Post and core build-up', 'Relief from severe toothache', 'Preservation of natural tooth']",
    'Tooth Extractions': "['Simple extractions', 'Surgical extractions', 'Painless procedure under local anesthesia', 'Post-extraction care instructions', 'Socket preservation']",
    'Wisdom Tooth Removal': "['Extraction of impacted wisdom teeth', 'Management of pericoronitis', 'Minimal discomfort procedure', 'Surgical expertise', 'Quick recovery protocols']",
    'Crown & Bridge': "['Porcelain-fused-to-metal crowns', 'All-ceramic/zirconia crowns', 'Fixed dental bridges', 'Protection for weakened teeth', 'Restoration of chewing function']",
    "Children's Dentistry": "['Preventive treatments (sealants, fluoride)', 'Cavity management', 'Habit breaking appliances', 'Child-friendly environment', 'Dietary counseling for oral health']",
    'Gum Treatment': "['Treatment of gingivitis and periodontitis', 'Flap surgery for severe cases', 'Gum contouring/grafting', 'Management of bleeding gums', 'Splinting of mobile teeth']",
    'Ulcer & Sensitivity': "['Diagnosis of oral lesions', 'Topical medication for ulcers', 'Desensitizing treatments', 'Laser therapy for sensitivity', 'Identification of underlying causes']"
}

# we need to inject details into the services array
for title, details in details_map.items():
    pattern = re.compile(rf"(title:\s*['\"]{re.escape(title)}['\"],\s*description:\s*['\"].*?['\"],\s*image:\s*['\"].*?['\"],)", re.DOTALL)
    content = pattern.sub(rf"\g<1>\n    details: {details},", content)

# 3. Add state and modal to component
component_code = """export default function Services() {
  const [selectedService, setSelectedService] = useState<any>(null);

  return (
"""
content = content.replace("export default function Services() {", component_code)

# Add onClick to card
content = content.replace('className="group flex flex-col bg-slate-800 overflow-hidden rounded-xl shadow-lg border border-slate-700 hover:border-teal-500/50 transition-colors"', 'className="group flex flex-col bg-slate-800 overflow-hidden rounded-xl shadow-lg border border-slate-700 hover:border-teal-500/50 transition-colors cursor-pointer"\n              onClick={() => setSelectedService(service)}')

# Replace the closing of the section to include the modal
modal_code = """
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
"""
content = content.replace("    </section>", modal_code)

with open('src/components/Services.tsx', 'w') as f:
    f.write(content)
