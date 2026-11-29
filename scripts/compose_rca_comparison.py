#!/usr/bin/env python3
"""Compose the Interlude III size-comparison figure: legible RCA vs compact RCA,
side by side at true shared scale.

Both panels are top-down orthos (top_azimuth 180, x horizontal), so scale can
be equalized honestly: measure each panel's content bbox width and divide by
its build's x-extent in blocks to get px/block, then resize the compact panel
to match the legible panel's px/block. The legible panel is the PLACED module
figure (the approved render), never a re-render.

Usage:
    python3 scripts/compose_rca_comparison.py [--out <path>]
"""
import argparse
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent

LEGIBLE = ROOT / "src/Part-II-Thinking-Machine/05_Adder-and-Hex/images/4-bit-rca-aerial_minecraft.png"
COMPACT = ROOT / "renders/out/05b_compact-rca-nolegend_top.png"
OUT = ROOT / "renders/out/rca-size-comparison.png"

LEGIBLE_BLOCKS_X = 65   # bounds -417..-352
COMPACT_BLOCKS_X = 22   # bounds -472..-450

GUTTER_BLOCKS = 5       # breathing room between panels, in block units


def content_bbox(img: Image.Image):
    if img.mode != "RGBA":
        img = img.convert("RGBA")
    bbox = img.getbbox()
    if bbox is None:
        raise SystemExit(f"empty image")
    return img, bbox


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(OUT))
    args = ap.parse_args()

    leg, leg_box = content_bbox(Image.open(LEGIBLE))
    cmp_, cmp_box = content_bbox(Image.open(COMPACT))

    leg = leg.crop(leg_box)
    cmp_ = cmp_.crop(cmp_box)

    leg_ppb = leg.width / LEGIBLE_BLOCKS_X
    cmp_ppb = cmp_.width / COMPACT_BLOCKS_X
    scale = leg_ppb / cmp_ppb
    cmp_ = cmp_.resize((round(cmp_.width * scale), round(cmp_.height * scale)), Image.LANCZOS)
    print(f"legible {leg.width}px/{LEGIBLE_BLOCKS_X}b = {leg_ppb:.2f} px/block; "
          f"compact resized by {scale:.3f} -> {cmp_.width}px/{COMPACT_BLOCKS_X}b = {cmp_.width/COMPACT_BLOCKS_X:.2f} px/block")

    gutter = round(GUTTER_BLOCKS * leg_ppb)
    # stacked: compact on top, legible below; each panel horizontally centered
    # so the smaller build isn't stranded against the left edge
    w = max(leg.width, cmp_.width)
    h = cmp_.height + gutter + leg.height
    canvas = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    canvas.paste(cmp_, ((w - cmp_.width) // 2, 0), cmp_)
    canvas.paste(leg, ((w - leg.width) // 2, cmp_.height + gutter), leg)

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out)
    print(f"wrote {out} ({w}x{h})")


if __name__ == "__main__":
    main()
