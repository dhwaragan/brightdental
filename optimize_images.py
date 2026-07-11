import os
import re

def optimize_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # Replace https://res.cloudinary.com/XXXX/image/upload/vYYYY/ZZZZ with
    # https://res.cloudinary.com/XXXX/image/upload/q_auto,f_auto,w_800/vYYYY/ZZZZ
    # but only if not already optimized
    
    # We find: /image/upload/(?!q_auto)
    pattern = r'(https://res\.cloudinary\.com/[a-zA-Z0-9_-]+/image/upload/)(?!q_auto)(v[0-9]+/[a-zA-Z0-9_.-]+)'
    new_content = re.sub(pattern, r'\1q_auto,f_auto,w_800/\2', content)

    if content != new_content:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Optimized {filepath}")

for root, _, files in os.walk("src"):
    for file in files:
        if file.endswith((".tsx", ".ts")):
            optimize_file(os.path.join(root, file))
