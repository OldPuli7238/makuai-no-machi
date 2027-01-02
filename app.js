"use strict";

const CHARACTERS = {
  kazuna:  { name: "外 一名", reading: "ほか・かずな", sym: "×", color: "#c0392b", img: "assets/kazuna-hoka.jpg",
             profile: "役者・端役専門 ／ 自称29歳 ／ 187cm ／ 8月31日" },
  tsumugu: { name: "望月 紡", reading: "もちづき・つむぐ", sym: "☾", color: "#3b5bb5", img: "assets/tsumugu-mochizuki.jpg",
             profile: "劇作家・望月屋の次男 ／ 27歳 ／ 176cm ／ 3月6日" },
  asaki:   { name: "三角 朝来", reading: "みすみ・あさき", sym: "△", color: "#3f7d4e", img: "assets/asaki-misumi.jpg",
             profile: "三角薬舗の店主・観客 ／ 34歳 ／ 189cm ／ 3月7日" },
  sayo:    { name: "四辻 小夜", reading: "よつじ・さよ", sym: "◆", color: "#b03a6b", img: "assets/sayo-yotsuji.jpg",
             profile: "役者・女形も務める ／ 30歳 ／ 178cm ／ 4月24日" },
  fumi:    { name: "円居 文", reading: "まどい・ふみ", sym: "○", color: "#3b6ea5", img: "assets/fumi-madoi.jpg",
             profile: "大学生・古書店勤め／劇作家志望 ／ 20歳 ／ 164.3cm ／ 12月11日" },
  orihito: { name: "望月 織人", reading: "もちづき・おりひと", sym: "✦", color: "#b9974f", img: "assets/orihito-mochizuki.jpg",
             profile: "銀灯座の看板役者・望月屋の長男 ／ 32歳 ／ 184cm ／ 5月9日" },
};

const COUPLES = [
  { id: "kazuna_tsumugu", work: "『望月紡、外一名。』", members: ["kazuna", "tsumugu"],
    since: "出会いから一年十か月",
    desc: "四分の帰り道に、余分な十秒。一名と紡は、楽屋口から煙草屋の角まで一緒に帰る。どちらも、もう少し歩きたい。角まで来ればうまく話せる二人が、昼の待ち合わせ場所をひとつ決めるのに手間取っている。",
    question: "稽古をしない日にも、誘えるか。",
    now: "互いに好意を抱く仕事仲間。交際の合意も、最初の口づけも、まだ先。" },
  { id: "asaki_sayo", work: "『さよなら三角、またきて四角』", members: ["asaki", "sayo"],
    since: "出会いから四か月",
    desc: "手紙は終演後。返事は舞台の上。朝来は小夜の出る晩ごとに、見逃した仕草を手紙に書く。小夜のほうも、三列目の七番へ向けて芝居をひとつ変える。客と役者のどちらかが休む日には、その遊びを始める合図がない。",
    question: "切符を買えない日に、どちらから声を掛けるか。",
    now: "互いに相手を待ち、互いに相手を観ている。劇場を離れて二人きりで出かけたことはない。" },
  { id: "fumi_orihito", work: "『ぼくの明星』", members: ["fumi", "orihito"],
    since: "出会いから七週間",
    desc: "原稿の余白に、ふたりの時間がある。文は一行書くと織人の声で聞いてみたくなる。織人はもう読み終えた紙を返しそびれている。文が次に欲しいのは、役を引き受けてもらう返事と、食事の約束。二つは別々に訊くつもりだ。",
    question: "本を閉じたあとにも、向かいに座っていられるか。",
    now: "憧れはもう文の恋になった。織人は次の一枚と、それを持ってくる青年の両方を待つ。" },
];

const CP_LABEL = {
  kazuna_tsumugu: "一名 × 紡", asaki_sayo: "朝来 × 小夜",
  fumi_orihito: "文 × 織人", all: "六人",
};
const CP_SYMBOLS = {
  kazuna_tsumugu: "× ☾", asaki_sayo: "△ ◆", fumi_orihito: "○ ✦", all: "× ☾ △ ◆ ○ ✦",
};

const ART = {
  shiomachi: { src: "assets/shiomachi-night.webp",
    alt: "雨上がりの灯町を走る市電。通りの左に銀灯座、右に河口の港が見える。" },
  gintoza: { src: "assets/gintoza.webp",
    alt: "三連のアーチ窓と絵看板を照らす銀灯座の灯り。" },
  windowClosed: { src: "assets/window-closed.webp",
    alt: "閉じたすり硝子越しにほんのり灯りが見える。" },
  windowOpen: { src: "assets/window-open.webp",
    alt: "小窓の向こうに丸椅子が見え、窓台に帳面と包みが置かれている。" },
  windowHoliday: { src: "assets/window-holiday.webp",
    alt: "小窓の中央に赤い紐で休演日の札が下がっている。" },
};
const CP_KEY = {
  kazuna_tsumugu: { src: "assets/key-kazuna-tsumugu.webp",
    alt: "雪の夜、干し柿の下がる店先で向き合う紡と一名。" },
  asaki_sayo: { src: "assets/key-asaki-sayo.webp",
    alt: "楽屋口の灯りの下、頬杖をつく小夜へ身を寄せる朝来。" },
  fumi_orihito: { src: "assets/key-fumi-orihito.webp",
    alt: "夜の戸口で、原稿の一枚を文へ差し出す織人。" },
};
const CP_MARK = {
  kazuna_tsumugu: { src: "assets/kazuna-tsumugu.webp", alt: "赤いバツを青い三日月が囲む。" },
  asaki_sayo: { src: "assets/asaki-sayo.webp", alt: "紅色の菱をあしらった白い三角の薬包紙。" },
  fumi_orihito: { src: "assets/fumi-orihito.webp", alt: "青鉛筆で描いた丸の中に、金色の四芒星がひとつ。" },
};
const MANGA = {
  kazuna_tsumugu: { title: "呼ぶと来る机", slug: "kazuna-tsumugu", pages: 4,
    alt: "漫画『呼ぶと来る机』の表紙。一名と紡の四コマ漫画の1ページ目。" },
  asaki_sayo: { title: "ひとりぶんの拍手", slug: "asaki-sayo", pages: 4,
    alt: "漫画『ひとりぶんの拍手』の表紙。朝来と小夜の四コマ漫画の1ページ目。" },
  fumi_orihito: { title: "お直し", slug: "fumi-orihito", pages: 4,
    alt: "漫画『お直し』の表紙。文と織人の四コマ漫画の1ページ目。" },
};

