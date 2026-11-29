"""Render the resume PDF into page images for the on-site preview.

Run after replacing the PDF in /public:
    python scripts/render-resume.py
If the page count changes, update profile.resumePages in src/data.js.
Requires PyMuPDF and Pillow.
"""
from pathlib import Path

import pymupdf
from PIL import Image

PUBLIC = Path(__file__).resolve().parent.parent / "public"
PDF = PUBLIC / "Muhammad Muaz Ramzi bin Mohamad Ramzi - Resume.pdf"
OUT = PUBLIC / "resume"
ZOOM = 2.2  # about 1350 px wide for a letter-size page

OUT.mkdir(exist_ok=True)
for old in OUT.glob("page-*.webp"):
    old.unlink()

with pymupdf.open(PDF) as doc:
    for number, page in enumerate(doc, start=1):
        pix = page.get_pixmap(matrix=pymupdf.Matrix(ZOOM, ZOOM), alpha=False)
        image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        target = OUT / f"page-{number}.webp"
        image.save(target, quality=88, method=6)
        print(target.name, image.size, f"{target.stat().st_size // 1024} KB")
