#!/usr/bin/env python3
"""Stamp one release into the HTML entry points before uploading to GitHub Pages.

No bundler or dependencies are needed. CSS/JS and dynamically loaded HTML/JSON
then use the same release, instead of mixing freshly deployed and cached files.
"""

import argparse
from pathlib import Path
import re


def stamp_release(root: Path, release: str) -> None:
    if not re.fullmatch(r"[A-Za-z0-9._-]+", release):
        raise ValueError("Release must contain only letters, numbers, dots, dashes or underscores")
    assets = re.compile(r'((?:href|src)=")(assets/(?:css|js)/[^"?]+\.(?:css|js))(?:\?[^\"]*)?(\")')
    meta = re.compile(r'(<meta name="app-release" content=")[^"]*(">)')
    for name in ("index.html", "login.html"):
        path = root / name
        content = path.read_text(encoding="utf-8")
        content, count = meta.subn(lambda match: match[1] + release + match[2], content)
        if count != 1:
            raise ValueError(f"Expected one app-release meta tag in {name}")
        content = assets.sub(lambda match: match[1] + match[2] + "?v=" + release + match[3], content)
        path.write_text(content, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("release", help="Git commit SHA or a local release name")
    args = parser.parse_args()
    stamp_release(Path(__file__).resolve().parents[1], args.release)
