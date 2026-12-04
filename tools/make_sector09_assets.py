import io
import os
from PIL import Image

SRC = r"C:\PayoGames\Releases\Sector09\StoreAssets"
OUT = r"C:\PayoGames\Website\assets\sector09"
os.makedirs(OUT, exist_ok=True)

jobs = [
    ("itch_cover_630x500.png", "cover_630x500.webp", 0, 82),
    ("steam_header_460x215.png", "header_460x215.webp", 0, 84),
    ("steam_library_600x900.png", "library_600x900.webp", 0, 82),
    ("screenshots/a-title.png", "shot_title.webp", 1280, 80),
    ("screenshots/b-shift7-portrait.png", "shot_portrait.webp", 1280, 80),
    ("screenshots/d-manual.png", "shot_manual.webp", 1280, 80),
    ("screenshots/e-mimic-alarm.png", "shot_alarm.webp", 1280, 80),
    ("screenshots/k-title-tr.png", "shot_title_tr.webp", 1280, 80),
]

for src, dst, width, quality in jobs:
    p = os.path.join(SRC, src)
    im = Image.open(p).convert("RGB")
    if width and im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    out = os.path.join(OUT, dst)
    im.save(out, "WEBP", quality=quality, method=6)
    print(f"{dst:22s} {im.width}x{im.height}  {os.path.getsize(out)//1024} KB")
