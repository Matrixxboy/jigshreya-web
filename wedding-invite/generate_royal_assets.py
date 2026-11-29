"""
Generates royal wedding assets:
1. peacock-left.png and peacock-right.png (Regal Indian peacock with crown, deep royal blue neck, iridescent eye-feathers)
2. pichwai-cow.png (Traditional royal Indian Pichwai cow with floral garlands and golden horns)
3. pandal-canopy.png (Royal velvet drapery swag with gold tassels and hanging marigold toran)
4. diya-lamp.png (Traditional brass diya with warm glowing flame)
5. Updated mughal-arch.svg with wider grander shoulders and regal proportions
"""

import os
import math
import random
from PIL import Image, ImageDraw, ImageFilter

OUT_DIRS = [
    os.path.join(os.path.dirname(__file__), "assets"),
    os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "assets"))
]

for d in OUT_DIRS:
    os.makedirs(d, exist_ok=True)

def save_img(img, filename):
    for d in OUT_DIRS:
        target_path = os.path.join(d, filename)
        img.save(target_path, "PNG")
    print(f"Saved {filename}")

def save_svg(content, filename):
    for d in OUT_DIRS:
        target_path = os.path.join(d, filename)
        with open(target_path, "w", encoding="utf-8") as f:
            f.write(content.strip())
    print(f"Saved {filename}")

# -------------------------------------------------------------
# 1. REGAL INDIAN PEACOCK (peacock-left.png & peacock-right.png)
# -------------------------------------------------------------
def generate_peacock():
    W, H = 800, 1000
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    cx, cy = 400, 520

    # 1. Peacock Tail Feathers Fan (Background)
    # Fan of cascading royal turquoise, emerald and gold eye-feathers
    num_feathers = 28
    for i in range(num_feathers):
        ang_deg = 80 + (i / num_feathers) * 160
        ang = math.radians(ang_deg)
        dist = 360 + 60 * math.sin(i * 0.8)
        fx = cx + dist * math.cos(ang)
        fy = cy + dist * math.sin(ang)

        # Quill line
        draw.line([(cx, cy + 60), (fx, fy)], fill=(20, 85, 60, 180), width=3)

        # Outer green barbule oval
        f_r = 38
        draw.ellipse([fx - f_r, fy - f_r, fx + f_r, fy + f_r], fill=(18, 120, 75, 230), outline=(225, 185, 65, 220), width=2)
        # Turquoise ring
        draw.ellipse([fx - 26, fy - 26, fx + 26, fy + 26], fill=(10, 150, 160, 240))
        # Deep royal blue core
        draw.ellipse([fx - 16, fy - 16, fx + 16, fy + 16], fill=(12, 35, 115, 255))
        # Gold crescent highlight
        draw.ellipse([fx - 8, fy - 12, fx + 8, fy + 4], fill=(245, 205, 80, 255))

    # 2. Peacock Body & Torso (Royal Blue Gradient Silhouette)
    # Curving elegant S-shape neck and chest
    body_pts = [
        (cx - 30, cy + 180),
        (cx + 40, cy + 180),
        (cx + 70, cy + 90),
        (cx + 60, cy - 20),
        (cx + 35, cy - 120),
        (cx + 15, cy - 210),  # throat
        (cx - 20, cy - 250),  # head
        (cx - 50, cy - 230),  # back of head
        (cx - 40, cy - 180),  # back of neck
        (cx - 25, cy - 90),
        (cx - 55, cy),
        (cx - 75, cy + 90),
    ]
    draw.polygon(body_pts, fill=(15, 45, 140, 255), outline=(235, 195, 75, 220))

    # Detailed shimmering chest feathers
    for r in range(12):
        row_y = cy - 80 + r * 20
        row_w = 40 + r * 3
        for c in range(5):
            px = cx - 35 + (c / 4) * row_w
            draw.ellipse([px - 8, row_y - 6, px + 8, row_y + 6], fill=(22, 68, 175, 240), outline=(35, 140, 120, 160))

    # 3. Head & Graceful Beak
    head_x, head_y = cx - 32, cy - 235
    draw.ellipse([head_x - 22, head_y - 20, head_x + 22, head_y + 20], fill=(15, 45, 140, 255))
    # Elegant Golden Beak
    beak_pts = [
        (head_x - 18, head_y - 4),
        (head_x - 48, head_y + 4),
        (head_x - 18, head_y + 10)
    ]
    draw.polygon(beak_pts, fill=(235, 185, 60, 255), outline=(175, 125, 30, 255))

    # Almond eye with white surround
    draw.ellipse([head_x - 8, head_y - 6, head_x + 8, head_y + 4], fill=(255, 255, 255, 255))
    draw.ellipse([head_x - 5, head_y - 4, head_x + 3, head_y + 2], fill=(15, 15, 20, 255))
    draw.ellipse([head_x - 2, head_y - 3, head_x + 1, head_y - 1], fill=(255, 255, 255, 255))

    # 4. Royal Kalgi / Crown (Aigrette Feathers)
    for c_i in range(5):
        c_ang = math.radians(230 + c_i * 18)
        stem_len = 55
        tip_x = head_x + stem_len * math.cos(c_ang)
        tip_y = head_y - 12 + stem_len * math.sin(c_ang)
        draw.line([(head_x, head_y - 12), (tip_x, tip_y)], fill=(220, 175, 55, 255), width=2)
        # Crown fan dot
        draw.ellipse([tip_x - 7, tip_y - 7, tip_x + 7, tip_y + 7], fill=(10, 155, 165, 255), outline=(245, 215, 90, 255), width=2)

    # 5. Golden Wing with Scalloped Feather Rows
    wing_pts = [
        (cx - 20, cy + 20),
        (cx + 65, cy + 20),
        (cx + 80, cy + 140),
        (cx + 30, cy + 240),
        (cx - 30, cy + 190),
    ]
    draw.polygon(wing_pts, fill=(185, 135, 45, 255), outline=(240, 205, 105, 255), width=2)
    # Wing filigree scales
    for w_r in range(7):
        wy = cy + 40 + w_r * 24
        for w_c in range(4):
            wx = cx - 15 + w_c * 22
            draw.arc([wx - 10, wy - 8, wx + 10, wy + 8], 0, 180, fill=(245, 215, 115, 230), width=2)

    # Resize with high quality antialiasing
    peacock_l = img.resize((400, 500), Image.Resampling.LANCZOS)
    save_img(peacock_l, "peacock-left.png")

    # Mirror for right side
    peacock_r = peacock_l.transpose(Image.FLIP_LEFT_RIGHT)
    save_img(peacock_r, "peacock-right.png")

