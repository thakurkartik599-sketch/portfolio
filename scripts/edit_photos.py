"""Editorial photo curation & color-grading pipeline for Kartik Thakur's chef portfolio.

Applies per-image rotation, tight editorial cropping (removing pass rails,
table clutter, squeeze bottles, bright reflections), subtle warm-sumi color
grading that preserves authentic food tones, gentle S-curve micro-contrast,
unsharp mask clarity, soft radial vignette, and exports optimized WebP assets
plus a contact sheet for visual QA.
"""

from __future__ import annotations

import json
import os
from dataclasses import dataclass
from pathlib import Path
from typing import Tuple

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageOps, ImageDraw

SRC_DIR = Path(r"C:\Users\Homework\Desktop\food")
OUT_DIR = Path(r"C:\Users\Homework\orca\Portfolio-\public\dishes")
QA_DIR = Path(r"C:\Users\Homework\orca\Portfolio-\scripts\qa")


@dataclass
class PhotoSpec:
    src: str
    out: str
    rotate: int = 0  # CCW degrees in PIL (90 rotates left, -90 rotates right)
    # Crop box in normalized (left, top, right, bottom) AFTER rotation
    crop: Tuple[float, float, float, float] = (0.0, 0.0, 1.0, 1.0)
    max_dim: int = 1600
    exposure: float = 1.0
    contrast: float = 1.06
    saturation: float = 1.04
    warmth: float = 0.0  # subtle positive warms highlights slightly (-1..1)
    shadow_crush: float = 0.04  # pulls blacks slightly toward rich sumi
    vignette: float = 0.24  # edge darkening (0..0.5)
    sharpen: float = 1.15
    quality: int = 86


