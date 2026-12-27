# -*- coding: utf-8 -*-
"""
Automatic XML Sitemap Generator & Validator for Steno Master (https://stenomaster.co.in/).

Automatically scans HTML pages in public/, skips noindex and site-verification files,
uses canonical HTTPS URLs, generates valid XML with <lastmod>, and syncs all mirror copies.
"""
import datetime
import glob
import html as html_lib
import os
import re
import shutil
import sys
import xml.etree.ElementTree as ET

BASE_URL = "https://stenomaster.co.in"
EXCLUDED_PREFIXES = ("google",)
EXCLUDED_FILES = {"404.html", "offline.html"}

PRIORITY_MAP = {
    "/": ("daily", "1.0"),
    "/hindi-steno-practice": ("weekly", "0.95"),
    "/hindi-steno-dictation": ("weekly", "0.95"),
    "/80-wpm-hindi-steno-test": ("weekly", "0.95"),
    "/90-wpm-hindi-steno-test": ("weekly", "0.95"),
    "/100-wpm-hindi-steno-test": ("weekly", "0.95"),
    "/english-steno-practice": ("weekly", "0.95"),
    "/kailash-chandra-shorthand-dictation": ("weekly", "0.95"),
    "/english-steno-80-100-wpm-test": ("weekly", "0.95"),
    "/ramdhari-gupta-khand-1-dictation": ("weekly", "0.95"),
    "/ramdhari-gupta-khand-2-dictation": ("weekly", "0.95"),
    "/ssc-stenographer-skill-test": ("weekly", "0.95"),
    "/upsssc-stenographer-hindi-test": ("weekly", "0.95"),
    "/allahabad-high-court-steno-dictation": ("weekly", "0.95"),
    "/anand-patrika-hindi-steno-dictation": ("weekly", "0.95"),
    "/krutidev-to-mangal-converter": ("weekly", "0.95"),
    "/hindi-typing-speed-test": ("weekly", "0.95"),
    "/english-typing-speed-test": ("weekly", "0.95"),
    "/plans": ("weekly", "0.85"),
    "/blog": ("weekly", "0.90"),
}

ORDER_INDEX = {
    "/": 0,
    "/hindi-steno-practice": 1,
    "/hindi-steno-dictation": 2,
    "/80-wpm-hindi-steno-test": 3,
    "/90-wpm-hindi-steno-test": 4,
    "/100-wpm-hindi-steno-test": 5,
    "/ramdhari-gupta-khand-1-dictation": 6,
    "/ramdhari-gupta-khand-2-dictation": 7,
    "/krutidev-to-mangal-converter": 8,
    "/hindi-typing-speed-test": 9,
    "/english-typing-speed-test": 10,
    "/english-steno-practice": 11,
    "/kailash-chandra-shorthand-dictation": 12,
    "/english-steno-80-100-wpm-test": 13,
    "/ssc-stenographer-skill-test": 14,
    "/upsssc-stenographer-hindi-test": 15,
    "/allahabad-high-court-steno-dictation": 16,
    "/anand-patrika-hindi-steno-dictation": 17,
    "/plans": 18,
    "/blog": 19,
}


def _file_lastmod_date(filepath: str) -> str:
    ts = os.path.getmtime(filepath)
    dt = datetime.datetime.fromtimestamp(ts)
    return dt.strftime("%Y-%m-%d")


