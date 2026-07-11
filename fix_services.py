with open('src/components/Services.tsx', 'r') as f:
    content = f.read()

content = content.replace("  return (\n\n  return (", "  return (")

with open('src/components/Services.tsx', 'w') as f:
    f.write(content)
