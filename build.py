#!/usr/bin/env python3
"""Build the multilingual TinyASR voice-to-text Cloudflare Worker.

The upstream TinyASR web page contains the engine helper scripts embedded by
this app. It is downloaded from the pinned upstream commit into .cache/ on
first build (or read from upstream/web/index.html when a local checkout is
present). TinyASR is GPL-3.0; see NOTICE.md.
"""
import json
import pathlib
import re
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent
UPSTREAM_COMMIT = "8bdecc4d2bdd3eb53f3c7961372f8b102ea86dd0"
UPSTREAM_URL = (
    "https://raw.githubusercontent.com/dkaraush/tinyasr/"
    f"{UPSTREAM_COMMIT}/web/index.html"
)


def upstream_page() -> str:
    local = ROOT / "upstream/web/index.html"
    if local.exists():
        return local.read_text(encoding="utf-8")
    cache = ROOT / ".cache/upstream-index.html"
    if not cache.exists():
        cache.parent.mkdir(exist_ok=True)
        print(f"Downloading TinyASR upstream page ({UPSTREAM_COMMIT[:12]})…")
        request = urllib.request.Request(
            UPSTREAM_URL, headers={"User-Agent": "tinyasr-voice-to-text build"}
        )
        with urllib.request.urlopen(request, timeout=60) as response:
            cache.write_bytes(response.read())
    return cache.read_text(encoding="utf-8")


def extract(page: str, script_id: str) -> str:
    match = re.search(
        r'<script id="%s" type="text/plain">(.*?)</script>' % script_id,
        page,
        re.S,
    )
    if not match:
        sys.exit(f"upstream script {script_id} not found")
    return match.group(1).strip("\n")


def main() -> None:
    upstream = upstream_page()
    template = (ROOT / "src/voice/page-template.html").read_text(encoding="utf-8")
    voice = (
        template.replace("__THREADS_SRC__", extract(upstream, "threads-src"))
        .replace("__WORKER_SRC__", extract(upstream, "worker-src"))
        .replace("__HELPER_SRC__", extract(upstream, "helper-src"))
    )
    assert "__THREADS_SRC__" not in voice
    assert "__WORKER_SRC__" not in voice
    assert "__HELPER_SRC__" not in voice

    assert "hub-back" not in voice

    worker_src = (ROOT / "src/worker.js").read_text(encoding="utf-8")
    worker = worker_src.replace("__VOICE_JSON__", json.dumps(voice, ensure_ascii=False))
    assert "__VOICE_JSON__" not in worker

    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    (dist / "index.html").write_text(voice, encoding="utf-8")
    (dist / "worker.js").write_text(worker, encoding="utf-8")
    print(f"voice {len(voice.encode())}B worker {len(worker.encode())}B")


if __name__ == "__main__":
    main()
