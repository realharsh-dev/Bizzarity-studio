"""Renders the looping abstract hero background for Bizzarity.

Pure numpy + PIL -> ffmpeg (H.264, no audio, faststart).
Usage:
    python render_hero.py                 # full render
    python render_hero.py --preview       # a few preview frames
"""
from __future__ import annotations

import argparse
import math
import shutil
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "video" / "hero-bg.mp4"
POSTER = ROOT / "assets" / "img" / "hero-poster.jpg"
DURATION = 6.0
FPS = 24


def smoothstep(edge0, edge1, x):
    t = np.clip((x - edge0) / (edge1 - edge0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def mix(c1, c2, t):
    return c1 * (1.0 - t[..., None]) + c2 * t[..., None]


def ribbon_layer(X, Y, T, *, angle, v0, amp1, amp2, freq1, freq2, phase1, phase2,
                 width, wave_w, cycles, col_a, col_b, col_c, opacity, sharpness=1.0,
                 sheen_strength=0.55, soft_edge=38.0, folds=1.0, drift=0.0):
    """One flowing satin ribbon rendered as an anti-aliased signed-distance band."""
    ca, sa = math.cos(math.radians(angle)), math.sin(math.radians(angle))
    U = X * ca + Y * sa
    V = -X * sa + Y * ca

    p1 = phase1 + 2.0 * math.pi * cycles * T
    p2 = phase2 - 2.0 * math.pi * (cycles + 1) * T * 0.999  # keep motion alive
    pw = 0.8 + 2.0 * math.pi * cycles * T

    center = (v0 + amp1 * np.sin(freq1 * U + p1) + amp2 * np.sin(freq2 * U + p2)
              + drift * np.sin(0.7 * U + 2.0 * math.pi * T))
    # width breathes along the ribbon and over time
    w = width * (1.0 + wave_w * np.sin(0.85 * U + pw) + 0.18 * wave_w * np.sin(2.1 * U - pw))
    w = np.maximum(w, width * 0.32)

    slope = (amp1 * freq1 * np.cos(freq1 * U + p1) + amp2 * freq2 * np.cos(freq2 * U + p2))
    norm = np.sqrt(1.0 + slope * slope)
    d = (V - center) / (w * norm)          # signed, normalised across-width coordinate
    ad = np.abs(d)

    # body silhouette (smooth edge) + halo
    edge = smoothstep(1.0 + 0.35 / (sharpness * w), 1.0 - 1.2 / (sharpness * w), ad)
    body = np.clip(edge, 0.0, 1.0)
    halo = np.exp(-(d * 1.15) ** 2) * 0.55 + np.exp(-((ad * 0.6) ** 2)) * 0.12

    # colour travels along the ribbon
    travel = 0.5 + 0.5 * np.sin(0.72 * U - 2.0 * math.pi * T + phase1 * 0.6)
    travel2 = 0.5 + 0.5 * np.sin(0.42 * U + 2.0 * math.pi * T + 1.3)
    col = mix(col_a, col_b, travel)
    col = col * (1.0 - 0.38 * travel2[..., None]) + col_c * (0.38 * travel2[..., None])

    # satin shading: primary sheen + folded softer sheen + dark rim
    sheen1 = np.exp(-((d + 0.34 + 0.1 * np.sin(0.9 * U + p1)) / 0.23) ** 2)
    sheen2 = np.exp(-((d - 0.38 - 0.1 * np.cos(0.8 * U - p2)) / 0.16) ** 2)
    fold = 0.5 + 0.5 * np.cos((d * 1.9 + 0.4 * np.sin(0.55 * U + p1)) * math.pi * 2.0 * folds)
    shade = 0.50 + 0.34 * fold + sheen_strength * sheen1 + 0.22 * sheen2
    shade *= (1.0 - 0.34 * smoothstep(0.45, 1.0, ad))     # darker toward edges
    shade = np.clip(shade, 0.0, 2.2)

    highlight = (sheen1 ** 5.0) * 0.82 + (sheen2 ** 6.0) * 0.35

    rgb = (col * shade[..., None] + np.array([0.82, 0.92, 1.0]) * highlight[..., None]) * opacity
    rgb = rgb * body[..., None] + col * (halo * 0.36 * opacity)[..., None]
    return rgb


def render_frame(w, h, t, grain=True):
    T = t / DURATION
    aspect = w / h
    x = np.linspace(-aspect, aspect, w, dtype=np.float32)
    y = np.linspace(-1.0, 1.0, h, dtype=np.float32)
    X, Y = np.meshgrid(x, y)

    # --- deep midnight base -------------------------------------------------
    base = np.zeros((h, w, 3), dtype=np.float32)
    top = np.array([0.012, 0.022, 0.055], dtype=np.float32)
    bottom = np.array([0.020, 0.016, 0.045], dtype=np.float32)
    grad_y = (Y + 1.0) * 0.5
    base += top * (1.0 - grad_y[..., None]) + bottom * grad_y[..., None]

    # slow drifting atmosphere glows (periodic in T)
    def glow(cx, cy, sx, sy, color, strength):
        cx_t = cx + 0.16 * math.sin(2 * math.pi * T + cx * 3)
        cy_t = cy + 0.12 * math.cos(2 * math.pi * T + cy * 4)
        g = np.exp(-(((X - cx_t) / sx) ** 2 + ((Y - cy_t) / sy) ** 2))
        return g[..., None] * np.array(color, dtype=np.float32) * strength

    base += glow(0.95, -0.25, 0.95, 0.72, (0.06, 0.20, 1.00), 0.62)
    base += glow(1.45, 0.45, 0.55, 0.50, (0.14, 0.90, 0.52), 0.27)
    base += glow(-0.2, 0.85, 0.95, 0.42, (0.36, 0.14, 0.95), 0.26)
    base += glow(0.55, -0.85, 0.65, 0.30, (0.20, 0.46, 1.0), 0.22)

    # faint perspective grid — hints at "digital" without being literal
    grid_alpha = np.zeros((h, w), dtype=np.float32)
    gx = np.abs(np.sin((X * 4.2 + 0.035 * np.sin(2 * math.pi * T)) * math.pi))
    gy = np.abs(np.sin((Y * 3.4) * math.pi))
    line = np.exp(-((gx / 0.013) ** 2)) + np.exp(-((gy / 0.016) ** 2))
    fade_grid = smoothstep(0.15, 1.0, Y) * (0.25 + 0.75 * smoothstep(-0.4, 0.9, X))
    grid_alpha = np.clip(line, 0, 1.2) * fade_grid * 0.055
    base += grid_alpha[..., None] * np.array([0.45, 0.62, 1.0], dtype=np.float32)

    rgb = base

    # --- back ribbons (soft, atmospheric) ----------------------------------
    rgb += ribbon_layer(
        X, Y, T, angle=28, v0=0.82, amp1=0.34, amp2=0.18, freq1=1.55, freq2=2.7,
        phase1=0.6, phase2=2.1, width=0.62, wave_w=0.28, cycles=1,
        col_a=(0.10, 0.20, 0.95), col_b=(0.38, 0.20, 0.98), col_c=(0.05, 0.58, 0.95),
        opacity=0.46, soft_edge=24.0, sheen_strength=0.3, folds=0.6, drift=0.12)

    rgb += ribbon_layer(
        X, Y, T, angle=-22, v0=-0.55, amp1=0.42, amp2=0.22, freq1=1.25, freq2=2.2,
        phase1=2.4, phase2=0.4, width=0.44, wave_w=0.35, cycles=1,
        col_a=(0.05, 0.52, 0.72), col_b=(0.10, 0.25, 0.95), col_c=(0.25, 0.92, 0.86),
        opacity=0.42, soft_edge=26.0, sheen_strength=0.35, folds=0.8, drift=0.1)

    # --- hero ribbons -------------------------------------------------------
    rgb += ribbon_layer(
        X, Y, T, angle=24, v0=0.38, amp1=0.40, amp2=0.17, freq1=1.7, freq2=3.15,
        phase1=0.2, phase2=1.2, width=0.205, wave_w=0.36, cycles=1,
        col_a=(0.08, 0.24, 1.00), col_b=(0.10, 0.68, 1.00), col_c=(0.50, 0.24, 1.0),
        opacity=0.98, soft_edge=42.0, sheen_strength=0.72, folds=1.15, drift=0.08)

    rgb += ribbon_layer(
        X, Y, T, angle=-31, v0=0.28, amp1=0.50, amp2=0.20, freq1=1.15, freq2=2.45,
        phase1=1.8, phase2=2.9, width=0.075, wave_w=0.40, cycles=1,
        col_a=(0.70, 1.00, 0.20), col_b=(0.10, 0.95, 0.55), col_c=(0.80, 1.0, 0.45),
        opacity=0.90, soft_edge=46.0, sheen_strength=0.55, folds=1.0, drift=0.09)

    rgb += ribbon_layer(
        X, Y, T, angle=38, v0=1.22, amp1=0.27, amp2=0.13, freq1=1.95, freq2=3.4,
        phase1=3.6, phase2=1.7, width=0.052, wave_w=0.35, cycles=1,
        col_a=(0.55, 0.68, 1.00), col_b=(0.95, 0.97, 1.00), col_c=(0.28, 0.82, 1.0),
        opacity=0.72, soft_edge=48.0, sheen_strength=0.35, folds=1.0, drift=0.06)

    # --- floating specks / bokeh (periodic drift) --------------------------
    rng = np.random.default_rng(42)
    specks = np.zeros((h, w, 3), dtype=np.float32)
    for i in range(28):
        base_x = rng.uniform(-aspect, aspect)
        base_y = rng.uniform(-1, 1)
        rad = rng.uniform(0.004, 0.022) * (1.6 if i % 5 == 0 else 1.0)
        k = 1 + (i % 2)
        ph = rng.uniform(0, 2 * math.pi)
        sx = base_x + 0.14 * math.sin(2 * math.pi * k * T + ph)
        sy = base_y + 0.09 * math.cos(2 * math.pi * k * T + ph * 1.4) - 0.03 * T
        # wrap y drift smoothly with sin instead of linear
        sy = base_y + 0.11 * math.sin(2 * math.pi * k * T + ph)
        # distance only in a local bounding box for speed
        px = (sx + aspect) / (2 * aspect) * (w - 1)
        py = (sy + 1.0) / 2.0 * (h - 1)
        rr = int(rad / (2 * aspect) * w * 7) + 3
        x0, x1 = max(0, int(px) - rr), min(w, int(px) + rr + 1)
        y0, y1 = max(0, int(py) - rr), min(h, int(py) + rr + 1)
        if x1 <= x0 or y1 <= y0:
            continue
        gx = X[y0:y1, x0:x1]
        gy = Y[y0:y1, x0:x1]
        # aspect correction for round specks
        dist2 = ((gx - sx) * 0.5625) ** 2 + (gy - sy) ** 2
        b = np.exp(-dist2 / (rad * rad)) * rng.uniform(0.14, 0.42) * (0.6 + 0.4 * math.sin(2 * math.pi * T + ph))
        palette = [(0.55, 0.74, 1.0), (0.72, 1.0, 0.42), (0.62, 0.55, 1.0), (0.95, 0.97, 1.0)]
        c = np.array(palette[i % len(palette)], dtype=np.float32)
        specks[y0:y1, x0:x1] += b[..., None] * c
    rgb += specks

    # --- soft bloom pass ----------------------------------------------------
    rgb8 = np.clip(rgb, 0.0, 1.0)
    bright = np.clip((rgb8 - 0.42) * 1.9, 0.0, 1.0)
    bright_img = Image.fromarray((bright * 255).astype(np.uint8), "RGB")
    blur = bright_img.filter(ImageFilter.GaussianBlur(radius=max(6, w / 85)))
    bloom = np.asarray(blur, dtype=np.float32) / 255.0
    rgb = rgb8 + bloom * 0.58

    # --- finishing: vignette, gentle contrast curve, film grain -------------
    ox = X / aspect
    vig = 1.0 - 0.46 * np.clip((ox * 0.78) ** 2 + (Y * 0.62) ** 2, 0.0, 1.4)
    rgb *= vig[..., None]

    # soft shoulder so highlights stay creamy, never clip to flat white
    rgb = np.where(rgb > 0.72, 0.72 + (1 - np.exp(-(rgb - 0.72) * 2.6)) * 0.25 + (rgb - 0.72) * 0.04, rgb)
    rgb = np.clip(rgb, 0.0, 1.0)
    rgb = rgb ** 1.04  # a touch richer

    if grain:
        nrng = np.random.default_rng(1000 + int(round(t * FPS)))
        noise = nrng.normal(0.0, 0.012, (h, w, 1)).astype(np.float32)
        rgb = np.clip(rgb + noise, 0.0, 1.0)

    return (rgb * 255.0 + 0.5).astype(np.uint8)


def _render_one(job):
    i, t, w, h, fps, tmpdir, poster_path = job
    arr = render_frame(w, h, t)
    Image.fromarray(arr, "RGB").save(Path(tmpdir) / f"frame_{i:04d}.png", compress_level=1)
    if poster_path and i == 0:
        Image.fromarray(arr, "RGB").save(poster_path, quality=90, optimize=True, progressive=True)
    return i


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--preview", action="store_true")
    ap.add_argument("--width", type=int, default=1440)
    ap.add_argument("--height", type=int, default=810)
    ap.add_argument("--fps", type=int, default=FPS)
    ap.add_argument("--workers", type=int, default=4)
    args = ap.parse_args()

    OUT.parent.mkdir(parents=True, exist_ok=True)
    POSTER.parent.mkdir(parents=True, exist_ok=True)

    if args.preview:
        prev = ROOT / "scripts" / "_preview"
        prev.mkdir(exist_ok=True)
        for i, t in enumerate([0.0, 1.5, 3.0, 4.5]):
            start = time.time()
            arr = render_frame(960, 540, t)
            Image.fromarray(arr, "RGB").save(prev / f"frame_{i}.jpg", quality=90)
            print(f"preview {i} t={t}s in {time.time() - start:.2f}s", flush=True)
        return

    total = int(DURATION * args.fps)
    tmp = Path(tempfile.mkdtemp(prefix="bizzarity_hero_"))
    print(f"Rendering {total} frames at {args.width}x{args.height} @ {args.fps}fps on {args.workers} workers -> {tmp}", flush=True)
    start = time.time()
    try:
        jobs = [(i, i / args.fps, args.width, args.height, args.fps, str(tmp), str(POSTER) if i == 0 else "")
                for i in range(total)]
        with ProcessPoolExecutor(max_workers=args.workers) as pool:
            done = 0
            for _ in pool.map(_render_one, jobs, chunksize=2):
                done += 1
                if done % 12 == 0 or done == total:
                    print(f"  frame {done}/{total}  elapsed {time.time() - start:.1f}s", flush=True)

        ffmpeg = shutil.which("ffmpeg")
        if not ffmpeg:
            raise RuntimeError("ffmpeg not found on PATH")
        cmd = [
            ffmpeg, "-y", "-hide_banner", "-loglevel", "error",
            "-framerate", str(args.fps),
            "-i", str(tmp / "frame_%04d.png"),
            "-an",
            "-c:v", "libx264", "-preset", "slow", "-crf", "23",
            "-pix_fmt", "yuv420p", "-profile:v", "high", "-level", "4.0",
            "-movflags", "+faststart",
            "-vf", "scale=in_range=full:out_range=tv,format=yuv420p",
            str(OUT),
        ]
        subprocess.run(cmd, check=True)
        print(f"Done in {time.time() - start:.1f}s -> {OUT} ({OUT.stat().st_size / 1e6:.1f} MB)", flush=True)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())
