"""Asset pipeline for the PAYO GAMES website.

Reads brand + itch.io release assets, writes web-optimised copies into
assets/ (WebP + JPEG fallbacks, og image, favicon, touch icon).
Run from the Website folder:  python tools/optimize_assets.py
"""
from pathlib import Path

from PIL import Image, ImageChops

HERE = Path(__file__).resolve().parent.parent
ASSETS = HERE / "assets"
SHOTS = ASSETS / "screenshots"
RELEASE = Path(r"C:/PayoGames/Releases/DeadmansReel_itch")
BG = (8, 11, 15)
AMBER = (242, 153, 0)
CREAM = (244, 241, 234)


def report(path: Path) -> None:
    print(f"  {path.relative_to(HERE)}  {path.stat().st_size / 1024:.0f} KB")


def shrink(path: Path, size: int, quality: int, fmt: str) -> None:
    im = Image.open(path).convert("RGB")
    im.thumbnail((size, size), Image.LANCZOS)
    out = path.with_suffix(f".{fmt}")
    if fmt == "webp":
        im.save(out, "WEBP", quality=quality, method=6)
    else:
        im.save(out, "JPEG", quality=quality, optimize=True, progressive=True)
    report(out)


print("Screenshots (1920x1080 -> 1280 wide, webp + jpg)")
for src in sorted(SHOTS.glob("*.png")):
    shrink(src, 1280, 78, "webp")
    shrink(src, 1280, 82, "jpg")

print("Cover")
shrink(ASSETS / "cover_630x500.png", 630, 88, "webp")

print("OG / social image 1200x630")
og = Image.new("RGB", (1200, 630), BG)
cover = Image.open(ASSETS / "cover_630x500.png").convert("RGB")
cover = cover.resize((630, 500), Image.LANCZOS)
og.paste(cover, (285, 65))
og.save(ASSETS / "og_image.png", "PNG", optimize=True)
report(ASSETS / "og_image.png")

print("Icons")
icon = Image.open(ASSETS / "logo" / "Payo_Games_Icon_512.png").convert("RGBA")
icon.resize((180, 180), Image.LANCZOS).save(ASSETS / "apple-touch-icon.png", "PNG", optimize=True)
report(ASSETS / "apple-touch-icon.png")
icon.resize((192, 192), Image.LANCZOS).save(ASSETS / "icon-192.png", "PNG", optimize=True)
report(ASSETS / "icon-192.png")

print("Favicon")
mark = Image.new("RGBA", (100, 118), (0, 0, 0, 0))
mark.paste(icon.resize((100, 118), Image.LANCZOS))
bbox = ImageChops.difference(mark, Image.new("RGBA", mark.size, (0, 0, 0, 0))).getbbox()
print("  mark bbox", bbox)
