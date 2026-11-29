"""Download and optimize the demo's locally hosted fonts and photography.

The image URLs are fixed Unsplash CDN URLs (not random endpoints). Sources and
licensing are documented in docs/asset-manifest.md. The supplied reference
JPEGs are deliberately not used as website photography.
"""

from __future__ import annotations

import io
import urllib.request
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
FONT_DIR = ROOT / "public" / "fonts"
IMAGE_DIR = ROOT / "public" / "images"

FONT_SOURCES = {
    "bowlby-one-sc-latin.woff2": "https://fonts.gstatic.com/s/bowlbyonesc/v27/DtVlJxerQqQm37tzN3wMug9P_g_2og.woff2",
    "bowlby-one-sc-latin-ext.woff2": "https://fonts.gstatic.com/s/bowlbyonesc/v27/DtVlJxerQqQm37tzN3wMug9P_gH2ojhN.woff2",
    "manrope-latin.woff2": "https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSg.woff2",
    "manrope-latin-ext.woff2": "https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggmxSuXd.woff2",
}

# name, Unsplash CDN photo id, output aspect ratio, (small width, large width)
IMAGE_SOURCES = [
    ("hero-latte", "1509042239860-f550ce710b93", (3, 4), (900, 1400)),
    ("menu-espresso", "1497935586351-b67a49e012bf", (4, 5), (720, 1080)),
    ("menu-flat-white", "1495474472287-4d71bcdd2085", (4, 5), (720, 1080)),
    ("menu-croissant", "1555507036-ab1f4038808a", (4, 5), (720, 1080)),
    ("story-barista", "1442512595331-e89e73853f31", (4, 3), (900, 1400)),
    ("gallery-interior", "1554118811-1e0d58224f24", (4, 5), (720, 1080)),
    ("gallery-pastry", "1517433670267-08bbd4be890f", (1, 1), (720, 1080)),
    ("gallery-matcha", "1515823064-d6e0c04616a7", (3, 4), (720, 1080)),
    ("gallery-biscuit", "1558961363-fa8fdf82db35", (4, 3), (720, 1080)),
]

HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; SolaceDemoAssetPrep/1.0)"}


def fetch(url: str) -> bytes:
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=45) as response:
        return response.read()


def save_fonts() -> None:
    FONT_DIR.mkdir(parents=True, exist_ok=True)
    for filename, url in FONT_SOURCES.items():
        data = fetch(url)
        (FONT_DIR / filename).write_bytes(data)
        print(f"font  {filename:32} {len(data):>8,} bytes")


def save_images() -> None:
    IMAGE_DIR.mkdir(parents=True, exist_ok=True)
    for name, photo_id, (rw, rh), widths in IMAGE_SOURCES:
        for width in widths:
            height = round(width * rh / rw)
            url = (
                f"https://images.unsplash.com/photo-{photo_id}"
                f"?fm=jpg&fit=crop&crop=entropy&w={width}&h={height}&q=84"
            )
            raw = fetch(url)
            with Image.open(io.BytesIO(raw)) as source:
                image = ImageOps.exif_transpose(source).convert("RGB")
                if image.size != (width, height):
                    image = ImageOps.fit(image, (width, height))
                output = IMAGE_DIR / f"{name}-{width}.webp"
                image.save(output, "WEBP", quality=82, method=6)
                print(
                    f"image {output.name:32} {image.width}x{image.height} "
                    f"{output.stat().st_size:>8,} bytes"
                )


if __name__ == "__main__":
    save_fonts()
    save_images()
