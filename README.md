# 幕間のまち（静的サイト版）

汐待・銀灯座。固定CP三組の日常を、干渉せず覗き見するサイト。
GitHub Pages で公開し、アロワナが自動更新する前提の静的サイト。

## 構成

- `index.html` / `style.css` / `app.js` — サイト本体（ハッシュルーティング）
  - `#/` 今日の窓 / `#/archive` アーカイブ / `#/couples` 三組 / `#/setting` 設定資料集
  - `#/story/<cp>` はじまりの話（縦書きページ送りリーダー）
  - `#/episode/<YYYY-MM-DD>` 日替わり掌編
- `data/episodes.json` — 解禁済みエピソード＋未解禁の予定（日付と主役CPのみ）
- `data/stories.json` — はじまりの話三編
- `data/setting.json` — 設定資料集・開幕篇（一〜六、掌編見本を除く）
- `assets/` — 人物画6枚
- `scripts/build_episodes.py` — データ生成スクリプト

素材の原本は親フォルダにある:
`../EPISODES_*.md`（掌編原稿、`_v2` 優先）、
`../sources/makuai-no-machi-setting-kaimaku.md`（設定・はじまりの話）。

## 解禁の仕組み

未解禁エピソードの題名・本文は JSON に含めない。
生成スクリプトが Asia/Tokyo の現在時刻で判定し、
当日 08:00 を過ぎた話だけを `episodes` に入れる。
未解禁は `schedule` に日付と主役CPだけが入る。

## 更新手順

### 毎朝の解禁反映（自動）

```sh
cd site
python3 scripts/build_episodes.py
git add data/episodes.json
git commit -m "解禁: $(date +%F)"
git push
```

08:00 以降に実行すれば、その日の話がサイトに現れる。
cron / 定期タスクで毎朝 08:05 頃に回す想定。

### 週次仕込み

1. 親フォルダに `EPISODES_<開始日>_<終了日>.md` を書く
   （見出し形式: `## YYYY-MM-DD 一名×紡「題名」`、末尾の `### 記録` は内部メモで掲載されない）
2. `python3 scripts/build_episodes.py` で再生成
   （未解禁分は予定としてだけ載るので、先に仕込んでも先読みできない）
3. commit & push

### 設定・はじまりの話の更新

原本 `../sources/makuai-no-machi-setting-kaimaku.md` を直してから
`python3 scripts/build_episodes.py` を実行し、push する。

## ローカル確認

```sh
cd site
python3 -m http.server 8765
# http://localhost:8765/ を開く
```

解禁状態を試すときは判定時刻をずらせる:

```sh
python3 scripts/build_episodes.py --now 2027-01-03T09:00:00+09:00
```
