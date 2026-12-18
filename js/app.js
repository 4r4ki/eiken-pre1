// 英検準1級クエスト アプリ本体
(() => {
'use strict';

// ---------- 保存 ----------
const KEY = 'eiken-pre1-v1';
const S = Object.assign({ qs: {}, deck: {}, days: {}, mocks: [] }, safeLoad());
// 前回使ったバージョンとちがえば、ホームでお知らせを出す（初めての人には出さない）
// （バージョン表示より前から使っている人＝記録はあるが seenVersion がない人にも出す）
const hadData = Object.keys(S.qs).length > 0 || Object.keys(S.deck).length > 0;
const isUpdated = S.seenVersion ? S.seenVersion !== APP_VERSION : hadData;
if (!S.seenVersion && !hadData) S.seenVersion = APP_VERSION;
function safeLoad() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

// ---------- 小道具 ----------
const $app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const DAY = 86400000;
function today() { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
function dateKey(t) { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
const POSNAME = { '動': '動詞', '名': '名詞', '形': '形容詞', '副': '副詞', '句': '句動詞' };
// "carried out|carry out" → 表示と辞書キー
function optText(o) { return o.split('|')[0]; }
function optKey(o) {
  const p = o.split('|');
  if (p[1]) return p[1];
  return [p[0], p[0].replace(/ied$/, 'y'), p[0].replace(/ed$/, ''), p[0].replace(/d$/, '')].find(k => WORDS[k]) || p[0];
}

// ページ内の確認ダイアログ（confirm() が使えない環境でも動くように）
function ask(msg, yes, onYes) {
  const d = document.createElement('div');
  d.className = 'dlg';
  d.innerHTML = `<div class="dlg-box"><p>${esc(msg)}</p><div class="row" style="justify-content:flex-end"><button class="btn" data-no>キャンセル</button><button class="btn primary" data-yes>${esc(yes)}</button></div></div>`;
  document.body.appendChild(d);
  d.querySelector('[data-no]').onclick = () => d.remove();
  d.querySelector('[data-yes]').onclick = () => { d.remove(); onYes(); };
}

// ---------- 文法のことば（タップで説明） ----------
const TERM_RE = new RegExp(TERMS.map(t => t[0]).filter(w => w.length > 1).sort((a, b) => b.length - a.length).join('|'), 'g');
function termify(html) {
  return String(html).split(/(<[^>]+>)/).map(p => p[0] === '<' ? p : p.replace(TERM_RE, m => `<span class="term" role="button" tabindex="0" data-term="${m}">${m}</span>`)).join('');
}
const termLink = id => (id[0] === 'b' || id[0] === 'g') ? 'grammar-' + id : id;
function showTerm(w) {
  const t = TERM_MAP[w];
  if (!t) return;
  const [term, yomi, def, ex, lesson] = t;
  const inQuiz = location.hash === '#quiz';
  const lu = GRAMMAR.find(u => u.id === lesson);
  const d = document.createElement('div');
  d.className = 'dlg';
  d.innerHTML = `<div class="dlg-box"><div class="muted">${esc(yomi)}</div><h2 style="margin-top:0">📖 ${esc(term)}</h2>
    <p>${esc(def)}</p><p class="exbox"><span class="muted">例：</span><span class="en">${esc(ex)}</span></p>
    <div class="row" style="justify-content:flex-end">${!inQuiz && lesson ? `<button class="btn" data-lesson>${lu ? esc(lu.icon + ' ' + lu.title) : '🧲 句動詞'} を見る</button>` : ''}<button class="btn primary" data-close>とじる</button></div>
    ${inQuiz && lu ? `<p class="muted" style="margin:10px 0 0">くわしくは「${esc(lu.title)}」で。</p>` : ''}</div>`;
  document.body.appendChild(d);
  d.onclick = e => { if (e.target === d) d.remove(); };
  d.querySelector('[data-close]').onclick = () => d.remove();
  const lb = d.querySelector('[data-lesson]');
  if (lb) lb.onclick = () => { d.remove(); go(termLink(lesson)); };
}
document.addEventListener('click', e => { const t = e.target.closest('[data-term]'); if (t) { e.preventDefault(); showTerm(t.dataset.term); } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.term) showTerm(e.target.dataset.term); });

let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 1600);
}

// ---------- 音声 ----------
let enVoice = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices().filter(v => /^en[-_]US/i.test(v.lang));
  enVoice = vs.find(v => /Samantha|Google US|Aria|Jenny/i.test(v.name)) || vs[0] || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text) {
  if (!('speechSynthesis' in window)) { toast('この端末では音声が使えません'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US'; u.rate = 0.9;
  if (enVoice) u.voice = enVoice;
  speechSynthesis.speak(u);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b) { e.preventDefault(); e.stopPropagation(); speak(b.dataset.say); }
}, true);
const sayBtn = text => `<button class="say" data-say="${esc(text)}" aria-label="発音を聞く">🔊</button>`;

// ---------- 単語帳（間隔をあけた復習） ----------
// 箱0〜6。正解で1つ上の箱へ、次の復習日がのびる。まちがえると箱0へ。
const INTERVALS = [0, 1, 3, 7, 14, 30, 60];
const MASTER_BOX = 4;
function addCard(key, quiet) {
  if (!WORDS[key]) return false;
  const c = S.deck[key];
  if (c) {
    if (c.box > 1) { c.box = 1; c.due = today(); }
    return false;
  }
  S.deck[key] = { box: 0, due: today(), added: Date.now() };
  if (!quiet) toast(`「${key}」を単語帳に入れました`);
  return true;
}
function gradeCard(key, ok) {
  const c = S.deck[key] || (S.deck[key] = { box: 0, due: today(), added: Date.now() });
  if (ok) { c.box = Math.min(c.box + 1, INTERVALS.length - 1); c.due = today() + INTERVALS[c.box] * DAY; }
  else { c.box = 0; c.due = today() + DAY; }
}
const dueCards = () => Object.keys(S.deck).filter(k => S.deck[k].due <= today()).sort((a, b) => S.deck[a].due - S.deck[b].due);
const masteredCount = () => Object.values(S.deck).filter(c => c.box >= MASTER_BOX).length;
function wordStatus(key) {
  const c = S.deck[key];
  if (!c) return { t: '未登録', cls: 'gray' };
  if (c.box >= MASTER_BOX) return { t: '覚えた', cls: 'ok' };
  return { t: '練習中', cls: 'gold' };
}

// ---------- 記録 ----------
function recordQ(id, ok) {
  const r = S.qs[id] || (S.qs[id] = { n: 0, ok: 0 });
  r.n++; if (ok) r.ok++;
  r.last = Date.now(); r.lastOk = ok;
}
function markDay(n) { const k = dateKey(Date.now()); S.days[k] = (S.days[k] || 0) + n; }
function streak() {
  let n = 0, t = today();
  if (!S.days[dateKey(t)]) t -= DAY;
  while (S.days[dateKey(t)]) { n++; t -= DAY; }
  return n;
}
const allGrammarQs = () => GRAMMAR.flatMap(u => u.qs.map((q, i) => ({ u, q, id: u.id + '-' + i })));
function unitProgress(u) {
  let done = 0;
  u.qs.forEach((q, i) => { const r = S.qs[u.id + '-' + i]; if (r && r.lastOk) done++; });
  return done;
}

// 出題の優先順位：前回まちがえた（今日以外）→ まだ解いていない → そのほか（古い順）
function pickVocab(pool, n) {
  const t = today();
  const wrong = [], fresh = [], rest = [];
  pool.forEach(q => {
    const r = S.qs[q.id];
    if (!r) fresh.push(q);
    else if (!r.lastOk && r.last < t) wrong.push(q);
    else rest.push(q);
  });
  rest.sort((a, b) => S.qs[a.id].last - S.qs[b.id].last);
  return shuffle([...shuffle(wrong), ...shuffle(fresh), ...rest].slice(0, n));
}

// ---------- レベル ----------
// lv 1 = 🌱 基礎（2級の上〜準1級の入り口）、それ以外 = 🔥 準1級
const isBasic = q => q.lv === 1;
const LV = { basic: '🌱 基礎', pre1: '🔥 準1級', all: 'ぜんぶ' };
const inLv = (q, lv) => lv === 'all' || (lv === 'basic' ? isBasic(q) : !isBasic(q));
const lvChip = x => (x.lv === 1 ? '<span class="chip lv1">🌱 基礎</span>' : '');

// ---------- 画面切りかえ ----------
const routes = {};
function go(hash) { if (location.hash === '#' + hash) render(); else location.hash = hash; }
window.addEventListener('hashchange', render);
function render() {
  clearInterval(wTimer);
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const h = location.hash.slice(1) || 'home';
  const i = h.indexOf('-');
  const name = i < 0 ? h : h.slice(0, i), arg = i < 0 ? '' : h.slice(i + 1);
  (routes[name] || routes.home)(arg);
  window.scrollTo(0, 0);
}
function header(title, back = 'home') {
  return `<header class="top"><button class="back" data-go="${back}">← もどる</button><h1>${title}</h1></header>`;
}
$app.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) go(g.dataset.go);
});

