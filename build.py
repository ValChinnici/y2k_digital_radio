"""Puts the fonts into src/player.src.html and writes the single-file player, y2k-digital-radio.html."""
import base64
from pathlib import Path

root = Path(__file__).parent
page = (root / "src/player.src.html").read_text(encoding="utf-8")
for mark, font in {
    "%%SILK400%%": "silkscreen-latin-400-normal.woff2",
    "%%SILK700%%": "silkscreen-latin-700-normal.woff2",
    "%%VT%%": "vt323-latin-400-normal.woff2",
}.items():
    page = page.replace(mark, base64.b64encode((root / "src/fonts" / font).read_bytes()).decode())
(root / "y2k-digital-radio.html").write_text(page, encoding="utf-8")
