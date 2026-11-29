"""
Asset generator for Royal Traditional Indian Marigold & Mughal Arch Wedding Invitation.
Generates:
- floral-top-left.png (800x800)
- floral-bottom-right.png (800x800)
- lantern-left.png (300x900)
- lantern-right.png (300x1000)
- lantern-bokeh.png (200x400)
- petal-1.png (64x64)
- petal-2.png (64x64)
- mughal-arch.svg (500x820)
- mandala-watermark.svg (600x600)
"""

import os
import math
import random
import shutil
from PIL import Image, ImageDraw, ImageFilter

random.seed(42)

OUT_DIRS = [
    os.path.join(os.path.dirname(__file__), "assets"),
    os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "assets"))
]

for d in OUT_DIRS:
    os.makedirs(d, exist_ok=True)

def save_image_to_all(img, filename):
    for d in OUT_DIRS:
        target_path = os.path.join(d, filename)
        img.save(target_path, "PNG")
    print(f"Saved PNG: {filename}")

def save_text_to_all(text, filename):
    for d in OUT_DIRS:
        target_path = os.path.join(d, filename)
        with open(target_path, "w", encoding="utf-8") as f:
            f.write(text)
    print(f"Saved SVG: {filename}")


# -------------------------------------------------------------
# 1. PROCEDURAL BOTANICAL DRAWING (Marigolds, Daisies, Leaves, Fillers)
# -------------------------------------------------------------

