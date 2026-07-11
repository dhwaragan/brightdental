import re

with open("src/pages/AdminDashboard.tsx", "r") as f:
    content = f.read()

# Add whitespace-nowrap to th and some td
content = content.replace('th className="p-4 font-bold border-b border-slate-100"', 'th className="p-4 font-bold border-b border-slate-100 whitespace-nowrap"')

with open("src/pages/AdminDashboard.tsx", "w") as f:
    f.write(content)