// ---------- ホーム ----------
const BASICS = () => GRAMMAR.filter(u => u.basic);
const lessonDone = u => unitProgress(u) === u.qs.length;
const basicsDone = () => !!S.unlocked || BASICS().every(lessonDone);
const WRITE_ORDER = ['e1', 's1', 'e2', 's2', 'e3', 's3', 'e4', 'e5', 'e6'];
routes.home = () => {
  const newver = isUpdated && S.seenVersion !== APP_VERSION ? `<div class="newver">🎉 <span style="flex:1">新しいバージョン <b>v${APP_VERSION}</b> になりました</span><button class="btn small" data-go="changes">何が変わった？</button></div>` : '';
  const hero = `<div class="hero"><div class="logo">EIKEN PRE-1 QUEST</div><div class="big">英検<span>準1級</span>クエスト</div></div>`;
  const foot = `<div class="foot"><button data-go="guide">🧭 おうちの方へ（使い方）</button>・ v${APP_VERSION}<button data-go="changes">更新内容</button></div>`;
  if (!basicsDone()) {
    const L = BASICS(), done = L.filter(lessonDone).length, next = L.find(u => !lessonDone(u));
    $app.innerHTML = `${newver}${hero}
    <div class="card quest">
      <h2>🔰 まずは「文法のことば」を覚えよう</h2>
      <p style="margin:0 0 6px">「主語」「be動詞」「過去分詞」など、文法の説明を読むためのことばを、${L.length}のレッスンで覚えます。<br><b>ぜんぶクリアすると「きょうのクエスト」が始まります。</b></p>
      <div class="prog big"><i style="width:${done / L.length * 100}%"></i></div>
      <div class="muted">${done} / ${L.length} レッスン クリア</div>
      <button class="btn primary big" data-go="grammar-${next.id}" style="margin-top:12px">レッスン ${L.indexOf(next) + 1}：${next.icon} ${next.title}</button>
      <p class="muted" style="margin:8px 0 0">1日1レッスンが目安。説明を読んでから、問題をときます。</p>
    </div>
    <div class="steps-list">${L.map((u, i) => `<div class="sl ${lessonDone(u) ? 'done' : u === next ? 'now' : ''}"><span class="no">${lessonDone(u) ? '✅' : i + 1}</span><span>${u.icon} ${u.title}</span></div>`).join('')}</div>
    <div class="row" style="justify-content:center;margin-top:12px"><button class="btn small" data-go="terms">📖 ことばじてん</button></div>
    ${foot}`;
    return;
  }
  const justOpened = !S.questOpenSeen;
  if (justOpened) { S.questOpenSeen = true; save(); }
  const written = id => wcount((S.writing || {})[id] || '') > 0;
  const nextW = WRITE_ORDER.find(id => !written(id));
  const wItem = nextW ? (nextW[0] === 'e' ? ESSAYS : SUMMARIES).find(x => x.id === nextW) : null;
  $app.innerHTML = `${newver}${hero}
  ${justOpened ? '<div class="newver">🎉 <span style="flex:1"><b>文法のことば、ぜんぶクリア！</b> きょうから「きょうのクエスト」が始まります。</span></div>' : ''}
  <div class="card quest">
    <h2>きょうのクエスト（毎日・約15分）</h2>
    <div class="plan">
      <span class="chip">🔁 単語の復習</span>
      <span class="chip">📝 語彙 5問</span>
      <span class="chip">🧠 文法 3問</span>
    </div>
    <button class="btn primary big" id="startQuest">はじめる</button>
  </div>
  <button class="card wcard-home" data-go="writing-${nextW || 'e1'}"><span class="ic">✍️</span><span><b>英作文・要約（週2回・20分）</b><small>${wItem ? `次は：<span class="en">${esc(wItem.topic || wItem.title)}</span>` : 'ぜんぶ書けた！ 同じ題を、反対の立場で書いてみよう'}</small></span></button>
  <details class="card more-menu"><summary><b>📚 じぶんでえらんで練習する</b></summary>
  <div class="menu">
    <button data-go="mock"><span class="ic">⏱️</span><b>ミニ模試</b><small>週1回。大問1形式 18問</small></button>
    <button data-go="grammar-g15"><span class="ic">📄</span><b>大問2 長文の空所</b><small>週1回</small></button>
    <button data-go="vocab"><span class="ic">📝</span><b>語彙問題</b><small>大問1と同じ形</small></button>
    <button data-go="phrasal"><span class="ic">🧲</span><b>句動詞</b><small>up / out / off のイメージ</small></button>
    <button data-go="grammar"><span class="ic">🧠</span><b>文法ルール</b><small>レッスンを読み直す</small></button>
    <button data-go="words"><span class="ic">📚</span><b>単語帳</b><small>まちがえた単語</small></button>
    <button data-go="writing"><span class="ic">✍️</span><b>英作文・要約</b><small>題をえらぶ・時間配分</small></button>
    <button data-go="roots"><span class="ic">🧬</span><b>語根ラボ</b><small>単語を部品に分ける</small></button>
    <button class="wide" data-go="terms"><span class="ic">📖</span><b>ことばじてん</b><small>文法のことばの意味</small></button>
  </div></details>
  ${foot}`;
  document.getElementById('startQuest').onclick = startQuest;
};

function startQuest() {
  const items = [];
  dueCards().slice(0, 10).forEach(k => items.push({ k: 'c', key: k }));
  const basic = pickVocab(VOCAB_QS.filter(isBasic), 2);
  const pre1 = pickVocab(VOCAB_QS.filter(q => !isBasic(q)), 5 - basic.length);
  [...basic, ...pre1].forEach(q => items.push({ k: 'v', q }));
  // 文法：まだ全問正解していない最初のユニットから
  const unit = GRAMMAR.find(u => unitProgress(u) < u.qs.length) || GRAMMAR[Math.floor(Math.random() * GRAMMAR.length)];
  const gq = unit.qs.map((q, i) => ({ u: unit, q, id: unit.id + '-' + i }))
    .filter(x => !(S.qs[x.id] && S.qs[x.id].lastOk));
  (gq.length >= 3 ? gq : unit.qs.map((q, i) => ({ u: unit, q, id: unit.id + '-' + i }))).slice(0, 3)
    .forEach(x => items.push({ k: 'g', ...x }));
  startQuiz('きょうのクエスト', items, { back: 'home', quest: true });
}

// ---------- クイズ ----------
let Q = null;
function startQuiz(title, items, opt = {}) {
  if (!items.length) { toast('出題できる問題がありません'); return; }
  Q = { title, items, i: 0, results: [], opt, start: Date.now() };
  // 選択肢の順番をここで決めておく
  items.forEach(it => {
    if (it.k === 'v') it.order = shuffle(it.q.opts.map((_, i) => i));
    if (it.k === 'g' && it.q.t === 'choice') it.order = shuffle(it.q.opts.map((_, i) => i));
    if (it.k === 'c') it.choices = cardChoices(it.key);
  });
  if (location.hash === '#quiz') render(); else location.hash = 'quiz';
}
// 意味が近く、選択肢に並ぶとまぎらわしい組み合わせ
const NEAR = [['mitigate', 'alleviate'], ['fragile', 'vulnerable'], ['diminish', 'deplete'], ['put off', 'call off']];
const isNear = (a, b) => NEAR.some(p => p.includes(a) && p.includes(b));
function cardChoices(key) {
  const w = WORDS[key];
  const same = shuffle(Object.values(WORDS).filter(x => x.w !== key && x.pos === w.pos && x.ja !== w.ja && !isNear(key, x.w))).slice(0, 3);
  return shuffle([w, ...same]);
}
let timerId = null, wTimer = null;
routes.quiz = () => {
  clearInterval(timerId);
  if (!Q) { go('home'); return; }
  if (Q.i >= Q.items.length) { showQuizEnd(); return; }
  const it = Q.items[Q.i];
  const pct = Math.round(Q.i / Q.items.length * 100);
  let body = '';
  if (it.k === 'v') body = vocabQ(it);
  else if (it.k === 'g') body = it.q.t === 'judge' ? judgeQ(it) : grammarQ(it);
  else body = cardQ(it);
  $app.innerHTML = `
    <header class="top"><button class="back" id="quit">✕ やめる</button><h1>${esc(Q.title)}</h1>
      ${Q.opt.timed ? '<span class="timer" id="timer"></span>' : ''}<span class="muted">${Q.i + 1} / ${Q.items.length}</span></header>
    <div class="bar"><i style="width:${pct}%"></i></div>
    <div class="card" id="qcard">${body}</div>`;
  document.getElementById('quit').onclick = () => {
    const quit = () => {
      if (Q.results.length) { markDay(Q.results.length); save(); }
      const b = Q.opt.back || 'home'; Q = null; go(b);
    };
    if (Q.results.length) ask('とちゅうでやめますか？（ここまでの記録は保存されます）', 'やめる', quit); else quit();
  };
  if (Q.opt.timed) {
    const tick = () => {
      const el = document.getElementById('timer'); if (!el) return clearInterval(timerId);
      const s = Math.floor((Date.now() - Q.start) / 1000);
      el.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    };
    tick(); timerId = setInterval(tick, 1000);
  }
  document.querySelectorAll('#qcard .opt').forEach(b => b.onclick = () => answer(+b.dataset.i));
};

