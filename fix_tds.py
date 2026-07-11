import re

with open('src/pages/AdminDashboard.tsx', 'r') as f:
    content = f.read()

# Add whitespace-nowrap to td
content = content.replace('<td className="p-4 border-b border-slate-50">', '<td className="p-4 border-b border-slate-50 whitespace-nowrap">')
content = content.replace('<td className="p-4 border-b border-slate-50 text-slate-500 font-medium">', '<td className="p-4 border-b border-slate-50 text-slate-500 font-medium whitespace-nowrap">')
content = content.replace('<td className="p-4 border-b border-slate-50 text-slate-500 text-sm">', '<td className="p-4 border-b border-slate-50 text-slate-500 text-sm whitespace-nowrap">')
content = content.replace('<td className="p-4 border-b border-slate-50 text-right">', '<td className="p-4 border-b border-slate-50 text-right whitespace-nowrap">')

with open('src/pages/AdminDashboard.tsx', 'w') as f:
    f.write(content)