def draw_marigold(draw, cx, cy, radius, main_hue="orange"):
    """Draws a lush, dense, multi-layered genda phool (marigold)."""
    if main_hue == "orange":
        palette = [
            (195, 40, 2),    # deep crimson undertone
            (225, 75, 4),    # rich saffron
            (245, 120, 8),   # warm orange
            (255, 160, 15),  # golden orange
            (255, 195, 30),  # bright highlight
            (255, 220, 70),  # outer tip glow
        ]
    else: # yellow / turmeric
        palette = [
            (210, 110, 5),
            (235, 145, 10),
            (250, 180, 20),
            (255, 205, 35),
            (255, 225, 65),
            (255, 245, 120),
        ]

    # Draw from outer layer inward, then top layers with ruffles
    num_rings = 14
    for ring_idx in range(num_rings, 0, -1):
        ring_frac = ring_idx / num_rings
        r = radius * (0.18 + 0.82 * (ring_frac ** 0.85))
        petal_count = int(14 + ring_idx * 4)
        col_idx = min(len(palette) - 1, int((1 - ring_frac) * len(palette) * 1.1))
        base_col = palette[col_idx]

        for p in range(petal_count):
            angle = (p / petal_count) * 2 * math.pi + (ring_idx * 0.43)
            # Add subtle jitter
            wobble = (math.sin(angle * 7 + ring_idx) * 0.12)
            cur_r = r * (0.92 + 0.16 * math.sin(angle * 5 + ring_idx * 2) + wobble)
            
            px = cx + cur_r * math.cos(angle)
            py = cy + cur_r * math.sin(angle)
            
            # Petal dimension
            pw = max(3.0, (radius / 7.0) * (0.5 + 0.6 * ring_frac))
            ph = max(3.0, (radius / 6.0) * (0.6 + 0.6 * ring_frac))

            # Petal color variation
            var = int((math.sin(p * 2.3) + math.cos(ring_idx * 1.7)) * 12)
            r_c = max(0, min(255, base_col[0] + var))
            g_c = max(0, min(255, base_col[1] + var // 2))
            b_c = max(0, min(255, base_col[2] + var // 3))
            
            # Draw clustered ruffled petal oval
            draw.ellipse(
                [px - pw, py - ph, px + pw, py + ph],
                fill=(r_c, g_c, b_c, 245),
                outline=(max(0, r_c - 25), max(0, g_c - 20), max(0, b_c - 10), 120)
            )

    # Tight center core
    core_r = radius * 0.16
    for c in range(18):
        ang = random.uniform(0, 2 * math.pi)
        dist = random.uniform(0, core_r)
        c_x = cx + dist * math.cos(ang)
        c_y = cy + dist * math.sin(ang)
        draw.ellipse([c_x - 3, c_y - 3, c_x + 3, c_y + 3], fill=(160, 30, 2, 250))


def draw_golden_daisy(draw, cx, cy, radius):
    """Draws a bright golden-yellow daisy/sunflower with radiating elongated petals."""
    petal_count = 22
    petal_len = radius * 0.95
    petal_w = radius * 0.18

    # Outer ray petals
    for i in range(petal_count):
        ang = (i / petal_count) * 2 * math.pi
        cos_a = math.cos(ang)
        sin_a = math.sin(ang)
        
        # Center of petal
        mid_d = petal_len * 0.65
        px = cx + mid_d * cos_a
        py = cy + mid_d * sin_a
        
        # Polygon petal points
        tip_x = cx + petal_len * cos_a
        tip_y = cy + petal_len * sin_a
        base_x = cx + (radius * 0.28) * cos_a
        base_y = cy + (radius * 0.28) * sin_a
        
        perp_x = -sin_a * petal_w
        perp_y = cos_a * petal_w
        
        pts = [
            (base_x, base_y),
            (px + perp_x, py + perp_y),
            (tip_x, tip_y),
            (px - perp_x, py - perp_y),
        ]
        
        fill_col = (255, int(195 + 20 * math.sin(i * 1.5)), 25, 240)
        draw.polygon(pts, fill=fill_col, outline=(230, 150, 10, 180))

    # Inner secondary ray row
    for i in range(petal_count):
        ang = ((i + 0.5) / petal_count) * 2 * math.pi
        tip_x = cx + (petal_len * 0.78) * math.cos(ang)
        tip_y = cy + (petal_len * 0.78) * math.sin(ang)
        base_x = cx + (radius * 0.25) * math.cos(ang)
        base_y = cy + (radius * 0.25) * math.sin(ang)
        perp_x = -math.sin(ang) * (petal_w * 0.75)
        perp_y = math.cos(ang) * (petal_w * 0.75)
        pts = [
            (base_x, base_y),
            ((base_x + tip_x)/2 + perp_x, (base_y + tip_y)/2 + perp_y),
            (tip_x, tip_y),
            ((base_x + tip_x)/2 - perp_x, (base_y + tip_y)/2 - perp_y),
        ]
        draw.polygon(pts, fill=(255, 215, 60, 230))

    # Flower center disk
    disk_r = radius * 0.32
    draw.ellipse([cx - disk_r, cy - disk_r, cx + disk_r, cy + disk_r], fill=(95, 45, 20, 255))
    # Seed texture
    for _ in range(45):
        ang = random.uniform(0, 2 * math.pi)
        d = random.uniform(0, disk_r * 0.88)
        sx = cx + d * math.cos(ang)
        sy = cy + d * math.sin(ang)
        draw.ellipse([sx - 2, sy - 2, sx + 2, sy + 2], fill=(160, 90, 30, 220))


def draw_leaf(draw, start_x, start_y, length, angle_deg, width_factor=0.35, color=(35, 88, 48)):
    """Draws an elegant, rich green tapered leaf with central vein."""
    ang = math.radians(angle_deg)
    cos_a = math.cos(ang)
    sin_a = math.sin(ang)
    
    tip_x = start_x + length * cos_a
    tip_y = start_y + length * sin_a
    
    mid_x = start_x + (length * 0.45) * cos_a
    mid_y = start_y + (length * 0.45) * sin_a
    
    w = length * width_factor
    perp_x = -sin_a * w
    perp_y = cos_a * w
    
    pts = [
        (start_x, start_y),
        (mid_x + perp_x, mid_y + perp_y),
        (tip_x, tip_y),
        (mid_x - perp_x, mid_y - perp_y),
    ]
    
    draw.polygon(pts, fill=(color[0], color[1], color[2], 240), outline=(color[0]-15, color[1]-15, color[2]-15, 200))
    # Vein line
    draw.line([(start_x, start_y), (tip_x, tip_y)], fill=(color[0] + 30, color[1] + 35, color[2] + 20, 200), width=2)


def draw_babys_breath(draw, cx, cy, count=16, radius=70):
    """Draws delicate spray of white baby's breath (gypsophila) flowers."""
    for _ in range(count):
        ang = random.uniform(0, 2 * math.pi)
        dist = random.uniform(15, radius)
        bx = cx + dist * math.cos(ang)
        by = cy + dist * math.sin(ang)
        
        # Stem connecting near center
        stem_start_x = cx + (dist * 0.3) * math.cos(ang)
        stem_start_y = cy + (dist * 0.3) * math.sin(ang)
        draw.line([(stem_start_x, stem_start_y), (bx, by)], fill=(75, 125, 75, 170), width=1)
        
        # 5 tiny white petals
        fl_r = random.uniform(3.5, 6.0)
        for p in range(5):
            p_ang = (p / 5) * 2 * math.pi
            px = bx + (fl_r * 0.7) * math.cos(p_ang)
            py = by + (fl_r * 0.7) * math.sin(p_ang)
            draw.ellipse([px - 2.5, py - 2.5, px + 2.5, py + 2.5], fill=(255, 255, 250, 245))
        # Pale yellow center dot
        draw.ellipse([bx - 1.5, by - 1.5, bx + 1.5, by + 1.5], fill=(245, 220, 110, 250))


def generate_floral_top_left():
    """Generates 800x800 floral corner cluster for top-left."""
    W, H = 1600, 1600  # render 2x for antialiasing
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Background foliage sprays extending down and right
    leaves_data = [
        (100, 100, 420, 35, 0.32, (26, 68, 36)),
        (150, 80, 520, 15, 0.30, (32, 85, 45)),
        (80, 180, 500, 68, 0.30, (22, 60, 30)),
        (120, 260, 560, 82, 0.28, (38, 98, 52)),
        (260, 120, 480, 48, 0.28, (45, 115, 60)),
        (350, 100, 460, 25, 0.27, (30, 80, 42)),
        (80, 420, 520, 95, 0.26, (34, 90, 48)),
        (160, 520, 480, 105, 0.28, (28, 75, 40)),
        (320, 380, 440, 55, 0.30, (40, 105, 55)),
        (480, 220, 460, 32, 0.28, (48, 120, 62)),
        (620, 140, 400, 18, 0.25, (36, 92, 48)),
        (180, 720, 420, 112, 0.26, (25, 70, 35)),
        (420, 540, 380, 65, 0.28, (50, 125, 65)),
        (640, 340, 360, 40, 0.26, (38, 96, 50)),
        (220, 940, 380, 118, 0.24, (28, 76, 38)),
        (140, 1120, 320, 115, 0.22, (32, 84, 44)),
        (820, 160, 350, 15, 0.24, (35, 92, 48)),
        (1020, 120, 280, 10, 0.22, (42, 108, 55)),
    ]

    for start_x, start_y, length, angle, wf, col in leaves_data:
        draw_leaf(draw, start_x, start_y, length, angle, wf, col)

    # Baby's breath sprays
    draw_babys_breath(draw, 520, 300, count=28, radius=160)
    draw_babys_breath(draw, 320, 580, count=28, radius=170)
    draw_babys_breath(draw, 780, 240, count=24, radius=140)
    draw_babys_breath(draw, 260, 920, count=22, radius=150)
    draw_babys_breath(draw, 980, 140, count=20, radius=120)

    # Main vibrant marigolds and daisies
    # Big corner anchor
    draw_marigold(draw, 280, 280, 190, main_hue="orange")
    draw_marigold(draw, 480, 200, 150, main_hue="yellow")
    draw_marigold(draw, 200, 460, 160, main_hue="orange")
    
    # Secondary blooms extending along top
    draw_golden_daisy(draw, 700, 190, 140)
    draw_marigold(draw, 890, 150, 130, main_hue="orange")
    draw_golden_daisy(draw, 1070, 110, 100)
    
    # Blooms cascading downward along left
    draw_golden_daisy(draw, 220, 680, 140)
    draw_marigold(draw, 190, 890, 135, main_hue="yellow")
    draw_marigold(draw, 160, 1090, 115, main_hue="orange")
    draw_golden_daisy(draw, 130, 1260, 85)

    # Filler smaller marigolds and blossoms in crevices
    draw_marigold(draw, 430, 430, 120, main_hue="orange")
    draw_golden_daisy(draw, 360, 540, 105)
    draw_marigold(draw, 580, 360, 110, main_hue="yellow")
    draw_babys_breath(draw, 450, 460, count=20, radius=110)
    draw_babys_breath(draw, 200, 1180, count=16, radius=90)

    # Downsample with Lanczos to 800x800 for pristine antialiasing
    final_img = img.resize((800, 800), Image.Resampling.LANCZOS)
    save_image_to_all(final_img, "floral-top-left.png")


def generate_floral_bottom_right():
    """Generates 800x800 floral corner cluster for bottom-right."""
    # Rotate the top-left design 180 degrees with slight color shift/variation
    # for organic symmetry!
    top_img = Image.open(os.path.join(OUT_DIRS[0], "floral-top-left.png"))
    # Rotate 180
    br_img = top_img.rotate(180)
    save_image_to_all(br_img, "floral-bottom-right.png")


# -------------------------------------------------------------
# 2. ORNATE BRASS LANTERNS & BOKEH
# -------------------------------------------------------------

def draw_brass_lantern(width, height, chain_len=300):
    """Draws a richly detailed Indian brass & frosted glass lantern with chain."""
    W, H = width * 2, height * 2
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    cx = W // 2
    actual_chain = chain_len * 2

    # 1. Hanging Chain (gold-grey oval links)
    link_h = 24
    link_w = 12
    num_links = int(actual_chain / (link_h * 0.72))
    for i in range(num_links):
        y = int(i * link_h * 0.72)
        draw.ellipse([cx - link_w//2, y, cx + link_w//2, y + link_h],
                     outline=(180, 150, 75, 230), width=3)
        # Inner void
        draw.ellipse([cx - link_w//2 + 3, y + 3, cx + link_w//2 - 3, y + link_h - 3],
                     outline=(220, 185, 100, 150), width=1)

    top_lantern_y = actual_chain
    body_w = int(W * 0.72)
    body_h = int(H * 0.46)
    
    # 2. Ornate Hanging Loop / Finial at Top
    loop_r = 22
    draw.ellipse([cx - loop_r, top_lantern_y - loop_r, cx + loop_r, top_lantern_y + loop_r],
                 outline=(205, 165, 70, 255), width=5)

    # 3. Multi-tier Mughal Domed Roof
    cap_y = top_lantern_y + 10
    dome_h = int(body_h * 0.24)
    roof_pts = [
        (cx, cap_y),
        (cx + body_w * 0.22, cap_y + dome_h * 0.35),
        (cx + body_w * 0.44, cap_y + dome_h * 0.75),
        (cx + body_w * 0.52, cap_y + dome_h),
        (cx - body_w * 0.52, cap_y + dome_h),
        (cx - body_w * 0.44, cap_y + dome_h * 0.75),
        (cx - body_w * 0.22, cap_y + dome_h * 0.35),
    ]
    draw.polygon(roof_pts, fill=(190, 145, 55, 255), outline=(230, 190, 95, 255))
    
    # Roof ribs & scalloped trim
    draw.line([(cx, cap_y), (cx + body_w * 0.52, cap_y + dome_h)], fill=(240, 205, 115, 200), width=3)
    draw.line([(cx, cap_y), (cx - body_w * 0.52, cap_y + dome_h)], fill=(240, 205, 115, 200), width=3)
    draw.line([(cx, cap_y), (cx, cap_y + dome_h)], fill=(255, 220, 130, 220), width=3)

    # 4. Glass Chamber & Warm Amber Candle Light
    glass_top = cap_y + dome_h
    glass_bottom = glass_top + int(body_h * 0.65)
    glass_left = cx - int(body_w * 0.45)
    glass_right = cx + int(body_w * 0.45)
    
    # Radial candle glow inside glass
    glow_cx = cx
    glow_cy = (glass_top + glass_bottom) // 2
    max_glow = int(body_w * 0.55)
    for r in range(max_glow, 0, -3):
        frac = r / max_glow
        alpha = int((1.0 - frac) ** 1.8 * 220)
        # Warm golden amber hue
        r_c = 255
        g_c = int(170 + 75 * (1.0 - frac))
        b_c = int(40 + 120 * (1.0 - frac))
        draw.ellipse([glow_cx - r, glow_cy - r, glow_cx + r, glow_cy + r],
                     fill=(r_c, g_c, b_c, alpha))

    # Candle body & Flame
    candle_w = 16
    candle_h = int(body_h * 0.28)
    candle_top = glass_bottom - candle_h
    draw.rectangle([cx - candle_w//2, candle_top, cx + candle_w//2, glass_bottom - 10],
                   fill=(250, 245, 230, 240), outline=(210, 180, 120, 200))
    # Teardrop flame
    flame_pts = [
        (cx, candle_top - 28),
        (cx + 9, candle_top - 12),
        (cx + 6, candle_top - 3),
        (cx - 6, candle_top - 3),
        (cx - 9, candle_top - 12),
    ]
    draw.polygon(flame_pts, fill=(255, 240, 150, 255))
    draw.ellipse([cx - 4, candle_top - 14, cx + 4, candle_top - 3], fill=(255, 130, 20, 255))

    # Frosted Glass Tint & Highlights
    draw.rectangle([glass_left, glass_top, glass_right, glass_bottom],
                   outline=(210, 165, 70, 255), width=4)

    # 5. Hexagonal Struts & Mughal Arch Filigree on Glass
    # Vertical pillars
    strut_xs = [glass_left, cx - int(body_w * 0.16), cx + int(body_w * 0.16), glass_right]
    for sx in strut_xs:
        draw.line([(sx, glass_top), (sx, glass_bottom)], fill=(185, 135, 45, 255), width=5)
        draw.line([(sx + 1, glass_top), (sx + 1, glass_bottom)], fill=(245, 210, 110, 200), width=2)

    # Delicate arch filigree on each panel
    for p_idx in range(len(strut_xs) - 1):
        x1 = strut_xs[p_idx]
        x2 = strut_xs[p_idx + 1]
        mid_x = (x1 + x2) // 2
        arch_top = glass_top + 35
        # Scalloped pointed mini-arch at panel top
        draw.line([(x1, arch_top + 20), (mid_x, arch_top)], fill=(215, 170, 75, 220), width=2)
        draw.line([(mid_x, arch_top), (x2, arch_top + 20)], fill=(215, 170, 75, 220), width=2)
        # Decorative diamond in center
        d_y = glow_cy
        draw.polygon([(mid_x, d_y - 12), (mid_x + 8, d_y), (mid_x, d_y + 12), (mid_x - 8, d_y)],
                     outline=(220, 175, 80, 180), fill=(240, 195, 95, 60))

    # 6. Bottom Brass Base & Pendant Finial
    base_top = glass_bottom
    base_h = int(body_h * 0.18)
    base_pts = [
        (cx - int(body_w * 0.50), base_top),
        (cx + int(body_w * 0.50), base_top),
        (cx + int(body_w * 0.35), base_top + base_h * 0.6),
        (cx + int(body_w * 0.10), base_top + base_h),
        (cx - int(body_w * 0.10), base_top + base_h),
        (cx - int(body_w * 0.35), base_top + base_h * 0.6),
    ]
    draw.polygon(base_pts, fill=(185, 140, 50, 255), outline=(230, 190, 95, 255))
    
    # Pendant Drop Finial
    drop_y = base_top + base_h + 10
    draw.ellipse([cx - 8, drop_y - 8, cx + 8, drop_y + 8], fill=(215, 170, 75, 255))
    pendant_pts = [
        (cx, drop_y + 8),
        (cx + 10, drop_y + 24),
        (cx, drop_y + 44),
        (cx - 10, drop_y + 24)
    ]
    draw.polygon(pendant_pts, fill=(200, 155, 60, 255), outline=(245, 210, 110, 255))

    final_img = img.resize((width, height), Image.Resampling.LANCZOS)
    return final_img


def generate_lanterns():
    """Generates lantern-left.png, lantern-right.png, and lantern-bokeh.png."""
    # Left lantern (300x900) - chain ~240px
    left_img = draw_brass_lantern(300, 900, chain_len=240)
    save_image_to_all(left_img, "lantern-left.png")

    # Right lantern (300x1000) - longer chain ~340px
    right_img = draw_brass_lantern(300, 1000, chain_len=340)
    save_image_to_all(right_img, "lantern-right.png")

    # Bokeh lantern (200x400) - miniature with Gaussian blur
    bokeh_base = draw_brass_lantern(200, 400, chain_len=80)
    # Apply soft Gaussian blur
    bokeh_img = bokeh_base.filter(ImageFilter.GaussianBlur(radius=5.5))
    save_image_to_all(bokeh_img, "lantern-bokeh.png")


# -------------------------------------------------------------
# 3. MARIGOLD PETALS (petal-1.png & petal-2.png)
# -------------------------------------------------------------

def generate_petals():
    """Generates two 64x64 single marigold petals for canvas particle physics."""
    # Petal 1: Saffron orange
    img1 = Image.new("RGBA", (128, 128), (0, 0, 0, 0))
    d1 = ImageDraw.Draw(img1)
    pts1 = [
        (64, 16),
        (88, 38),
        (96, 68),
        (82, 100),
        (64, 112),
        (46, 100),
        (32, 68),
        (40, 38),
    ]
    d1.polygon(pts1, fill=(245, 120, 10, 245), outline=(200, 60, 5, 230))
    # Petal vein highlight
    d1.line([(64, 25), (64, 105)], fill=(255, 175, 30, 220), width=2)
    p1 = img1.resize((64, 64), Image.Resampling.LANCZOS)
    save_image_to_all(p1, "petal-1.png")

    # Petal 2: Golden turmeric yellow with slight curve
    img2 = Image.new("RGBA", (128, 128), (0, 0, 0, 0))
    d2 = ImageDraw.Draw(img2)
    pts2 = [
        (64, 14),
        (92, 42),
        (94, 76),
        (74, 104),
        (60, 114),
        (48, 98),
        (36, 64),
        (42, 36),
    ]
    d2.polygon(pts2, fill=(255, 195, 25, 245), outline=(225, 135, 10, 230))
    d2.line([(64, 22), (60, 108)], fill=(255, 230, 80, 220), width=2)
    p2 = img2.resize((64, 64), Image.Resampling.LANCZOS)
    save_image_to_all(p2, "petal-2.png")


# -------------------------------------------------------------
# 4. PRECISION SVG VECTORS (Mughal Arch & Lotus Mandala)
# -------------------------------------------------------------

def generate_mughal_arch_svg():
    """
    Generates precision symmetrical scalloped Islamic/Mughal pointed arch (mehrab silhouette).
    viewBox="0 0 500 820"
    Filled solid with deep wine-maroon #4A0A26.
    """
    # Arch specification:
    # Width 500, Height 820.
    # Base: from (0, 820) to (500, 820)
    # Side walls:
    # Left wall goes straight up from (0, 820) to (0, 420)
    # Right wall goes straight up from (500, 820) to (500, 420)
    # Scalloped cusps meeting at sharp apex (250, 45)
    # Let's craft 5 multi-foil cusps on each side using smooth cubic beziers.
    
    # Profile coordinates for left side (from (0, 420) to (250, 45)):
    # Foil 1: (0, 420) -> (32, 335)
    # Foil 2: (32, 335) -> (78, 252)
    # Foil 3: (78, 252) -> (138, 175)
    # Foil 4: (138, 175) -> (200, 105)
    # Foil 5: (200, 105) -> apex (250, 45) with pointed spire meeting
    
    path_d = (
        "M 0,820 "
        "L 0,420 "
        "C 0,390 12,355 32,335 "
        "C 22,330 38,285 78,252 "
        "C 70,245 95,200 138,175 "
        "C 135,165 165,128 200,105 "
        "C 210,95 235,68 250,45 "
        "C 265,68 290,95 300,105 "
        "C 335,128 365,165 362,175 "
        "C 405,200 430,245 422,252 "
        "C 462,285 478,330 468,335 "
        "C 488,355 500,390 500,420 "
        "L 500,820 "
        "Z"
    )

    svg_content = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 820" width="100%" height="100%" preserveAspectRatio="none">
  <defs>
    <filter id="softGlow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="16" flood-color="#000000" flood-opacity="0.32" />
    </filter>
  </defs>
  <!-- Main Mughal Mehrab Arch Silhouette -->
  <path d="{path_d}" fill="#4A0A26" filter="url(#softGlow)" />
  <!-- Subtle inner ornamental gold boundary border -->
  <path d="{path_d}" fill="none" stroke="#F3D5B5" stroke-width="1.2" stroke-opacity="0.25" transform="scale(0.975) translate(6.4, 14)" />
</svg>"""

    save_text_to_all(svg_content, "mughal-arch.svg")


def generate_mandala_svg():
    """
    Generates intricate, symmetrical 16-petal Indian lotus mandala.
    viewBox="0 0 600 600"
    Thin #F3D5B5 strokes (stroke-width="1.2", fill="none").
    """
    cx, cy = 300, 300
    elements = []

    # 1. Concentric rings
    radii = [28, 52, 85, 125, 168, 215, 260, 275]
    for r in radii:
        dash = ' stroke-dasharray="3, 4"' if r in [52, 168, 275] else ''
        elements.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" stroke="#F3D5B5" stroke-width="1.2"{dash} fill="none" />')

    # 2. Central 8-petal lotus
    for i in range(8):
        ang = (i / 8) * 2 * math.pi
        r_inner = 28
        r_outer = 52
        x1 = cx + r_inner * math.cos(ang - 0.22)
        y1 = cy + r_inner * math.sin(ang - 0.22)
        tip_x = cx + r_outer * math.cos(ang)
        tip_y = cy + r_outer * math.sin(ang)
        x2 = cx + r_inner * math.cos(ang + 0.22)
        y2 = cy + r_inner * math.sin(ang + 0.22)
        ctrl_x = cx + (r_outer * 1.1) * math.cos(ang)
        ctrl_y = cy + (r_outer * 1.1) * math.sin(ang)
        elements.append(f'<path d="M {x1:.1f},{y1:.1f} Q {ctrl_x:.1f},{ctrl_y:.1f} {tip_x:.1f},{tip_y:.1f} Q {ctrl_x:.1f},{ctrl_y:.1f} {x2:.1f},{y2:.1f}" stroke="#F3D5B5" stroke-width="1.2" fill="none" />')

    # 3. 16-Petal Mid-layer Lotus with pointed cusps
    for i in range(16):
        ang = (i / 16) * 2 * math.pi
        r1 = 85
        r2 = 125
        w_ang = math.pi / 16
        x_base1 = cx + r1 * math.cos(ang - w_ang)
        y_base1 = cy + r1 * math.sin(ang - w_ang)
        x_tip = cx + r2 * math.cos(ang)
        y_tip = cy + r2 * math.sin(ang)
        x_base2 = cx + r1 * math.cos(ang + w_ang)
        y_base2 = cy + r1 * math.sin(ang + w_ang)
        
        # Bezier control point
        cp_r = r2 * 0.95
        cp1_x = cx + cp_r * math.cos(ang - w_ang * 0.4)
        cp1_y = cy + cp_r * math.sin(ang - w_ang * 0.4)
        cp2_x = cx + cp_r * math.cos(ang + w_ang * 0.4)
        cp2_y = cy + cp_r * math.sin(ang + w_ang * 0.4)
        
        elements.append(f'<path d="M {x_base1:.1f},{y_base1:.1f} Q {cp1_x:.1f},{cp1_y:.1f} {x_tip:.1f},{y_tip:.1f} Q {cp2_x:.1f},{cp2_y:.1f} {x_base2:.1f},{y_base2:.1f}" stroke="#F3D5B5" stroke-width="1.2" fill="none" />')
        # Center vein
        elements.append(f'<line x1="{cx + r1*math.cos(ang):.1f}" y1="{cy + r1*math.sin(ang):.1f}" x2="{x_tip:.1f}" y2="{y_tip:.1f}" stroke="#F3D5B5" stroke-width="0.8" stroke-opacity="0.7" />')

    # 4. 16 Grand Outer Lotus Petals (r=168 to r=260) with ornate finials & dotwork
    for i in range(16):
        ang = ((i + 0.5) / 16) * 2 * math.pi
        r1 = 168
        r2 = 260
        w_ang = math.pi / 16
        
        x_base1 = cx + r1 * math.cos(ang - w_ang)
        y_base1 = cy + r1 * math.sin(ang - w_ang)
        x_tip = cx + r2 * math.cos(ang)
        y_tip = cy + r2 * math.sin(ang)
        x_base2 = cx + r1 * math.cos(ang + w_ang)
        y_base2 = cy + r1 * math.sin(ang + w_ang)

        cp_r = r2 * 0.92
        cp1_x = cx + cp_r * math.cos(ang - w_ang * 0.5)
        cp1_y = cy + cp_r * math.sin(ang - w_ang * 0.5)
        cp2_x = cx + cp_r * math.cos(ang + w_ang * 0.5)
        cp2_y = cy + cp_r * math.sin(ang + w_ang * 0.5)

        elements.append(f'<path d="M {x_base1:.1f},{y_base1:.1f} Q {cp1_x:.1f},{cp1_y:.1f} {x_tip:.1f},{y_tip:.1f} Q {cp2_x:.1f},{cp2_y:.1f} {x_base2:.1f},{y_base2:.1f}" stroke="#F3D5B5" stroke-width="1.2" fill="none" />')
        
        # Inner echoed petal arc
        inner_tip_x = cx + (r2 - 22) * math.cos(ang)
        inner_tip_y = cy + (r2 - 22) * math.sin(ang)
        elements.append(f'<path d="M {cx + (r1+15)*math.cos(ang-w_ang*0.6):.1f},{cy + (r1+15)*math.sin(ang-w_ang*0.6):.1f} Q {cp1_x*0.96:.1f},{cp1_y*0.96:.1f} {inner_tip_x:.1f},{inner_tip_y:.1f} Q {cp2_x*0.96:.1f},{cp2_y*0.96:.1f} {cx + (r1+15)*math.cos(ang+w_ang*0.6):.1f},{cy + (r1+15)*math.sin(ang+w_ang*0.6):.1f}" stroke="#F3D5B5" stroke-width="0.9" fill="none" stroke-opacity="0.8" />')

        # Dotwork at tip
        dot_x = cx + (r2 + 10) * math.cos(ang)
        dot_y = cy + (r2 + 10) * math.sin(ang)
        elements.append(f'<circle cx="{dot_x:.1f}" cy="{dot_y:.1f}" r="2.2" fill="#F3D5B5" />')

    # 5. Accent diamond star dots along outer rim
    for i in range(32):
        ang = (i / 32) * 2 * math.pi
        px = cx + 275 * math.cos(ang)
        py = cy + 275 * math.sin(ang)
        elements.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="1.5" fill="#F3D5B5" opacity="0.85" />')

    inner_svg = "\n  ".join(elements)
    svg_content = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <g id="mandala-group">
  {inner_svg}
  </g>
</svg>"""

    save_text_to_all(svg_content, "mandala-watermark.svg")


if __name__ == "__main__":
    print("Beginning asset generation...")
    generate_floral_top_left()
    generate_floral_bottom_right()
    generate_lanterns()
    generate_petals()
    generate_mughal_arch_svg()
    generate_mandala_svg()
    print("All assets successfully generated!")
