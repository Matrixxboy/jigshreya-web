import os

OUT_DIRS = [
    os.path.join(os.path.dirname(__file__), "assets"),
    os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "assets"))
]

for d in OUT_DIRS:
    os.makedirs(d, exist_ok=True)

def save_svg(content, filename):
    for d in OUT_DIRS:
        path = os.path.join(d, filename)
        with open(path, "w", encoding="utf-8") as f:
            f.write(content.strip())
    print(f"Generated {filename}")

# 1. Ganesha SVG
ganesha_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <path d="M50 15 C52 15 54 17 54 20 C54 23 52 25 50 25 C48 25 46 23 46 20 C46 17 48 15 50 15 Z" fill="#F3D5B5" />
  <path d="M50 18 Q50 35 60 40 Q65 42 68 38 Q70 35 68 32 Q65 30 63 33" stroke="#F3D5B5" stroke-width="2.2" stroke-linecap="round" fill="none" />
  <path d="M50 28 Q42 32 38 42 Q35 50 38 58 Q42 66 50 68 Q56 70 60 66 Q64 62 62 56 Q59 48 50 48" stroke="#F3D5B5" stroke-width="2.2" stroke-linecap="round" fill="none" />
  <path d="M50 48 Q50 78 44 82 Q38 85 34 80 Q32 76 34 72" stroke="#F3D5B5" stroke-width="2.5" stroke-linecap="round" fill="none" />
  <circle cx="58" cy="42" r="1.5" fill="#F3D5B5" />
  <path d="M50 24 L50 28 M48 26 L52 26" stroke="#F3D5B5" stroke-width="1.2" />
  <path d="M38 36 Q32 32 28 35 Q25 38 27 42 Q30 45 35 44" stroke="#F3D5B5" stroke-width="1.8" stroke-linecap="round" fill="none" />
</svg>"""

# 2. Kalash SVG
kalash_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <!-- Coconut -->
  <path d="M50 20 C42 20 40 32 40 38 L60 38 C60 32 58 20 50 20 Z" fill="#A86232" stroke="#F3D5B5" stroke-width="1.5" />
  <!-- Mango leaves -->
  <path d="M36 38 C28 30 32 22 42 26 C38 32 38 36 36 38 Z" fill="#3D7B48" stroke="#F3D5B5" stroke-width="1" />
  <path d="M64 38 C72 30 68 22 58 26 C62 32 62 36 64 38 Z" fill="#3D7B48" stroke="#F3D5B5" stroke-width="1" />
  <!-- Pot Neck & Lip -->
  <ellipse cx="50" cy="42" rx="18" ry="4" fill="#D49B42" stroke="#F3D5B5" stroke-width="1.5" />
  <!-- Pot Body -->
  <path d="M34 44 Q24 55 28 72 Q32 84 50 84 Q68 84 72 72 Q76 55 66 44 Z" fill="#E6A845" stroke="#F3D5B5" stroke-width="2" />
  <!-- Sacred Swastika / Thread on pot -->
  <path d="M50 54 L50 72 M41 63 L59 63 M41 57 L41 63 M59 63 L59 69 M50 54 L56 54 M44 72 L50 72" stroke="#8C182B" stroke-width="2" stroke-linecap="round" />
  <circle cx="45.5" cy="58.5" r="1.2" fill="#8C182B" />
  <circle cx="54.5" cy="58.5" r="1.2" fill="#8C182B" />
  <circle cx="45.5" cy="67.5" r="1.2" fill="#8C182B" />
  <circle cx="54.5" cy="67.5" r="1.2" fill="#8C182B" />
</svg>"""

# 3. Haldi Turmeric Bowl SVG
haldi_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <!-- Golden Turmeric Mound -->
  <path d="M30 52 Q50 32 70 52 Z" fill="#FFB703" stroke="#FB8500" stroke-width="1.5" />
  <!-- Marigold Petal on Top -->
  <circle cx="50" cy="38" r="7" fill="#E85D04" />
  <circle cx="50" cy="38" r="4" fill="#FFBA08" />
  <!-- Brass Bowl Base -->
  <path d="M22 52 Q20 74 50 75 Q80 74 78 52 Z" fill="#DDA15E" stroke="#BC6C25" stroke-width="2" />
  <!-- Bowl Rim -->
  <ellipse cx="50" cy="52" rx="29" ry="6" fill="#BC6C25" stroke="#DDA15E" stroke-width="2" />
  <!-- Base Stand -->
  <path d="M38 75 L36 82 L64 82 L62 75 Z" fill="#99582A" />
