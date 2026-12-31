#!/usr/bin/env python3
"""『幕間のまち』静的サイト用データ生成。

- EPISODES_*.md（_v2 を優先）から、Asia/Tokyo で解禁済み
  （当日 08:00 以降）のエピソードだけを data/episodes.json に出力する。
  未解禁は日付と主役CPだけを schedule に含める（題名・本文は含めない）。
- 設定資料集・開幕篇から、はじまりの話三編を data/stories.json、
  設定本文（一〜六、掌編見本を除く）を data/setting.json に出力する。

使い方:
  python3 scripts/build_episodes.py            # 現在時刻（JST）で判定
  python3 scripts/build_episodes.py --now 2027-01-03T09:00:00+09:00
"""
import argparse
import glob
import json
import os
import re
from datetime import datetime, time, timedelta, timezone

JST = timezone(timedelta(hours=9))
SITE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT_DIR = os.path.dirname(SITE_DIR)
DATA_DIR = os.path.join(SITE_DIR, "data")
SETTING_MD = os.path.join(ROOT_DIR, "sources", "makuai-no-machi-setting-kaimaku.md")

CP_MAP = {
    "一名×紡": "kazuna_tsumugu",
    "朝来×小夜": "asaki_sayo",
    "文×織人": "fumi_orihito",
    "六人": "all",
}

EP_HEAD = re.compile(r"^##\s+(\d{4}-\d{2}-\d{2})\s+(\S+?)「(.+?)」\s*$", re.M)


def parse_episode_file(path):
    text = open(path, encoding="utf-8").read()
    heads = list(EP_HEAD.finditer(text))
    episodes = {}
    for i, m in enumerate(heads):
        date, cp_label, title = m.group(1), m.group(2), m.group(3)
        start = m.end()
        end = heads[i + 1].start() if i + 1 < len(heads) else len(text)
        body = text[start:end]
        # 内部記録と区切り線を除去
        body = re.split(r"^###\s+記録", body, flags=re.M)[0]
        body = re.sub(r"^---\s*$", "", body, flags=re.M).strip()
        paragraphs = [p.strip() for p in re.split(r"\n\s*\n", body) if p.strip()]
        paragraphs = [re.sub(r"\s*\n\s*", "", p) for p in paragraphs]
        episodes[date] = {
            "date": date,
            "cp": CP_MAP.get(cp_label, "all"),
            "title": title,
            "paragraphs": paragraphs,
        }
    return episodes


def collect_episodes():
    files = sorted(glob.glob(os.path.join(ROOT_DIR, "EPISODES_*.md")))
    # _v2 を後に読んで同日付を上書きする
    files.sort(key=lambda p: (p.endswith("_v2.md"), p))
    merged = {}
    for path in files:
        merged.update(parse_episode_file(path))
    return [merged[d] for d in sorted(merged)]


def build_episodes(now):
    unlocked, schedule = [], []
    for ep in collect_episodes():
        d = datetime.strptime(ep["date"], "%Y-%m-%d").date()
        unlock_at = datetime.combine(d, time(8, 0), tzinfo=JST)
        if now >= unlock_at:
            unlocked.append(ep)
        else:
            schedule.append({"date": ep["date"], "cp": ep["cp"]})
    return {"generatedAt": now.isoformat(), "episodes": unlocked, "schedule": schedule}


STORY_META = [
    ("通行人、湯から帰る。", "kazuna_tsumugu"),
    ("葡萄のとなり", "asaki_sayo"),
    ("林檎の花の咲く前", "fumi_orihito"),
]


def build_stories():
    text = open(SETTING_MD, encoding="utf-8").read()
    appendix = text.split("# 別冊", 1)[1]
    stories = []
    for title, cp in STORY_META:
        m = re.search(
            r"^##\s+" + re.escape(title) + r"\s*$(.*?)(?=^##\s+|\Z)",
            appendix, flags=re.M | re.S,
        )
        if not m:
            raise SystemExit(f"はじまりの話が見つかりません: {title}")
        chunk = m.group(1)
        code = re.search(r"```(?:text)?\n(.*?)```", chunk, flags=re.S)
        intro = chunk[: code.start()].strip() if code else ""
        intro_lines = [ln.strip() for ln in intro.splitlines() if ln.strip()]
        body = code.group(1) if code else ""
        paragraphs = []
        for p in re.split(r"\n\s*\n", body.strip()):
            p = p.strip("\n")
            if p.strip():
                paragraphs.append(p.rstrip())
        stories.append({
            "id": cp,
            "title": title,
            "cp": cp,
            "pair": intro_lines[0] if intro_lines else "",
            "lead": intro_lines[1] if len(intro_lines) > 1 else "",
            "paragraphs": paragraphs,
        })
    return {"stories": stories}


def build_setting():
    text = open(SETTING_MD, encoding="utf-8").read()
    # 一〜六のみ（申し合わせ・七の掌編・別冊を除く）
    start = text.index("## 一　幕が上がる日")
    end = text.index("## 七　")
    body = text[start:end]
    # 掌編見本（#### 掌編 …）を除去
    body = re.sub(r"^####\s+掌編.*?(?=^#{2,4}\s+|\Z)", "", body, flags=re.M | re.S)
    body = re.sub(r"^宣材.*$", "", body, flags=re.M)
    sections = []
    parts = re.split(r"^##\s+", body, flags=re.M)
    for part in parts:
        part = part.strip()
        if not part:
            continue
        lines = part.splitlines()
        sections.append({"title": lines[0].strip(), "markdown": "\n".join(lines[1:]).strip()})
    return {"sections": sections}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--now", help="判定時刻 ISO8601（省略時は現在時刻 JST）")
    args = ap.parse_args()
    now = datetime.fromisoformat(args.now) if args.now else datetime.now(JST)
    if now.tzinfo is None:
        now = now.replace(tzinfo=JST)
    os.makedirs(DATA_DIR, exist_ok=True)
    outputs = {
        "episodes.json": build_episodes(now),
        "stories.json": build_stories(),
        "setting.json": build_setting(),
    }
    for name, data in outputs.items():
        path = os.path.join(DATA_DIR, name)
        with open(path, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
        print(f"wrote {path}")
    ep = outputs["episodes.json"]
    print(f"解禁済み {len(ep['episodes'])} 話 / 予定 {len(ep['schedule'])} 件 (now={now.isoformat()})")


if __name__ == "__main__":
    main()
