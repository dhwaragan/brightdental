import re

with open("src/pages/AdminDashboard.tsx", "r") as f:
    content = f.read()

pattern = r"encodeURIComponent\(`Hello \$\{app.patient\}! 👋Thank you for booking. Your dental appointment is confirmed! 🦷✨📅 Date: \$\{app.date\}⏰ Time: \$\{app.time\}📍 Location: https://www.google.com/maps/place/Bright\+Dental\+Clinic/@13.1408393,80.1994082,19z/data=!4m6!3m5!1s0x3a52652102ade3f9:0x79e20ab7cbec030e!8m2!3d13.1408393!4d80.2000519!16s%2Fg%2F11tjb_43td\?authuser=0&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3DIf you need to reschedule or cancel, kindly let us know at least 24 hours in advance by replying to this message or calling \+91 861 071 8556.Thank youDr.Shoban D`\)"

replacement = """encodeURIComponent(`Hello ${app.patient}! 👋\\n\\nThank you for booking. Your dental appointment is confirmed! 🦷✨\\n\\n📅 Date: ${app.date}\\n⏰ Time: ${app.time}\\n📍 Location: https://www.google.com/maps/place/Bright+Dental+Clinic/@13.1408393,80.1994082,19z/data=!4m6!3m5!1s0x3a52652102ade3f9:0x79e20ab7cbec030e!8m2!3d13.1408393!4d80.2000519!16s%2Fg%2F11tjb_43td?authuser=0&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D\\n\\nIf you need to reschedule or cancel, kindly let us know at least 24 hours in advance by replying to this message or calling +91 861 071 8556.\\n\\nThank you\\nDr.Shoban D`)"""

content = re.sub(pattern, replacement, content)

with open("src/pages/AdminDashboard.tsx", "w") as f:
    f.write(content)
