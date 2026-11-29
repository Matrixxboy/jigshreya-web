"""
Generates 4 high-res romantic portrait illustrations for the Romantic Moments Gallery:
1. romantic-1.png: Royal Palace Stroll (Couple in royal attire at sunset palace)
2. romantic-2.png: Golden Hour Embrace (Intimate romantic portrait with warm ambient glow)
3. romantic-3.png: The Royal Proposal (Twilight proposal with fairy lights & lanterns)
4. romantic-4.png: Celebration of Love (Joyful laughter with falling petals)
"""

import os
import math
from PIL import Image, ImageDraw, ImageFilter

OUT_DIRS = [
    os.path.join(os.path.dirname(__file__), "assets"),
    os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "assets"))
]

for d in OUT_DIRS:
    os.makedirs(d, exist_ok=True)

def save_gallery_img(img, filename):
    for d in OUT_DIRS:
        p = os.path.join(d, filename)
        img.save(p, "PNG")
    print(f"Saved {filename}")

def create_romantic_1():
    # 600x750 Royal Palace Stroll
    W, H = 600, 750
    img = Image.new("RGBA", (W, H), (0,0,0,255))
    draw = ImageDraw.Draw(img)

    # Gradient sky: warm dusk gold to wine burgundy
    for y in range(H):
        t = y / H
        r = int(247 * (1 - t) + 74 * t)
        g = int(215 * (1 - t) + 10 * t)
        b = int(181 * (1 - t) + 38 * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

    # Distant Mughal domes & palace silhouette
    dome_col = (50, 8, 26, 230)
    # Main dome
    draw.ellipse([220, 280, 380, 440], fill=dome_col)
    draw.polygon([(290, 240), (310, 240), (300, 210)], fill=dome_col)
    # Side domes
    draw.ellipse([80, 330, 200, 450], fill=dome_col)
    draw.ellipse([400, 330, 520, 450], fill=dome_col)
    # Palace arches base
    draw.rectangle([0, 420, W, H], fill=(58, 8, 30, 255))

    # Warm starlight & fairy bokeh
    for _ in range(40):
        bx = int((_ * 37) % W)
        by = int((_ * 43) % 400)
        draw.ellipse([bx - 3, by - 3, bx + 3, by + 3], fill=(255, 235, 170, 180))

    # Elegant royal couple silhouette in center foreground
    cx, cy = 300, 550
    # Groom silhouette in Sherwani & Turban
    g_pts = [
        (cx - 60, cy + 180),
        (cx - 20, cy + 180),
        (cx - 15, cy + 50),
        (cx - 40, cy - 30),  # chest
        (cx - 30, cy - 80),  # neck
        (cx - 45, cy - 110), # turban
        (cx - 20, cy - 125),
        (cx - 10, cy - 90),
        (cx - 20, cy + 50),
    ]
    draw.polygon(g_pts, fill=(28, 4, 15, 255))

    # Bride silhouette in flowing Lehanga & Dupatta
    b_pts = [
        (cx + 80, cy + 180),
        (cx - 10, cy + 180),
        (cx + 10, cy + 60),
        (cx + 25, cy - 25),  # waist
        (cx + 20, cy - 75),  # head
        (cx + 38, cy - 95),  # bun/dupatta
        (cx + 55, cy - 65),
        (cx + 45, cy + 40),
        (cx + 85, cy + 130),
    ]
    draw.polygon(b_pts, fill=(35, 5, 18, 255))

    # Subtle gold rim lighting on couple silhouettes
    draw.line([(cx - 10, cy - 90), (cx + 15, cy - 25), (cx + 35, cy + 70)], fill=(243, 213, 181, 160), width=2)
    # Intertwined hands
    draw.ellipse([cx - 5, cy + 50, cx + 15, cy + 65], fill=(243, 213, 181, 200))

    # Warm vignette
    blur_img = img.filter(ImageFilter.GaussianBlur(radius=0.5))
    save_gallery_img(blur_img, "romantic-1.png")

def create_romantic_2():
    # 600x750 Golden Hour Embrace
    W, H = 600, 750
    img = Image.new("RGBA", (W, H), (0,0,0,255))
    draw = ImageDraw.Draw(img)

    # Romantic sunset amber gradient
    for y in range(H):
        t = y / H
        r = int(255 * (1 - t) + 120 * t)
        g = int(180 * (1 - t) + 20 * t)
        b = int(70 * (1 - t) + 40 * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

    # Sunburst glow in center
    for rad in range(240, 0, -6):
        alpha = int((1.0 - rad/240) ** 1.5 * 180)
        draw.ellipse([300 - rad, 320 - rad, 300 + rad, 320 + rad], fill=(255, 235, 170, alpha))

    # Romantic foreground embrace silhouette
    cx, cy = 300, 520
    # Head to head silhouette
    draw.ellipse([cx - 40, cy - 140, cx - 5, cy - 95], fill=(32, 6, 18, 255)) # groom head
    draw.ellipse([cx - 8, cy - 135, cx + 28, cy - 90], fill=(32, 6, 18, 255)) # bride head
    # Dupatta veil arching gracefully
    draw.arc([cx - 30, cy - 165, cx + 55, cy - 50], 190, 360, fill=(243, 213, 181, 210), width=3)
    # Bodies embracing
    draw.polygon([(cx - 75, cy + 220), (cx + 85, cy + 220), (cx + 50, cy - 50), (cx - 55, cy - 50)], fill=(32, 6, 18, 255))

    # Floating marigold petals
    for i in range(22):
        px = (i * 73) % W
        py = (i * 91) % H
        draw.ellipse([px, py, px + 12, py + 8], fill=(245, 120, 15, 220))

    save_gallery_img(img, "romantic-2.png")

def create_romantic_3():
    # 600x750 The Hilltop Proposal
    W, H = 600, 750
    img = Image.new("RGBA", (W, H), (0,0,0,255))
    draw = ImageDraw.Draw(img)

    # Night sky with warm lanterns
    for y in range(H):
        t = y / H
        r = int(25 * (1 - t) + 74 * t)
        g = int(8 * (1 - t) + 10 * t)
        b = int(45 * (1 - t) + 38 * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

    # Crescent Moon & Stars
    draw.ellipse([460, 90, 520, 150], fill=(243, 213, 181, 240))
    draw.ellipse([475, 85, 535, 145], fill=(25, 8, 45, 255))

    # Hill outline
    draw.chord([0, 480, W * 1.3, 900], 180, 360, fill=(28, 4, 15, 255))

    # Fairy lights canopy across hill
    for i in range(16):
        lx = 60 + i * 32
        ly = 430 + int(math.sin(i * 0.4) * 20)
        draw.ellipse([lx - 5, ly - 5, lx + 5, ly + 5], fill=(255, 225, 120, 240))
        draw.line([(lx, 0), (lx, ly)], fill=(243, 213, 181, 60), width=1)

    # Proposal Silhouette: Groom on one knee holding ring box, bride touched with hands to cheeks
    cx = 260
    # Groom on knee
    draw.polygon([(cx - 70, 560), (cx - 20, 560), (cx - 15, 520), (cx - 45, 470), (cx - 65, 490)], fill=(18, 2, 10, 255))
    draw.ellipse([cx - 52, 445, cx - 28, 475], fill=(18, 2, 10, 255))
    # Extended arm with ring sparkle
    draw.line([(cx - 30, 485), (cx + 10, 480)], fill=(18, 2, 10, 255), width=5)
    draw.ellipse([cx + 10, 475, cx + 18, 483], fill=(255, 255, 255, 255))

    # Bride standing
    draw.polygon([(cx + 40, 560), (cx + 85, 560), (cx + 65, 480), (cx + 50, 450), (cx + 35, 480)], fill=(18, 2, 10, 255))
    draw.ellipse([cx + 42, 420, cx + 64, 448], fill=(18, 2, 10, 255))
    draw.line([(cx + 45, 450), (cx + 30, 440)], fill=(18, 2, 10, 255), width=3) # hand to cheek

    save_gallery_img(img, "romantic-3.png")

def create_romantic_4():
    # 600x750 Celebration of Love
    W, H = 600, 750
    img = Image.new("RGBA", (W, H), (0,0,0,255))
    draw = ImageDraw.Draw(img)

    # Warm cream and royal wine radiating background
    for y in range(H):
        t = y / H
        r = int(247 * (1 - t) + 85 * t)
        g = int(238 * (1 - t) + 15 * t)
        b = int(211 * (1 - t) + 42 * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

    # Ornate Indian floral arch framing
    for ang in range(0, 180, 10):
        rad = math.radians(ang)
        ax = 300 + 260 * math.cos(rad)
        ay = 340 - 240 * math.sin(rad)
        draw.ellipse([ax - 15, ay - 15, ax + 15, ay + 15], fill=(235, 95, 10, 220))
        draw.ellipse([ax - 8, ay - 8, ax + 8, ay + 8], fill=(255, 205, 30, 240))

    # Center dancing / twirling couple silhouette
    cx, cy = 300, 460
    # Flowing gherdar lehanga twirl
    draw.chord([cx - 110, cy + 50, cx + 110, cy + 220], 0, 180, fill=(35, 5, 18, 255))
    # Groom holding bride's hand above
    draw.polygon([(cx - 40, cy + 180), (cx + 10, cy + 180), (cx, cy), (cx - 30, cy)], fill=(28, 4, 15, 255))
    draw.ellipse([cx - 25, cy - 40, cx - 5, cy - 10], fill=(28, 4, 15, 255))
    draw.ellipse([cx + 15, cy - 35, cx + 35, cy - 5], fill=(35, 5, 18, 255))
    # Raised joined hands
    draw.line([(cx - 15, cy - 25), (cx + 5, cy - 75), (cx + 25, cy - 25)], fill=(243, 213, 181, 230), width=3)

    # Shower of petals around couple
    for p in range(35):
        px = (p * 47) % W
        py = (p * 59) % H
        draw.ellipse([px, py, px + 10, py + 7], fill=(245, 120, 15, 220))

    save_gallery_img(img, "romantic-4.png")

if __name__ == "__main__":
    create_romantic_1()
    create_romantic_2()
    create_romantic_3()
    create_romantic_4()
    print("All romantic gallery images generated successfully!")