# -------------------------------------------------------------
# 2. ROYAL PANDAL CANOPY & SILK DRAPERY (pandal-canopy.png)
# -------------------------------------------------------------
def generate_pandal_canopy():
    W, H = 1600, 320
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # 1. Top Royal Marquee Silk Pelmet / Valance (Scalloped Swag)
    num_scallops = 10
    scallop_w = W / num_scallops

    for i in range(num_scallops):
        x1 = i * scallop_w
        x2 = (i + 1) * scallop_w
        mid_x = (x1 + x2) / 2
        drop_y = 110

        # Velvet Crimson Scallop Drop
        pts = [
            (x1, 0),
            (x2, 0),
            (x2, 45),
            (mid_x + scallop_w * 0.28, drop_y * 0.85),
            (mid_x, drop_y),
            (mid_x - scallop_w * 0.28, drop_y * 0.85),
            (x1, 45)
        ]
        draw.polygon(pts, fill=(74, 10, 38, 250), outline=(225, 175, 65, 255))
        # Inner echoed gold arch line
        inner_pts = [
            (x1 + 12, 0),
            (x2 - 12, 0),
            (x2 - 12, 38),
            (mid_x + scallop_w * 0.22, drop_y * 0.76),
            (mid_x, drop_y - 12),
            (mid_x - scallop_w * 0.22, drop_y * 0.76),
            (x1 + 12, 38)
        ]
        draw.polygon(inner_pts, outline=(245, 210, 110, 200), width=2)

        # Hanging Gold Tassel at center cusp
        t_y = drop_y + 8
        draw.ellipse([mid_x - 6, t_y - 6, mid_x + 6, t_y + 6], fill=(235, 185, 65, 255))
        draw.polygon([(mid_x, t_y + 6), (mid_x + 8, t_y + 34), (mid_x - 8, t_y + 34)], fill=(215, 160, 45, 255), outline=(255, 225, 115, 240))

    # 2. Hanging Marigold & Jasmine Floral Toran (Genda Phool Garland)
    for i in range(num_scallops):
        x1 = i * scallop_w
        x2 = (i + 1) * scallop_w
        # String curve
        for step in range(22):
            frac = step / 21
            ang = frac * math.pi
            fl_x = x1 + frac * scallop_w
            fl_y = 80 + math.sin(ang) * 90
            
            # Alternate saffron marigold and yellow marigold with jasmine dots
            is_orange = (step % 2 == 0)
            fl_r = 14 if is_orange else 11
            col = (235, 95, 10, 250) if is_orange else (255, 185, 20, 250)
            draw.ellipse([fl_x - fl_r, fl_y - fl_r, fl_x + fl_r, fl_y + fl_r], fill=col)
            draw.ellipse([fl_x - fl_r*0.4, fl_y - fl_r*0.4, fl_x + fl_r*0.4, fl_y + fl_r*0.4], fill=(255, 225, 90, 255))
            
            # White jasmine flower spacers
            if step % 3 == 0:
                draw.ellipse([fl_x - 4, fl_y - 18, fl_x + 4, fl_y - 10], fill=(255, 255, 250, 240))

    final_canopy = img.resize((1200, 240), Image.Resampling.LANCZOS)
    save_img(final_canopy, "pandal-canopy.png")