# Carefully tuned after visually inspecting all 23 source photographs.
SPECS: list[PhotoSpec] = [
    PhotoSpec(
        src="54s.jpeg",
        out="miso-black-cod.webp",
        crop=(0.0, 0.24, 1.0, 0.90),
        max_dim=1400,
        exposure=0.98,
        contrast=1.10,
        saturation=1.06,
        warmth=0.04,
        shadow_crush=0.06,
        vignette=0.28,
        sharpen=1.22,
    ),
    PhotoSpec(
        src="twer.jpeg",
        out="robata-yakitori-trio.webp",
        crop=(0.0, 0.14, 1.0, 0.92),
        max_dim=1600,
        exposure=1.03,
        contrast=1.11,
        saturation=1.05,
        warmth=0.03,
        shadow_crush=0.06,
        vignette=0.24,
        sharpen=1.25,
    ),
    PhotoSpec(
        src="ww.jpeg",
        out="asparagus-tempura.webp",
        crop=(0.0, 0.04, 1.0, 0.96),
        max_dim=1600,
        exposure=1.01,
        contrast=1.09,
        saturation=1.04,
        warmth=0.02,
        shadow_crush=0.05,
        vignette=0.24,
        sharpen=1.25,
    ),
    PhotoSpec(
        src="tweree.jpeg",
        out="nasu-dengaku.webp",
        crop=(0.02, 0.17, 0.98, 0.86),
        max_dim=1400,
        exposure=1.00,
        contrast=1.10,
        saturation=1.06,
        warmth=0.03,
        shadow_crush=0.05,
        vignette=0.28,
        sharpen=1.22,
    ),
    PhotoSpec(
        src="ff.jpeg",
        out="truffle-prawn-donabe.webp",
        crop=(0.0, 0.16, 0.98, 0.89),
        max_dim=1400,
        exposure=0.98,
        contrast=1.09,
        saturation=1.05,
        warmth=0.03,
        shadow_crush=0.05,
        vignette=0.28,
        sharpen=1.22,
    ),
    PhotoSpec(
        src="ert.jpeg",
        out="unagi-kabayaki-donburi.webp",
        crop=(0.0, 0.0, 1.0, 0.97),
        max_dim=1280,
        exposure=0.96,
        contrast=1.08,
        saturation=1.03,
        warmth=0.02,
        shadow_crush=0.05,
        vignette=0.24,
        sharpen=1.20,
    ),
    PhotoSpec(
        src="wrw.jpeg",
        out="spicy-karaage.webp",
        crop=(0.04, 0.27, 0.96, 0.92),
        max_dim=1400,
        exposure=0.97,
        contrast=1.10,
        saturation=1.00,
        warmth=0.02,
        shadow_crush=0.06,
        vignette=0.28,
        sharpen=1.22,
    ),
    PhotoSpec(
        src="wr.jpeg",
        out="roasted-cauliflower.webp",
        crop=(0.0, 0.15, 0.99, 0.93),
        max_dim=1400,
        exposure=0.98,
        contrast=1.09,
        saturation=1.04,
        warmth=0.02,
        shadow_crush=0.06,
        vignette=0.26,
        sharpen=1.22,
    ),
    PhotoSpec(
        src="WhatsApp Image1 2026-12-22 at 6.27.44 PM.jpeg",
        out="duck-teriyaki-soba.webp",
        crop=(0.08, 0.02, 0.96, 0.98),
        max_dim=1600,
        exposure=1.02,
        contrast=1.10,
        saturation=1.05,
        warmth=0.03,
        shadow_crush=0.06,
        vignette=0.24,
        sharpen=1.24,
    ),
    PhotoSpec(
        src="22.jpeg",
        out="aburi-toro-uramaki.webp",
        crop=(0.02, 0.06, 0.92, 0.98),
        max_dim=1600,
        exposure=1.00,
        contrast=1.09,
        saturation=1.05,
        warmth=0.03,
        shadow_crush=0.06,
        vignette=0.26,
        sharpen=1.20,
    ),
    # Rotated 90° CCW in source -> rotate -90 (CW) so roll reads horizontally!
    PhotoSpec(
        src="222.jpeg",
        out="unagi-dragon-roll.webp",
        rotate=90,
        crop=(0.06, 0.04, 0.94, 0.96),
        max_dim=1600,
        exposure=0.98,
        contrast=1.11,
        saturation=1.05,
        warmth=0.02,
        shadow_crush=0.07,
        vignette=0.26,
        sharpen=1.22,
    ),
    PhotoSpec(
        src="54.jpeg",
        out="omakase-sashimi-flight.webp",
        crop=(0.0, 0.04, 1.0, 1.0),
        max_dim=1600,
        exposure=0.99,
        contrast=1.10,
        saturation=1.05,
        warmth=0.02,
        shadow_crush=0.05,
        vignette=0.24,
        sharpen=1.22,
    ),
    PhotoSpec(
        src="333.jpeg",
        out="hamachi-yuzu-crudo.webp",
        crop=(0.06, 0.0, 0.96, 0.96),
        max_dim=1600,
        exposure=0.97,
        contrast=1.10,
        saturation=1.06,
        warmth=0.02,
        shadow_crush=0.05,
        vignette=0.22,
        sharpen=1.20,
    ),
    PhotoSpec(
        src="WhatsApp Image 2026-12-22 at 6.27.40 PM.jpeg",
        out="omakase-sushi-platter.webp",
        crop=(0.20, 0.02, 0.87, 0.99),
        max_dim=1500,
        exposure=0.99,
        contrast=1.09,
        saturation=1.03,
        warmth=0.02,
        shadow_crush=0.06,
        vignette=0.24,
        sharpen=1.20,
    ),
    PhotoSpec(
        src="WhatsApp Image 2026-12-22 at 6.27.44 PM2.jpeg",
        out="vegetarian-nigiri-box.webp",
        crop=(0.0, 0.05, 1.0, 0.85),
        max_dim=1400,
        exposure=0.98,
        contrast=1.09,
        saturation=1.04,
        warmth=0.01,
        shadow_crush=0.05,
        vignette=0.22,
        sharpen=1.22,
    ),
    PhotoSpec(
        src="WhatsApp Image 2026-12-22 at 6.27.44 PM.jpeg",
        out="fresh-oysters-ice.webp",
        crop=(0.0, 0.0, 0.94, 0.96),
        max_dim=1600,
        exposure=0.98,
        contrast=1.10,
        saturation=1.04,
        warmth=-0.01,
        shadow_crush=0.05,
        vignette=0.24,
        sharpen=1.22,
    ),
    PhotoSpec(
        src="323.jpeg",
        out="spicy-tuna-crispy-rice.webp",
        crop=(0.10, 0.02, 0.86, 0.98),
        max_dim=1500,
        exposure=0.99,
        contrast=1.10,
        saturation=1.05,
        warmth=0.02,
        shadow_crush=0.06,
        vignette=0.26,
        sharpen=1.20,
    ),
    PhotoSpec(
        src="WhatsApp Image 2026-12-22 at 6.27.42 PM.jpeg",
        out="pass-lineup-banquet.webp",
        crop=(0.16, 0.0, 0.92, 1.0),
        max_dim=1500,
        exposure=0.96,
        contrast=1.12,
        saturation=0.94,
        warmth=0.01,
        shadow_crush=0.06,
        vignette=0.26,
        sharpen=1.18,
    ),
    # --- Newly added dishes (12/23/2026) ---
    PhotoSpec(
        src="3.jpeg",
        out="otoro-uni-donburi.webp",
        crop=(0.0, 0.24, 0.98, 0.94),
        max_dim=1400,
        exposure=0.98,
        contrast=1.10,
        saturation=1.06,
        warmth=0.02,
        shadow_crush=0.06,
        vignette=0.30,
        sharpen=1.24,
    ),
    PhotoSpec(
        src="7.jpeg",
        out="omakase-nigiri-quartet.webp",
        crop=(0.06, 0.02, 0.92, 0.98),
        max_dim=1600,
        exposure=0.99,
        contrast=1.12,
        saturation=1.06,
        warmth=0.02,
        shadow_crush=0.06,
        vignette=0.28,
        sharpen=1.26,
    ),
    PhotoSpec(
        src="4.jpeg",
        out="grand-hinoki-board.webp",
        crop=(0.0, 0.0, 0.96, 0.99),
        max_dim=1600,
        exposure=0.98,
        contrast=1.10,
        saturation=1.05,
        warmth=0.03,
        shadow_crush=0.06,
        vignette=0.24,
        sharpen=1.22,
    ),
    # Remove top/bottom black screenshot bars cleanly from 6.jpeg!
    PhotoSpec(
        src="6.jpeg",
        out="ebi-tempura-roll.webp",
        crop=(0.0, 0.22, 1.0, 0.78),
        max_dim=1200,
        exposure=1.02,
        contrast=1.10,
        saturation=1.05,
        warmth=0.02,
        shadow_crush=0.05,
        vignette=0.26,
        sharpen=1.24,
    ),
    PhotoSpec(
        src="2.jpeg",
        out="kaiseki-bento-box.webp",
        crop=(0.11, 0.03, 0.90, 0.97),
        max_dim=1500,
        exposure=0.97,
        contrast=1.10,
        saturation=0.96,
        warmth=0.02,
        shadow_crush=0.06,
        vignette=0.28,
        sharpen=1.22,
    ),
    # Crop tightly above/below distracting club neon LEDs in 5.jpeg
    PhotoSpec(
        src="5.jpeg",
        out="uni-caviar-verrine.webp",
        crop=(0.04, 0.28, 0.98, 0.80),
        max_dim=1200,
        exposure=0.98,
        contrast=1.10,
        saturation=0.90,
        warmth=0.04,
        shadow_crush=0.07,
        vignette=0.34,
        sharpen=1.24,
    ),
]


