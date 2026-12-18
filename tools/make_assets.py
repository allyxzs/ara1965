#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif (PIL, deterministic)."""
import math, os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACC = (52, 211, 153)
BG, PANEL, LINE, TXT, MUT = (11,15,23), (22,32,47), (38,52,76), (232,237,245), (159,176,199)
TITLE = 'Mexican Salsa and Tortilla Lab'
SUB = 'Salsas, tortillas and taco assembly, scaled in the molcajete.'
STATS = [('Heat score', 4), ('Salsa per taco (g)', 41.7), ('Masa (g)', 336), ('Keeps (days)', 5)]
N = 1965

def font(size, bold=False):
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    for base in ("/usr/share/fonts/truetype/dejavu/", "/usr/share/fonts/"):
        p = base + name
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def motif(d, cx, cy, s, phase=0.0):
    # Molcajete: three-legged stone bowl, green salsa, tejolote, tortilla stack.
    bob = 3*math.sin(phase)
    d.ellipse([cx-128*s, cy-52*s+bob*s, cx+44*s, cy-14*s+bob*s], fill=(18,53,40), outline=ACC, width=4)
    d.ellipse([cx-114*s, cy-48*s+bob*s, cx+30*s, cy-20*s+bob*s], fill=ACC)
    for dx, dy, col in ((-84,-40,(167,243,208)), (-44,-30,(6,95,70)), (-8,-42,(167,243,208)), (-62,-26,(248,250,252))):
        d.ellipse([cx+(dx-6)*s, cy+(dy-5+bob)*s, cx+(dx+6)*s, cy+(dy+5+bob)*s], fill=col)
    d.polygon([(cx-128*s, cy-34*s), (cx+44*s, cy-34*s), (cx+22*s, cy+38*s), (cx-106*s, cy+38*s)],
              fill=PANEL, outline=LINE, width=3)
    for dx in (-92, -42, 8):
        d.polygon([(cx+dx*s, cy+38*s), (cx+(dx+22)*s, cy+38*s), (cx+(dx+18)*s, cy+72*s), (cx+(dx+2)*s, cy+72*s)],
                  fill=PANEL, outline=LINE, width=3)
    px, py = cx+38*s, cy-96*s+bob*s
    d.line([px, py, cx-6*s, cy-30*s], fill=(43,60,88), width=int(20*s))
    d.line([px, py, cx-6*s, cy-30*s], fill=ACC, width=max(2, int(3*s)))
    d.ellipse([px-13*s, py-13*s, px+13*s, py+13*s], fill=(43,60,88), outline=ACC, width=3)
    for i, col in enumerate(((245,217,168), (251,231,189), (255,243,214))):
        y = cy+(26-i*13)*s
        d.ellipse([cx+66*s, y-11*s, cx+140*s, y+11*s], fill=col)
    d.polygon([(cx+78*s, cy+58*s), (cx+128*s, cy+44*s), (cx+136*s, cy+66*s), (cx+92*s, cy+76*s)], fill=(220,38,38))
    d.line([cx+80*s, cy+56*s, cx+70*s, cy+42*s], fill=ACC, width=max(2, int(4*s)))

def frame(wpx, hpx, phase=0.0, full=True):
    img = Image.new("RGB", (wpx, hpx), BG)
    d = ImageDraw.Draw(img)
    for i in range(160):
        d.line([(wpx-i*3, 0), (wpx, i*2)], fill=tuple(int(BG[c]+(ACC[c]-BG[c])*0.10*(1-i/160)) for c in range(3)))
    d.text((48, 40), f"ara{N}", font=font(30, True), fill=ACC)
    d.text((48, 82), TITLE, font=font(44 if full else 34, True), fill=TXT)
    d.text((48, 140 if full else 128), SUB[:74], font=font(21), fill=MUT)
    for i, lab in enumerate(("EN", "PT", "ES")):
        x = wpx-250+i*66
        d.rounded_rectangle([x, 44, x+56, 84], radius=20, fill=ACC if i == 0 else PANEL, outline=LINE)
        d.text((x+14, 54), lab, font=font(19, True), fill=BG if i == 0 else MUT)
    motif(d, wpx//2, int(hpx*0.52), 1.45 if full else 1.05, phase)
    if full:
        cw = (wpx-96-3*16)//4
        for i, (lab, val) in enumerate(STATS[:4]):
            x = 48+i*(cw+16); y = hpx-168
            d.rounded_rectangle([x, y, x+cw, y+118], radius=18, fill=PANEL, outline=LINE, width=2)
            d.text((x+20, y+18), str(val), font=font(38, True), fill=ACC)
            d.text((x+20, y+72), lab.upper()[:26], font=font(16, True), fill=MUT)
    return img

def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(1280, 800).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(800, 500, phase=i*0.45, full=False) for i in range(14)]
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=110, loop=0)
    print("assets ok")

if __name__ == "__main__":
    main()
