import re

with open("src/pages/AdminDashboard.tsx", "r") as f:
    content = f.read()

# Add bottom navigation for mobile

bottom_nav = """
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
"""

content = re.sub(r'</main>\s*</div>\s*\);\s*\}', bottom_nav + '\n  );\n}', content)

# Adjust padding of main content to make room for bottom nav if needed
content = content.replace('<div className="flex-1 overflow-auto p-6 md:p-8">', '<div className="flex-1 overflow-auto p-4 md:p-8 pb-24 md:pb-8">')

with open("src/pages/AdminDashboard.tsx", "w") as f:
    f.write(content)
