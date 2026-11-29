"""Optimize and verify SOLACE README showcase captures.

Reads the manifest written by scripts/capture-showcase.mjs, converts the PNG
source captures to WebP, and verifies dimensions and non-blankness. WebP files
are written to docs/screenshots/showcase/; no site asset is touched.

    python scripts/optimize-showcase.py
"""

from __future__ import annotations

import json
from pathlib import Path

from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parent.parent
SOURCE_DIR = ROOT / "artifacts" / "screenshots" / "showcase-source"
OUT_DIR = ROOT / "docs" / "screenshots" / "showcase"
MANIFEST_PATH = SOURCE_DIR / "manifest.json"

EXPECTED_NAMES = {
    "hero-desktop.webp",
    "featured-menu.webp",
    "full-menu.webp",
    "story.webp",
    "gallery.webp",
    "visit.webp",
    "hero-mobile.webp",
    "menu-mobile.webp",
    "gallery-mobile.webp",
}


def expected_size(capture: dict) -> tuple[int, int]:
    width = int(capture["expectedWidth"])
    if capture["mode"] == "viewport":
        return width, int(capture["expectedHeight"])
    element = capture["geometry"]["element"]
    return width, int(element["height"])


def main() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    captures = manifest["captures"]
    if {f"{capture['name']}.webp" for capture in captures} != EXPECTED_NAMES:
        raise SystemExit("Showcase manifest does not contain exactly the nine expected captures")
    if any(not result["ok"] for capture in captures for result in capture.get("decodeResults", [])):
        raise SystemExit("Manifest records a failed image decode")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    summary = []

    for capture in captures:
        name = f"{capture['name']}.webp"
        source = SOURCE_DIR / f"{capture['name']}.png"
        destination = OUT_DIR / name
        expected = expected_size(capture)
        if not source.exists():
            raise SystemExit(f"Missing source capture: {source}")

        with Image.open(source) as opened:
            image = opened.convert("RGB")
            # Playwright's element screenshot can include a couple of painted
            # edge pixels beyond the JS bounding box; allow a 4px tolerance.
            if (
                abs(image.width - expected[0]) > 4
                or abs(image.height - expected[1]) > 4
            ):
                raise SystemExit(
                    f"{name}: expected ~{expected[0]}x{expected[1]}, got {image.size}"
                )
            gray = image.convert("L")
            stddev = ImageStat.Stat(gray).stddev[0]
            sample = image.resize((240, 135))
            unique_sample = len(set(sample.get_flattened_data()))
            if stddev < 8 or unique_sample < 300:
                raise SystemExit(
                    f"{name}: appears blank (stddev={stddev:.2f}, unique={unique_sample})"
                )
            image.save(
                destination,
                format="WEBP",
                quality=88,
                method=6,
                exact=True,
            )

        summary.append(
            {
                "file": f"docs/screenshots/showcase/{name}",
                "section": capture["heading"],
                "viewport": capture["viewport"],
                "size": list(expected),
                "pngBytes": source.stat().st_size,
                "webpBytes": destination.stat().st_size,
                "stddev": round(stddev, 2),
                "uniqueSample": unique_sample,
            }
        )
        print(
            f"{name:22} {expected[0]}x{expected[1]:<5} "
            f"{source.stat().st_size:>9,} -> {destination.stat().st_size:>9,} bytes "
            f"std={stddev:.1f} unique={unique_sample}"
        )

    report_path = SOURCE_DIR / "optimize-summary.json"
    report_path.write_text(
        json.dumps(
            {
                "capturedAt": manifest["capturedAt"],
                "baseUrl": manifest["baseUrl"],
                "quality": 88,
                "method": 6,
                "files": summary,
                "consoleMessages": manifest["consoleMessages"],
                "networkFailures": manifest["networkFailures"],
            },
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"Summary: {report_path.relative_to(ROOT).as_posix()}")


if __name__ == "__main__":
    main()
