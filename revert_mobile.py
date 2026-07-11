import re

with open('src/pages/AdminDashboard.tsx', 'r') as f:
    content = f.read()

# 1. Remove renderMobileList definition
# Find the start of renderMobileList and the end of it (just before "return (")
pattern1 = re.compile(r'  const renderMobileList = \(title: string, data: Appointment\[\]\) => \([\s\S]*?\);\n\n  return \(', re.MULTILINE)
content = pattern1.sub('  return (', content)

# 2. Change hidden md:block overflow-x-auto to overflow-x-auto
content = content.replace('<div className="hidden md:block overflow-x-auto">', '<div className="overflow-x-auto w-full">')

# 3. Remove calls to renderMobileList
content = re.sub(r'\s*\{renderMobileList\("[^"]+", [^}]+\}\}', '', content)

with open('src/pages/AdminDashboard.tsx', 'w') as f:
    f.write(content)
