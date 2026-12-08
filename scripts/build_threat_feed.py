#!/usr/bin/env python3
"""
TrueURL Automated Offline Threat Intelligence Feed Builder ($0/mo GitHub Actions).
Fetches free, official/community threat feeds:
  1. USOM (BTK Turkey National CERT): https://www.usom.gov.tr/url-list.txt
  2. URLhaus (abuse.ch): https://urlhaus.abuse.ch/downloads/hostfile/
  3. OpenPhish (Community): https://openphish.com/feed.txt
  4. Phishing.Database (Active domains): https://raw.githubusercontent.com/mitchellkrogza/Phishing.Database/master/phishing-domains-ACTIVE.txt

Builds a compact, bit-identical Bloom Filter (docs/feeds/threat-feed.json) consumed
one-way by the TrueURL mobile app so zero user URLs ever leave the device.
"""

import base64
import datetime
import json
import math
import os
import re
import urllib.parse
import urllib.request

FEEDS = [
    (
        "USOM (BTK)",
        "https://raw.githubusercontent.com/elliotwutingfeng/USOM-Blocklists/main/urls_pihole.txt",
        40_000,
    ),
    (
        "OpenPhish",
        "https://openphish.com/feed.txt",
        10_000,
    ),
    (
        "HaGeZi TIF",
        "https://raw.githubusercontent.com/hagezi/dns-blocklists/main/domains/tif.mini.txt",
        45_000,
    ),
    (
        "Phishing.Database",
        "https://raw.githubusercontent.com/mitchellkrogza/Phishing.Database/master/phishing-domains-ACTIVE.txt",
        45_000,
    ),
]

# High-traffic benign root domains that must never be inserted into the Bloom filter
SAFE_ALLOWLIST = {
    "google.com", "youtube.com", "apple.com", "icloud.com", "microsoft.com",
    "github.com", "github.io", "amazon.com", "amazon.com.tr", "whatsapp.com",
    "instagram.com", "facebook.com", "x.com", "twitter.com", "linkedin.com",
    "wikipedia.org", "cloudflare.com", "turkiye.gov.tr", "gov.tr",
    "garantibbva.com.tr", "isbank.com.tr", "ziraatbank.com.tr", "akbank.com",
    "yapikredi.com.tr", "qnb.com.tr", "vakifbank.com.tr", "halkbank.com.tr",
    "enpara.com", "denizbank.com", "ptt.gov.tr", "trendyol.com",
    "hepsiburada.com", "sahibinden.com", "n11.com", "migros.com.tr",
    "iddaa.com", "nesine.com", "bilyoner.com", "misli.com", "ercin-kaya.github.io",
}

DOMAIN_RE = re.compile(r"^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$")
IPV4_RE = re.compile(r"^\d{1,3}(?:\.\d{1,3}){3}$")


def fnv1a32(text: str, seed: int = 0x811C9DC5) -> int:
    h = seed & 0xFFFFFFFF
    for ch in text:
        h ^= ord(ch) & 0xFF
        h = (h * 0x01000193) & 0xFFFFFFFF
    return h


def djb2_xor32(text: str) -> int:
    h = 5381
    for ch in text:
        h = (((h << 5) + h) ^ (ord(ch) & 0xFF)) & 0xFFFFFFFF
    h ^= h >> 16
    h = (h * 0x85EBCA6B) & 0xFFFFFFFF
    h ^= h >> 13
    h = (h * 0xC2B2AE35) & 0xFFFFFFFF
    h ^= h >> 16
    return h or 1


def extract_domain(raw_line: str) -> str | None:
    line = raw_line.strip()
    if not line or line.startswith("#") or line.startswith("!"):
        return None
    # Handle hostfile format: "127.0.0.1 evil.com" or "0.0.0.0 evil.com"
    if line.startswith(("127.0.0.1", "0.0.0.0")):
        parts = line.split()
        if len(parts) >= 2:
            line = parts[1]
        else:
            return None
    if "://" in line:
        parsed = urllib.parse.urlparse(line)
        host = parsed.hostname or ""
    else:
        host = line.split("/")[0].split(":")[0]
    host = host.strip().lower().lstrip(".")
    if host.startswith("www."):
        host = host[4:]
    if not host or IPV4_RE.match(host) or not DOMAIN_RE.match(host):
        return None
    if host in SAFE_ALLOWLIST:
        return None
    return host


def fetch_feed(url: str) -> list[str]:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "TrueURL-ThreatFeedBuilder/1.0 (+https://ercin-kaya.github.io/trueurl-web/)"},
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read().decode("utf-8", errors="ignore")
    return data.splitlines()


def main() -> None:
    max_domains = 120_000
    ordered_domains: list[str] = []
    seen: set[str] = set()
    active_sources: list[str] = []

    # Priority order with per-feed budget so USOM (TR) + OpenPhish + HaGeZi TIF + Phishing.Database all contribute
    for name, url, feed_cap in FEEDS:
        try:
            lines = fetch_feed(url)
            added = 0
            for line in lines:
                if len(ordered_domains) >= max_domains or added >= feed_cap:
                    break
                d = extract_domain(line)
                if d and d not in seen:
                    seen.add(d)
                    ordered_domains.append(d)
                    added += 1
            print(f"[OK] {name}: +{added} unique domains (total: {len(ordered_domains)})")
            if added > 0:
                active_sources.append(name)
        except Exception as exc:
            print(f"[WARN] Failed to fetch {name}: {exc}")

    sorted_domains = ordered_domains

    n = max(len(sorted_domains), 1000)
    # Target false-positive rate p = 0.0001 (0.01%) -> ~19.2 bits/item, rounded to byte multiple
    bit_count = max(131072, int(math.ceil(-n * math.log(0.0001) / (math.log(2) ** 2))))
    bit_count = ((bit_count + 7) // 8) * 8
    hash_count = max(7, min(14, int(round((bit_count / n) * math.log(2)))))

    buf = bytearray(bit_count // 8)
    for domain in sorted_domains:
        h1 = fnv1a32(domain)
        h2 = djb2_xor32(domain)
        for i in range(hash_count):
            bit_idx = ((h1 + i * h2) & 0xFFFFFFFF) % bit_count
            buf[bit_idx >> 3] |= 1 << (bit_idx & 7)

    payload = {
        "version": 1,
        "updatedAt": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "domainCount": len(sorted_domains),
        "bitCount": bit_count,
        "hashCount": hash_count,
        "sources": active_sources,
        "bitsBase64": base64.b64encode(bytes(buf)).decode("ascii"),
    }

    out_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "feeds")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "threat-feed.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, separators=(",", ":"))

    size_kb = os.path.getsize(out_path) / 1024.0
    print(
        f"[DONE] Wrote {out_path} ({size_kb:.1f} KB, {len(sorted_domains)} domains, "
        f"m={bit_count} bits, k={hash_count} hashes)"
    )


if __name__ == "__main__":
    main()