# -------------------------------------------------------------
# 3. PICHWAI SACRED COW WITH LOTUS (pichwai-cow.png)
# -------------------------------------------------------------
def generate_pichwai_cow():
    W, H = 600, 500
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    cx, cy = 300, 260

    # 1. Torso / Body (Graceful White Sacred Cow)
    body_pts = [
        (cx - 160, cy + 20),
        (cx - 140, cy - 60),  # hump
        (cx - 110, cy - 75),  # hump peak
        (cx - 70, cy - 50),   # shoulder
        (cx + 80, cy - 45),   # back
        (cx + 140, cy - 20),  # rump
        (cx + 170, cy + 40),
        (cx + 140, cy + 110), # belly
        (cx - 60, cy + 120),
        (cx - 140, cy + 80),
    ]
    draw.polygon(body_pts, fill=(252, 248, 240, 255), outline=(195, 155, 95, 220), width=2)

    # 2. Decorated Neck & Head
    head_x, head_y = cx - 185, cy - 40
    head_pts = [
        (cx - 140, cy - 40),
        (head_x, head_y - 35), # forehead
        (head_x - 45, head_y + 15), # snout
        (head_x - 30, head_y + 45), # jaw
        (cx - 130, cy + 25),
    ]
    draw.polygon(head_pts, fill=(252, 248, 240, 255), outline=(195, 155, 95, 220), width=2)

    # Golden Curved Horns
    draw.arc([head_x - 30, head_y - 85, head_x + 30, head_y - 20], 190, 350, fill=(225, 175, 45, 255), width=7)

    # Almond gentle eye & Tilak
    draw.ellipse([head_x - 8, head_y - 2, head_x + 8, head_y + 8], fill=(30, 20, 15, 255))
    draw.ellipse([head_x - 4, head_y, head_x, head_y + 3], fill=(255, 255, 255, 255))
    # Red tilak
    draw.ellipse([head_x + 6, head_y - 18, head_x + 12, head_y - 6], fill=(195, 30, 45, 255))

    # 3. Pichwai Ornaments: Golden Bell Necklace & Red Floral Blanket (Jhool)
    jhool_pts = [
        (cx - 60, cy - 45),
        (cx + 70, cy - 42),
        (cx + 75, cy + 55),
        (cx - 65, cy + 55),
    ]
    draw.polygon(jhool_pts, fill=(168, 28, 48, 245), outline=(235, 190, 70, 255), width=3)
    # Lotus flower painted on blanket
    draw.ellipse([cx - 12, cy - 10, cx + 18, cy + 20], fill=(255, 160, 185, 240))
    draw.ellipse([cx - 4, cy - 2, cx + 10, cy + 12], fill=(255, 230, 100, 255))

    # Golden Ghungroo / Bell Garland on Neck
    for i in range(7):
        bx = cx - 145 + i * 16
        by = cy - 10 + (i * 5)
        draw.ellipse([bx - 6, by - 6, bx + 6, by + 6], fill=(235, 185, 55, 255), outline=(175, 120, 25, 255))

    # Sacred Henna / Handprint on hindquarters
    draw.ellipse([cx + 105, cy + 20, cx + 130, cy + 45], fill=(215, 75, 35, 200))

    cow_img = img.resize((360, 300), Image.Resampling.LANCZOS)
    save_img(cow_img, "pichwai-cow.png")

