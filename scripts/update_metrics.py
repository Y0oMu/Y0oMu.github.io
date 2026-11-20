#!/usr/bin/env python3
"""
Automatically sync Google Scholar citation metrics into data/metrics.json.

Supported modes (checked in priority order):
1. SERPAPI_KEY env var (Recommended for GitHub Actions — 100% reliable, free tier 100 req/mo)
2. scholarly library (direct scrape fallback if installed & unblocked)

Usage:
  SERPAPI_KEY=... python3 scripts/update_metrics.py
"""

import datetime
import json
import os
import pathlib
import sys
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
METRICS_PATH = ROOT / "data" / "metrics.json"
SCHOLAR_USER_ID = "xg1OPT8AAAAJ"

# Match Google Scholar paper titles (case-insensitive substring) -> local item id
TITLE_TO_ID = {
    "justice or prejudice": "iclr25-calm",
    "my favorite streamer is an llm": "chi26-vtuber",
    "trustgen": "iclr26-trustgen",
    "guardian-as-an-advisor": "acl26-guardian",
    "narra-gym": "arxiv26-narra",
    "adaptive distraction": "neurips25-distraction",
    "autodavis": "kdd26-autodavis",
    "dissecting logical reasoning": "emnlp25-finelogic",
    "trusteval": "naacl25-trusteval",
    "upme": "cvpr25-upme",
}


def load_existing() -> dict:
    return json.loads(METRICS_PATH.read_text(encoding="utf-8"))


def match_paper_id(title: str):
    low = (title or "").lower()
    for needle, item_id in TITLE_TO_ID.items():
        if needle in low:
            return item_id
    return None


def fetch_via_serpapi(api_key: str, current: dict) -> dict:
    params = urllib.parse.urlencode(
        {
            "engine": "google_scholar_author",
            "author_id": SCHOLAR_USER_ID,
            "hl": "en",
            "num": "100",
            "api_key": api_key,
        }
    )
    url = f"https://serpapi.com/search.json?{params}"
    with urllib.request.urlopen(url, timeout=30) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    cited_by = data.get("cited_by", {})
    table = cited_by.get("table", [])
    if len(table) >= 3:
        current["citationsAll"] = int(table[0]["citations"]["all"])
        current["citationsSince2021"] = int(
            next(v for k, v in table[0]["citations"].items() if k != "all")
        )
        current["hIndex"] = int(table[1]["h_index"]["all"])
        current["i10Index"] = int(table[2]["i10_index"]["all"])

    graph = cited_by.get("graph", [])
    if graph:
        current["citationsPerYear"] = [
            {"year": str(row["year"]), "count": int(row["citations"])}
            for row in graph
        ]

    papers = dict(current.get("papers", {}))
    for art in data.get("articles", []):
        item_id = match_paper_id(art.get("title", ""))
        if item_id:
            val = art.get("cited_by", {}).get("value")
            if isinstance(val, int):
                papers[item_id] = val
    current["papers"] = papers
    current["source"] = "Google Scholar (SerpApi)"
    current["updatedAt"] = datetime.date.today().isoformat()
    return current


def fetch_via_scholarly(current: dict) -> dict:
    from scholarly import scholarly  # type: ignore

    author = scholarly.search_author_id(SCHOLAR_USER_ID)
    author = scholarly.fill(author, sections=["basics", "indices", "counts", "publications"])

    if author.get("citedby"):
        current["citationsAll"] = int(author["citedby"])
    if author.get("citedby5y"):
        current["citationsSince2021"] = int(author["citedby5y"])
    if author.get("hindex"):
        current["hIndex"] = int(author["hindex"])
    if author.get("i10index"):
        current["i10Index"] = int(author["i10index"])

    cites_per_year = author.get("cites_per_year") or {}
    if cites_per_year:
        current["citationsPerYear"] = [
            {"year": str(y), "count": int(c)}
            for y, c in sorted(cites_per_year.items())
        ]

    papers = dict(current.get("papers", {}))
    for pub in author.get("publications", []):
        title = pub.get("bib", {}).get("title", "")
        item_id = match_paper_id(title)
        if item_id:
            papers[item_id] = int(pub.get("num_citations", 0) or 0)
    current["papers"] = papers
    current["source"] = "Google Scholar"
    current["updatedAt"] = datetime.date.today().isoformat()
    return current


def main() -> int:
    current = load_existing()
    serpapi_key = os.environ.get("SERPAPI_KEY", "").strip()

    try:
        if serpapi_key:
            updated = fetch_via_serpapi(serpapi_key, current)
        else:
            updated = fetch_via_scholarly(current)
    except Exception as exc:
        print(f"[update_metrics] Skipped live update ({exc}); keeping existing metrics.json.")
        return 0

    METRICS_PATH.write_text(
        json.dumps(updated, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(
        f"[update_metrics] Updated metrics.json: citations={updated['citationsAll']}, "
        f"h-index={updated['hIndex']}, updatedAt={updated['updatedAt']}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