def apply_editorial_grade(img: Image.Image, spec: PhotoSpec) -> Image.Image:
    # Resize preserving aspect ratio
    w, h = img.size
    if max(w, h) > spec.max_dim:
        scale = spec.max_dim / float(max(w, h))
        img = img.resize((int(round(w * scale)), int(round(h * scale))), Image.Resampling.LANCZOS)

    # Exposure & saturation via PIL
    if spec.exposure != 1.0:
        img = ImageEnhance.Brightness(img).enhance(spec.exposure)
    if spec.saturation != 1.0:
        img = ImageEnhance.Color(img).enhance(spec.saturation)

    arr = np.asarray(img, dtype=np.float32) / 255.0

    # Gentle shadow crush + filmic S-curve for rich ceramic & wood blacks
    if spec.shadow_crush > 0:
        arr = np.clip((arr - spec.shadow_crush) / (1.0 - spec.shadow_crush), 0.0, 1.0)
    # Soft S-curve blending
    s = arr * arr * (3.0 - 2.0 * arr)
    mix = min(max((spec.contrast - 1.0) * 2.2, 0.0), 0.45)
    arr = arr * (1.0 - mix) + s * mix

    # Subtle warmth shift (warms highlights slightly while keeping neutral shadows)
    if spec.warmth != 0.0:
        lum = (0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2])[..., None]
        weight = np.clip(lum, 0.15, 0.9)
        arr[..., 0] = np.clip(arr[..., 0] + spec.warmth * 0.14 * weight[..., 0], 0.0, 1.0)
        arr[..., 2] = np.clip(arr[..., 2] - spec.warmth * 0.12 * weight[..., 0], 0.0, 1.0)

    # Subtle radial vignette matching dark sumi palette
    if spec.vignette > 0:
        hh, ww = arr.shape[:2]
        yy, xx = np.ogrid[:hh, :ww]
        cy, cx = hh / 2.0, ww / 2.0
        dist = ((xx - cx) / (ww * 0.62)) ** 2 + ((yy - cy) / (hh * 0.62)) ** 2
        mask = 1.0 - spec.vignette * np.clip(dist - 0.18, 0.0, 1.35) ** 1.35
        mask = np.clip(mask, 0.52, 1.0)[..., None]
        arr = arr * mask

    out_img = Image.fromarray(np.clip(arr * 255.0, 0, 255).astype(np.uint8), mode="RGB")

    # Clean editorial micro-sharpening
    if spec.sharpen > 1.0:
        out_img = out_img.filter(
            ImageFilter.UnsharpMask(radius=1.1, percent=int((spec.sharpen - 1.0) * 260), threshold=3)
        )
    return out_img