# -------------------------------------------------------------
# 4. TRADITIONAL BRASS DIYA WITH GLOW (diya-lamp.png)
# -------------------------------------------------------------
def generate_diya():
    W, H = 400, 300
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    cx, cy = 200, 180

    # 1. Radial Amber Aura Glow
    for r in range(110, 0, -4):
        alpha = int((1.0 - (r / 110)) ** 1.6 * 180)
        draw.ellipse([cx - r, cy - 45 - r, cx + r, cy - 45 + r], fill=(255, 155, 25, alpha))

    # 2. Golden Flame (Teardrop)
    flame_top = cy - 100
    flame_pts = [
        (cx, flame_top),
        (cx + 18, flame_top + 35),
        (cx + 12, flame_top + 60),
        (cx - 12, flame_top + 60),
        (cx - 18, flame_top + 35)
    ]
    draw.polygon(flame_pts, fill=(255, 130, 10, 255))
    # Inner bright core
    inner_pts = [
        (cx, flame_top + 14),
        (cx + 9, flame_top + 38),
        (cx + 6, flame_top + 55),
        (cx - 6, flame_top + 55),
        (cx - 9, flame_top + 38)
    ]
    draw.polygon(inner_pts, fill=(255, 245, 160, 255))

    # 3. Brass Diya Body
    diya_pts = [
        (cx - 90, cy + 10),
        (cx + 90, cy + 10),
        (cx + 60, cy + 65),
        (cx - 60, cy + 65),
    ]
    draw.polygon(diya_pts, fill=(195, 145, 45, 255), outline=(245, 205, 95, 255), width=3)
    # Spout beak where wick sits
    draw.polygon([(cx - 15, cy + 10), (cx, cy - 8), (cx + 15, cy + 10)], fill=(160, 105, 30, 255))
    # Base pedestal
    draw.ellipse([cx - 45, cy + 55, cx + 45, cy + 75], fill=(165, 115, 35, 255), outline=(225, 185, 75, 255), width=2)

    diya_img = img.resize((240, 180), Image.Resampling.LANCZOS)
    save_img(diya_img, "diya-lamp.png")

# -------------------------------------------------------------
# 5. REDESIGNED GRAND MUGHAL ARCH (mughal-arch.svg)
# -------------------------------------------------------------
def generate_grand_mughal_arch():
    """
    Wider, majestic Mughal arch with broader graceful shoulders and grander interior safe zone.
    viewBox="0 0 600 860"
    Color: #4A0A26
    """
    # Profile:
    # Width 600, Height 860.
    # Apex at (300, 30).
    # Cusps flare outward swiftly to give generous horizontal width for text!
    # Left side:
    # (0, 860) straight up to (0, 480)
    # Scallop 1: (0, 480) -> (30, 380)
    # Scallop 2: (30, 380) -> (85, 290)
    # Scallop 3: (85, 290) -> (165, 195)
    # Scallop 4: (165, 195) -> (235, 110)
    # Scallop 5: (235, 110) -> Apex (300, 30)
    
    path_d = (
        "M 0,860 "
        "L 0,480 "
        "C 0,440 12,400 30,380 "
        "C 25,370 45,320 85,290 "
        "C 80,280 115,225 165,195 "
        "C 160,185 195,140 235,110 "
        "C 250,95 285,55 300,30 "
        "C 315,55 350,95 365,110 "
        "C 405,140 440,185 435,195 "
        "C 485,225 520,280 515,290 "
        "C 555,320 575,370 570,380 "
        "C 588,400 600,440 600,480 "
        "L 600,860 "
        "Z"
    )

    svg_content = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 860" width="100%" height="100%" preserveAspectRatio="none">
  <defs>
    <filter id="royalShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="20" flood-color="#000000" flood-opacity="0.38" />
    </filter>
    <linearGradient id="goldBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F3D5B5" stop-opacity="0.6" />
      <stop offset="50%" stop-color="#E5B26E" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#F3D5B5" stop-opacity="0.6" />
    </linearGradient>
  </defs>
  <!-- Main Deep Wine Arch -->
  <path d="{path_d}" fill="#4A0A26" filter="url(#royalShadow)" />
  <!-- Outer Gold Inset Filigree Border -->
  <path d="{path_d}" fill="none" stroke="url(#goldBorderGrad)" stroke-width="2" stroke-opacity="0.45" transform="scale(0.978) translate(6.8, 14)" />
  <!-- Secondary Delicate Accent Trim -->
  <path d="{path_d}" fill="none" stroke="#F3D5B5" stroke-width="0.8" stroke-opacity="0.25" stroke-dasharray="4, 4" transform="scale(0.96) translate(12.5, 26)" />
</svg>"""

    save_svg(svg_content, "mughal-arch.svg")

if __name__ == "__main__":
    print("Generating royal enhancement assets...")
    generate_peacock()
    generate_pandal_canopy()
    generate_pichwai_cow()
    generate_diya()
    generate_grand_mughal_arch()
    print("All royal enhancement assets successfully created!")
