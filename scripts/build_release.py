#!/usr/bin/env python3
"""Build the extension package attached to a GitHub release.

Usage:
    python scripts/build_release.py

The script reads the version from manifest.json and writes
``dist/light-tab-<version>.zip`` containing only files that belong in the
published extension (no screenshots, CI config, scripts or docs-only files).
"""

from __future__ import annotations

import json
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

EXTENSION_FILES = [
    "manifest.json",
    "newtab.html",
    "newtab.css",
    "newtab.js",
    "theme-init.js",
    "README.md",
    "LICENSE",
]


def collect_entries() -> list[str]:
    entries = list(EXTENSION_FILES)
    entries.extend(
        str(path.relative_to(ROOT)) for path in sorted((ROOT / "icons").glob("*.png"))
    )
    return entries


def main() -> int:
    manifest_path = ROOT / "manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8-sig"))
    version = manifest.get("version")
    if not version:
        print("manifest.json has no version field", file=sys.stderr)
        return 1

    entries = collect_entries()
    missing = [name for name in entries if not (ROOT / name).is_file()]
    if missing:
        print("missing files: " + ", ".join(missing), file=sys.stderr)
        return 1

    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    target = dist / f"light-tab-{version}.zip"

    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for name in entries:
            source = ROOT / name
            info = zipfile.ZipInfo.from_file(source, name)
            info.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(info, source.read_bytes(), compresslevel=9)

    print(f"built {target.relative_to(ROOT)} ({target.stat().st_size} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
