"""Converts Blender Cycles PNG renders into optimized WebP assets in public/blender/.

Preserves public/blender/hero_empty.webp (Act I empty plate hero) and packs:
- public/blender/plate_served.webp (Act III served plate finale)
- public/blender/frames/frame_0001..0048.webp (Act II hiki-kiri salmon cut scroll sequence)
"""

from pathlib import Path
from PIL import Image

SRC_DIR = Path(r"C:\Users\Homework\orca\Portfolio-\scripts\blender_out")
FRAMES_SRC = SRC_DIR / "frames"
OUT_DIR = Path(r"C:\Users\Homework\orca\Portfolio-\public\blender")
FRAMES_OUT = OUT_DIR / "frames"


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    FRAMES_OUT.mkdir(parents=True, exist_ok=True)

    served_png = SRC_DIR / "plate_served.png"
    if served_png.exists():
        im = Image.open(served_png).convert("RGB")
        served_webp = OUT_DIR / "plate_served.webp"
        im.save(served_webp, "WEBP", quality=88, method=6)
        print(f"SERVED -> {served_webp} ({served_webp.stat().st_size // 1024}KB)")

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