/* 日記帳の表紙とインク色（素材同梱READMEの指定どおり） */
const DIARY_AUTHORS = ["kazuna", "tsumugu", "asaki", "sayo", "fumi", "orihito"];
const DIARY_COVER = {
  kazuna: "assets/diary/01-kazuna.webp",
  tsumugu: "assets/diary/02-tsumugu.webp",
  asaki: "assets/diary/03-asaki.webp",
  sayo: "assets/diary/04-sayo.webp",
  fumi: "assets/diary/05-fumi.webp",
  orihito: "assets/diary/06-orihito.webp",
};
const DIARY_INK = {
  kazuna: "#302D30", tsumugu: "#203960", asaki: "#21473B",
  sayo: "#502B49", fumi: "#34537C", orihito: "#684526",
};
const DIARY_PAGE_BG = "assets/diary/page.webp";

const app = document.getElementById("app");
const cache = {};
async function loadJSON(name) {
  if (!cache[name]) {
    const res = await fetch("data/" + name, { cache: "no-cache" });
    cache[name] = await res.json();
  }
  return cache[name];
}
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function fmtDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const dow = "日月火水木金土"[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${y}年${m}月${d}日（${dow}）`;
}
function todayJST() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(new Date());
}

function sixGrid() {
  // デスクトップ3列×2行: 上段 一名・朝来・文 / 下段 紡・小夜・織人（各列がCP）
  // モバイル2列では各行がCPになるよう、DOM順はCP順にしCSSグリッドの自動配置に任せつつ
  // デスクトップ用に order を指定する
  const desktopOrder = ["kazuna", "asaki", "fumi", "tsumugu", "sayo", "orihito"];
  const mobileOrder = ["kazuna", "tsumugu", "asaki", "sayo", "fumi", "orihito"];
  const figs = mobileOrder.map((key) => {
    const c = CHARACTERS[key];
    const order = desktopOrder.indexOf(key) + 1;
    return `<figure style="--o:${order}">
      <img src="${c.img}" alt="${esc(c.name)}" loading="lazy">
      <figcaption><span class="sym" style="color:${c.color}">${c.sym}</span>${esc(c.name)}</figcaption>
    </figure>`;
  }).join("");
  return `<div class="six-grid">${figs}</div>
  <style>@media (min-width:641px){.six-grid figure{order:var(--o)}}</style>`;
}

function storyCards(stories) {
  return `<div class="story-list">${stories.map((s) => `
    <a class="story-card" href="#/story/${s.id}">
      ${CP_MARK[s.id] ? `<span class="story-mark"><img src="${CP_MARK[s.id].src}" alt="" loading="lazy"></span>` : ""}
      <span class="pair">${esc(s.pair)}</span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.lead)}</p>
    </a>`).join("")}</div>`;
}

async function viewHome() {
  const [ep, st] = await Promise.all([loadJSON("episodes.json"), loadJSON("stories.json")]);
  const today = todayJST();
  const todays = [...ep.episodes].reverse().find((e) => e.date <= today);
  const isThursday = new Date(today + "T00:00:00Z").getUTCDay() === 4;
  const windowArt = isThursday ? ART.windowHoliday : (todays ? ART.windowOpen : ART.windowClosed);
  const windowImg = `<figure class="window-art"><img src="${windowArt.src}" alt="${esc(windowArt.alt)}"></figure>`;
  let windowHtml;
  if (todays) {
    windowHtml = `<div class="window-card">
      ${windowImg}
      <div class="window-date">${fmtDate(todays.date)}　朝八時</div>
      <div class="cp-symbols">${CP_SYMBOLS[todays.cp]}</div>
      <div class="window-message">「${esc(todays.title)}」</div>
      <p class="window-note">${CP_LABEL[todays.cp]}</p>
      <p><a class="btn" href="#/episode/${todays.date}">窓を覗く</a></p>
    </div>`;
  } else {
    const next = ep.schedule[0];
    const msg = next && next.date === "2027-01-01" ? "窓は、元日の朝に開く。" : "窓は、朝八時に開く。";
    windowHtml = `<div class="window-card">
      ${windowImg}
      <div class="cp-symbols">× ☾　△ ◆　○ ✦</div>
      <div class="window-message">${msg}</div>
      <p class="window-note">それまでは、はじまりの話と設定資料集をどうぞ。</p>
    </div>`;
  }
  app.innerHTML = `
    <figure class="hero-art"><img src="${ART.shiomachi.src}" alt="${esc(ART.shiomachi.alt)}"></figure>
    <h1 class="page-title">今日の窓</h1>
    ${windowHtml}
    ${sixGrid()}
    <p class="lead">年の明けた汐待。銀灯座に通う六人の男には、会おうと思えば、仕事の用がひとつくらいすぐ見つかる。問題は、年明け最初の休演日だ。</p>
    <h2 class="section-title">はじまりの話</h2>
    ${storyCards(st.stories)}`;
}

async function viewArchive() {
  const [ep, st] = await Promise.all([loadJSON("episodes.json"), loadJSON("stories.json")]);
  const unlocked = [...ep.episodes].reverse().map((e) => `
    <li><a href="#/episode/${e.date}">
      <span class="date">${fmtDate(e.date)}</span>
      <span class="cp-tag">${CP_MARK[e.cp] ? `<img class="ep-mark" src="${CP_MARK[e.cp].src}" alt="" loading="lazy">` : CP_SYMBOLS[e.cp]}　${CP_LABEL[e.cp]}</span>
      <span class="title">「${esc(e.title)}」</span>
    </a></li>`).join("");
  const locked = ep.schedule.map((s) => `
    <li><span class="locked">
      <span class="date">${fmtDate(s.date)}</span>
      <span class="cp-tag">${CP_MARK[s.cp] ? `<img class="ep-mark" src="${CP_MARK[s.cp].src}" alt="" loading="lazy">` : CP_SYMBOLS[s.cp]}　${CP_LABEL[s.cp]}</span>
      <span class="title">＊＊＊</span>
    </span></li>`).join("");
  app.innerHTML = `
    <h1 class="page-title">アーカイブ</h1>
    <h2 class="section-title">はじまりの話</h2>
    ${storyCards(st.stories)}
    <h2 class="section-title">日替わりの掌編</h2>
    ${ep.episodes.length ? `<ul class="episode-list">${unlocked}</ul>`
      : `<p class="lead">まだ開いた窓はありません。</p>`}
    ${ep.schedule.length ? `<h2 class="section-title">これから開く窓</h2><ul class="episode-list">${locked}</ul>` : ""}`;
}

async function viewCouples() {
  const st = await loadJSON("stories.json");
  const storyByCp = Object.fromEntries(st.stories.map((s) => [s.id, s]));
  app.innerHTML = `<h1 class="page-title">三組</h1>` + COUPLES.map((cp) => {
    const [a, b] = cp.members.map((k) => CHARACTERS[k]);
    const story = storyByCp[cp.id];
    return `<section class="couple">
      <figure class="key-art"><img src="${CP_KEY[cp.id].src}" alt="${esc(CP_KEY[cp.id].alt)}" loading="lazy"></figure>
      <div class="couple-head">
        <figure class="cp-mark"><img src="${CP_MARK[cp.id].src}" alt="${esc(CP_MARK[cp.id].alt)}" loading="lazy"></figure>
        <div class="work">${esc(cp.work)}</div>
        <h2>${esc(a.name)} × ${esc(b.name)}</h2>
        <div class="since">${esc(cp.since)}　／　友達以上、恋人未満</div>
      </div>
      <div class="pair-grid">
        ${[a, b].map((c) => `<figure><img src="${c.img}" alt="${esc(c.name)}" loading="lazy">
          <figcaption><span style="color:${c.color}">${c.sym}</span> ${esc(c.name)}（${esc(c.reading)}）</figcaption></figure>`).join("")}
      </div>
      <p class="profile">${esc(a.name)}　${esc(a.profile)}</p>
      <p class="profile">${esc(b.name)}　${esc(b.profile)}</p>
      <p class="desc">${esc(cp.desc)}</p>
      <p class="desc" style="text-align:center">${esc(cp.question)}</p>
      <p class="now">${esc(cp.now)}</p>
      ${story ? `<p class="story-link"><a class="btn" href="#/story/${story.id}">はじまりの話『${esc(story.title)}』を読む</a></p>` : ""}
      ${MANGA[cp.id] ? `<div class="manga-entry">
        <a href="#/manga/${cp.id}">
          <figure><img src="assets/manga/manga-${MANGA[cp.id].slug}-1.webp" alt="${esc(MANGA[cp.id].alt)}" loading="lazy"></figure>
          <span class="manga-entry-title">漫画『${esc(MANGA[cp.id].title)}』（全${MANGA[cp.id].pages}ページ）</span>
        </a>
      </div>` : ""}
    </section>`;
  }).join("");
}

/* markdown-lite: 見出し・太字・引用・リスト・段落のみ */
function mdLite(md) {
  const lines = md.split("\n");
  let html = "", list = null, quote = null;
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const closeList = () => { if (list) { html += "</ul>"; list = null; } };
  const closeQuote = () => { if (quote) { html += "</blockquote>"; quote = null; } };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) { closeList(); closeQuote(); continue; }
    let m;
    if ((m = line.match(/^####\s+(.*)/))) { closeList(); closeQuote(); html += `<h4>${inline(m[1])}</h4>`; }
    else if ((m = line.match(/^###\s+(.*)/))) { closeList(); closeQuote(); html += `<h3>${inline(m[1])}</h3>`; }
    else if ((m = line.match(/^>\s?(.*)/))) {
      closeList();
      if (!quote) { html += "<blockquote>"; quote = true; }
      html += `<p>${inline(m[1])}</p>`;
    } else if ((m = line.match(/^[-・]\s+(.*)/))) {
      closeQuote();
      if (!list) { html += "<ul>"; list = true; }
      html += `<li>${inline(m[1])}</li>`;
    } else if (line.trim() === "---") { closeList(); closeQuote(); html += "<hr>"; }
    else { closeList(); closeQuote(); html += `<p>${inline(line.trim())}</p>`; }
  }
  closeList(); closeQuote();
  return html;
}

async function viewSetting() {
  const data = await loadJSON("setting.json");
  const toc = data.sections.map((s, i) =>
    `<li><a href="#/setting" data-scroll="setting-sec-${i}">${esc(s.title)}</a></li>`).join("");
  app.innerHTML = `<h1 class="page-title">設定資料集・開幕篇</h1>
    <figure class="hero-art"><img src="${ART.gintoza.src}" alt="${esc(ART.gintoza.alt)}"></figure>
    <p class="lead">休みの日にも、会えますか。</p>
    <nav class="setting-toc" aria-label="設定資料集の目次"><ol>${toc}</ol></nav>` +
    data.sections.map((s, i) =>
      `<section class="paper" id="setting-sec-${i}"><h2>${esc(s.title)}</h2>${mdLite(s.markdown)}</section>`).join("");
  app.querySelectorAll("[data-scroll]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById(a.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
  }));
}

/* ---------- リーダー ---------- */
function paragraphHtml(p) {
  return p.split("\n").map((line) => {
    const t = line.replace(/^\s+/, "");
    if (!t) return "";
    const cls = t.startsWith("「") ? "dialogue" : (t.startsWith("＊") ? "center" : "");
    return `<p class="${cls}">${esc(t)}</p>`;
  }).join("");
}

function renderReader({ pair, title, lead, paragraphs, backHref, backLabel }) {
  app.innerHTML = `
    <a class="back-link" href="${backHref}">← ${esc(backLabel)}</a>
    <div class="reader-wrap">
      <div class="reader-head">
        <div class="pair">${esc(pair)}</div>
        <h2>${esc(title)}</h2>
        ${lead ? `<p class="lead">${esc(lead)}</p>` : ""}
      </div>
      <div class="reader-tools">
        <button class="btn on" data-orient="vertical">縦書き</button>
        <button class="btn" data-orient="horizontal">横書き</button>
        <button class="btn" data-fs="fs-small">小</button>
        <button class="btn on" data-fs="fs-medium">中</button>
        <button class="btn" data-fs="fs-large">大</button>
      </div>
      <div class="reader-viewport vertical" id="viewport">
        <div class="tap-zone left" id="tap-next" title="次へ"></div>
        <div class="tap-zone right" id="tap-prev" title="前へ"></div>
        <div class="reader-text fs-medium" id="reader-text">
          <div class="reader-titlepage" id="reader-titlepage">
            <span class="reader-titlepage-title">${esc(title)}</span>
            <span class="reader-titlepage-pair">${esc(pair)}</span>
          </div>
          ${paragraphs.map(paragraphHtml).join("")}
        </div>
      </div>
      <div class="reader-nav">
        <button class="btn" id="btn-prev">前へ</button>
        <div class="progress"><span id="page-label"></span>
          <div class="progress-bar"><i id="progress-fill"></i></div></div>
        <button class="btn" id="btn-next">次へ</button>
      </div>
    </div>`;

  const viewport = document.getElementById("viewport");
  const text = document.getElementById("reader-text");
  let page = 0, pages = 1;
  // 実測したページ割りの結果。offsets[i] は i ページ目の先頭行の
  // スロット右端を viewport 右端に合わせるための translateX 量、
  // masks[i] は左端の余り幅（次ページの行が覗かないよう紙色で覆う幅）。
  // viewport 自体は常に全幅で、右側は狭めない。
  let pageOffsets = [0], pageMasks = [0];

  // 全段落の各行（縦書きでは各列）の矩形を Range で実測し、
  // 右端の x 座標で列ごとに束ねる。座標は text 要素の右端基準
  // （左方向が負）で取るので、現在の transform の影響を受けない。
  function measureColumns() {
    const textRight = text.getBoundingClientRect().right;
    const rects = [];
    const range = document.createRange();
    for (const p of text.querySelectorAll("p")) {
      if (!p.textContent) continue;
      range.selectNodeContents(p);
      for (const r of range.getClientRects()) {
        if (r.width > 0 && r.height > 0) {
          rects.push({ right: r.right - textRight, width: r.width });
        }
      }
    }
    rects.sort((a, b) => b.right - a.right);
    const columns = [];
    for (const r of rects) {
      const col = columns[columns.length - 1];
      if (col && Math.abs(col.right - r.right) <= 2) {
        col.sum += r.right; col.count++;
        col.right = col.sum / col.count;
      } else {
        columns.push({ right: r.right, sum: r.right, count: 1 });
      }
    }
    const widths = rects.map((r) => r.width).sort((a, b) => a - b);
    const glyphW = widths.length ? widths[Math.floor(widths.length / 2)] : 16;
    return { columns, glyphW };
  }

  function measure() {
    if (!viewport.classList.contains("vertical")) {
      viewport.style.setProperty("--reader-mask-left", "0px");
      document.getElementById("page-label").textContent = "";
      document.getElementById("progress-fill").style.width = "100%";
      return;
    }
    // viewport は全幅。表示幅そのものを基準にページを切る。
    const availW = viewport.clientWidth;
    const { columns, glyphW } = measureColumns();
    if (!columns.length) { pages = 1; page = 0; pageOffsets = [0]; pageMasks = [0]; apply(); return; }
    // 実際の行送り pitch は隣り合う列の右端の差から測る。
    // 段落間の空きを挟む差は pitch より大きくなるので、最小の差が pitch。
    let pitch = Infinity;
    for (let i = 1; i < columns.length; i++) {
      const d = columns[i - 1].right - columns[i].right;
      if (d > glyphW * 0.5 && d < pitch) pitch = d;
    }
    if (!Number.isFinite(pitch)) {
      pitch = parseFloat(getComputedStyle(text).fontSize) * 2.05 || glyphW * 2;
    }
    // 行スロット（行高ぶんの帯）の右端。字形はスロット中央にある前提で、
    // 実測した字形右端に半分の余白を足す。
    const slotRight = (col) => col.right + (pitch - glyphW) / 2;
    // 実測した列位置のまま、表示幅 availW に収まる列数で貪欲にページを切る。
    // 等間隔を仮定しないので、段落間の空きがあっても端の行は切れない。
    // 1ページ目は冒頭のタイトル（大きめの文字＋間隔）も幅に含めるので、
    // 本文の最初の行は右端から離れた位置に来て見切れない。
    const titleEl = document.getElementById("reader-titlepage");
    const titleRight = titleEl
      ? titleEl.getBoundingClientRect().right - text.getBoundingClientRect().right
      : slotRight(columns[0]);
    pageOffsets = []; pageMasks = [];
    let s = 0, first = true;
    while (s < columns.length) {
      const startRight = first ? titleRight : slotRight(columns[s]);
      let e = s - 1;
      while (e + 1 < columns.length
          && startRight - (slotRight(columns[e + 1]) - pitch) <= availW + 0.5) e++;
      if (e < s) e = s; // タイトルだけで幅を超える場合も最低1列は載せる
      const span = startRight - (slotRight(columns[e]) - pitch);
      pageOffsets.push(-startRight);
      pageMasks.push(Math.max(0, availW - span));
      s = e + 1; first = false;
    }
    pages = pageOffsets.length;
    page = Math.min(page, pages - 1);
    apply();
  }
  function apply() {
    // vertical-rl: 内容は右から左へ流れる。次ページは左方向へ送る。
    // viewport は全幅のまま、先頭行のスロット右端を右端に合わせる。
    // 左端の余り幅だけ紙色で覆い、次ページの行の断片が覗かないようにする。
    viewport.style.setProperty("--reader-mask-left", `${pageMasks[page]}px`);
    text.style.transform = `translateX(${pageOffsets[page]}px)`;
    document.getElementById("page-label").textContent = `${page + 1} / ${pages}`;
    document.getElementById("progress-fill").style.width = `${((page + 1) / pages) * 100}%`;
  }
  const next = () => { if (page < pages - 1) { page++; apply(); } };
  const prev = () => { if (page > 0) { page--; apply(); } };
  document.getElementById("btn-next").addEventListener("click", next);
  document.getElementById("btn-prev").addEventListener("click", prev);
  document.getElementById("tap-next").addEventListener("click", next);
  document.getElementById("tap-prev").addEventListener("click", prev);

  let wheelLock = false;
  viewport.addEventListener("wheel", (e) => {
    if (!viewport.classList.contains("vertical") || wheelLock) return;
    e.preventDefault();
    wheelLock = true;
    setTimeout(() => (wheelLock = false), 350);
    (e.deltaY > 0 ? next : prev)();
  }, { passive: false });

  const onKey = (e) => {
    if (!document.body.contains(viewport)) { document.removeEventListener("keydown", onKey); return; }
    if (e.key === "ArrowLeft") next();
    if (e.key === "ArrowRight") prev();
  };
  document.addEventListener("keydown", onKey);

  app.querySelectorAll("[data-orient]").forEach((btn) => btn.addEventListener("click", () => {
    app.querySelectorAll("[data-orient]").forEach((b) => b.classList.toggle("on", b === btn));
    viewport.className = "reader-viewport " + btn.dataset.orient;
    if (btn.dataset.orient === "horizontal") text.style.transform = "";
    requestAnimationFrame(measure);
  }));
  app.querySelectorAll("[data-fs]").forEach((btn) => btn.addEventListener("click", () => {
    app.querySelectorAll("[data-fs]").forEach((b) => b.classList.toggle("on", b === btn));
    text.className = "reader-text " + btn.dataset.fs;
    requestAnimationFrame(measure);
  }));
  window.addEventListener("resize", measure);
  requestAnimationFrame(measure);
  // Webフォント読込で字形幅が変わった場合に実測し直す
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (document.body.contains(viewport)) measure();
  });
}

async function viewStory(id) {
  const st = await loadJSON("stories.json");
  const story = st.stories.find((s) => s.id === id);
  if (!story) { app.innerHTML = `<p class="lead">その話は見つかりませんでした。</p>`; return; }
  renderReader({
    pair: story.pair, title: story.title, lead: story.lead,
    paragraphs: story.paragraphs, backHref: "#/couples", backLabel: "三組へ戻る",
  });
}

async function viewEpisode(date) {
  const ep = await loadJSON("episodes.json");
  const episode = ep.episodes.find((e) => e.date === date);
  if (!episode) {
    app.innerHTML = `<p class="lead">この窓は、まだ開いていません。</p>
      <p style="text-align:center"><a class="btn" href="#/archive">アーカイブへ</a></p>`;
    return;
  }
  renderReader({
    pair: `${fmtDate(episode.date)}　${CP_SYMBOLS[episode.cp]}　${CP_LABEL[episode.cp]}`,
    title: episode.title, lead: "", paragraphs: episode.paragraphs,
    backHref: "#/archive", backLabel: "アーカイブへ戻る",
  });
}

async function viewManga(id) {
  const manga = MANGA[id];
  if (!manga) { app.innerHTML = `<p class="lead">その漫画は見つかりませんでした。</p>`; return; }
  const pages = Array.from({ length: manga.pages }, (_, i) => i + 1).map((n) => `
    <figure class="manga-page"><img src="assets/manga/manga-${manga.slug}-${n}.webp"
      alt="漫画『${esc(manga.title)}』 ${n}ページ目" loading="lazy"></figure>`).join("");
  app.innerHTML = `
    <div class="manga-head">
      <div class="pair">${esc(CP_SYMBOLS[id])}　${esc(CP_LABEL[id])}</div>
      <h1 class="page-title">『${esc(manga.title)}』</h1>
    </div>
    <div class="manga-pages">${pages}</div>
    <p style="text-align:center"><a class="btn" href="#/couples">三組へ戻る</a></p>`;
}

/* ---------- 日記 ---------- */
function hourJST() {
  return Number(new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tokyo", hour: "2-digit", hourCycle: "h23",
  }).format(new Date()));
}

function diaryWaitText() {
  // 待機メッセージは本文や内容のヒントを含めない
  return hourJST() < 22
    ? "本日の日記は、二十二時に開きます。"
    : "本日の日記は、まもなく開きます。";
}

/* 表紙カード。star のときだけ栞を付ける。
   day が公開済みのときだけリンクにし、未公開なら本文へは辿れない。 */
function diaryCoverCard(day, author) {
  const c = CHARACTERS[author];
  const entry = day ? day.entries.find((e) => e.author === author) : null;
  const star = !!(day && (day.star === author || (entry && entry.star)));
  const inner = `
    <span class="diary-cover-wrap">
      <img src="${DIARY_COVER[author]}" alt="${esc(c.name)}の日記帳の表紙" loading="lazy">
      ${star ? `<span class="diary-bookmark" aria-hidden="true"></span>` : ""}
    </span>
    <figcaption>
      <span class="sym" style="color:${c.color}">${c.sym}</span>${esc(c.name)}の日記
      ${star ? `<span class="diary-star">主役</span>` : ""}
    </figcaption>`;
  return day
    ? `<a class="diary-cover-card" href="#/diary/${day.date}/${author}"><figure>${inner}</figure></a>`
    : `<div class="diary-cover-card locked"><figure>${inner}</figure></div>`;
}

async function viewDiary(dateArg) {
  const data = await loadJSON("diaries.json");
  const days = data.days || [];
  const today = todayJST();
  const publishedDates = new Set(days.map((d) => d.date));
  const todayPending = !publishedDates.has(today);
  const waitText = diaryWaitText();

  if (dateArg && !publishedDates.has(dateArg)) {
    app.innerHTML = `<h1 class="page-title">日記</h1>
      <p class="diary-wait">${dateArg === today ? waitText : "その日の日記は、まだ開いていません。"}</p>
      ${days.length ? `<p style="text-align:center"><a class="btn" href="#/diary">日記へ戻る</a></p>` : ""}`;
    return;
  }
  const day = dateArg ? days.find((d) => d.date === dateArg) : days[days.length - 1];
  if (!day) {
    // 公開済みの日がまだ無い: 表紙だけ並べ、本文は開けない
    const covers = DIARY_AUTHORS.map((a) => diaryCoverCard(null, a)).join("");
    app.innerHTML = `<h1 class="page-title">日記</h1>
      <p class="diary-wait">${todayPending ? waitText : "日記は、二十二時に開きます。"}</p>
      <div class="diary-covers">${covers}</div>`;
    return;
  }
  const idx = days.indexOf(day);
  const prev = days[idx - 1];
  const next = days[idx + 1];
  const covers = DIARY_AUTHORS.map((a) => diaryCoverCard(day, a)).join("");
  const list = [...days].reverse().map((d) =>
    `<li><a href="#/diary/${d.date}"${d.date === day.date ? ` class="on"` : ""}>${fmtDate(d.date)}</a></li>`).join("");
  app.innerHTML = `
    <h1 class="page-title">日記</h1>
    ${!dateArg && todayPending ? `<p class="diary-wait">${waitText}</p>` : ""}
    <div class="diary-nav">
      ${prev ? `<a class="btn" href="#/diary/${prev.date}">← 前の日</a>` : `<span class="diary-nav-spacer"></span>`}
      <div class="diary-date">${fmtDate(day.date)}</div>
      ${next ? `<a class="btn" href="#/diary/${next.date}">次の日 →</a>` : `<span class="diary-nav-spacer"></span>`}
    </div>
    <div class="diary-covers">${covers}</div>
    <h2 class="section-title">日記の一覧</h2>
    <ul class="diary-list">${list}</ul>`;
}

/* 日記を開く: 左に表紙、右に page.webp の頁（見開き） */
async function viewDiaryEntry(date, author) {
  const data = await loadJSON("diaries.json");
  const days = data.days || [];
  const today = todayJST();
  const day = days.find((d) => d.date === date);
  if (!day) {
    // 未公開の日は主役も本文も出さない
    app.innerHTML = `<h1 class="page-title">日記</h1>
      <p class="diary-wait">${date === today ? diaryWaitText() : "その日の日記は、まだ開いていません。"}</p>
      <p style="text-align:center"><a class="btn" href="#/diary">日記へ戻る</a></p>`;
    return;
  }
  const entry = day.entries.find((e) => e.author === author);
  const c = CHARACTERS[author];
  if (!entry || !c) {
    app.innerHTML = `<h1 class="page-title">日記</h1>
      <p class="diary-wait">その帳は見つかりませんでした。</p>
      <p style="text-align:center"><a class="btn" href="#/diary/${day.date}">表紙の並びへ戻る</a></p>`;
    return;
  }
  const star = day.star === author || !!entry.star;
  const authorNav = DIARY_AUTHORS.map((a) => {
    const cc = CHARACTERS[a];
    return `<a href="#/diary/${day.date}/${a}"${a === author ? ` class="on"` : ""}>
      <span class="sym" style="color:${cc.color}">${cc.sym}</span>${esc(cc.name)}</a>`;
  }).join("");
  app.innerHTML = `
    <a class="back-link" href="#/diary/${day.date}">← 表紙の並びへ戻る</a>
    <div class="diary-spread">
      <div class="diary-spread-cover">
        <span class="diary-cover-wrap">
          <img src="${DIARY_COVER[author]}" alt="${esc(c.name)}の日記帳の表紙">
          ${star ? `<span class="diary-bookmark" aria-hidden="true"></span>` : ""}
        </span>
      </div>
      <article class="diary-page" style="--diary-ink:${DIARY_INK[author]}">
        ${star ? `<span class="diary-page-bookmark" aria-hidden="true"></span>` : ""}
        <header class="diary-page-head">
          <div class="diary-page-date">${fmtDate(day.date)}</div>
          <div class="diary-page-name">
            <span class="sym" style="color:${c.color}">${c.sym}</span>
            <span class="diary-name">${esc(c.name)}</span>
            <span class="diary-reading">${esc(c.reading)}</span>
            ${star ? `<span class="diary-star">主役</span>` : ""}
          </div>
        </header>
        <div class="diary-page-body">
          ${entry.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
        </div>
      </article>
    </div>
    <nav class="diary-author-nav" aria-label="同じ日の他の日記">${authorNav}</nav>
    <p class="diary-entry-links">
      <a class="btn" href="#/diary/${day.date}">表紙の並びへ戻る</a>
      <a class="btn" href="#/diary">日記の一覧へ戻る</a>
    </p>`;
}

/* ---------- ルーティング ---------- */
const ROUTES = { "": "home", archive: "archive", couples: "couples", diary: "diary", setting: "setting" };
async function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [head, arg, arg2] = hash.split("/");
  document.querySelectorAll(".site-nav a").forEach((a) =>
    a.classList.toggle("active", a.dataset.route === (ROUTES[head] || "")));
  window.scrollTo(0, 0);
  try {
    if (head === "" ) await viewHome();
    else if (head === "archive") await viewArchive();
    else if (head === "couples") await viewCouples();
    else if (head === "diary") { if (arg2) await viewDiaryEntry(arg, arg2); else await viewDiary(arg); }
    else if (head === "setting") await viewSetting();
    else if (head === "story") await viewStory(arg);
    else if (head === "manga") await viewManga(arg);
    else if (head === "episode") await viewEpisode(arg);
    else await viewHome();
  } catch (err) {
    app.innerHTML = `<p class="lead">窓が開きませんでした。少し待って、もう一度どうぞ。</p>`;
    console.error(err);
  }
}
window.addEventListener("hashchange", route);
route();

/* ---------- 音響（BGM・環境音） ----------
   audio要素はルート外の固定UIに置くため、ページ移動しても途切れない。
   初期状態は無音。保存されたオン状態は最初のユーザー操作で再開する。 */
(function initAudio() {
  const panel = document.getElementById("audio-panel");
  if (!panel) return;
  const toggleBtn = document.getElementById("audio-toggle");
  const toggleState = document.getElementById("audio-toggle-state");
  const body = document.getElementById("audio-body");
  const bgmBtn = document.getElementById("bgm-toggle");
  const bgmTrackSelect = document.getElementById("bgm-track");
  const bgmTrackName = document.getElementById("bgm-track-name");
  const BGM_TRACKS = {
    "bgm": "幕間のまち：休演日",
    "bgm-main": "幕間のまち",
    "bgm-06": "二人の幕間 ― もう一歩、余計に",
    "bgm-07": "二人の幕間 ― 知らないふり",
    "bgm-08": "二人の幕間 ― 紙ひとえ",
    "bgm-spring": "春、窓を開ける。",
    "bgm-summer": "夏、市電の終点。",
    "bgm-autumn": "秋、袖を掴んで。",
    "bgm-winter": "冬、灯りのある窓。",
  };
  const bgmVolInput = document.getElementById("bgm-volume");
  const ambVolInput = document.getElementById("ambient-volume");
  const ambButtons = [...document.querySelectorAll("#ambient-select [data-ambient]")];
  const bgmEl = document.getElementById("bgm-audio");
  const ambEls = [document.getElementById("ambient-audio-a"),
                  document.getElementById("ambient-audio-b")];

  const STORE_KEY = "makuai-audio-v1";
  const state = { bgmOn: false, bgmVol: 0.6, bgmTrack: "bgm", ambSel: 0, ambVol: 0.7 };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (saved) {
      if (typeof saved.bgmOn === "boolean") state.bgmOn = saved.bgmOn;
      if (Number.isFinite(saved.bgmVol)) state.bgmVol = Math.min(1, Math.max(0, saved.bgmVol));
      if (Number.isInteger(saved.ambSel) && saved.ambSel >= 0 && saved.ambSel <= 4) state.ambSel = saved.ambSel;
      if (Number.isFinite(saved.ambVol)) state.ambVol = Math.min(1, Math.max(0, saved.ambVol));
      if (saved.bgmTrack && BGM_TRACKS[saved.bgmTrack]) state.bgmTrack = saved.bgmTrack;
    }
  } catch (e) { /* localStorageが使えない環境では既定値で動く */ }
  const save = () => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  };

  /* 音量フェード（要素ごとに古いフェードを無効化する） */
  function fadeTo(el, target, ms, done) {
    const token = (el._fadeToken = (el._fadeToken || 0) + 1);
    const from = el.volume;
    if (ms <= 0 || from === target) { el.volume = target; if (done) done(); return; }
    const start = performance.now();
    const timer = setInterval(() => {
      if (el._fadeToken !== token) { clearInterval(timer); return; }
      const p = Math.min(1, (performance.now() - start) / ms);
      el.volume = from + (target - from) * p;
      if (p >= 1) { clearInterval(timer); if (done) done(); }
    }, 50);
  }

  /* ---------- BGM ---------- */
  let bgmPlaying = false;
  bgmEl.loop = true;
  ambEls.forEach((el) => { el.loop = true; });
  bgmEl.src = `audio/${state.bgmTrack}.mp3`;
  function switchBgmTrack(key) {
    if (!BGM_TRACKS[key] || key === state.bgmTrack && bgmEl.src.includes(`${key}.mp3`)) {
      state.bgmTrack = key; save(); syncUi(); return;
    }
    state.bgmTrack = key; save(); syncUi();
    if (bgmPlaying) {
      fadeTo(bgmEl, 0, 600, () => {
        bgmEl.src = `audio/${key}.mp3`;
        if (!state.bgmOn) { bgmEl.pause(); return; }
        bgmEl.volume = 0;
        const p = bgmEl.play();
        if (p) p.catch(() => { bgmPlaying = false; syncUi(); });
        fadeTo(bgmEl, state.bgmVol, 1200);
      });
    } else {
      bgmEl.src = `audio/${key}.mp3`;
    }
  }
  function startBgm() {
    bgmEl.volume = 0;
    const p = bgmEl.play();
    if (p) p.catch(() => { bgmPlaying = false; syncUi(); });
    bgmPlaying = true;
    fadeTo(bgmEl, state.bgmVol, 1500);
  }
  function stopBgm() {
    bgmPlaying = false;
    fadeTo(bgmEl, 0, 800, () => { if (!bgmPlaying) bgmEl.pause(); });
  }

  /* ---------- 環境音（2要素クロスフェード） ---------- */
  let ambActive = 0;        // 再生中の要素の添字
  let ambCurrent = 0;       // 現在鳴っている環境音番号（0=なし）
  let ambTransition = false;
  const CROSSFADE_MS = 2500;

  function crossfadeAmbient(nextSel, ms) {
    const fromEl = ambEls[ambActive];
    const toEl = ambEls[1 - ambActive];
    ambTransition = true;
    if (nextSel === 0) {
      fadeTo(fromEl, 0, ms, () => {
        fromEl.pause(); fromEl.removeAttribute("src"); fromEl.load();
        ambCurrent = 0; ambTransition = false;
      });
      return;
    }
    toEl.src = `audio/ambient-${nextSel}.mp3`;
    toEl.currentTime = 0;
    toEl.volume = 0;
    const p = toEl.play();
    if (p) p.catch(() => {});
    fadeTo(toEl, state.ambVol, ms);
    fadeTo(fromEl, 0, ms, () => {
      fromEl.pause(); fromEl.removeAttribute("src"); fromEl.load();
    });
    ambActive = 1 - ambActive;
    ambCurrent = nextSel;
    setTimeout(() => { ambTransition = false; }, ms);
  }

  /* ループ継ぎ目対策: 終端が近づいたら同じ音をもう一方で重ねて渡す */
  setInterval(() => {
    if (ambCurrent === 0 || ambTransition) return;
    const el = ambEls[ambActive];
    if (!el.duration || el.paused) return;
    const remain = el.duration - el.currentTime;
    if (remain <= CROSSFADE_MS / 1000 && el.currentTime > 1) {
      crossfadeAmbient(ambCurrent, Math.max(300, remain * 1000));
    }
  }, 200);

  function applyAmbient() {
    if (state.ambSel === ambCurrent && !ambTransition) return;
    crossfadeAmbient(state.ambSel, CROSSFADE_MS);
  }

  /* ---------- UI同期 ---------- */
  function syncUi() {
    bgmBtn.textContent = state.bgmOn ? "オン" : "オフ";
    bgmBtn.setAttribute("aria-pressed", String(state.bgmOn));
    bgmBtn.classList.toggle("on", state.bgmOn);
    ambButtons.forEach((b) => {
      const sel = Number(b.dataset.ambient) === state.ambSel;
      b.setAttribute("aria-pressed", String(sel));
      b.classList.toggle("on", sel);
    });
    if (bgmTrackSelect) bgmTrackSelect.value = state.bgmTrack;
    if (bgmTrackName) bgmTrackName.textContent = `『${BGM_TRACKS[state.bgmTrack]}』`;
    bgmVolInput.value = Math.round(state.bgmVol * 100);
    ambVolInput.value = Math.round(state.ambVol * 100);
    const sounding = [];
    if (state.bgmOn) sounding.push("BGM");
    const ambNames = ["", "雨の汐待", "街の通り", "休演日の銀灯座", "古書店の窓辺"];
    if (state.ambSel > 0) sounding.push(ambNames[state.ambSel]);
    toggleState.textContent = sounding.length ? `― ${sounding.join("・")}` : "";
  }

  /* ---------- 操作 ---------- */
  toggleBtn.addEventListener("click", () => {
    const open = body.hidden;
    body.hidden = !open;
    toggleBtn.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("open", open);
    if (open) resumeSaved();
  });

  bgmBtn.addEventListener("click", () => {
    state.bgmOn = !state.bgmOn;
    save(); syncUi();
    if (state.bgmOn) startBgm(); else stopBgm();
    resumePending = false;
  });

  if (bgmTrackSelect) bgmTrackSelect.addEventListener("change", () => {
    switchBgmTrack(bgmTrackSelect.value);
    resumePending = false;
  });

  bgmVolInput.addEventListener("input", () => {
    state.bgmVol = bgmVolInput.value / 100;
    save();
    if (bgmPlaying) fadeTo(bgmEl, state.bgmVol, 120);
  });

  ambButtons.forEach((b) => b.addEventListener("click", () => {
    state.ambSel = Number(b.dataset.ambient);
    save(); syncUi();
    applyAmbient();
    resumePending = false;
  }));

  ambVolInput.addEventListener("input", () => {
    state.ambVol = ambVolInput.value / 100;
    save();
    if (ambCurrent !== 0 && !ambTransition) fadeTo(ambEls[ambActive], state.ambVol, 120);
  });

  /* 保存がオンでも自動再生はせず、最初のユーザー操作で再開する */
  let resumePending = state.bgmOn || state.ambSel > 0;
  function resumeSaved() {
    if (!resumePending) return;
    resumePending = false;
    if (state.bgmOn && !bgmPlaying) startBgm();
    if (state.ambSel > 0) applyAmbient();
  }
  document.addEventListener("pointerdown", (e) => {
    if (!panel.contains(e.target)) resumeSaved();
  });
  document.addEventListener("keydown", resumeSaved);

  syncUi();
})();
