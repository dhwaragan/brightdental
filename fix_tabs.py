import re

with open("src/pages/AdminDashboard.tsx", "r") as f:
    content = f.read()

# Replace the condition `{(activeTab === 'dashboard' || activeTab === 'appointments') && (`
# with `{(activeTab === 'dashboard') && (` for the stats and the table.

content = content.replace("{(activeTab === 'dashboard' || activeTab === 'appointments') && (", "{activeTab === 'dashboard' && (")

with open("src/pages/AdminDashboard.tsx", "w") as f:
    f.write(content)
