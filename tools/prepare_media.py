"""Prepare photos, renders and the video for the site (NFR-04, NFR-06).

Usage (from the repository root, Python 3 with Pillow: pip install pillow):
    python3 tools/prepare_media.py /path/to/photos

What it does:
- converts photos and renders to WebP, at most ~200 KB, and saves them in assets/img/;
- removes all metadata (EXIF, GPS) because the pictures are re-encoded from pixels only;
- makes small thumbnails for the 3D gallery;
- converts the .MOV animation to .mp4 with ffmpeg, if ffmpeg is installed, plus a poster frame.

Edit MAP below if your file names change.
"""
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img"
VIDEO = ROOT / "assets" / "video"

# source file name -> (output name, max width, crop to 4:5 portrait?)
MAP = {
    "portrait_photo.png": ("portrait", 900, True),
    "autumn_me.JPG": ("autumn", 900, True),
    "uni_photo.JPG": ("uni", 900, True),
    "cello.png": ("cello", 900, True),
    "code.jpg": ("code", 1200, False),
    "3d_1.png": ("3d-1", 1600, False),
    "3d_2.png": ("3d-2", 1600, False),
    "3d_3.png": ("3d-3", 1600, False),
    "3d_4.png": ("3d-4", 1600, False),
    "3d_5.png": ("3d-5", 1600, False),
    "3d_6.png": ("3d-6", 1600, False),
}
VIDEO_SOURCE = "3d_video.MOV"
MAX_BYTES = 200 * 1024


def save_webp(img, path, max_bytes=MAX_BYTES):
    quality = 85
    while True:
        img.save(path, "WEBP", quality=quality, method=6)
        if path.stat().st_size <= max_bytes or quality <= 40:
            return quality
        quality -= 7


def prepare_image(src, name, max_width, portrait):
    with Image.open(src) as original:
        upright = ImageOps.exif_transpose(original)  # turn upright; re-encoding below drops all metadata
        cutout = upright.mode in ("RGBA", "LA", "PA") or "transparency" in upright.info
        img = upright.convert("RGBA" if cutout else "RGB")
    if portrait and cutout:
        # Cut-out photo (transparent background): keep it whole on a transparent 4:5 canvas, standing on the bottom.
        box = (max_width, int(max_width * 5 / 4))
        img = ImageOps.contain(img, box, Image.LANCZOS)
        canvas = Image.new("RGBA", box, (0, 0, 0, 0))
        canvas.paste(img, ((box[0] - img.width) // 2, box[1] - img.height), img)
        img = canvas
    elif portrait:
        img = ImageOps.fit(img, (max_width, int(max_width * 5 / 4)), Image.LANCZOS)
    elif img.width > max_width:
        img = img.resize((max_width, round(img.height * max_width / img.width)), Image.LANCZOS)
    out = IMG / f"{name}.webp"
    q = save_webp(img, out)
    print(f"  {src.name} -> {out.relative_to(ROOT)} ({img.width}x{img.height}, q{q}, {out.stat().st_size // 1024} KB)")
    if name.startswith("3d-"):
        thumb = img.copy()
        thumb.thumbnail((480, 480), Image.LANCZOS)
        tout = IMG / f"{name}-thumb.webp"
        save_webp(thumb, tout, 40 * 1024)
        print(f"     thumbnail -> {tout.relative_to(ROOT)}")


def prepare_video(src):
    if not shutil.which("ffmpeg"):
        print("  ffmpeg is not installed: convert the video yourself or ask for help (see README).")
        return
    VIDEO.mkdir(parents=True, exist_ok=True)
    mp4 = VIDEO / "magic-library.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-vf", "scale='min(1280,iw)':-2", "-c:v", "libx264",
                    "-preset", "veryfast", "-crf", "28", "-pix_fmt", "yuv420p", "-an", "-movflags", "+faststart",
                    str(mp4)], check=True)
    poster = VIDEO / "poster.jpg"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "1", "-i", str(mp4), "-frames:v", "1", str(poster)], check=True)
    with Image.open(poster) as frame:
        save_webp(frame.convert("RGB"), VIDEO / "magic-library-poster.webp")
    poster.unlink()
    print(f"  {src.name} -> assets/video/magic-library.mp4 ({mp4.stat().st_size // 1024} KB) + poster")


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)
    folder = Path(sys.argv[1]).expanduser()
    IMG.mkdir(parents=True, exist_ok=True)
    for source_name, (name, width, portrait) in MAP.items():
        src = folder / source_name
        if src.exists():
            prepare_image(src, name, width, portrait)
        else:
            print(f"  missing: {source_name} (skipped)")
    video = folder / VIDEO_SOURCE
    if video.exists():
        prepare_video(video)


if __name__ == "__main__":
    main()
