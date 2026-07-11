import re

with open('src/pages/AdminDashboard.tsx', 'r') as f:
    content = f.read()

# 1. Add state
content = content.replace(
    "const [expandedNoteId, setExpandedNoteId] = useState<number | null>(null);",
    "const [expandedNoteId, setExpandedNoteId] = useState<number | null>(null);\n  const [searchQuery, setSearchQuery] = useState('');"
)

# 2. Add filteredAppointments logic
logic = """
  const filteredAppointments = appointments.filter(app => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return app.patient.toLowerCase().includes(query) || app.date.toLowerCase().includes(query);
  });
"""
content = content.replace(
    "const handleStatusChange = async",
    logic + "\n  const handleStatusChange = async"
)

# 3. Update top header input to be bound
content = content.replace(
    '<input \n                type="text" \n                placeholder="Search patients, appointments..." \n                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all"\n              />',
    '<input \n                type="text" \n                placeholder="Search patients, appointments..." \n                value={searchQuery}\n                onChange={(e) => setSearchQuery(e.target.value)}\n                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] transition-all"\n              />'
)

# Remove hidden md:block from search bar wrapper so it's on mobile too
content = content.replace(
    '<div className="relative w-full max-w-md hidden md:block">',
    '<div className="relative w-full max-w-md ml-2 md:ml-0">'
)

# 4. Replace appointments with filteredAppointments in tables
content = content.replace('{appointments.map((app) => (', '{filteredAppointments.map((app) => (')
content = content.replace('{appointments.filter(app => app.status === \'Confirmed\').map((app) => (', '{filteredAppointments.filter(app => app.status === \'Confirmed\').map((app) => (')
content = content.replace('{appointments.filter(app => app.status === \'Pending\').map((app) => (', '{filteredAppointments.filter(app => app.status === \'Pending\').map((app) => (')

with open('src/pages/AdminDashboard.tsx', 'w') as f:
    f.write(content)
