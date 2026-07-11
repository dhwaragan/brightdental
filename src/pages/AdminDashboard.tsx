import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  Users, 
  Settings, 
  LogOut,
  Search,
  Bell,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp,
  DollarSign,
  Activity,
  ArrowLeft,
  Phone
} from 'lucide-react';

// Define the type for an appointment so we can keep an empty array typed
type Appointment = {
  id: number;
  patient: string;
  service: string;
  date: string;
  time: string;
  status: string;
  phone: string;
  notes?: string;
};

const mockAppointments: Appointment[] = [];

const mockStats = [
  { label: 'Total Appointments', value: '0', change: '0%', icon: CalendarCheck, color: 'text-blue-500', bg: 'bg-blue-50' },
  { label: 'New Patients', value: '0', change: '0%', icon: Users, color: 'text-green-500', bg: 'bg-green-50' },
  { label: 'Clinic Efficiency', value: '0%', change: '0%', icon: Activity, color: 'text-orange-500', bg: 'bg-orange-50' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stats, setStats] = useState(mockStats);
  const [expandedNoteId, setExpandedNoteId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await fetch('/api/admin/appointments');
        const data = await response.json();
        
        if (!Array.isArray(data)) {
          console.error("Expected array but got:", data);
          return;
        }
        
        const mappedData = data.map((app: any) => ({
          id: app.id,
          patient: app.patientName,
          service: app.service,
          date: new Date(app.date).toLocaleDateString(),
          time: app.time,
          status: app.status.charAt(0).toUpperCase() + app.status.slice(1),
          phone: app.patientPhone,
          notes: app.notes,
        }));
        setAppointments(mappedData);
        
        const confirmedCount = mappedData.filter((a: any) => a.status === 'Confirmed').length;
        const totalCount = mappedData.length;
        const efficiency = totalCount > 0 ? Math.round((confirmedCount / totalCount) * 100) : 0;
        
        setStats([
          { label: 'Total Appointments', value: mappedData.length.toString(), change: '+12%', icon: CalendarCheck, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'New Patients', value: new Set(mappedData.map((a: any) => a.patient)).size.toString(), change: '+5%', icon: Users, color: 'text-green-500', bg: 'bg-green-50' },
          { label: 'Clinic Efficiency', value: `${efficiency}%`, change: 'Based on confirmed', icon: Activity, color: 'text-orange-500', bg: 'bg-orange-50' },
        ]);
      } catch (error) {
        console.error("Failed to fetch appointments:", error);
      }
    };
    fetchAppointments();
  }, []);

  
  const filteredAppointments = appointments.filter(app => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return app.patient.toLowerCase().includes(query) || app.date.toLowerCase().includes(query);
  });

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      await fetch(`/api/admin/appointments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus.toLowerCase() })
      });
      setAppointments(appointments.map(app => 
        app.id === id ? { ...app, status: newStatus } : app
      ));
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };


  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 flex items-center justify-center overflow-hidden rounded-full">
              <img src="https://res.cloudinary.com/ogp0govc/image/upload/q_auto,f_auto,w_800/v1783242661/Gemini_Generated_Image_wcgm7jwcgm7jwcgm_a9rx9t.png" alt="Logo" className="w-full h-full object-cover scale-[1.5]" />
            </div>
            <span className="font-serif text-xl tracking-wide font-bold">
              Bright <span className="text-[#0d9488]">Admin</span>
            </span>
          </div>
          <nav className="space-y-2">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'dashboard' ? 'bg-[#0d9488] text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span className="font-medium tracking-wide">Dashboard</span>
            </button>
            <button 
              onClick={() => setActiveTab('appointments')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'appointments' ? 'bg-[#0d9488] text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <CalendarCheck className="w-5 h-5" />
              <span className="font-medium tracking-wide">Appointments</span>
            </button>
            <button 
              onClick={() => setActiveTab('patients')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'patients' ? 'bg-[#0d9488] text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <Users className="w-5 h-5" />
              <span className="font-medium tracking-wide">New Requests</span>
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'settings' ? 'bg-[#0d9488] text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium tracking-wide">Settings</span>
            </button>
          </nav>
        </div>
        <div className="mt-auto p-6">
          <Link to="/" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium tracking-wide">Back to Home</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <Link to="/" className="md:hidden p-2 text-slate-400 hover:bg-slate-50 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="relative w-full max-w-md ml-2 md:ml-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search patients, appointments..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:bg-slate-50 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#0d9488] rounded-full"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center text-slate-500 font-bold">
              A
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8 pb-24 md:pb-8">
          
          {/* Header Title */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 tracking-tight capitalize">
              {activeTab} Overview
            </h1>
            <p className="text-slate-500 mt-1 font-light">
              Welcome back to your clinic management dashboard.
            </p>
          </div>

          {/* Stats Cards */}
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center ${stat.bg}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
                    <div className="flex items-end gap-2">
                      <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                      <div className="text-green-500 text-xs font-bold mb-1 flex items-center">
                        <TrendingUp className="w-3 h-3 mr-0.5" />
                        {stat.change}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Appointments Table */}
          {activeTab === 'dashboard' && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Recent Appointments</h2>
                <button className="text-sm font-bold text-[#0d9488] hover:text-slate-900 uppercase tracking-wider transition-colors">
                  View All
                </button>
              </div>
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-widest">
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Patient</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Service</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Date & Time</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Contact</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Notes</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Status</th>
                      <th className="p-4 font-bold border-b border-slate-100 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppointments.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
                          <div className="font-bold text-slate-900">{app.patient}</div>
                        </td>
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
                          <div className="text-slate-600 font-medium">{app.service}</div>
                        </td>
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
                          <div className="flex items-center gap-1.5 text-slate-500">
                            <Clock className="w-4 h-4" />
                            <span className="font-medium">{app.date} at {app.time}</span>
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50 text-slate-500 font-medium whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {app.phone}
                            <a 
                              href={`https://wa.me/${app.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${app.patient}! 👋

Thank you for booking. Your dental appointment is confirmed! 🦷✨

📅 Date: ${app.date}
⏰ Time: ${app.time}
📍 Location: https://www.google.com/maps/place/Bright+Dental+Clinic/@13.1408393,80.1994082,19z/data=!4m6!3m5!1s0x3a52652102ade3f9:0x79e20ab7cbec030e!8m2!3d13.1408393!4d80.2000519!16s%2Fg%2F11tjb_43td?authuser=0&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D

If you need to reschedule or cancel, kindly let us know at least 24 hours in advance by replying to this message or calling +91 861 071 8556.

Thank you
Dr.Shoban D`)}`}
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-green-500 hover:text-green-600 transition-colors p-2.5 md:p-1.5 bg-green-50 rounded-full hover:bg-green-100"
                              title="Send WhatsApp Confirmation"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/></svg>
                            </a>
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50 text-slate-500 text-sm whitespace-nowrap">
                          <div 
                            className={`cursor-pointer hover:text-slate-900 transition-colors ${expandedNoteId === app.id ? 'whitespace-pre-wrap' : 'line-clamp-2 max-w-[200px]'}`}
                            onClick={() => setExpandedNoteId(expandedNoteId === app.id ? null : app.id)}
                            title={expandedNoteId === app.id ? "Click to collapse" : "Click to expand"}
                          >
                            {app.notes || '-'}
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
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
                        <td className="p-4 border-b border-slate-50 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2 ">
                            {app.status !== 'Confirmed' && (
                              <button 
                                onClick={() => handleStatusChange(app.id, 'Confirmed')}
                                className="p-2.5 md:p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                                title="Confirm Appointment"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                            )}
                            {app.status !== 'Cancelled' && (
                              <button 
                                onClick={() => handleStatusChange(app.id, 'Cancelled')}
                                className="p-2.5 md:p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                title="Cancel Appointment"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            )}
                            <button className="p-2.5 md:p-1.5 text-slate-400 hover:bg-slate-200 rounded-lg transition-colors">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Confirmed Appointments</h2>
              </div>
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-widest">
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Patient</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Service</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Date & Time</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Contact</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Notes</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Status</th>
                      <th className="p-4 font-bold border-b border-slate-100 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppointments.filter(app => app.status === 'Confirmed').map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
                          <div className="font-bold text-slate-900">{app.patient}</div>
                        </td>
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
                          <div className="text-slate-600 font-medium">{app.service}</div>
                        </td>
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
                          <div className="flex items-center gap-1.5 text-slate-500">
                            <Clock className="w-4 h-4" />
                            <span className="font-medium">{app.date} at {app.time}</span>
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50 text-slate-500 font-medium whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {app.phone}
                            <a 
                              href={`https://wa.me/${app.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${app.patient}! 👋

Thank you for booking. Your dental appointment is confirmed! 🦷✨

📅 Date: ${app.date}
⏰ Time: ${app.time}
📍 Location: https://www.google.com/maps/place/Bright+Dental+Clinic/@13.1408393,80.1994082,19z/data=!4m6!3m5!1s0x3a52652102ade3f9:0x79e20ab7cbec030e!8m2!3d13.1408393!4d80.2000519!16s%2Fg%2F11tjb_43td?authuser=0&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D

If you need to reschedule or cancel, kindly let us know at least 24 hours in advance by replying to this message or calling +91 861 071 8556.

Thank you
Dr.Shoban D`)}`}
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-green-500 hover:text-green-600 transition-colors p-2.5 md:p-1.5 bg-green-50 rounded-full hover:bg-green-100"
                              title="Send WhatsApp Confirmation"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/></svg>
                            </a>
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50 text-slate-500 text-sm whitespace-nowrap">
                          <div 
                            className={`cursor-pointer hover:text-slate-900 transition-colors ${expandedNoteId === app.id ? 'whitespace-pre-wrap' : 'line-clamp-2 max-w-[200px]'}`}
                            onClick={() => setExpandedNoteId(expandedNoteId === app.id ? null : app.id)}
                            title={expandedNoteId === app.id ? "Click to collapse" : "Click to expand"}
                          >
                            {app.notes || '-'}
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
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
                        <td className="p-4 border-b border-slate-50 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2 ">
                            {app.status !== 'Confirmed' && (
                              <button 
                                onClick={() => handleStatusChange(app.id, 'Confirmed')}
                                className="p-2.5 md:p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                                title="Confirm Appointment"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                            )}
                            {app.status !== 'Cancelled' && (
                              <button 
                                onClick={() => handleStatusChange(app.id, 'Cancelled')}
                                className="p-2.5 md:p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                title="Cancel Appointment"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            )}
                            <button className="p-2.5 md:p-1.5 text-slate-400 hover:bg-slate-200 rounded-lg transition-colors">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {appointments.filter(app => app.status === 'Confirmed').length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500">
                          No confirmed appointments found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          )}
          
          {activeTab === 'patients' && (

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">New Patient Requests</h2>
              </div>
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-widest">
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Patient</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Service</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Date & Time</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Contact</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Notes</th>
                      <th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap">Status</th>
                      <th className="p-4 font-bold border-b border-slate-100 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppointments.filter(app => app.status === 'Pending').map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
                          <div className="font-bold text-slate-900">{app.patient}</div>
                        </td>
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
                          <div className="text-slate-600 font-medium">{app.service}</div>
                        </td>
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
                          <div className="flex items-center gap-1.5 text-slate-500">
                            <Clock className="w-4 h-4" />
                            <span className="font-medium">{app.date} at {app.time}</span>
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50 text-slate-500 font-medium whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {app.phone}
                            <a 
                              href={`https://wa.me/${app.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${app.patient}! 👋

Thank you for booking. Your dental appointment is confirmed! 🦷✨

📅 Date: ${app.date}
⏰ Time: ${app.time}
📍 Location: https://www.google.com/maps/place/Bright+Dental+Clinic/@13.1408393,80.1994082,19z/data=!4m6!3m5!1s0x3a52652102ade3f9:0x79e20ab7cbec030e!8m2!3d13.1408393!4d80.2000519!16s%2Fg%2F11tjb_43td?authuser=0&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D

If you need to reschedule or cancel, kindly let us know at least 24 hours in advance by replying to this message or calling +91 861 071 8556.

Thank you
Dr.Shoban D`)}`}
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-green-500 hover:text-green-600 transition-colors p-2.5 md:p-1.5 bg-green-50 rounded-full hover:bg-green-100"
                              title="Send WhatsApp Confirmation"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/></svg>
                            </a>
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50 text-slate-500 text-sm whitespace-nowrap">
                          <div 
                            className={`cursor-pointer hover:text-slate-900 transition-colors ${expandedNoteId === app.id ? 'whitespace-pre-wrap' : 'line-clamp-2 max-w-[200px]'}`}
                            onClick={() => setExpandedNoteId(expandedNoteId === app.id ? null : app.id)}
                            title={expandedNoteId === app.id ? "Click to collapse" : "Click to expand"}
                          >
                            {app.notes || '-'}
                          </div>
                        </td>
                        <td className="p-4 border-b border-slate-50 whitespace-nowrap">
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
                        <td className="p-4 border-b border-slate-50 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2 ">
                            {app.status !== 'Confirmed' && (
                              <button 
                                onClick={() => handleStatusChange(app.id, 'Confirmed')}
                                className="p-2.5 md:p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                                title="Confirm Appointment"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                            )}
                            {app.status !== 'Cancelled' && (
                              <button 
                                onClick={() => handleStatusChange(app.id, 'Cancelled')}
                                className="p-2.5 md:p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                title="Cancel Appointment"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            )}
                            <button className="p-2.5 md:p-1.5 text-slate-400 hover:bg-slate-200 rounded-lg transition-colors">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {appointments.filter(app => app.status === 'Pending').length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500">
                          No new patient requests found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          )}

          
          {activeTab === 'settings' && (
            <div className="bg-white p-12 text-center rounded-2xl border border-slate-100 shadow-sm">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Clinic Settings</h3>
              <p className="text-slate-500 font-light">Configuration options coming soon.</p>
            </div>
          )}

        </div>
      
        {/* Mobile Bottom Nav */}
        <nav className="md:hidden bg-white border-t border-slate-200 flex justify-around p-2 pb-safe">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'dashboard' ? 'text-[#0d9488]' : 'text-slate-400'}`}
          >
            <LayoutDashboard className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium tracking-wide">Home</span>
          </button>
          <button 
            onClick={() => setActiveTab('appointments')}
            className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'appointments' ? 'text-[#0d9488]' : 'text-slate-400'}`}
          >
            <CalendarCheck className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium tracking-wide">Appts</span>
          </button>
          <button 
            onClick={() => setActiveTab('patients')}
            className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'patients' ? 'text-[#0d9488]' : 'text-slate-400'}`}
          >
            <Users className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium tracking-wide">Requests</span>
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'settings' ? 'text-[#0d9488]' : 'text-slate-400'}`}
          >
            <Settings className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium tracking-wide">Settings</span>
          </button>
        </nav>
      </main>
    </div>

  );
}