function blankSentence(en, fill, ok) {
  const parts = esc(en).split('( )');
  const blank = fill ? `<span class="blank ${ok ? 'ok' : ''}">${esc(fill)}</span>` : '<span class="blank">&nbsp;</span>';
  return parts.join(blank);
}
function catLabel(it) {
  if (it.k === 'v') return `大問1形式 ・ ${it.q.cat}${isBasic(it.q) ? ' ・ 🌱 基礎' : ''}`;
  if (it.k === 'g') return `${it.u.basic ? '🔰 文法のことば' : '文法'} ・ ${it.u.icon} ${it.u.title}`;
  return '単語カード ・ 意味をえらぼう';
}
function vocabQ(it) {
  return `<div class="qlabel">${catLabel(it)}</div>
    <div class="sentence">${blankSentence(it.q.en)}</div>
    <div class="opts">${it.order.map((oi, n) => `<button class="opt" data-i="${oi}"><span class="n">${n + 1}</span><span class="t">${esc(optText(it.q.opts[oi]))}</span></button>`).join('')}</div>
    <div id="after"></div>`;
}
function grammarQ(it) {
  return `<div class="qlabel">${catLabel(it)}</div>
    <div class="sentence">${blankSentence(it.q.q)}</div>
    <div class="opts">${it.order.map((oi, n) => `<button class="opt" data-i="${oi}"><span class="n">${n + 1}</span><span class="t">${esc(it.q.opts[oi])}</span></button>`).join('')}</div>
    <div id="after"></div>`;
}
function judgeQ(it) {
  return `<div class="qlabel">${catLabel(it)} ・ 正しい？まちがい？</div>
    <div class="sentence">${esc(it.q.s)}</div>
    <div class="muted">耳で聞いて自然かどうかも、ヒントになります ${sayBtn(it.q.s)}</div>
    <div class="judge"><button class="opt" data-i="1">⭕ 正しい</button><button class="opt" data-i="0">❌ まちがいがある</button></div>
    <div id="after"></div>`;
}
function cardQ(it) {
  const w = WORDS[it.key];
  return `<div class="qlabel">${catLabel(it)}</div>
    <div class="cardq"><div class="w">${esc(w.w)}</div><div class="row" style="justify-content:center;margin-top:6px">${sayBtn(w.w)}<span class="chip gray">${POSNAME[w.pos]}</span></div></div>
    <div class="opts">${it.choices.map((c, n) => `<button class="opt" data-i="${n}"><span class="n">${n + 1}</span><span class="t ja">${esc(c.ja)}</span></button>`).join('')}</div>
    <div id="after"></div>`;
}

