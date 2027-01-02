#!/usr/bin/env python3
"""『幕間のまち』静的サイト用・日記データ生成。

- DIARIES.md から、Asia/Tokyo で公開済みの日記だけを
  data/diaries.json に出力する。
  公開済みの定義: その日の 22:00（JST）以降。
  未公開分の日付・本文・主役は JSON に一切含めない（厳密配信）。
- 日記ページの待機メッセージは、クライアント側が「今日の日付が
  JSON に無い」ことと現在時刻から判断する。

使い方:
  python3 scripts/build_diaries.py            # 現在時刻（JST）で判定
  python3 scripts/build_diaries.py --now 2027-01-02T22:05:00+09:00
"""
import argparse
import json
import os
import re
from datetime import datetime, time, timedelta, timezone

JST = timezone(timedelta(hours=9))
SITE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT_DIR = os.path.dirname(SITE_DIR)
DATA_DIR = os.path.join(SITE_DIR, "data")
DIARIES_MD = os.path.join(ROOT_DIR, "DIARIES.md")

AUTHORS = {"kazuna", "tsumugu", "asaki", "sayo", "fumi", "orihito"}

DAY_HEAD = re.compile(r"^##\s+(\d{4}-\d{2}-\d{2})\s+主役：(\S+)\s*$", re.M)
ENTRY_HEAD = re.compile(r"^###\s+(\S+?)(?:\s+(★))?\s*$", re.M)


def parse_diaries(path):
    text = open(path, encoding="utf-8").read()
    days = {}
    day_heads = list(DAY_HEAD.finditer(text))
    for i, m in enumerate(day_heads):
        date, star = m.group(1), m.group(2)
        start = m.end()
        end = day_heads[i + 1].start() if i + 1 < len(day_heads) else len(text)
        chunk = text[start:end]
        entries = []
        entry_heads = list(ENTRY_HEAD.finditer(chunk))
        for j, em in enumerate(entry_heads):
            author = em.group(1)
            if author not in AUTHORS:
                raise SystemExit(f"未知の記入者ID: {author} ({date})")
            estart = em.end()
            eend = entry_heads[j + 1].start() if j + 1 < len(entry_heads) else len(chunk)
            body = chunk[estart:eend].strip()
            paragraphs = [p.strip() for p in re.split(r"\n\s*\n", body) if p.strip()]
            paragraphs = [re.sub(r"\s*\n\s*", "", p) for p in paragraphs]
            entries.append({
                "author": author,
                "star": bool(em.group(2)),
                "paragraphs": paragraphs,
            })
        if star not in AUTHORS:
            raise SystemExit(f"未知の主役ID: {star} ({date})")
        stars = [e["author"] for e in entries if e["star"]]
        if stars != [star]:
            raise SystemExit(f"主役の指定が一致しません: {date} 見出し={star} 記入者★={stars}")
        if len(entries) != len(AUTHORS):
            raise SystemExit(f"記入者が六人揃っていません: {date} ({len(entries)}人)")
        days[date] = {"date": date, "star": star, "entries": entries}
    return [days[d] for d in sorted(days)]


def build_diaries(now):
    published = []
    for day in parse_diaries(DIARIES_MD):
        d = datetime.strptime(day["date"], "%Y-%m-%d").date()
        publish_at = datetime.combine(d, time(22, 0), tzinfo=JST)
        if now >= publish_at:
            published.append(day)
    return {"generatedAt": now.isoformat(), "days": published}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--now", help="判定時刻 ISO8601（省略時は現在時刻 JST）")
    args = ap.parse_args()
    now = datetime.fromisoformat(args.now) if args.now else datetime.now(JST)
    if now.tzinfo is None:
        now = now.replace(tzinfo=JST)
    os.makedirs(DATA_DIR, exist_ok=True)
    data = build_diaries(now)
    path = os.path.join(DATA_DIR, "diaries.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    print(f"wrote {path}")
    dates = ", ".join(d["date"] for d in data["days"]) or "なし"
    print(f"公開済み {len(data['days'])} 日分: {dates} (now={now.isoformat()})")


if __name__ == "__main__":
    main()
