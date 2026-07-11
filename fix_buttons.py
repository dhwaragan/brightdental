import re

with open("src/pages/AdminDashboard.tsx", "r") as f:
    content = f.read()

content = content.replace('opacity-0 group-hover:opacity-100 transition-opacity', '')
# Ensure touch targets are larger on mobile: change p-1.5 to p-2.5 md:p-1.5
content = content.replace('p-1.5 bg-green-50', 'p-2.5 md:p-1.5 bg-green-50')
content = content.replace('p-1.5 bg-red-50', 'p-2.5 md:p-1.5 bg-red-50')
content = content.replace('p-1.5 text-slate-400', 'p-2.5 md:p-1.5 text-slate-400')

with open("src/pages/AdminDashboard.tsx", "w") as f:
    f.write(content)