function wordMore(w) {
  const rows = [];
  if (w.mem) rows.push(`<div class="mrow"><b>🧠 覚え方</b>${esc(w.mem)}</div>`);
  if (w.ex) rows.push(`<div class="mrow"><b>📖 例文</b><span class="en">${esc(w.ex)}</span> ${sayBtn(w.ex)}<br><span class="muted">${esc(w.exJa)}</span></div>`);
  const rel = [];
  if (w.fam) rel.push(`<div><span class="tag">仲間</span>${esc(w.fam)}</div>`);
  if (w.syn) rel.push(`<div><span class="tag">≒ 似た意味</span><span class="en">${esc(w.syn)}</span></div>`);
  if (w.ant) rel.push(`<div><span class="tag">⇔ 反対</span><span class="en">${esc(w.ant)}</span></div>`);
  if (rel.length) rows.push(`<div class="mrow"><b>🔗 関連する単語</b>${rel.join('')}</div>`);
  if (w.note) rows.push(`<div class="mrow warn"><b>⚠️ 注意・使い方</b>${esc(w.note)}</div>`);
  return rows.join('');
}
function wordCard(key, cls = '', open = false) {
  const w = WORDS[key];
  if (!w) return '';
  const st = wordStatus(key);
  return `<div class="wcard ${cls}">
    <div class="wt"><span class="w">${esc(w.w)}</span>${sayBtn(w.w)}<span class="pos">${POSNAME[w.pos]}</span>${lvChip(w)}<span class="ja">${esc(w.ja)}</span>
      <span class="spacer"></span>${S.deck[key] ? `<span class="chip ${st.cls}">${st.t}</span>` : `<button class="btn small" data-add="${esc(key)}">＋単語帳</button>`}</div>
    <div class="def">${esc(w.en)}</div>
    ${w.parts ? `<div class="parts">🧬 ${esc(w.parts)}</div>` : ''}
    ${w.col ? `<div class="col">💬 <span class="en">${esc(w.col)}</span> ${sayBtn(w.col)} ${esc(w.colJa)}</div>` : ''}
    ${w.mem ? `<details class="more"${open ? ' open' : ''}><summary>覚え方・例文・関連する単語</summary>${wordMore(w)}</details>` : ''}
  </div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]');
  if (!b) return;
  addCard(b.dataset.add); save();
  const st = wordStatus(b.dataset.add);
  b.outerHTML = `<span class="chip ${st.cls}">${st.t}</span>`;
});

function answer(i) {
  const it = Q.items[Q.i];
  if (it.done) return;
  it.done = true;
  const btns = [...document.querySelectorAll('#qcard .opt')];
  let ok, html = '';
  if (it.k === 'v') {
    ok = i === 0;
    recordQ(it.q.id, ok);
    btns.forEach(b => { const bi = +b.dataset.i; b.classList.add(bi === 0 ? 'ok' : bi === i ? 'ng' : 'dim'); });
    const ansKey = optKey(it.q.opts[0]), pickKey = optKey(it.q.opts[i]);
    if (!ok) { addCard(ansKey, true); addCard(pickKey, true); }
    document.querySelector('#qcard .sentence').innerHTML = blankSentence(it.q.en, optText(it.q.opts[0]), true);
    const full = it.q.en.replace('( )', optText(it.q.opts[0]));
    html = `<div class="result ${ok ? 'ok' : 'ng'}">
      <div class="head">${ok ? '⭕ 正解！' : '❌ ざんねん'}　<span class="en">${esc(optText(it.q.opts[0]))}</span></div>
      <div class="steps">
        <div class="step"><span class="sn">1</span><div><b>文の意味をつかむ</b> ${sayBtn(full)}<br>${esc(it.q.ja)}</div></div>
        <div class="step"><span class="sn">2</span><div><b>ヒントになることばを見つける</b><br>${esc(it.q.hint)}</div></div>
        ${it.q.why ? `<div class="step"><span class="sn">3</span><div><b>ほかの選択肢を消す（消去法）</b>
          ${it.q.opts.slice(1).map((o, n) => `<div class="elim ${n + 1 === i ? 'picked' : ''}"><span class="x">✕</span><span><span class="en">${esc(optText(o))}</span>（${esc((WORDS[optKey(o)] || {}).ja || '')}）${n + 1 === i ? '<span class="chip ng">あなたの答え</span>' : ''}<br>${esc(it.q.why[n])}</span></div>`).join('')}
        </div></div>` : ''}
      </div>
      ${!ok ? '<div class="muted">正解と、えらんだ単語を単語帳に入れました。</div>' : ''}
      <h3>選択肢の単語（ぜんぶ準1級レベル）</h3>
      <div class="wlist">${it.q.opts.map((o, oi) => wordCard(optKey(o), oi === 0 ? 'correct' : (oi === i ? 'picked' : ''), oi === 0 || oi === i)).join('')}</div>
    </div>`;
  } else if (it.k === 'g') {
    if (it.q.t === 'judge') {
      ok = (i === 1) === it.q.ok;
      btns.forEach(b => { const bi = +b.dataset.i; const right = (bi === 1) === it.q.ok; b.classList.add(right ? 'ok' : bi === i ? 'ng' : 'dim'); });
      html = `<div class="result ${ok ? 'ok' : 'ng'}">
        <div class="head">${ok ? '⭕ 正解！' : '❌ ざんねん'}　この文は${it.q.ok ? '正しい' : 'まちがい'}</div>
        ${it.q.fix ? `<div class="muted">正しい文</div><div class="fix">${esc(it.q.fix)} ${sayBtn(it.q.fix)}</div>` : ''}
        <div class="hint"><b>📏 ルール</b><br>${termify(it.q.exp)}</div>
        ${it.q.why ? `<div class="steps"><div class="step"><span class="sn">✕</span><div><b>ほかの選択肢がちがう理由</b>
          ${it.q.opts.slice(1).map((o, n) => `<div class="elim ${n + 1 === i ? 'picked' : ''}"><span class="x">✕</span><span><span class="en">${esc(o)}</span>${n + 1 === i ? '<span class="chip ng">あなたの答え</span>' : ''}<br>${termify(esc(it.q.why[n]))}</span></div>`).join('')}
        </div></div></div>` : ''}
        ${rulesBox(it.u)}
      </div>`;
    } else {
      ok = i === 0;
      btns.forEach(b => { const bi = +b.dataset.i; b.classList.add(bi === 0 ? 'ok' : bi === i ? 'ng' : 'dim'); });
      document.querySelector('#qcard .sentence').innerHTML = blankSentence(it.q.q, it.q.opts[0], true);
      const full = it.q.q.replace('( )', it.q.opts[0]);
      html = `<div class="result ${ok ? 'ok' : 'ng'}">
        <div class="head">${ok ? '⭕ 正解！' : '❌ ざんねん'}　<span class="en">${esc(it.q.opts[0])}</span></div>
        <div class="row">${sayBtn(full)}<span class="jtrans">${esc(it.q.ja || '')}</span></div>
        <div class="hint"><b>📏 ルール</b><br>${termify(it.q.exp)}</div>
        ${it.q.why ? `<div class="steps"><div class="step"><span class="sn">✕</span><div><b>ほかの選択肢がちがう理由</b>
          ${it.q.opts.slice(1).map((o, n) => `<div class="elim ${n + 1 === i ? 'picked' : ''}"><span class="x">✕</span><span><span class="en">${esc(o)}</span>${n + 1 === i ? '<span class="chip ng">あなたの答え</span>' : ''}<br>${termify(esc(it.q.why[n]))}</span></div>`).join('')}
        </div></div></div>` : ''}
        ${rulesBox(it.u)}
      </div>`;
    }
    recordQ(it.id, ok);
  } else {
    const w = WORDS[it.key];
    ok = it.choices[i].w === w.w;
    gradeCard(it.key, ok);
    btns.forEach((b, n) => b.classList.add(it.choices[n].w === w.w ? 'ok' : n === i ? 'ng' : 'dim'));
    const c = S.deck[it.key];
    html = `<div class="result ${ok ? 'ok' : 'ng'}">
      <div class="head">${ok ? '⭕ 正解！' : '❌ もう一度あした'}</div>
      ${ok ? `<div class="muted">次の復習は ${INTERVALS[c.box]}日後${c.box >= MASTER_BOX ? '（覚えた！）' : ''}</div>` : '<div class="muted">あしたまた出ます。</div>'}
      <div class="wlist">${wordCard(it.key, 'correct', true)}</div>
    </div>`;
  }
  Q.results.push({ it, ok, pick: i });
  save();
  const last = Q.i + 1 >= Q.items.length;
  document.getElementById('after').innerHTML = html + `<button class="btn primary big next" id="next">${last ? '結果を見る' : '次へ →'}</button>`;
  document.getElementById('next').onclick = () => { Q.i++; routes.quiz(); window.scrollTo(0, 0); };
  // 解説の書き出しが画面の外にあるときだけ、そこが見えるところまで少しだけ動かす（下まで飛ばさない）
  const res = document.querySelector('#after .result');
  const top = res.getBoundingClientRect().top;
  if (top > window.innerHeight - 140) window.scrollBy({ top: top - window.innerHeight * 0.45, behavior: 'smooth' });
}
function tipsHtml(u) {
  return u.tips && u.tips.length ? `<div class="tips"><b>💡 覚え方のコツ</b><ul>${u.tips.map(t => `<li>${termify(esc(t))}</li>`).join('')}</ul></div>` : '';
}
function rulesBox(u) {
  return `<details class="rules"><summary>${u.icon} 「${esc(u.title)}」のルールと覚え方を見る</summary>${u.rules.map(r => `<div class="rule"><div class="h">${termify(r.h)}</div><div class="b">${termify(r.b)}</div></div>`).join('')}${tipsHtml(u)}</details>`;
}
document.addEventListener('keydown', e => {
  if (location.hash !== '#quiz' || !Q) return;
  const nb = document.getElementById('next');
  if ((e.key === 'Enter' || e.key === ' ') && nb) { e.preventDefault(); nb.click(); return; }
  const n = parseInt(e.key, 10);
  const btns = document.querySelectorAll('#qcard .opt');
  if (n >= 1 && n <= btns.length && !nb) btns[n - 1].click();
});

function showQuizEnd() {
  clearInterval(timerId);
  const n = Q.results.length, ok = Q.results.filter(r => r.ok).length;
  markDay(n); save();
  const sec = Math.round((Date.now() - Q.start) / 1000);
  const miss = Q.results.filter(r => !r.ok);
  let extra = '';
  if (Q.opt.mock) {
    S.mocks.push({ t: Date.now(), ok, n, sec }); save();
    const goal = Math.ceil(n * 0.7);
    extra = `<p>${ok >= goal ? '🎉 目標の7割をこえました！' : `目標は ${goal}問（7割）。まちがえた単語は単語帳に入っています。`}<br>時間：${Math.floor(sec / 60)}分${sec % 60}秒（本番は大問1をおよそ10〜12分でとけると安心）</p>`;
  }
  const missHtml = miss.map(r => {
    const it = r.it;
    if (it.k === 'v') return `<li><span class="en">${esc(it.q.en.replace('( )', '[' + optText(it.q.opts[0]) + ']'))}</span><br><span class="muted">${esc(it.q.hint)}</span></li>`;
    if (it.k === 'g') return `<li><span class="en">${esc(it.q.t === 'judge' ? (it.q.fix || it.q.s) : it.q.q.replace('( )', '[' + it.q.opts[0] + ']'))}</span><br><span class="muted">${it.q.exp}</span></li>`;
    const w = WORDS[it.key]; return `<li><span class="en">${esc(w.w)}</span>　${esc(w.ja)}</li>`;
  }).join('');
  const back = Q.opt.back || 'home';
  if (Q.opt.lesson) {
    const u = GRAMMAR.find(x => x.id === Q.opt.lesson);
    extra += lessonDone(u)
      ? `<p class="clear">✅ <b>レッスンクリア！</b><br>${BASICS().every(lessonDone) ? '🎉 文法のことば、ぜんぶクリア！ ホームに「きょうのクエスト」が出ました。' : 'あしたは次のレッスンに進もう。'}</p>`
      : '<p>まちがえた問題をもう一度といて、全問正解するとクリアです。</p>';
  }
  const retry = miss.length ? miss.map(r => { const c = Object.assign({}, r.it); delete c.done; return c; }) : null;
  $app.innerHTML = `${header('結果', back)}
    <div class="card score">
      <div class="num">${ok} / ${n}</div>
      <div>${ok === n ? 'パーフェクト！ 🎉' : ok / n >= 0.7 ? 'いい調子！' : 'まちがえたところが、のびしろです 💪'}</div>
      ${extra}
    </div>
    ${miss.length ? `<div class="card"><h2>まちがえた問題</h2><ol class="mistakes">${missHtml}</ol>
      <button class="btn primary big" id="retry">まちがえた問題だけもう一度</button></div>` : ''}
    <button class="btn big" data-go="${back}">${back === 'home' ? 'ホームへ' : 'もどる'}</button>`;
  if (retry) {
    const title = Q.title;
    document.getElementById('retry').onclick = () => startQuiz(title + '（やり直し）', retry, { back, lesson: Q.opt.lesson });
  }
};

// ---------- 語彙問題 ----------
let vocabLv = 'basic';
routes.vocab = () => {
  const cats = ['動詞', '名詞', '形容詞', '副詞'];
  const pool = VOCAB_QS.filter(q => q.cat !== '句動詞' && inLv(q, vocabLv));
  const stat = qs => ({ qs, ok: qs.filter(q => S.qs[q.id] && S.qs[q.id].lastOk).length });
  const wrongs = VOCAB_QS.filter(q => inLv(q, vocabLv) && S.qs[q.id] && !S.qs[q.id].lastOk);
  const all = stat(pool);
  $app.innerHTML = `${header('📝 語彙問題（大問1形式）')}
    <div class="card"><p style="margin:0">本番の大問1は<b>18問</b>。「文の中のヒント」から空所に入る単語を考えます。<br>
    とき終わったら、<b>まちがいの選択肢も全部</b>チェック。まちがいの選択肢の単語が、別の問題の正解になります。</p></div>
    <div class="tabs">${Object.entries(LV).map(([k, n]) => `<button data-lv="${k}" class="${vocabLv === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    <p class="muted" style="margin-top:0">${vocabLv === 'basic' ? '🌱 基礎：2級の上のほう〜準1級の入り口の単語。準1級の文章や選択肢にもよく出る「足場」になる単語です。まずはここから。'
      : vocabLv === 'pre1' ? '🔥 準1級：本番の大問1レベルの単語。' : '基礎と準1級をまぜて出題します。'}</p>
    <div class="list">
      <button class="item" id="mix"><span class="ic">🎲</span><span style="flex:1"><b>ミックス 10問</b><small>${all.ok} / ${all.qs.length} 正解ずみ ・ まだといていない問題・まちがえた問題を優先</small><div class="prog"><i style="width:${all.qs.length ? all.ok / all.qs.length * 100 : 0}%"></i></div></span></button>
      ${cats.map(c => { const st = stat(pool.filter(q => q.cat === c)); return st.qs.length ? `<button class="item" data-cat="${c}"><span class="ic">${{ 動詞: '🏃', 名詞: '📦', 形容詞: '🎨', 副詞: '⚡' }[c]}</span><span style="flex:1"><b>${c}</b><small>${st.ok} / ${st.qs.length} 正解ずみ</small><div class="prog"><i style="width:${st.ok / st.qs.length * 100}%"></i></div></span></button>` : ''; }).join('')}
      <button class="item" id="wrong" ${wrongs.length ? '' : 'disabled'}><span class="ic">🔁</span><span style="flex:1"><b>まちがえた問題</b><small>${wrongs.length}問</small></span></button>
    </div>`;
  const tag = vocabLv === 'all' ? '' : ' ・ ' + LV[vocabLv];
  document.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { vocabLv = b.dataset.lv; routes.vocab(); });
  document.getElementById('mix').onclick = () => startQuiz('語彙ミックス' + tag, pickVocab(pool, 10).map(q => ({ k: 'v', q })), { back: 'vocab' });
  document.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => {
    const c = b.dataset.cat;
    startQuiz('語彙 ・ ' + c + tag, pickVocab(pool.filter(q => q.cat === c), 10).map(q => ({ k: 'v', q })), { back: 'vocab' });
  });
  document.getElementById('wrong').onclick = () => startQuiz('まちがえた問題', shuffle(wrongs).slice(0, 10).map(q => ({ k: 'v', q })), { back: 'vocab' });
};

