"""Converts Blender Cycles PNG renders into optimized WebP assets in public/blender/."""

from pathlib import Path
from PIL import Image

SRC_DIR = Path(r"C:\Users\Homework\orca\Portfolio-\scripts\blender_out")
FRAMES_SRC = SRC_DIR / "frames"
OUT_DIR = Path(r"C:\Users\Homework\orca\Portfolio-\public\blender")
FRAMES_OUT = OUT_DIR / "frames"


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    FRAMES_OUT.mkdir(parents=True, exist_ok=True)

    hero_png = SRC_DIR / "hero.png"
    if hero_png.exists():
        im = Image.open(hero_png).convert("RGB")
        hero_webp = OUT_DIR / "hero.webp"
        im.save(hero_webp, "WEBP", quality=88, method=6)
        print(f"HERO -> {hero_webp} ({hero_webp.stat().st_size // 1024}KB)")

    frames = sorted(FRAMES_SRC.glob("frame_*.png"))
    total_kb = 0
    for f in frames:
        im = Image.open(f).convert("RGB")
        out_p = FRAMES_OUT / f.with_suffix(".webp").name
        im.save(out_p, "WEBP", quality=80, method=5)
        total_kb += out_p.stat().st_size // 1024
    print(f"FRAMES -> {len(frames)} WebP files ({total_kb}KB total, avg {total_kb // max(len(frames), 1)}KB/frame)")


if __name__ == "__main__":
    main()
