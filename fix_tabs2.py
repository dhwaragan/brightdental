import re

with open("src/pages/AdminDashboard.tsx", "r") as f:
    content = f.read()

# Replace the text of the nav buttons
content = content.replace("<span className=\"font-medium tracking-wide\">Patients</span>", "<span className=\"font-medium tracking-wide\">New Requests</span>")


table_template = """
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">{title}</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-widest">
                      <th className="p-4 font-bold border-b border-slate-100">Patient</th>
                      <th className="p-4 font-bold border-b border-slate-100">Service</th>
                      <th className="p-4 font-bold border-b border-slate-100">Date & Time</th>
                      <th className="p-4 font-bold border-b border-slate-100">Contact</th>
                      <th className="p-4 font-bold border-b border-slate-100">Notes</th>
                      <th className="p-4 font-bold border-b border-slate-100">Status</th>
                      <th className="p-4 font-bold border-b border-slate-100 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments{filter}.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="p-4 border-b border-slate-50">
                          <div className="font-bold text-slate-900">{app.patient}</div>
                        </td>
                        <td className="p-4 border-b border-slate-50">
                          <div className="text-slate-600 font-medium">{app.service}</div>
                        </td>
                        <td className="p-4 border-b border-slate-50">
                          <div className="flex items-center gap-1.5 text-slate-500">
                            <Clock className="w-4 h-4" />
                            <span className="font-medium">{app.date} at {app.time}</span>
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50 text-slate-500 font-medium">
                          <div className="flex items-center gap-2">
                            {app.phone}
                            <a 
                              href={`https://wa.me/${app.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${app.patient}! 👋\\n\\nThank you for booking. Your dental appointment is confirmed! 🦷✨\\n\\n📅 Date: ${app.date}\\n⏰ Time: ${app.time}\\n📍 Location: https://www.google.com/maps/place/Bright+Dental+Clinic/@13.1408393,80.1994082,19z/data=!4m6!3m5!1s0x3a52652102ade3f9:0x79e20ab7cbec030e!8m2!3d13.1408393!4d80.2000519!16s%2Fg%2F11tjb_43td?authuser=0&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D\\n\\nIf you need to reschedule or cancel, kindly let us know at least 24 hours in advance by replying to this message or calling +91 861 071 8556.\\n\\nThank you\\nDr.Shoban D`)}`}
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-green-500 hover:text-green-600 transition-colors p-1.5 bg-green-50 rounded-full hover:bg-green-100"
                              title="Send WhatsApp Confirmation"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/></svg>
                            </a>
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50 text-slate-500 text-sm">
                          <div 
                            className={`cursor-pointer hover:text-slate-900 transition-colors ${expandedNoteId === app.id ? 'whitespace-pre-wrap' : 'line-clamp-2 max-w-[200px]'}`}
                            onClick={() => setExpandedNoteId(expandedNoteId === app.id ? null : app.id)}
                            title={expandedNoteId === app.id ? "Click to collapse" : "Click to expand"}
                          >
                            {app.notes || '-'}
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                            app.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                            app.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {app.status === 'Confirmed' && <CheckCircle2 className="w-3 h-3" />}
                            {app.status === 'Pending' && <Clock className="w-3 h-3" />}
                            {app.status === 'Cancelled' && <XCircle className="w-3 h-3" />}
                            {app.status}
                          </span>
                        </td>
                        <td className="p-4 border-b border-slate-50 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {app.status !== 'Confirmed' && (
                              <button 
                                onClick={() => handleStatusChange(app.id, 'Confirmed')}
                                className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                                title="Confirm Appointment"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                            )}
                            {app.status !== 'Cancelled' && (
                              <button 
                                onClick={() => handleStatusChange(app.id, 'Cancelled')}
                                className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                title="Cancel Appointment"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            )}
                            <button className="p-1.5 text-slate-400 hover:bg-slate-200 rounded-lg transition-colors">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {appointments{filter}.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500">
                          No {title.lower()} found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
"""

appointments_table = table_template.replace("{filter}", ".filter(app => app.status === 'Confirmed')").replace("{title}", "Confirmed Appointments").replace("{title.lower()}", "confirmed appointments")
patients_table = table_template.replace("{filter}", ".filter(app => app.status === 'Pending')").replace("{title}", "New Patient Requests").replace("{title.lower()}", "new patient requests")

# Replace the patients tab entirely
# It looks like:
#          {activeTab === 'patients' && (
#             <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
# ...
#          )}

patients_regex = re.compile(r"\{\s*activeTab === 'patients' && \(\s*<div className=\"bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden\">.*?</div>\s*\)\s*\}", re.DOTALL)

replacement = f"""{{activeTab === 'appointments' && (
{appointments_table}
          )}}
          
          {{activeTab === 'patients' && (
{patients_table}
          )}}
"""

content = patients_regex.sub(replacement, content)

with open("src/pages/AdminDashboard.tsx", "w") as f:
    f.write(content)