// ---------- 句動詞 ----------
routes.phrasal = () => {
  const qs = VOCAB_QS.filter(q => q.cat === '句動詞' && inLv(q, vocabLv));
  const ok = qs.filter(q => S.qs[q.id] && S.qs[q.id].lastOk).length;
  $app.innerHTML = `${header('🧲 句動詞')}
    <div class="card"><p style="margin:0">大問1の最後の数問は<b>句動詞</b>（動詞＋up / out / off など）です。<br>
    丸暗記より、<b>うしろの小さなことばのイメージ</b>をつかむと、初めて見る句動詞も意味が予想できます。</p></div>
    <div class="card"><h2>小さなことばのイメージ</h2><div class="particles">
      ${PARTICLES.map(p => `<div class="p"><b>${p.p}</b>　${p.img}<br><span class="muted">${p.ex}</span></div>`).join('')}
    </div></div>
    <div class="tabs">${Object.entries(LV).map(([k, n]) => `<button data-lv="${k}" class="${vocabLv === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    <button class="btn primary big" id="go">句動詞の問題をとく（${Math.min(10, qs.length)}問）</button>
    <p class="muted" style="text-align:center">${ok} / ${qs.length} 正解ずみ</p>`;
  document.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { vocabLv = b.dataset.lv; routes.phrasal(); });
  document.getElementById('go').onclick = () => startQuiz('句動詞' + (vocabLv === 'all' ? '' : ' ・ ' + LV[vocabLv]), pickVocab(qs, 10).map(q => ({ k: 'v', q })), { back: 'phrasal' });
};

// ---------- 文法 ----------
routes.grammar = (id) => {
  if (id) return grammarUnit(id);
  const item = (u, n) => { const d = unitProgress(u); return `<button class="item" data-go="grammar-${u.id}"><span class="ic">${u.icon}</span><span style="flex:1"><b>${n + 1}. ${u.title}</b><small>${d} / ${u.qs.length} 正解${d === u.qs.length ? ' ✅' : ''}</small><div class="prog"><i style="width:${d / u.qs.length * 100}%"></i></div></span></button>`; };
  const basics = GRAMMAR.filter(u => u.basic), units = GRAMMAR.filter(u => !u.basic);
  $app.innerHTML = `${header('🧠 文法ルール')}
    <div class="card"><p style="margin:0">準1級に「文法だけの問題」はありません。でも文法は、<b>長い文を正しく読む</b>ためと、<b>英作文で減点されない</b>ために必要です。<br>
    文法の説明には「主語」「名詞」「過去分詞」のような<b>文法のことば</b>が出てきます。まず <b>STEP 0</b> でそのことばを覚えてから、STEP 1 に進みましょう。説明の中の<span class="term">点線のことば</span>は、タップすると意味が出ます。</p>
    <button class="btn small" data-go="terms" style="margin-top:10px">📖 ことばじてんを開く</button></div>
    <h2>🔰 STEP 0　文法のことば（ゼロから）</h2>
    <div class="list">${basics.map(item).join('')}</div>
    <h2 style="margin-top:18px">🧠 STEP 1　準1級の文法</h2>
    <div class="list">${units.map(item).join('')}</div>`;
};
function grammarUnit(id) {
  const u = GRAMMAR.find(x => x.id === id);
  if (!u) return go('grammar');
  const pre = (PRE[u.id] || []).map(id => GRAMMAR.find(x => x.id === id)).filter(Boolean);
  const words = [...new Set(((u.why + u.feel + u.rules.map(r => r.h + r.b).join('')).match(TERM_RE) || []))];
  const bi = GRAMMAR.filter(x => x.basic).indexOf(u), nextB = u.basic ? GRAMMAR.filter(x => x.basic)[bi + 1] : null;
  const backTo = u.basic && !basicsDone() ? 'home' : 'grammar';
  $app.innerHTML = `${header(u.icon + ' ' + u.title, backTo)}
    ${pre.length ? `<div class="card pre"><b>🔰 先にこれを読んでおくと、わかりやすくなります</b>
      <div class="list" style="margin-top:8px">${pre.map(x => `<button class="item" data-go="grammar-${x.id}"><span class="ic">${x.icon}</span><span style="flex:1"><b>${x.title}</b></span>${unitProgress(x) === x.qs.length ? '<span class="chip ok">✅ すんだ</span>' : '<span class="chip gray">まだ</span>'}</button>`).join('')}</div></div>` : ''}
    ${words.length ? `<div class="card"><b>📖 このページに出てくる文法のことば</b><span class="muted">（タップで意味）</span><div class="row" style="margin-top:6px">${words.map(w => `<span class="term chipterm" role="button" tabindex="0" data-term="${w}">${w}</span>`).join('')}</div></div>` : ''}
    <div class="card"><h3 style="margin-top:0">🎯 ${u.basic ? 'なぜ知っておく？' : '試験のどこで使う？'}</h3><p style="margin:0">${termify(u.why)}</p>
    <h3>👂 ${u.basic ? '耳で知っている英語でいうと' : '感覚でいうと'}</h3><p style="margin:0">${termify(u.feel)}</p></div>
    <div class="card"><h2>📏 ${u.basic ? '覚えること' : 'ルール'}</h2>${u.rules.map(r => `<div class="rule"><div class="h">${termify(r.h)}</div><div class="b">${termify(r.b)}</div></div>`).join('')}</div>
    ${u.tips && u.tips.length ? `<div class="card">${tipsHtml(u)}</div>` : ''}
    ${u.ex && u.ex.length ? `<div class="card"><h2>📖 例文（🔊で聞いてみよう）</h2>${u.ex.map(([e, j]) => `<div class="exrow">${sayBtn(e)}<div><span class="en">${esc(e)}</span><br><span class="muted">${esc(j)}</span></div></div>`).join('')}</div>` : ''}
    <button class="btn primary big" id="go">問題をとく（${u.qs.length}問）</button>
    ${nextB && basicsDone() ? `<button class="btn big" data-go="grammar-${nextB.id}" style="margin-top:10px">次のレッスン：${nextB.icon} ${nextB.title} →</button>` : ''}`;
  document.getElementById('go').onclick = () => startQuiz(u.title, u.qs.map((q, i) => ({ k: 'g', u, q, id: u.id + '-' + i })), { back: backTo === 'home' ? 'home' : 'grammar-' + u.id, lesson: u.basic ? u.id : null });
}

// ---------- 語根ラボ ----------
routes.roots = () => {
  const groups = [['頭', '頭（前につく部品）'], ['根', '根（意味の中心）'], ['尾', '尾（品詞がわかる部品）']];
  $app.innerHTML = `${header('🧬 語根ラボ')}
    <div class="card"><p style="margin:0">準1級の単語は長くてむずかしそうに見えますが、多くは<b>部品の組み合わせ</b>です。<br>
    例：<span class="en"><b>in</b>＋<b>evit</b>＋<b>able</b></span> ＝ 〜でない＋さける＋できる ＝ <b>さけられない</b>（inevitable）<br>
    <span class="star" style="color:var(--gold)">★</span> はこのアプリの問題に出る単語です（タップで発音）。</p></div>
    ${groups.map(([t, name]) => `<h2>${name}</h2>${ROOTS.filter(r => r.t === t).map(r => `
      <div class="card root"><div class="row"><span class="r">${esc(r.r)}</span><span>＝ <b>${esc(r.m)}</b></span></div>
      <div class="ex">${r.ex.map(([w, m]) => `<div><button class="say" data-say="${esc(w)}" style="width:26px;height:26px;font-size:12px">🔊</button> <span class="en">${esc(w)}</span> ${WORDS[w] ? '<span class="star">★</span>' : ''}　<span class="muted">${esc(m)}</span></div>`).join('')}</div></div>`).join('')}`).join('')}`;
};

// ---------- 単語帳 ----------
let wordsTab = 'all', wordsQuery = '';
routes.words = () => {
  const due = dueCards();
  $app.innerHTML = `${header('📚 単語帳')}
    <div class="card"><p style="margin:0">問題でまちがえた単語は自動でここに入ります。<b>1日後 → 3日後 → 7日後 → 14日後</b>と、忘れかけたころにもう一度出るので、少ない回数で長く覚えられます。4回続けて正解で「覚えた」。</p>
    <div class="row" style="margin-top:10px"><button class="btn primary" id="rev" ${due.length ? '' : 'disabled'}>きょうの復習（${due.length}枚）</button>
    <button class="btn" id="extra">先取り練習（10枚）</button></div></div>
    <input class="search" id="q" placeholder="単語・意味でさがす" value="${esc(wordsQuery)}">
    <div class="tabs">${[['all', 'ぜんぶ'], ['basic', '🌱 基礎'], ['deck', '単語帳'], ['learning', '練習中'], ['master', '覚えた'], ['動', '動詞'], ['名', '名詞'], ['形', '形容詞'], ['副', '副詞'], ['句', '句動詞']].map(([k, n]) => `<button data-tab="${k}" class="${wordsTab === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="wlist" id="wl"></div>`;
  const draw = () => {
    const q = wordsQuery.toLowerCase();
    const list = Object.values(WORDS).filter(w => {
      const c = S.deck[w.w];
      if (wordsTab === 'deck' && !c) return false;
      if (wordsTab === 'learning' && !(c && c.box < MASTER_BOX)) return false;
      if (wordsTab === 'master' && !(c && c.box >= MASTER_BOX)) return false;
      if (POSNAME[wordsTab] && w.pos !== wordsTab) return false;
      if (wordsTab === 'basic' && w.lv !== 1) return false;
      return !q || w.w.includes(q) || w.ja.includes(q);
    });
    document.getElementById('wl').innerHTML = list.length ? list.map(w => wordCard(w.w)).join('') : '<p class="muted">該当する単語はありません。</p>';
  };
  draw();
  document.getElementById('q').oninput = e => { wordsQuery = e.target.value.trim(); draw(); };
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { wordsTab = b.dataset.tab; routes.words(); });
  document.getElementById('rev').onclick = () => startQuiz('単語の復習', due.map(k => ({ k: 'c', key: k })), { back: 'words' });
  document.getElementById('extra').onclick = () => {
    // まだ単語帳にない単語 → 練習中の単語の順に
    const fresh = shuffle(Object.keys(WORDS).filter(k => !S.deck[k]));
    const learning = shuffle(Object.keys(S.deck).filter(k => S.deck[k].box < MASTER_BOX && !due.includes(k)));
    const keys = [...fresh, ...learning].slice(0, 10);
    keys.forEach(k => addCard(k, true));
    startQuiz('先取り練習', keys.map(k => ({ k: 'c', key: k })), { back: 'words' });
  };
};

// ---------- ミニ模試 ----------
routes.mock = () => {
  const best = S.mocks.length ? Math.max(...S.mocks.map(m => m.ok)) : null;
  $app.innerHTML = `${header('⏱️ ミニ模試')}
    <div class="card"><p style="margin:0">本番の<b>大問1（短文の語句空所補充）と同じ18問</b>（単語14問＋句動詞4問）を、時間をはかってときます。<br>
    目標は<b>7割（13問）以上</b>、時間は<b>10〜12分</b>。大問1を早くとけると、長文と英作文に時間を回せます。</p>
    ${S.mocks.length ? `<h3>これまでの記録</h3><p style="margin:0">${S.mocks.slice(-5).map(m => `${dateKey(m.t)}：<b>${m.ok}/${m.n}</b>（${Math.floor(m.sec / 60)}分${m.sec % 60}秒）`).join('<br>')}<br>ベスト：<b>${best}/18</b></p>` : ''}</div>
    <button class="btn primary big" id="go">スタート</button>
    <p class="muted">※ 問題は本番の形式にそろえたオリジナル問題です。</p>`;
  document.getElementById('go').onclick = () => {
    const words = shuffle(VOCAB_QS.filter(q => q.cat !== '句動詞' && !isBasic(q))).slice(0, 14);
    const phr = shuffle(VOCAB_QS.filter(q => q.cat === '句動詞' && !isBasic(q))).slice(0, 4);
    startQuiz('ミニ模試', [...words, ...phr].map(q => ({ k: 'v', q })), { back: 'mock', mock: true, timed: true });
  };
};

// ---------- ことばじてん ----------
routes.terms = () => {
  const order = [...GRAMMAR.map(u => u.id), 'phrasal'];
  const groups = order.map(id => [id, TERMS.filter(t => t[4] === id && !(t[0] === '三単現'))]).filter(([, l]) => l.length);
  $app.innerHTML = `${header('📖 ことばじてん', 'grammar')}
    <div class="card"><p style="margin:0">文法の説明に出てくることばを、やさしく説明しています。アプリの中の<span class="term">点線のことば</span>は、どこでもタップすると意味が出ます。</p></div>
    ${groups.map(([id, l]) => { const u = GRAMMAR.find(x => x.id === id); return `<div class="card"><h2>${u ? `${u.icon} ${esc(u.title)}` : '🧲 句動詞'}</h2>
      ${l.map(([w, y, d, ex]) => `<div class="tdef"><b>${esc(w)}</b> <span class="muted">${esc(y)}</span><br>${esc(d)}<br><span class="muted">例：</span><span class="en">${esc(ex)}</span></div>`).join('')}
      <button class="btn small" data-go="${termLink(id)}">レッスンを見る →</button></div>`; }).join('')}`;
};

// ---------- 英作文・要約 ----------
const wcount = s => (s.trim().match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).length;
const SIDE = { yes: '賛成（Yes）', no: '反対（No）' };
function writeBox(id, min, max, template) {
  S.writing = S.writing || {};
  return `<div class="card"><h2>✏️ 書いてみよう</h2>
    <div class="row"><button class="btn small" id="wt">⏱️ ${min >= 100 ? 20 : 15}分で書く（本番のれんしゅう）</button>${template ? `<button class="btn small" id="tpl">型を入れる</button>` : ''}<span id="wtime" class="chip gold" hidden></span></div>
    <textarea id="wbox" class="wbox" spellcheck="false" autocapitalize="sentences" placeholder="ここに英語で書く">${esc(S.writing[id] || '')}</textarea>
    <div class="row"><span id="wc" class="chip"></span><span class="muted">目安 ${min}〜${max}語・書いた文はこの端末に自動で保存されます</span></div></div>`;
}
function bindWriteBox(id, min, max, template) {
  const box = document.getElementById('wbox'), wc = document.getElementById('wc');
  const upd = () => {
    const n = wcount(box.value);
    wc.textContent = n + ' 語';
    wc.className = 'chip ' + (n === 0 ? 'gray' : n < min ? 'ng' : n > max ? 'ng' : 'ok');
    wc.textContent += n === 0 ? '' : n < min ? `（あと ${min - n} 語）` : n > max ? `（${n - max} 語多い）` : '（ちょうどよい）';
  };
  box.oninput = () => { S.writing[id] = box.value; save(); upd(); };
  upd();
  const wt = document.getElementById('wt'), tm = document.getElementById('wtime');
  wt.onclick = () => {
    clearInterval(wTimer);
    let left = (min >= 100 ? 20 : 15) * 60;
    tm.hidden = false; wt.textContent = '⏱️ はじめから';
    const tick = () => {
      tm.textContent = left > 0 ? `のこり ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : '⏰ 時間です！';
      tm.className = 'chip ' + (left <= 0 ? 'ng' : left <= 180 ? 'ng' : 'gold');
      if (left === 180) toast('のこり3分。まとめの段落を書いて、見直しに入ろう');
      if (left <= 0) { clearInterval(wTimer); toast(`時間です。いま ${wcount(box.value)} 語`); }
      left--;
    };
    tick(); wTimer = setInterval(tick, 1000);
    box.focus();
  };
  const t = document.getElementById('tpl');
  if (t) t.onclick = () => {
    const go2 = () => { box.value = template; box.oninput(); box.focus(); };
    if (box.value.trim()) ask('書いた文を消して、型を入れます。よろしいですか？', '入れる', go2); else go2();
  };
}
function checkList(id, items) {
  S.checks = S.checks || {};
  const c = S.checks[id] || [];
  return `<div class="card"><h2>✅ 書いたら自分でチェック</h2><p class="muted" style="margin-top:0">採点の4つの観点（内容・構成・語い・文法）にそっています。全部にチェックがつくまで直しましょう。</p>
    <div class="checks">${items.map(([tag, t], i) => `<label class="ck"><input type="checkbox" data-ck="${i}" ${c[i] ? 'checked' : ''}><span class="chip gray">${tag}</span><span>${esc(t)}</span></label>`).join('')}</div></div>`;
}
function bindChecks(id) {
  document.querySelectorAll('[data-ck]').forEach(el => el.onchange = () => {
    S.checks[id] = S.checks[id] || []; S.checks[id][+el.dataset.ck] = el.checked; save();
  });
}
const PLABEL = ['① 主張', '② 理由1', '③ 理由2', '④ まとめ'];
routes.writing = (id) => {
  if (id && id[0] === 'e') return essayPage(id);
  if (id && id[0] === 's') return summaryPage(id);
  const done = id => wcount((S.writing || {})[id] || '') > 0;
  $app.innerHTML = `${header('✍️ 英作文・要約')}
  <div class="card guide">
    <h2>ライティングは2題・32点</h2>
    <table>
      <tr><th>問題</th><th>中身</th><th>語数</th><th>時間の目安</th></tr>
      <tr><td>要約</td><td>3段落の文章を短くまとめる</td><td>60〜70語</td><td>15分</td></tr>
      <tr><td>英作文（意見論述）</td><td>トピックに賛成・反対し、理由を2つ書く</td><td>120〜150語</td><td>20分</td></tr>
    </table>
    <p>どちらも <b>内容・構成・語い・文法</b> の4観点で、それぞれ4点満点です。リーディング・リスニング・ライティングは英検CSEスコアでそれぞれ同じ750点満点なので、<b>32点しかないライティングは、1点の重みがとても大きい</b>のです。</p>
    <h3>点が入らなくなる、よくある原因</h3>
    <ul>
      <li><b>トピックの問いに答えていない</b>（話がずれる・自分の体験だけを書く）→ 内容の点が入らず、ほかの観点にも響く</li>
      <li><b>時間切れで書きかけ</b>・語数がとても少ない</li>
      <li><b>理由が1つだけ</b>、または段落に分かれていない</li>
    </ul>
    <p>まず <b>型</b> を覚え、時間を決めて書き、<b>お手本と見くらべる</b> のが近道です。書いたものは、おうちの方や先生にも見てもらいましょう。</p>
  </div>
  <div class="card guide"><h2>⏱️ 本番の時間配分（筆記90分）</h2>
    <p style="margin-top:0">英作文を最後に回すと、時間切れで<b>0点</b>になる危険があります。<b>大問1のあとすぐ英作文</b>を書いて、点を先に確保しましょう。長文は得意なので、後ろに回しても大丈夫です。</p>
    <table>${EXAM_PLAN.map(([a, t, b]) => `<tr><th>${a}</th><td style="white-space:nowrap"><b>${t}</b></td><td>${b}</td></tr>`).join('')}</table>
    <p class="muted" style="margin-bottom:0">英作文・要約のページにある「⏱️ 20分で書く」「⏱️ 15分で書く」で、本番と同じ時間で練習できます。</p></div>
  <h2>1. 型を練習する（問題）</h2>
  <div class="list">${['g13', 'g14'].map(gid => { const u = GRAMMAR.find(x => x.id === gid); const d = unitProgress(u); return `<button class="item" data-go="grammar-${u.id}"><span class="ic">${u.icon}</span><span style="flex:1"><b>${u.title}</b><small>${d} / ${u.qs.length} 正解</small><div class="prog"><i style="width:${d / u.qs.length * 100}%"></i></div></span></button>`; }).join('')}</div>
  <h2>2. 英作文（意見論述）を書く</h2>
  <div class="list">${ESSAYS.map(e => `<button class="item" data-go="writing-${e.id}"><span class="ic">${e.icon}</span><span style="flex:1"><b class="en">${esc(e.topic)}</b><small>${esc(e.ja)}</small></span>${done(e.id) ? '<span class="chip ok">書いた</span>' : ''}</button>`).join('')}</div>
  <h2>3. 要約を書く</h2>
  <div class="list">${SUMMARIES.map(x => `<button class="item" data-go="writing-${x.id}"><span class="ic">${x.icon}</span><span style="flex:1"><b class="en">${esc(x.title)}</b><small>3段落の文章を60〜70語に</small></span>${done(x.id) ? '<span class="chip ok">書いた</span>' : ''}</button>`).join('')}</div>`;
};
function essayPage(id) {
  const e = ESSAYS.find(x => x.id === id);
  if (!e) return go('writing');
  const tpl = `I believe that ______ for two reasons: ______ and ______.\n\nFirst, ______. For example, ______.\n\nSecond, ______. As a result, ______.\n\nIn conclusion, ______ because ______ and ______.`;
  const ideas = side => `<div class="ideas"><h3>${SIDE[side]}の理由の例</h3>${e.ideas[side].map(([en, ja]) => `<div class="exrow"><span>•</span><div><span class="en">${esc(en)}</span><br><span class="muted">${esc(ja)}</span></div></div>`).join('')}</div>`;
  $app.innerHTML = `${header(e.icon + ' 英作文', 'writing')}
  <div class="card"><div class="qlabel">TOPIC</div><div class="sentence en">${esc(e.topic)} ${sayBtn(e.topic)}</div><div class="muted">${esc(e.ja)}</div>
    <p class="muted" style="margin-bottom:0">理由を2つ書いて、120〜150語で答えます。時間は20分が目安です。</p></div>
  <div class="card"><h2>① 立場をきめる（1分）</h2><p style="margin:0">賛成・反対は、<b>本当の気持ちより「理由を2つ書きやすいほう」</b>をえらんでかまいません。</p></div>
  <div class="card"><h2>② 理由を2つえらぶ（1分）</h2><p class="muted" style="margin-top:0">トピックの問いに<b>直接</b>答える理由をえらびます。自分で考えた理由でもOK。</p>${ideas('yes')}${ideas('no')}
    <h3>使える単語</h3><div class="row">${e.words.map(([w, j]) => `<span class="chip gray"><span class="en">${esc(w)}</span>：${esc(j)}</span>`).join('')}</div></div>
  ${writeBox(e.id, 120, 150, true)}
  ${checkList(e.id, ESSAY_CHECK)}
  <details class="card more"><summary><b>📖 お手本を見る（${SIDE[e.model.side]}・${wcount(e.model.paras.join(' '))}語）</b></summary>
    ${e.model.paras.map((p, i) => `<div class="mpara"><span class="chip">${PLABEL[i]}</span> ${sayBtn(p)}<p class="en">${esc(p)}</p><p class="muted">${esc(e.model.ja[i])}</p></div>`).join('')}
    <div class="tips"><b>💡 お手本のここを見よう</b><ul>
      <li>最初の段落で、トピックに答え、理由を2つ予告している。</li>
      <li>理由の段落は「First, / Second, ＋理由」→「説明・例」の順。</li>
      <li>最後の段落は、最初の段落を言いかえているだけ。</li></ul></div>
  </details>`;
  bindWriteBox(e.id, 120, 150, tpl);
  bindChecks(e.id);
}
function summaryPage(id) {
  const x = SUMMARIES.find(s => s.id === id);
  if (!x) return go('writing');
  $app.innerHTML = `${header(x.icon + ' 要約', 'writing')}
  <div class="card"><div class="qlabel">次の英文を読んで、60〜70語で要約しましょう（目安15分）</div>
    <h2 class="en" style="text-align:center">${esc(x.title)}</h2>
    ${x.paras.map((p, i) => `<div class="mpara"><span class="chip gray">第${i + 1}段落</span> ${sayBtn(p)}<p class="en">${esc(p)}</p></div>`).join('')}</div>
  <div class="card"><h2>① 段落ごとの役割と要点</h2><p class="muted" style="margin-top:0">まず自分で、各段落の「言いたいこと」を日本語で1行メモしてから開きましょう。</p>
    ${x.roles.map((r, i) => `<details class="more"><summary>第${i + 1}段落：${esc(r)}</summary><p style="margin:4px 0 8px">${esc(x.keys[i])}</p></details>`).join('')}</div>
  <div class="card"><h2>② 言いかえのヒント</h2><p class="muted" style="margin-top:0">本文の文をそのまま写さず、短く・別の言い方にします。</p>
    ${x.para.map(([a, b]) => `<div class="para2"><div class="muted">本文</div><div class="en">${esc(a)}</div><div class="arrow">↓</div><div class="en"><b>${esc(b)}</b></div></div>`).join('')}</div>
  ${writeBox(x.id, 60, 70, false)}
  ${checkList(x.id, SUMMARY_CHECK)}
  <details class="card more"><summary><b>📖 お手本の要約を見る（${wcount(x.model)}語）</b></summary>
    <div class="mpara">${sayBtn(x.model)}<p class="en">${esc(x.model)}</p><p class="muted">${esc(x.modelJa)}</p></div>
    <div class="tips"><b>💡 お手本のここを見よう</b><ul>
      <li>3文で、それぞれ第1・第2・第3段落の要点になっている。</li>
      <li>具体例（such as ～）はけずるか、まとめたことばにしている。</li>
      <li>自分の意見は書いていない。</li></ul></div>
  </details>`;
  bindWriteBox(x.id, 60, 70, null);
  bindChecks(x.id);
}

// ---------- 更新内容 ----------
routes.changes = () => {
  S.seenVersion = APP_VERSION; save();
  $app.innerHTML = `${header('📝 更新内容')}
    <p class="muted">いま使っているのは <b>v${APP_VERSION}</b> です。</p>
    ${CHANGES.map(c => `<div class="card ver"><h2>v${esc(c.v)} <small>${esc(c.date)}</small>${c.v === APP_VERSION ? '<span class="chip ok">いまのバージョン</span>' : ''}</h2>
      <ul>${c.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}`;
};

// ---------- 学び方ガイド ----------
routes.guide = () => {
  $app.innerHTML = `${header('🧭 学び方ガイド')}
  <div class="card guide">
    <h2>このアプリの考え方</h2>
    <p>小さいころに英語圏で育った子は、<b>「聞いて意味をつかむ力」</b>が強い一方、<b>「文字で学ぶ単語」</b>と<b>「ルールの名前」</b>が空白になりがちです。<br>
    長文は読めるのに語彙・文法問題ができないのは、まさにこのパターン。だから、</p>
    <ol>
      <li><b>本番形式の問題をとく</b>（まず自分の感覚で答える）</li>
      <li><b>解説で「なぜ」を知る</b>（文中のヒントの見つけ方・ルールの名前）</li>
      <li><b>まちがえた単語を「間隔をあけて」復習</b>（1→3→7→14日後）</li>
    </ol>
    <p>という<b>「問題 → 解説 → 復習」のサイクル</b>を毎日回します。ご提案の「問題を解きながら学ぶ」スタイルが、このタイプのお子さんには最も合っています。ただし、それだけだと<b>単語が定着しない</b>ので、復習の仕組みを組みこんでいます。</p>

    <h2>準1級で何が問われるか</h2>
    <table>
      <tr><th>パート</th><th>中身</th><th>このアプリでの対策</th></tr>
      <tr><td>大問1 語彙（18問）</td><td>むずかしい単語・句動詞の4択</td><td>📝語彙問題・🧲句動詞・⏱️ミニ模試・📚単語帳</td></tr>
      <tr><td>大問2 長文の空所</td><td>つなぎことば（However など）や内容の空所</td><td>📄大問2 長文の空所・🧠ユニット10「つなぎことば」</td></tr>
      <tr><td>大問3 長文の内容一致</td><td>長い文章を読んで答える</td><td>得意分野。🧠関係詞・分詞・無生物主語で精度アップ</td></tr>
      <tr><td>英作文（要約・意見）</td><td>まとまった英文を書く</td><td>✍️英作文・要約トレーニング（型・お手本・自己チェック）</td></tr>
      <tr><td>リスニング・面接</td><td>聞く・話す</td><td>得意分野。🔊で単語の発音もいっしょに覚える</td></tr>
    </table>
    <p class="muted">準1級に「文法だけの4択問題」はありません。いちばんの壁は<b>語彙（大問1）</b>なので、このアプリは語彙に一番力を入れています。</p>

    <h2>🌱 基礎レベルから始める</h2>
    <p>準1級の単語は、もう少しやさしい単語（2級の上のほう〜準1級の入り口）を足場にしています。たとえば <span class="en">reveal</span>（明らかにする）と <span class="en">conceal</span>（かくす）、<span class="en">decline</span>（減る・断る）など。準1級の文章や選択肢にもふつうに出てきます。<br>
    語彙問題・句動詞では「🌱 基礎」「🔥 準1級」を選べます。きょうのクエストでは、語彙5問のうち2問が基礎、3問が準1級です。ミニ模試は本番と同じ準1級レベルだけで出題します。</p>

    <h2>なぜ「まちがいの選択肢」まで学ぶのか</h2>
    <p>準1級の選択肢は、4つとも準1級レベルの単語です。1問で<b>4語</b>ふれられるので、正解だけ見て終わるのはもったいない。解説画面では全部の選択肢に意味・語根・よく使うフレーズをつけています。</p>

    <h2>なぜ「語根」なのか</h2>
    <p>準1級の単語は、日本語訳も小学生にはむずかしいもの（「緩和する」「放棄する」など）が多いです。そこで、<b>やさしい日本語＋やさしい英語の説明＋部品の意味</b>の3つで覚えます。<span class="en">pre-</span>（前に）や <span class="en">-able</span>（できる）を知っていれば、初めて見る単語も予想できます。</p>

    <h2>🔰 文法は「ことば」から</h2>
    <p>英語を勉強したことがないと、「主語」「名詞」「過去分詞」といった<b>説明に使われることば</b>そのものがわかりません。このままでは、どんなにていねいな解説も読めません。<br>
    そこで文法は <b>STEP 0「文法のことば」（10レッスン）</b> から始めます。名詞・動詞 → 主語 → 前置詞・接続詞 → 3単現 → 動詞の3つの形（過去分詞）→ ～ing → 受け身・完了 → 不定詞 → 時制、の順に、前のレッスンで覚えたことばだけを使って説明しています。<br>
    きょうのクエストの文法3問も、STEP 0 から順に出ます。説明の中の<b>点線のことば</b>はタップすると意味が出るので、わからないことばが出たらその場で確認できます。</p>

    <h2>文法は「名前をつける」だけ</h2>
    <p>耳で英語を覚えた子は、正しい文を「なんとなく自然」と感じられます。文法ユニットでは、その感覚に<b>ルールの名前</b>をつけ、<b>「正しい？まちがい？」判定問題</b>で感覚とルールをつなげます。文法書を1から読むより、ずっと速く進みます。</p>

    <h2>本番の時間配分</h2>
    <p>筆記試験は90分です。英作文（16点）を最後に回すと、時間切れで点が入らなくなる危険があります。<b>大問1 → 英作文 → 要約 → 大問2 → 大問3</b> の順がおすすめです（くわしくは「✍️ 英作文・要約」の画面）。家で過去問をとくときも、この順番と時間で練習しましょう。</p>

    <h2>使い方（ホーム画面にしたがうだけ）</h2>
    <p><b>① はじめの2週間：🔰 文法のことば</b><br>
    ホームには「文法のことば」のレッスンだけが出ます。1日1レッスン（約20分）。説明を読んで問題をとき、全問正解でクリアです。全部（11レッスン）クリアすると、「きょうのクエスト」が出てきます。</p>
    <table>
      <tr><th colspan="2">② そのあとの毎週</th></tr>
      <tr><th>毎日（15分）</th><td>ホームの「きょうのクエスト」。単語の復習 → 語彙5問 → 文法3問</td></tr>
      <tr><th>週2回（20〜25分）</th><td>ホームの「✍️ 英作文・要約」。⏱️タイマーを使い、時間内に書き切る → チェックリスト → お手本と見くらべる</td></tr>
      <tr><th>週1回ずつ</th><td>「📚 じぶんでえらんで練習する」の中の ⏱️ミニ模試 と 📄大問2</td></tr>
    </table>
    <p><b>③ 試験の1か月前から</b><br>週1回、英検の公式サイトの過去問を、筆記90分で通してときます。順番は 大問1 → 英作文 → 要約 → 大問2 → 大問3（「✍️ 英作文・要約」の画面の時間配分）。</p>
    <h3>おうちの方にお願いしたいこと</h3>
    <ul>
      <li><b>英作文を見る（週2回・5分）</b>：「4つの段落？」「理由は2つ？」「トピックの問いに答えている？」の3点だけでOK。</li>
      <li><b>ことばを聞いてみる</b>：「過去分詞って何？」と聞いて、例をあげて答えられるか。</li>
      <li><b>止まったところをメモ</b>：わからなかったことばを教えてもらえれば、アプリを直せます。</li>
    </ul>

    <h2>このアプリの外でやるとよいこと</h2>
    <ul>
      <li><b>過去問</b>：英検の公式サイトで過去3回分が公開されています。月に1回、本番形式で時間をはかってとき、まちがえた単語をこのアプリの単語帳に入れていきましょう（単語帳の「＋単語帳」から）。</li>
      <li><b>英作文</b>：アプリの「英作文・要約トレーニング」で書いたものを、先生や英語のわかる人に見てもらうと、さらに効果的です。</li>
      <li><b>読書</b>：興味のあるテーマの英語の本・記事を読む習慣は、長文と語彙の両方にききます。</li>
    </ul>
  </div>
  <div class="card"><h2>設定・データ</h2><p class="muted">学習記録はこの端末のブラウザに保存されます（ほかの端末とは共有されません）。</p>
  ${basicsDone() ? '' : '<p class="muted">文法のことばがもうわかっている場合は、レッスンをとばして「きょうのクエスト」を出せます。</p><button class="btn" id="unlock" style="margin-bottom:8px">文法のことばをとばして、クエストを出す</button><br>'}
  <button class="btn" id="reset">学習記録をすべて消す</button></div>`;
  const ul = document.getElementById('unlock');
  if (ul) ul.onclick = () => ask('「文法のことば」のレッスンをとばして、ホームに「きょうのクエスト」を出します。よろしいですか？', 'クエストを出す', () => { S.unlocked = true; save(); go('home'); });
  document.getElementById('reset').onclick = () => {
    ask('学習記録・単語帳をすべて消します。よろしいですか？', '消す', () => {
      try { localStorage.removeItem(KEY); } catch (e) {}
      Object.assign(S, { qs: {}, deck: {}, days: {}, mocks: [] });
      go('home');
    });
  };
};

render();
})();