def make_contact_sheet(records: list[dict], out_path: Path) -> None:
    cols = 4
    cell_w, cell_h = 420, 320
    pad = 16
    rows = (len(records) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (cell_w + pad) + pad, rows * (cell_h + pad) + pad), (21, 20, 18))
    draw = ImageDraw.Draw(sheet)

    for idx, rec in enumerate(records):
        r, c = divmod(idx, cols)
        x0 = pad + c * (cell_w + pad)
        y0 = pad + r * (cell_h + pad)
        im = Image.open(OUT_DIR / rec["file"])
        im.thumbnail((cell_w, cell_h - 28), Image.Resampling.LANCZOS)
        ox = x0 + (cell_w - im.width) // 2
        oy = y0 + (cell_h - 28 - im.height) // 2
        sheet.paste(im, (ox, oy))
        label = f"{idx+1:02d}. {rec['file']} ({rec['width']}x{rec['height']})"
        draw.text((x0 + 4, y0 + cell_h - 22), label, fill=(239, 233, 222))

    sheet.save(out_path, "JPEG", quality=88)


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    QA_DIR.mkdir(parents=True, exist_ok=True)
    manifest: list[dict] = []

    for spec in SPECS:
        src_path = SRC_DIR / spec.src
        if not src_path.exists():
            print(f"MISSING: {src_path}")
            continue

        img = Image.open(src_path)
        img = ImageOps.exif_transpose(img).convert("RGB")

        if spec.rotate:
            img = img.rotate(spec.rotate, expand=True)

        w, h = img.size
        l, t, r, b = spec.crop
        box = (int(l * w), int(t * h), int(r * w), int(b * h))
        img = img.crop(box)

        img = apply_editorial_grade(img, spec)
        out_path = OUT_DIR / spec.out
        img.save(out_path, "WEBP", quality=spec.quality, method=6)

        size_kb = out_path.stat().st_size // 1024
        manifest.append(
            {
                "file": spec.out,
                "src": spec.src,
                "width": img.width,
                "height": img.height,
                "kb": size_kb,
            }
        )
        print(f"OK  {spec.out:30s} {img.width:4d}x{img.height:<4d} {size_kb:4d}KB")

    (QA_DIR / "manifest.json").write_text(json.dumps(manifest, indent=2))
    make_contact_sheet(manifest, QA_DIR / "contact_sheet.jpg")
    print(f"DONE: {len(manifest)} images -> {OUT_DIR}")


if __name__ == "__main__":
    main()
