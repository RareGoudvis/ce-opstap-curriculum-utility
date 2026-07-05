"""Render the goldfish-with-glasses-and-tophat extension icon.

Draws at a large supersampled size with Pillow primitives, then downscales
to 128 / 48 / 16 px with LANCZOS for crisp toolbar icons.
"""
import os
import math
from PIL import Image, ImageDraw

S = 1024  # supersample canvas
CX, CY = S // 2, int(S * 0.56)

ORANGE      = (247, 148, 47, 255)
ORANGE_DARK = (223, 118, 20, 255)
ORANGE_LITE = (255, 183, 94, 255)
BELLY       = (255, 214, 150, 255)
BLACK       = (28, 28, 32, 255)
DARKGREY    = (52, 54, 62, 255)
WHITE       = (255, 255, 255, 255)
GLASS       = (60, 62, 70, 255)
WATER       = (208, 236, 245, 255)


def rot(px, py, cx, cy, deg):
    a = math.radians(deg)
    dx, dy = px - cx, py - cy
    return (cx + dx * math.cos(a) - dy * math.sin(a),
            cy + dx * math.sin(a) + dy * math.cos(a))


def main():
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # soft round water background
    pad = int(S * 0.02)
    d.ellipse([pad, pad, S - pad, S - pad], fill=WATER)

    body_w, body_h = int(S * 0.40), int(S * 0.30)

    # --- tail fin (behind body, to the right) ---
    tail = [
        (CX + int(body_w * 0.75), CY),
        (CX + int(body_w * 1.55), CY - int(body_h * 0.85)),
        (CX + int(body_w * 1.35), CY),
        (CX + int(body_w * 1.55), CY + int(body_h * 0.85)),
    ]
    d.polygon(tail, fill=ORANGE_DARK)

    # --- top + bottom fins ---
    d.polygon([
        (CX + int(body_w * 0.1), CY - body_h + 10),
        (CX + int(body_w * 0.6), CY - body_h - int(body_h * 0.55)),
        (CX + int(body_w * 0.7), CY - body_h + 20),
    ], fill=ORANGE_DARK)
    d.polygon([
        (CX + int(body_w * 0.1), CY + body_h - 10),
        (CX + int(body_w * 0.55), CY + body_h + int(body_h * 0.5)),
        (CX + int(body_w * 0.7), CY + body_h - 20),
    ], fill=ORANGE_DARK)

    # --- body ---
    bx0, by0 = CX - body_w, CY - body_h
    bx1, by1 = CX + body_w, CY + body_h
    d.ellipse([bx0, by0, bx1, by1], fill=ORANGE)
    # belly highlight
    d.ellipse([bx0 + int(body_w * 0.2), CY - int(body_h * 0.15),
               bx1 - int(body_w * 0.35), by1 - int(body_h * 0.08)], fill=BELLY)
    # top sheen
    d.ellipse([bx0 + int(body_w * 0.25), by0 + int(body_h * 0.12),
               CX + int(body_w * 0.2), CY - int(body_h * 0.25)], fill=ORANGE_LITE)

    # --- pectoral fin ---
    d.polygon([
        (CX + int(body_w * 0.15), CY + int(body_h * 0.2)),
        (CX + int(body_w * 0.7), CY + int(body_h * 0.55)),
        (CX + int(body_w * 0.35), CY + int(body_h * 0.7)),
    ], fill=ORANGE_LITE)

    # --- eye (fish faces left) ---
    ex, ey = CX - int(body_w * 0.42), CY - int(body_h * 0.05)
    er = int(body_h * 0.30)
    d.ellipse([ex - er, ey - er, ex + er, ey + er], fill=WHITE)
    pr = int(er * 0.55)
    d.ellipse([ex - pr - 6, ey - pr, ex + pr - 6, ey + pr], fill=BLACK)
    gr = int(pr * 0.35)
    d.ellipse([ex - gr - 12, ey - gr - 4, ex + gr - 12, ey + gr - 4], fill=WHITE)

    # --- mouth ---
    mx, my = CX - int(body_w * 0.88), CY + int(body_h * 0.42)
    d.arc([mx - 40, my - 30, mx + 60, my + 40], start=20, end=160, fill=ORANGE_DARK, width=14)

    # --- round glasses over the eye ---
    lens_r = int(er * 1.05)
    # left lens (over eye)
    lx, ly = ex, ey
    d.ellipse([lx - lens_r, ly - lens_r, lx + lens_r, ly + lens_r], outline=GLASS, width=18)
    # right lens (toward body center)
    rx = ex + int(lens_r * 2.15)
    d.ellipse([rx - lens_r, ly - lens_r, rx + lens_r, ly + lens_r], outline=GLASS, width=18)
    # bridge
    d.line([lx + lens_r, ly - int(lens_r * 0.2), rx - lens_r, ly - int(lens_r * 0.2)], fill=GLASS, width=16)
    # temple arm toward head edge
    d.line([lx - lens_r, ly, lx - lens_r - int(body_w * 0.15), ly - int(body_h * 0.1)], fill=GLASS, width=16)

    # --- top hat, tilted, sitting on the head ---
    hat = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    hd = ImageDraw.Draw(hat)
    hcx = CX - int(body_w * 0.15)
    brim_y = CY - int(body_h * 0.95)
    brim_w = int(body_w * 0.85)
    # brim
    hd.ellipse([hcx - brim_w, brim_y - 22, hcx + brim_w, brim_y + 40], fill=BLACK)
    # crown
    crown_w = int(brim_w * 0.62)
    crown_h = int(body_h * 1.25)
    hd.rectangle([hcx - crown_w, brim_y - crown_h, hcx + crown_w, brim_y + 6], fill=DARKGREY)
    hd.ellipse([hcx - crown_w, brim_y - crown_h - 20, hcx + crown_w, brim_y - crown_h + 20], fill=BLACK)
    # red band
    hd.rectangle([hcx - crown_w, brim_y - int(crown_h * 0.28), hcx + crown_w, brim_y - int(crown_h * 0.12)],
                 fill=(196, 52, 52, 255))
    hat = hat.rotate(-14, resample=Image.BICUBIC, center=(hcx, brim_y))
    img.alpha_composite(hat)

    # --- downscale + export ---
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "icons")
    os.makedirs(out_dir, exist_ok=True)
    for size in (128, 48, 16):
        img.resize((size, size), Image.LANCZOS).save(os.path.join(out_dir, f"icon{size}.png"))
    img.resize((256, 256), Image.LANCZOS).save(os.path.join(out_dir, "preview256.png"))
    print("wrote icons ->", out_dir)


if __name__ == "__main__":
    main()
