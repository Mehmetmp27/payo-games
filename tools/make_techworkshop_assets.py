"""Tech Workshop Simulator 3D -> website assets (WebP)."""
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent.parent
OUT = HERE / "assets" / "techworkshop"
OUT.mkdir(parents=True, exist_ok=True)
SRC = Path(r"C:/PayoGames/Releases/TechWorkshop3D/StoreAssets")


def shrink(path: Path, width: int, quality: int, out: Path) -> None:
    im = Image.open(path).convert("RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(out, "WEBP", quality=quality, method=6)
    print(f"  {out.relative_to(HERE)}  {im.width}x{im.height}  {out.stat().st_size / 1024:.0f} KB")


print("Cover")
shrink(SRC / "itch_cover_630x500.png", 630, 88, OUT / "cover_630x500.webp")

print("Screenshots")
for src in sorted((SRC / "screenshots").glob("*.png")):
    shrink(src, 1280, 78, OUT / f"{src.stem}.webp")