</svg>"""

# 4. Shehnai & Dhol SVG
music_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <!-- Dhol Body -->
  <ellipse cx="44" cy="54" rx="24" ry="16" fill="#9C441E" transform="rotate(-15 44 54)" />
  <ellipse cx="26" cy="60" rx="6" ry="14" fill="#582F0E" stroke="#DDA15E" stroke-width="1.5" transform="rotate(-15 26 60)" />
  <ellipse cx="62" cy="48" rx="6" ry="14" fill="#582F0E" stroke="#DDA15E" stroke-width="1.5" transform="rotate(-15 62 48)" />
  <!-- Dhol Straps -->
  <path d="M26 48 L44 68 L62 36 M26 72 L44 40 L62 60" stroke="#FFE6A7" stroke-width="1.2" />
  <!-- Shehnai Pipe -->
  <path d="M68 20 L40 76" stroke="#C59B27" stroke-width="4" stroke-linecap="round" />
  <path d="M72 16 L65 24 L74 27 Z" fill="#E09F3E" stroke="#99582A" stroke-width="1" />
  <!-- Dots on Shehnai -->
  <circle cx="59" cy="38" r="1.5" fill="#43281C" />
  <circle cx="54" cy="48" r="1.5" fill="#43281C" />
  <circle cx="49" cy="58" r="1.5" fill="#43281C" />
</svg>"""

# 5. Sacred Havan Agni / Pheras Fire SVG
pheras_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <!-- Havan Kund Copper Pyramid Base -->
  <path d="M20 65 L28 85 L72 85 L80 65 Z" fill="#9C441E" stroke="#E07A5F" stroke-width="2" />
  <!-- Step 2 -->
  <path d="M24 65 L28 60 L72 60 L76 65 Z" fill="#B55B32" stroke="#E07A5F" stroke-width="1.5" />
  <!-- Sacred Fire Flames -->
  <path d="M50 22 C55 35 68 45 60 58 C55 64 45 64 40 58 C32 45 45 35 50 22 Z" fill="#F48C06" />
  <path d="M50 32 C53 40 60 48 56 56 C53 60 47 60 44 56 C40 48 47 40 50 32 Z" fill="#FAA307" />
  <path d="M50 42 C51 46 54 50 52 54 C51 56 49 56 48 54 C46 50 49 46 50 42 Z" fill="#FFBA08" />
  <!-- Wood logs -->
  <path d="M30 62 L70 58 M32 58 L68 62" stroke="#4A2810" stroke-width="3.5" stroke-linecap="round" />
</svg>"""

# 6. Royal Wedding Rings SVG
rings_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <circle cx="40" cy="52" r="20" stroke="#F3D5B5" stroke-width="3.5" fill="none" />
  <circle cx="60" cy="48" r="20" stroke="#DDA15E" stroke-width="3.5" fill="none" />
  <!-- Diamond Sparkle on top ring -->
  <polygon points="40,24 45,31 40,38 35,31" fill="#FFFFFF" stroke="#F3D5B5" stroke-width="1" />
  <polygon points="40,26 43,31 40,36 37,31" fill="#E8F1F5" />
</svg>"""

# 7. Filigree Royal Gold Divider SVG
divider_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 40" width="100%" height="100%">
  <path d="M20 20 L160 20 M240 20 L380 20" stroke="#F3D5B5" stroke-width="1.2" stroke-linecap="round" />
  <circle cx="20" cy="20" r="2.5" fill="#F3D5B5" />
  <circle cx="380" cy="20" r="2.5" fill="#F3D5B5" />
  <!-- Center Mandala Crest -->
  <circle cx="200" cy="20" r="10" stroke="#F3D5B5" stroke-width="1.2" fill="none" />
  <circle cx="200" cy="20" r="4" fill="#F3D5B5" />
  <path d="M190 20 Q195 12 200 10 Q205 12 210 20 Q205 28 200 30 Q195 28 190 20 Z" stroke="#F3D5B5" stroke-width="1" fill="none" />
  <!-- Flourish Wings -->
  <path d="M175 20 Q182 14 188 20 Q182 26 175 20" stroke="#F3D5B5" stroke-width="1" fill="none" />
  <path d="M225 20 Q218 14 212 20 Q218 26 225 20" stroke="#F3D5B5" stroke-width="1" fill="none" />
</svg>"""

save_svg(ganesha_svg, "ganesha.svg")
save_svg(kalash_svg, "kalash.svg")
save_svg(haldi_svg, "haldi.svg")
save_svg(music_svg, "music.svg")
save_svg(pheras_svg, "pheras.svg")
save_svg(rings_svg, "rings.svg")
save_svg(divider_svg, "filigree-divider.svg")
print("All cultural SVGs successfully generated!")
