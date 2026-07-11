import re

with open('src/pages/AdminDashboard.tsx', 'r') as f:
    content = f.read()

# 1. Add Phone to lucide-react imports
if 'Phone,' not in content:
    content = content.replace('ArrowLeft\n} from \'lucide-react\';', 'ArrowLeft,\n  Phone\n} from \'lucide-react\';')

# 2. Add Mobile List Component inside the file, just before `return (` of the main component
mobile_list_component = """
  const renderMobileList = (title: string, data: Appointment[]) => (
    <div className="md:hidden">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      </div>
      <div className="flex flex-col divide-y divide-slate-100">
        {data.map((app) => (
          <div key={app.id} className="p-4 flex flex-col gap-3 bg-white">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-bold text-slate-900">{app.patient}</div>
                <div className="text-sm text-slate-500 font-medium mt-0.5">{app.service}</div>
              </div>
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
            </div>
            
            <div className="flex flex-col gap-2 mt-1 text-sm font-medium text-slate-600">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>{app.date} at {app.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{app.phone}</span>
              </div>
            </div>
            
            {app.notes && (
              <div className="text-sm text-slate-500 bg-slate-50 p-3 rounded-lg mt-1 italic">
                "{app.notes}"
              </div>
            )}
            
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-50">
              <a 
                href={`https://wa.me/${app.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${app.patient}! 👋\\n\\nThank you for booking. Your dental appointment is confirmed! 🦷✨\\n\\n📅 Date: ${app.date}\\n⏰ Time: ${app.time}\\n📍 Location: https://www.google.com/maps/place/Bright+Dental+Clinic/@13.1408393,80.1994082,19z/data=!4m6!3m5!1s0x3a52652102ade3f9:0x79e20ab7cbec030e!8m2!3d13.1408393!4d80.2000519!16s%2Fg%2F11tjb_43td?authuser=0&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D\\n\\nIf you need to reschedule or cancel, kindly let us know at least 24 hours in advance by replying to this message or calling +91 861 071 8556.\\n\\nThank you\\nDr.Shoban D`)}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 flex justify-center items-center gap-2 text-green-600 bg-green-50 hover:bg-green-100 transition-colors py-2.5 rounded-lg text-sm font-bold"
              >
                <Phone className="w-4 h-4" /> Message
              </a>
              
              {app.status !== 'Confirmed' && (
                <button 
                  onClick={() => handleStatusChange(app.id, 'Confirmed')}
                  className="flex-1 flex justify-center items-center gap-2 bg-[#0d9488] hover:bg-teal-700 text-white transition-colors py-2.5 rounded-lg text-sm font-bold"
                >
                  <CheckCircle2 className="w-4 h-4" /> Confirm
                </button>
              )}
              
              {app.status !== 'Cancelled' && (
                <button 
                  onClick={() => handleStatusChange(app.id, 'Cancelled')}
                  className="flex-1 flex justify-center items-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 transition-colors py-2.5 rounded-lg text-sm font-bold"
                >
                  <XCircle className="w-4 h-4" /> Cancel
                </button>
              )}
            </div>
          </div>
        ))}
        {data.length === 0 && (
          <div className="p-8 text-center text-slate-500 text-sm">
            No {title.lower()} found.
          </div>
        )}
      </div>
    </div>
  );

  return (
"""

content = content.replace("  return (\n    <div className=\"min-h-screen", mobile_list_component + "    <div className=\"min-h-screen")

# 3. Add mobile versions after desktop tables
# First, change overflow-x-auto to hidden md:block overflow-x-auto
content = content.replace('<div className="overflow-x-auto">', '<div className="hidden md:block overflow-x-auto">')

# Add the renderMobileList calls right after the closing </div> of the table wrapper
# We will do this carefully using regex.

# We have 3 tables.
# 1st table: Recent Appointments (data = appointments)
recent_pattern = re.compile(r'(<h2 className="text-lg font-bold text-slate-900">Recent Appointments</h2>.*?<div className="hidden md:block overflow-x-auto">.*?</table>\s*</div>)', re.DOTALL)
recent_replacement = r'\1\n              {renderMobileList("Recent Appointments", appointments)}'
content = recent_pattern.sub(recent_replacement, content)

# 2nd table: Confirmed Appointments (data = appointments.filter(app => app.status === 'Confirmed'))
confirmed_pattern = re.compile(r'(<h2 className="text-lg font-bold text-slate-900">Confirmed Appointments</h2>.*?<div className="hidden md:block overflow-x-auto">.*?</table>\s*</div>)', re.DOTALL)
confirmed_replacement = r'\1\n              {renderMobileList("Confirmed Appointments", appointments.filter(app => app.status === "Confirmed"))}'
content = confirmed_pattern.sub(confirmed_replacement, content)

# 3rd table: New Patient Requests (data = appointments.filter(app => app.status === 'Pending'))
requests_pattern = re.compile(r'(<h2 className="text-lg font-bold text-slate-900">New Patient Requests</h2>.*?<div className="hidden md:block overflow-x-auto">.*?</table>\s*</div>)', re.DOTALL)
requests_replacement = r'\1\n              {renderMobileList("New Patient Requests", appointments.filter(app => app.status === "Pending"))}'
content = requests_pattern.sub(requests_replacement, content)


with open('src/pages/AdminDashboard.tsx', 'w') as f:
    f.write(content)