def collect_indexable_entries(public_dir: str, base_url: str = BASE_URL) -> list:
    """Scan public_dir/*.html and return sorted, deduplicated indexable sitemap entries."""
    entries_by_loc = {}
    html_files = sorted(glob.glob(os.path.join(public_dir, "*.html"))) + sorted(glob.glob(os.path.join(public_dir, "blog", "*.html")))
    for path in html_files:
        fname = os.path.basename(path)
        lower_fn = fname.lower()
        if lower_fn in EXCLUDED_FILES or any(lower_fn.startswith(pfx) for pfx in EXCLUDED_PREFIXES):
            continue

        with open(path, "r", encoding="utf-8", errors="ignore") as f:
            txt = f.read()

        m_rob = re.search(
            r'<meta[^>]+name=["\']robots["\'][^>]+content=["\']([^"\']+)["\']',
            txt,
            re.I,
        )
        robots = m_rob.group(1).strip().lower() if m_rob else "index, follow"
        if "noindex" in robots:
            continue

        m_can = re.search(
            r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']+)["\']',
            txt,
            re.I,
        )
        if m_can:
            loc = m_can.group(1).strip()
            if not loc.startswith(f"{base_url}/") and loc != base_url:
                continue
        else:
            rel_html = os.path.relpath(path, public_dir).replace("\\", "/")
            slug = "" if rel_html == "index.html" else os.path.splitext(rel_html)[0]
            loc = f"{base_url}/{slug}"

        if loc == base_url:
            loc = f"{base_url}/"

        route = "/" if loc == f"{base_url}/" else loc[len(base_url):]
        changefreq, priority = PRIORITY_MAP.get(route, ("weekly", "0.85" if route.startswith("/blog/") else "0.80"))

        entries_by_loc[loc] = {
            "loc": loc,
            "route": route,
            "lastmod": _file_lastmod_date(path),
            "changefreq": changefreq,
            "priority": priority,
            "file": fname,
        }

    entries = list(entries_by_loc.values())
    entries.sort(key=lambda e: (ORDER_INDEX.get(e["route"], 999), e["route"]))
    return entries


def build_sitemap_xml(public_dir: str, base_url: str = BASE_URL) -> tuple[str, list]:
    """Generate and strictly validate XML sitemap string and return (xml_text, entries)."""
    entries = collect_indexable_entries(public_dir, base_url=base_url)

    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
        '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ]
    for e in entries:
        loc_escaped = html_lib.escape(e["loc"], quote=False)
        lines.append("  <url>")
        lines.append(f"    <loc>{loc_escaped}</loc>")
        lines.append(f"    <lastmod>{e['lastmod']}</lastmod>")
        lines.append(f"    <changefreq>{e['changefreq']}</changefreq>")
        lines.append(f"    <priority>{e['priority']}</priority>")
        if e["route"] == "/":
            lines.extend([
                "    <image:image>",
                f"      <image:loc>{base_url}/assets/og-banner.png</image:loc>",
                "      <image:title>Steno Master – Hindi Stenography Practice &amp; Test</image:title>",
                "      <image:caption>Steno Master पर हिंदी स्टेनोग्राफी की 80, 90 और 100 WPM डिक्टेशन का अभ्यास करें।</image:caption>",
                "    </image:image>",
            ])
        lines.append("  </url>")
    lines.append("</urlset>")
    xml_text = "\n".join(lines) + "\n"

    # Strict XML + URL validation
    root = ET.fromstring(xml_text)
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    locs = [el.text.strip() for el in root.findall("sm:url/sm:loc", ns)]
    assert len(locs) == len(entries) and len(locs) > 0, "Sitemap URL count mismatch"
    assert len(set(locs)) == len(locs), "Duplicate URLs detected in sitemap"
    for u in locs:
        assert u.startswith("https://"), f"Non-HTTPS URL in sitemap: {u}"

    return xml_text, entries


def sync_sitemap_files(base_dir: str) -> tuple[str, list, list]:
    """Build valid sitemap from base_dir/public and sync all repository mirror copies."""
    public_dir = os.path.join(base_dir, "public")
    xml_text, entries = build_sitemap_xml(public_dir)

    targets = [
        "public/sitemap.xml",
        "sitemap.xml",
        "VERCEL_UPDATE_PACKAGE/public/sitemap.xml",
        "VERCEL_UPDATE_PACKAGE/sitemap.xml",
    ]
    written = []
    for rel in targets:
        abs_path = os.path.join(base_dir, rel)
        os.makedirs(os.path.dirname(abs_path), exist_ok=True)
        existing = None
        if os.path.exists(abs_path):
            with open(abs_path, "r", encoding="utf-8", errors="ignore") as f:
                existing = f.read()
        if existing != xml_text:
            with open(abs_path, "w", encoding="utf-8", newline="\n") as f:
                f.write(xml_text)
        written.append(rel)
    return xml_text, entries, written


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    root_dir = os.path.dirname(os.path.abspath(__file__))
    _, entries, synced = sync_sitemap_files(root_dir)
    print(f"Generated & validated XML sitemap with {len(entries)} HTTPS indexable URLs:")
    for e in entries:
        print(f"  - {e['loc']} (source={e['file']}, lastmod={e['lastmod']}, priority={e['priority']})")
    print("Synced targets:", ", ".join(synced))
