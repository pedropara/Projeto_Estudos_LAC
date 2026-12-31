"""
Gera versões WebP otimizadas (quality=80, method=6, resolução original preservada)
para todas as imagens .jpg em assets/, mantendo os arquivos .jpg originais para
fallback no elemento <picture>.
"""
import glob
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    pattern = os.path.join(ROOT, "assets", "**", "*.jpg")
    jpgs = sorted(glob.glob(pattern, recursive=True))
    if not jpgs:
        print("Nenhuma imagem .jpg encontrada em assets/.")
        return

    total_jpg = 0
    total_webp = 0
    converted = 0

    for jpg_path in jpgs:
        webp_path = os.path.splitext(jpg_path)[0] + ".webp"
        total_jpg += os.path.getsize(jpg_path)
        with Image.open(jpg_path) as im:
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGB")
            im.save(webp_path, format="WEBP", quality=80, method=6)
        total_webp += os.path.getsize(webp_path)
        converted += 1

    saving_pct = (1.0 - (total_webp / total_jpg)) * 100.0 if total_jpg else 0.0
    print(
        f"WebP gerado para {converted} imagens: "
        f"{total_jpg / 1024 / 1024:.2f} MB (JPG) -> {total_webp / 1024 / 1024:.2f} MB (WebP) "
        f"({saving_pct:.1f}% menor)"
    )


if __name__ == "__main__":
    main()
