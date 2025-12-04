
import os

file_path = 'd:\\Portfolio Website Design\\index.html'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

old_content = """                    <ul class="skill-list">
                        <li>Hugging Face AI Agents</li>
                        <li>AWS Cloud Practitioner</li>
                        <li>FreeCodeCamp Python</li>
                    </ul>"""

new_content = """                    <ul class="skill-list">
                        <li>AWS Cloud</li>
                        <li>Hugging Face AI Agents</li>
                        <li>Google Cloud Security</li>
                        <li>Oracle Cloud Fundamentals</li>
                        <li>FreeCodeCamp HTML & Python Bootcamp</li>
                    </ul>"""

if old_content in content:
    updated_content = content.replace(old_content, new_content)
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(updated_content)
    print("Successfully updated certifications.")
else:
    print("Could not find the target content.")
    # Print the section from the file to debug
    start_marker = '<h3 class="skill-title">Certifications</h3>'
    start_idx = content.find(start_marker)
    if start_idx != -1:
        print("Found section content:")
        print(content[start_idx:start_idx+300])
