"""
Gera os ícones PNG para PWA (192x192, 512x512, maskable 512x512 e apple-touch-icon 180x180)
em assets/icons/ usando Pillow (com supersampling 4x para bordas suaves e nítidas).
"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "assets", "icons")
os.makedirs(OUT_DIR, exist_ok=True)

BG_TEAL = (15, 118, 110, 255)      # #0f766e
ACCENT_MINT = (45, 212, 191, 255)  # #2dd4bf
ACCENT_SOFT = (45, 212, 191, 115)
WHITE = (255, 255, 255, 255)
WHITE_SOFT = (255, 255, 255, 215)
WHITE_FAINT = (255, 255, 255, 175)


def render_icon(size: int, maskable: bool = False, rounded: bool = True) -> Image.Image:
    scale = 4
    canvas = size * scale
    img = Image.new("RGBA", (canvas, canvas), (0, 0, 0, 0) if (rounded and not maskable) else BG_TEAL)
    draw = ImageDraw.Draw(img)

    if maskable:
        draw.rectangle([0, 0, canvas, canvas], fill=BG_TEAL)
        # Área segura interna (~60% central = margem de 20% de cada lado)
        pad = int(canvas * 0.16)
        inner = canvas - 2 * pad
        cx = canvas / 2
        cy = canvas / 2
        s = inner / 512.0
    else:
        if rounded:
            draw.rounded_rectangle([0, 0, canvas - 1, canvas - 1], radius=int(canvas * 0.21), fill=BG_TEAL)
            inset = int(canvas * 0.047)
            draw.rounded_rectangle(
                [inset, inset, canvas - inset, canvas - inset],
                radius=int(canvas * 0.172),
                outline=ACCENT_SOFT,
                width=max(2, int(canvas * 0.02)),
            )
        else:
            draw.rectangle([0, 0, canvas, canvas], fill=BG_TEAL)
        cx = canvas / 2
        cy = canvas / 2
        s = canvas / 512.0

    def pt(x, y):
        return (cx + (x - 256) * s, cy + (y - 256) * s)

    def box(x1, y1, x2, y2):
        p1 = pt(x1, y1)
        p2 = pt(x2, y2)
        return [p1[0], p1[1], p2[0], p2[1]]

    # Tampa do tubo
    draw.rounded_rectangle(box(196, 98, 316, 128), radius=14 * s, fill=ACCENT_MINT)

    # Líquido interno no fundo arredondado do tubo
    draw.rectangle(box(226, 232, 286, 316), fill=ACCENT_MINT)
    draw.ellipse(box(226, 286, 286, 354), fill=ACCENT_MINT)

    # Corpo branco do tubo (laterais + arco inferior)
    stroke_w = max(2, int(24 * s))
    draw.line([pt(214, 128), pt(214, 314)], fill=WHITE, width=stroke_w)
    draw.line([pt(298, 128), pt(298, 314)], fill=WHITE, width=stroke_w)
    draw.arc(box(214, 272, 298, 366), start=0, end=180, fill=WHITE, width=stroke_w)
    draw.line([pt(206, 128), pt(306, 128)], fill=WHITE, width=max(2, int(14 * s)))

    # Graduações sutis na lateral do tubo
    for gy in (166, 198, 230):
        draw.line([pt(232, gy), pt(254, gy)], fill=WHITE_FAINT, width=max(2, int(8 * s)))

    # Bolhas
    draw.ellipse(box(246, 266, 268, 288), fill=WHITE_SOFT)
    draw.ellipse(box(238, 240, 252, 254), fill=WHITE_FAINT)

    # Base horizontal
    draw.rounded_rectangle(box(144, 392, 368, 416), radius=12 * s, fill=WHITE)

    # Pequena cruz médica à direita superior
    draw.rounded_rectangle(box(338, 134, 360, 190), radius=4 * s, fill=ACCENT_MINT)
    draw.rounded_rectangle(box(321, 151, 377, 173), radius=4 * s, fill=ACCENT_MINT)

    return img.resize((size, size), Image.Resampling.LANCZOS)


def main():
    targets = [
        ("icon-192.png", 192, False, True),
        ("icon-512.png", 512, False, True),
        ("icon-maskable-512.png", 512, True, False),
        ("apple-touch-icon.png", 180, False, False),
    ]
    for fname, size, maskable, rounded in targets:
        out_path = os.path.join(OUT_DIR, fname)
        im = render_icon(size, maskable=maskable, rounded=rounded)
        if not rounded or maskable:
            im = im.convert("RGB")
        im.save(out_path, optimize=True)
        print(f"Gerado: {out_path} ({os.path.getsize(out_path)} bytes)")


if __name__ == "__main__":
    main()
