import re

with open('src/pages/AdminDashboard.tsx', 'r') as f:
    content = f.read()

# Replace the Clinic Efficiency stat logic
new_efficiency_logic = """        const confirmedCount = mappedData.filter((a: any) => a.status === 'Confirmed').length;
        const totalCount = mappedData.length;
        const efficiency = totalCount > 0 ? Math.round((confirmedCount / totalCount) * 100) : 0;
        
        setStats([
          { label: 'Total Appointments', value: mappedData.length.toString(), change: '+12%', icon: CalendarCheck, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'New Patients', value: new Set(mappedData.map((a: any) => a.patient)).size.toString(), change: '+5%', icon: Users, color: 'text-green-500', bg: 'bg-green-50' },
          { label: 'Clinic Efficiency', value: `${efficiency}%`, change: 'Based on confirmed', icon: Activity, color: 'text-orange-500', bg: 'bg-orange-50' },
        ]);"""

content = re.sub(
    r"setStats\(\[\s*\{\s*label:\s*'Total Appointments'.*?\}\s*\]\);",
    new_efficiency_logic,
    content,
    flags=re.DOTALL
)

with open('src/pages/AdminDashboard.tsx', 'w') as f:
    f.write(content)
