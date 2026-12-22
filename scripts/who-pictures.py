"""Cuts the pictures on the who-it's-for pages out of the full sample report.

Each condition page shows one real finding from the sample, cropped from the
PDF so the picture is the report itself, not a drawing of it. Rerun after any
sample-report rebuild (crops are in points from the top of the page, so check
them by eye if the report's layout changes):

    python scripts/who-pictures.py

Writes public/who/<page>.webp. Needs pypdfium2 and Pillow.
"""
from pathlib import Path

import pypdfium2 as pdfium

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "public" / "symetric-sample-report.pdf"
OUT = ROOT / "public" / "who"

# page: report page number. top/bottom: points from the top of an A4 page
# (595 x 842), the left and right margins are the report's own.
CROPS = {
    "no-diagnosis": (1, 200, 408),
    "anxiety": (16, 417, 612),
    "mood": (4, 80, 308),
    "adhd": (7, 427, 553),
    "autism": (16, 80, 283),
    "pots": (8, 80, 325),
    "hypermobility": (8, 340, 670),
    "me-cfs": (18, 80, 452),
}
LEFT, RIGHT = 47, 548
SCALE = 4  # render at 4x, then size down: sharp text on retina screens
WIDTH = 1000

OUT.mkdir(exist_ok=True)
doc = pdfium.PdfDocument(str(PDF))
for name, (page, top, bottom) in CROPS.items():
    img = doc[page - 1].render(scale=SCALE).to_pil()
    img = img.crop((LEFT * SCALE, top * SCALE, RIGHT * SCALE, bottom * SCALE))
    h = round(img.height * WIDTH / img.width)
    img = img.resize((WIDTH, h))
    img.save(OUT / f"{name}.webp", quality=84, method=6)
    print(name, f"page {page}", f"{WIDTH}x{h}")
