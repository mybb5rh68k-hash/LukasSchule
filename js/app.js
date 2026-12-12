{
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const main = $('#main');

// ---------------- Speicher ----------------
const KEY = 'lukas-englisch-v1';
const DEF = { items: {}, xp: 0, days: [], stories: {}, set: { exam: '2026-12-14', rate: 0.85, tut: false, vsets: ['u2c', 'u2s1'] } };
let st;
try { st = Object.assign(JSON.parse(JSON.stringify(DEF)), JSON.parse(localStorage.getItem(KEY) || '{}')); st.set = Object.assign({}, DEF.set, st.set); } catch (e) { st = JSON.parse(JSON.stringify(DEF)); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } };

// ---------------- Alle Aufgaben ----------------
const ITEMS = {};
const add = (id, area, data) => (ITEMS[id] = Object.assign({ id, area }, data));
VOCAB_SETS.forEach(set => set.words.forEach((w, i) => add(`v:${set.id}:${i}`, set.exam ? 'vocab' : 'vocabx', { kind: 'vocab', set: set.id, en: w[0], de: w[1], ex: w[2] || '', alt: w[3] || [] })));
PASSIVE.forEach(p => add(p.id, 'passive', Object.assign({ kind: 'p' + p.t }, p)));
TENSES.forEach(p => add(p.id, 'verbs', Object.assign({ kind: 'p' + p.t }, p)));
VERBS.forEach(v => add('vb:' + v[0], 'verbs', { kind: 'verb', inf: v[0], past: v[1], pp: v[2], de: v[3] }));
LISTENING.forEach(L => L.q.forEach(q => add(q.id, 'listen', Object.assign({ kind: 'l' + q.t, text: L.id }, q))));
PICTURES.forEach(p => { add('adj:' + p.id, 'write', { kind: 'adj', pic: p.id }); add('story:' + p.id, 'write', { kind: 'story', pic: p.id }); });

const AREAS = [
  { k: 'vocab', name: 'Vokabeln', w: .30, go: 'vocab', col: '#005eb8' },
  { k: 'passive', name: 'Passiv', w: .30, go: 'passive', col: '#e0307a' },
  { k: 'listen', name: 'Hören', w: .15, go: 'listen', col: '#1f9d55' },
  { k: 'write', name: 'Schreiben', w: .15, go: 'pics', col: '#e6a100' },
  { k: 'verbs', name: 'Zeiten & Verben', w: .10, go: 'verbsmenu', col: '#6a4c93' }
];
const rec = id => st.items[id] || { b: 0, n: 0, t: 0 };
const mastery = id => Math.min(rec(id).b, 3) / 3;
const areaIds = k => Object.values(ITEMS).filter(i => i.area === k).map(i => i.id);
const areaPct = k => { if (k === 'write') { const a = PICTURES.map(p => mastery('adj:' + p.id)); const done = PICTURES.filter(p => mastery('story:' + p.id) >= 1).length; return .5 * a.reduce((x, y) => x + y, 0) / a.length + .5 * Math.min(1, done / 2); } const ids = areaIds(k); return ids.length ? ids.reduce((s, id) => s + mastery(id), 0) / ids.length : 0; };
const readiness = () => AREAS.reduce((s, a) => s + a.w * areaPct(a.k), 0);
const pct = x => Math.round(x * 100);

function grade(id, res, opts = {}) {
  const r = Object.assign({ b: 0, n: 0, t: 0 }, st.items[id]);
  r.n++; r.t = Date.now();
  if (res === 'ok') { const cap = opts.cap ?? 5; if (r.b < cap) r.b = Math.min(cap, 5, r.b + (opts.step || 1)); st.xp += 10; }
  else if (res === 'typo') { st.xp += 5; }
  else { r.b = Math.max(0, r.b - 2); st.xp += 2; }
  if (opts.set != null) r.b = Math.max(r.b, opts.set);
  st.items[id] = r;
  const d = today(); if (!st.days.includes(d)) st.days.push(d);
  save();
}

const LEVELS = ['Tourist', 'Highland Hiker', 'Bagpipe Beginner', 'Kilt Kid', 'Loch Explorer', 'Haggis Hero', 'Castle Captain', 'Clan Chief', 'Scotland Legend'];
const level = () => { const l = Math.floor(st.xp / 200); return { n: l + 1, name: LEVELS[Math.min(l, LEVELS.length - 1)], into: st.xp % 200 }; };
function streak() {
  const set = new Set(st.days); let n = 0; const d = new Date();
  if (!set.has(today())) d.setDate(d.getDate() - 1);
  for (; ;) { const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; if (set.has(k)) { n++; d.setDate(d.getDate() - 1); } else break; }
  return n;
}
function daysLeft() {
  const [y, m, d] = (st.set.exam || '').split('-').map(Number); if (!y) return null;
  const t = new Date(); const a = new Date(t.getFullYear(), t.getMonth(), t.getDate()); const b = new Date(y, m - 1, d);
  return Math.round((b - a) / 864e5);
}

// ---------------- Antworten prüfen ----------------
function norm(s, vocab) {
  s = String(s).toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim();
  s = s.replace(/won't/g, 'will not').replace(/can't/g, 'cannot').replace(/n't\b/g, ' not').replace(/'ve\b/g, ' have').replace(/'re\b/g, ' are').replace(/'m\b/g, ' am').replace(/'d\b/g, ' had').replace(/(\w)'s been\b/g, '$1 has been');
  if (vocab) s = s.replace(/\([^)]*\)/g, ' ').replace(/\b(sb|sth|sb\/sth)\b/g, ' ').replace(/^to /, '');
  s = s.replace(/[.,!?;:"\/]/g, ' ').replace(/\s+/g, ' ').trim();
  if (vocab) s = s.replace(/^to /, '');
  return s;
}
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[n];
}
function match(input, answers, vocab) {
  const x = norm(input, vocab); if (!x) return 'bad';
  const as = answers.map(a => norm(a, vocab));
  if (as.includes(x)) return 'ok';
  if (as.some(a => { const d = lev(x, a); return a.length >= 4 && d <= (a.length >= 10 ? 2 : 1); })) return 'typo';
  return 'bad';
}
const vocabAnswers = it => { const a = [it.en, it.en.split(',')[0], ...it.alt]; if (it.en.startsWith('to be ')) a.push(it.en.slice(6)); return a; };

// ---------------- Kleine Helfer ----------------
function toast(t) { const d = document.createElement('div'); d.className = 'toast pop'; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 1800); }
function ringSVG(p, size = 132, col = '#005eb8') {
  const r = 52, c = 2 * Math.PI * r;
  return `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--soft)" stroke-width="12"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" style="transition:stroke-dashoffset .8s"/></svg>`;
}
const ringCol = p => p < .4 ? '#d64545' : p < .7 ? '#e6a100' : '#1f9d55';
const bar = (p, col) => `<div class="bar"><i style="width:${pct(p)}%;${col ? 'background:' + col : ''}"></i></div>`;
function header(title, back = true) {
  $('#title').textContent = title;
  $('#back').hidden = !back;
}
function speakEnglish(text, rate, onend) {
  const s = window.speechSynthesis; if (!s) { toast('Vorlesen geht hier leider nicht'); return; }
  s.cancel();
  const voices = s.getVoices();
  const v = voices.find(v => /en-GB/i.test(v.lang) && /Daniel|Kate|Serena|Arthur|Martha/i.test(v.name)) || voices.find(v => /en-GB/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
  const parts = text.match(/[^.!?]+[.!?]+["']?|\S[^.!?]*$/g) || [text];
  parts.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p.trim()); u.lang = 'en-GB'; if (v) u.voice = v; u.rate = rate; if (i === parts.length - 1 && onend) u.onend = onend; s.speak(u); });
}
if (window.speechSynthesis) speechSynthesis.getVoices();

// ---------------- Navigation ----------------
let view = 'home', tab = 'home';
const stack = [];
function go(v, arg, push = true) {
  if (window.speechSynthesis) speechSynthesis.cancel();
  if (push && view !== v) stack.push([view, curArg]);
  view = v; curArg = arg; render(); window.scrollTo(0, 0);
}
let curArg;
function back() { const p = stack.pop(); if (p) go(p[0], p[1], false); else go('home', null, false); }
function setTab(t) { tab = t; stack.length = 0; go(t, null, false); }
$('#back').onclick = back;
$('#help').onclick = () => tutorial(0);
$$('.tabbar button').forEach(b => b.onclick = () => setTab(b.dataset.t));

function render() {
  $$('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
  (VIEWS[view] || VIEWS.home)(curArg);
}

// ---------------- Ansichten ----------------
const MODULES = [
  { v: 'vocab', name: 'Vokabeln', d: 'Unit 2 · Check-in & Station 1', ic: 'Aa', col: '#005eb8', a: 'vocab' },
  { v: 'passive', name: 'Passiv', d: 'Present · Past · Present Perfect', ic: 'P', col: '#e0307a', a: 'passive' },
  { v: 'listen', name: 'Hörverstehen', d: '5 Hörtexte mit Fragen', ic: '♪', col: '#1f9d55', a: 'listen' },
  { v: 'pics', name: 'Bilder & Adjektive', d: '3 Adjektive pro Bild finden', ic: '◐', col: '#e6a100', a: 'write' },
  { v: 'storylist', name: 'Geschichte schreiben', d: 'Zu einem Bild erzählen', ic: '✎', col: '#d9792b', a: 'write' },
  { v: 'verbsmenu', name: 'Zeiten & Verben', d: 'Simple Past, Perfect, Past Participle', ic: '⏱', col: '#6a4c93', a: 'verbs' },
  { v: 'mix', name: 'Klausur-Mix', d: '15 gemischte Aufgaben', ic: '★', col: '#0b1f4d', a: null }
];
const tiles = list => `<div class="grid">${list.map(m => `<button class="tile" data-go="${m.v}"><span class="ic" style="background:${m.col}">${m.ic}</span><b>${m.name}</b><span>${m.d}</span>${m.a ? bar(areaPct(m.a), m.col) : ''}</button>`).join('')}</div>`;
const bindGo = () => $$('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go, b.dataset.arg));

function weakest() { return AREAS.slice().sort((a, b) => (areaPct(a.k) - areaPct(b.k)) || (b.w - a.w))[0]; }

const VIEWS = {
  home() {
    header('Lukas lernt Englisch', false);
    const r = readiness(), lv = level(), dl = daysLeft(), w = weakest();
    main.innerHTML = `
      <div class="hero">
        <div class="ring">${ringSVG(r, 132, ringCol(r))}<b>${pct(r)}%</b><small>bereit</small></div>
        <div>
          <h2>Klausur-Bereitschaft</h2>
          <p class="hint">${dl == null ? '' : dl > 1 ? `Noch <b>${dl} Tage</b> bis zur Klausur.` : dl === 1 ? '<b>Morgen</b> ist die Klausur!' : dl === 0 ? '<b>Heute</b> ist die Klausur – viel Erfolg!' : 'Die Klausur ist vorbei – weiter üben lohnt sich trotzdem!'} ${r < .5 ? 'Jede Runde bringt dich weiter.' : r < .85 ? 'Du bist auf einem guten Weg!' : 'Stark – du bist richtig gut vorbereitet!'}</p>
          <div class="stats"><span class="pill">Level ${lv.n} · ${lv.name}</span><span class="pill">${st.xp} XP</span><span class="pill">${streak()} ${streak() === 1 ? 'Tag' : 'Tage'} in Folge</span></div>
        </div>
      </div>
      <button class="btn pink wide" id="rec">Empfohlen: ${w.name} üben</button>
      <div class="card" style="margin-top:14px">
        <h3>Deine Bereiche</h3>
        ${AREAS.map(a => `<div class="row" data-go="${a.go}" role="button"><span class="lbl">${a.name}</span>${bar(areaPct(a.k), a.col)}<span class="pc">${pct(areaPct(a.k))}%</span></div>`).join('')}
        <p class="hint" style="margin:8px 0 0">Ziel: überall 100 %. Jede Aufgabe zählt voll, wenn du sie 3× richtig hattest.</p>
      </div>
      <h3 style="margin:18px 0 10px">Üben</h3>
      ${tiles(MODULES)}`;
    $('#rec').onclick = () => go(w.go);
    bindGo();
  },
  practice() {
    header('Üben', false);
    main.innerHTML = `<p class="hint" style="margin-top:14px">Wähle einen Bereich. Jede Runde dauert etwa 5 Minuten.</p>${tiles(MODULES)}`;
    bindGo();
  },

  // ----- Vokabeln -----
  vocab() {
    header('Vokabeln');
    const sel = new Set(st.set.vsets);
    const ids = Object.values(ITEMS).filter(i => i.kind === 'vocab' && sel.has(i.set));
    const wrong = ids.filter(i => rec(i.id).n && rec(i.id).b <= 1);
    main.innerHTML = `<div class="card" style="margin-top:14px">
      <h3>Welche Vokabeln?</h3>
      <p class="hint">Klausur: <b>Unit 2 Check-in + Station 1</b>. Die anderen sind Bonus und zählen nicht in die Prozent.</p>
      <div class="chips">${VOCAB_SETS.map(s => { const sids = Object.values(ITEMS).filter(i => i.set === s.id); const p = sids.reduce((a, i) => a + mastery(i.id), 0) / sids.length; return `<button class="chip ${sel.has(s.id) ? 'on' : ''}" data-s="${s.id}">${esc(s.name)} · ${pct(p)}%</button>`; }).join('')}</div>
      <div class="btns"><button class="btn" id="start" ${ids.length ? '' : 'disabled'}>10 Vokabeln üben</button><button class="btn alt" id="wrong" ${wrong.length ? '' : 'disabled'}>Nur Fehler (${wrong.length})</button><button class="btn alt" id="list">Liste ansehen</button></div>
    </div>
    <div class="card"><h3>So funktioniert’s</h3><p class="hint">Neue Wörter kommen zuerst als Multiple Choice. Wenn du ein Wort 2× richtig hattest, musst du es selbst auf Englisch eintippen – genau wie in der Klausur. Achte auf die Schreibung!</p></div>`;
    $$('.chip').forEach(c => c.onclick = () => { const s = c.dataset.s; sel.has(s) ? sel.delete(s) : sel.add(s); st.set.vsets = [...sel]; save(); render(); });
    $('#start').onclick = () => startSession('Vokabeln', pickItems(ids, 10));
    $('#wrong').onclick = () => startSession('Vokabel-Fehler', shuffle(wrong).slice(0, 12));
    $('#list').onclick = () => go('vlist');
  },
  vlist() {
    header('Vokabelliste');
    const sel = new Set(st.set.vsets);
    main.innerHTML = VOCAB_SETS.filter(s => sel.has(s.id)).map(s => `<div class="card" style="margin-top:14px"><h3>${esc(s.name)}</h3><table style="width:100%;border-collapse:collapse;font-size:15px">${Object.values(ITEMS).filter(i => i.set === s.id).map(i => { const b = Math.min(rec(i.id).b, 3); return `<tr style="border-top:1px solid var(--line)"><td style="padding:6px 4px;font-weight:800">${esc(i.en)}</td><td style="padding:6px 4px">${esc(i.de)}</td><td style="padding:6px 4px;white-space:nowrap;color:${b >= 3 ? 'var(--ok)' : b ? 'var(--warn)' : 'var(--mut)'}">${'●'.repeat(b)}${'○'.repeat(3 - b)}</td></tr>`; }).join('')}</table></div>`).join('') || '<p>Keine Auswahl.</p>';
  },

  // ----- Passiv -----
  passive(f) {
    header('Passiv');
    const filters = ['Alle', 'Simple Present', 'Simple Past', 'Present Perfect', 'Umformen', 'by-agent & Regeln'];
    const fil = f || 'Alle';
    const ids = PASSIVE.filter(p => fil === 'Alle' || (fil === 'Umformen' ? p.t === 'tr' : fil === 'by-agent & Regeln' ? ['by-agent', 'Regel', 'Zeit erkennen'].includes(p.tense) : p.tense === fil)).map(p => ITEMS[p.id]);
    main.innerHTML = `<div class="card" style="margin-top:14px">
      <h3>Passiv-Training</h3>
      <div class="chips">${filters.map(x => `<button class="chip ${x === fil ? 'on' : ''}" data-f="${x}">${x}</button>`).join('')}</div>
      <button class="btn wide" id="start">10 Aufgaben starten</button>
    </div>
    <div class="card"><h3>Merke</h3>
      <p><b>Passiv = Form von „be“ + Past Participle</b></p>
      <table style="width:100%;font-size:15px;border-collapse:collapse">
        <tr><td style="padding:5px 0"><b>Simple Present</b></td><td>am/is/are + PP</td></tr><tr><td colspan="2" class="hint" style="padding-bottom:6px">Haggis <u>is eaten</u> in Scotland.</td></tr>
        <tr><td style="padding:5px 0"><b>Simple Past</b></td><td>was/were + PP</td></tr><tr><td colspan="2" class="hint" style="padding-bottom:6px">The TV <u>was invented</u> by Baird.</td></tr>
        <tr><td style="padding:5px 0"><b>Present Perfect</b></td><td>has/have been + PP</td></tr><tr><td colspan="2" class="hint" style="padding-bottom:6px">A photo <u>has been taken</u>.</td></tr>
      </table>
      <p class="hint"><b>by-agent</b> nur, wenn wichtig ist, <i>wer</i> es getan hat. Bei people / someone / they lässt man ihn weg.</p></div>`;
    $$('.chip').forEach(c => c.onclick = () => go('passive', c.dataset.f, false));
    $('#start').onclick = () => startSession('Passiv', pickItems(ids, 10));
  },

  // ----- Zeiten & Verben -----
  verbsmenu() {
    header('Zeiten & Verben');
    const vids = Object.values(ITEMS).filter(i => i.kind === 'verb'), tids = TENSES.map(t => ITEMS[t.id]);
    const p = l => l.reduce((a, i) => a + mastery(i.id), 0) / l.length;
    main.innerHTML = `<div class="card" style="margin-top:14px"><h3>Unregelmäßige Verben</h3><p class="hint">Infinitiv → Simple Past → Past Participle (z. B. see – saw – seen). Das Past Participle brauchst du fürs Passiv und Present Perfect!</p>${bar(p(vids), '#6a4c93')}<div class="btns"><button class="btn" id="v">10 Verben üben</button><button class="btn alt" id="vl">Tabelle ansehen</button></div></div>
    <div class="card"><h3>Zeitformen & Konjugation</h3><p class="hint">Simple Present, Simple Past, Present Perfect, Past Perfect – und he/she/it mit -s.</p>${bar(p(tids), '#6a4c93')}<div class="btns"><button class="btn" id="t">10 Sätze üben</button></div></div>`;
    $('#v').onclick = () => startSession('Verben', pickItems(vids, 10));
    $('#t').onclick = () => startSession('Zeitformen', pickItems(tids, 10));
    $('#vl').onclick = () => go('verbtable');
  },
  verbtable() {
    header('Verbtabelle');
    main.innerHTML = `<div class="card" style="margin-top:14px"><table style="width:100%;border-collapse:collapse;font-size:15px"><tr style="text-align:left"><th>Infinitiv</th><th>Simple Past</th><th>Past Part.</th></tr>${VERBS.map(v => `<tr style="border-top:1px solid var(--line)"><td style="padding:6px 2px"><b>${v[0]}</b><br><span class="hint">${v[3]}</span></td><td>${v[1]}</td><td>${v[2]}</td></tr>`).join('')}</table></div>`;
  },

  mix() {
    const take = (l, n) => pickItems(l, n);
    const all = Object.values(ITEMS);
    const items = shuffle([...take(all.filter(i => i.area === 'vocab'), 5), ...take(all.filter(i => i.area === 'passive'), 6), ...take(all.filter(i => i.kind === 'verb'), 2), ...take(TENSES.map(t => ITEMS[t.id]), 2)]);
    view = 'session'; startSession('Klausur-Mix', items, true);
  },

  // ----- Hören -----
  listen() {
    header('Hörverstehen');
    main.innerHTML = `<div class="card" style="margin-top:14px"><p class="hint" style="margin:0">Das iPhone liest dir die Texte vor. <b>Ton laut</b> und <b>Stumm-Schalter aus</b>! Lies erst die Fragen, dann hör zu – wie in der Klausur.</p></div>
      ${LISTENING.map(L => { const p = L.q.reduce((a, q) => a + mastery(q.id), 0) / L.q.length; return `<button class="tile" style="width:100%;min-height:0;margin-bottom:10px" data-go="ltext" data-arg="${L.id}"><b>${esc(L.title)}</b><span>${esc(L.who)} · ${L.q.length} Fragen</span>${bar(p, '#1f9d55')}</button>`; }).join('')}`;
    bindGo();
  },
  ltext(id) {
    const L = LISTENING.find(l => l.id === id); header('Hörverstehen');
    let plays = 0, rate = st.set.rate;
    main.innerHTML = `<div class="card" style="margin-top:14px"><span class="tag">${esc(L.who)}</span><h2>${esc(L.title)}</h2>
      <div class="btns"><button class="btn ok" id="play">▶ Anhören</button><button class="btn alt" id="stop">■ Stopp</button></div>
      <div class="chips">${[['langsam', .7], ['normal', .85], ['schnell', 1]].map(([n, r]) => `<button class="chip ${r === rate ? 'on' : ''}" data-r="${r}">${n}</button>`).join('')}</div>
      <p class="hint" id="pc">Tipp: Erst Fragen lesen, dann 2× anhören.</p></div>
      <div class="card"><h3>Fragen</h3>${L.q.map((q, n) => `<div style="margin:14px 0" data-q="${q.id}"><p style="font-weight:800;margin:0 0 6px">${n + 1}. ${esc(q.q)}</p>${q.t === 'mc' ? `<div class="opts">${shuffle(q.o.map((o, i) => [o, i])).map(([o, i]) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>` : `<input type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Deine Antwort">`}</div>`).join('')}
      <button class="btn wide" id="check">Auswerten</button><div id="res"></div></div>`;
    $('#play').onclick = () => { plays++; $('#pc').textContent = `Angehört: ${plays}×`; speakEnglish(L.text, rate); };
    $('#stop').onclick = () => speechSynthesis && speechSynthesis.cancel();
    $$('.chip').forEach(c => c.onclick = () => { rate = +c.dataset.r; st.set.rate = rate; save(); $$('.chip').forEach(x => x.classList.toggle('on', x === c)); });
    $$('[data-q] .opt').forEach(b => b.onclick = () => { $$('.opt', b.parentNode).forEach(x => x.classList.remove('pick')); b.classList.add('pick'); });
    $('#check').onclick = () => {
      let ok = 0;
      L.q.forEach(q => {
        const box = $(`[data-q="${q.id}"]`); let res;
        if (q.t === 'mc') { const p = $('.pick', box); res = p && +p.dataset.i === q.a ? 'ok' : 'bad'; $$('.opt', box).forEach(x => { x.disabled = true; if (+x.dataset.i === q.a) x.classList.add('right'); else if (x === p) x.classList.add('wrong'); }); }
        else { const v = norm($('input', box).value); res = v && q.a.some(a => v.includes(norm(a))) ? 'ok' : 'bad'; $('input', box).style.borderColor = res === 'ok' ? 'var(--ok)' : 'var(--bad)'; if (res !== 'ok') box.insertAdjacentHTML('beforeend', `<p class="hint">Lösung: <b>${esc(q.a[0])}</b></p>`); }
        if (res === 'ok') ok++; grade(q.id, res, { step: 2 });
      });
      $('#check').remove();
      $('#res').innerHTML = `<div class="fb ${ok === L.q.length ? 'ok' : ok >= L.q.length / 2 ? 'mid' : 'bad'}">${ok} von ${L.q.length} richtig!<small>Hör ruhig noch einmal zu und lies dann den Text mit.</small></div><div class="btns"><button class="btn alt" id="show">Text anzeigen</button><button class="btn" id="again">Nochmal versuchen</button></div><div id="tx"></div>`;
      $('#show').onclick = () => $('#tx').innerHTML = `<p class="textbox" style="margin-top:12px">${esc(L.text)}</p>`;
      $('#again').onclick = () => go('ltext', id, false);
    };
  },

  // ----- Bilder & Adjektive -----
  pics() {
    header('Bilder & Adjektive');
    main.innerHTML = `<p class="hint" style="margin-top:14px">Schau dir ein Bild an und finde <b>3 passende Adjektive</b> (Eigenschaftswörter) auf Englisch.</p>
      <div class="picgrid">${PICTURES.map(p => `<button data-go="pic" data-arg="${p.id}">${p.svg}<span>${esc(p.title)} ${mastery('adj:' + p.id) >= 1 ? '✓' : ''}</span></button>`).join('')}</div>`;
    bindGo();
  },
  pic(id) {
    const P = PICTURES.find(p => p.id === id); header('Bild beschreiben');
    let mode = 'type';
    const draw = () => {
      main.innerHTML = `<div style="margin-top:14px" class="pic">${P.svg}</div><h2>${esc(P.title)}</h2>
        <div class="chips"><button class="chip ${mode === 'type' ? 'on' : ''}" data-m="type">Selbst eintippen</button><button class="chip ${mode === 'mc' ? 'on' : ''}" data-m="mc">Auswählen</button></div>
        <div class="card" id="task"></div>`;
      $$('[data-m]').forEach(c => c.onclick = () => { mode = c.dataset.m; draw(); });
      const t = $('#task');
      if (mode === 'type') {
        t.innerHTML = `<p class="q" style="font-size:18px">Welche 3 Adjektive passen zum Bild?</p><div class="inputs3">${[1, 2, 3].map(i => `<input type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${i}.">`).join('')}</div><button class="btn wide" id="chk" style="margin-top:12px">Prüfen</button><div id="fb"></div>`;
        $('#chk').onclick = () => {
          const words = $$('#task input').map(i => norm(i.value)).filter(Boolean);
          const seen = new Set(); let good = 0;
          const lines = words.map(w => {
            if (seen.has(w)) return `<li><b>${esc(w)}</b> – doppelt</li>`; seen.add(w);
            if (P.good.includes(w)) { good++; return `<li><b>${esc(w)}</b> – super, passt!</li>`; }
            if (P.bad.includes(w)) return `<li><b>${esc(w)}</b> – passt nicht zum Bild</li>`;
            if (ADJECTIVES.includes(w)) { good++; return `<li><b>${esc(w)}</b> – ist ein Adjektiv, kann passen</li>`; }
            return `<li><b>${esc(w)}</b> – kenne ich nicht als Adjektiv (Schreibung?)</li>`;
          });
          const ok = good >= 3; grade('adj:' + id, ok ? 'ok' : 'bad', ok ? { set: 3 } : {});
          $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}">${ok ? 'Klasse, 3 passende Adjektive!' : `${good} von 3 passen.`}<small><ul style="margin:6px 0;padding-left:18px">${lines.join('')}</ul>Weitere Ideen: ${shuffle(P.good).slice(0, 6).join(', ')}</small></div><div class="btns"><button class="btn alt" id="again">Nochmal</button><button class="btn pink" data-go="story" data-arg="${id}">Geschichte dazu schreiben</button></div>`;
          if (!ok) $('#fb').insertAdjacentHTML('beforeend', `<button class="btn alt wide" id="ovr" style="margin-top:8px">Meine Adjektive passen doch</button>`);
          $('#ovr') && ($('#ovr').onclick = () => { grade('adj:' + id, 'ok', { set: 3 }); toast('Gezählt!'); $('#ovr').remove(); });
          $('#again').onclick = draw; bindGo();
        };
      } else {
        const opts = shuffle([...shuffle(P.good.filter(w => ADJECTIVES.includes(w))).slice(0, 5), ...shuffle(P.bad).slice(0, 3)]);
        t.innerHTML = `<p class="q" style="font-size:18px">Tippe <b>3 Adjektive</b> an, die zum Bild passen.</p><div class="chips">${opts.map(o => `<button class="chip" data-w="${o}">${o}</button>`).join('')}</div><button class="btn wide" id="chk" disabled>Prüfen</button><div id="fb"></div>`;
        const picked = new Set();
        $$('[data-w]').forEach(c => c.onclick = () => { const w = c.dataset.w; if (picked.has(w)) picked.delete(w); else if (picked.size < 3) picked.add(w); $$('[data-w]').forEach(x => x.classList.toggle('on', picked.has(x.dataset.w))); $('#chk').disabled = picked.size !== 3; });
        $('#chk').onclick = () => {
          const ok = [...picked].every(w => P.good.includes(w)); grade('adj:' + id, ok ? 'ok' : 'bad', { cap: 2 });
          $$('[data-w]').forEach(x => { x.disabled = true; x.classList.remove('on'); x.style.borderColor = P.good.includes(x.dataset.w) ? 'var(--ok)' : 'var(--bad)'; if (picked.has(x.dataset.w)) x.style.fontWeight = '900'; });
          $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}">${ok ? 'Richtig!' : 'Nicht ganz – grün umrandet sind die passenden.'}<small>Für volle Punkte: probier „Selbst eintippen“.</small></div><div class="btns"><button class="btn alt" id="again">Nochmal</button><button class="btn pink" data-go="story" data-arg="${id}">Geschichte dazu schreiben</button></div>`;
          $('#again').onclick = draw; bindGo();
        };
      }
    };
    draw();
  },

  // ----- Geschichte schreiben -----
  storylist() {
    header('Geschichte schreiben');
    main.innerHTML = `<div class="card" style="margin-top:14px"><p style="margin:0">In der Klausur bekommst du ein Bild und schreibst eine <b>kurze, ausgedachte Geschichte</b> dazu. Such dir ein Bild aus! Deine Texte werden gespeichert.</p></div>
      <div class="picgrid">${PICTURES.map(p => `<button data-go="story" data-arg="${p.id}">${p.svg}<span>${esc(p.title)} ${mastery('story:' + p.id) >= 1 ? '✓' : st.stories[p.id]?.text ? '…' : ''}</span></button>`).join('')}</div>`;
    bindGo();
  },
  story(id) {
    const P = PICTURES.find(p => p.id === id); header('Geschichte schreiben');
    const S = st.stories[id] || (st.stories[id] = { title: '', text: '' });
    const conns = ['First,', 'Then', 'After that,', 'Suddenly', 'When', 'because', 'but', 'A few minutes later,', 'Finally,', 'In the end,'];
    main.innerHTML = `<div class="pic" style="margin-top:14px">${P.svg}</div>
      <div class="card"><h3>Ideen-Fragen</h3><ul style="margin:0;padding-left:18px">${P.prompts.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
      <div class="card">
        <input type="text" id="tt" placeholder="Überschrift" value="${esc(S.title)}" autocapitalize="sentences" style="font-weight:800;margin-bottom:8px">
        <textarea id="tx" placeholder="Last summer …" autocapitalize="sentences">${esc(S.text)}</textarea>
        <div class="wc"><span id="wc"></span><span>Ziel: 60–120 Wörter</span></div>
        <p class="hint" style="margin:10px 0 4px">Antippen zum Einfügen:</p>
        <div>${conns.map(c => `<button class="phbtn" data-ins="${c}">${c}</button>`).join('')}</div>
        <ul class="check" id="ck"></ul>
        <div class="btns"><button class="btn wide" id="done">Fertig – Text prüfen</button></div>
        <div id="fb"></div>
      </div>`;
    const tx = $('#tx'), tt = $('#tt');
    const upd = () => { S.title = tt.value; S.text = tx.value; save(); const c = storyCheck(S); $('#wc').textContent = `${c.words} Wörter`; $('#ck').innerHTML = c.list.map(([ok, t]) => `<li class="${ok ? 'done' : ''}">${t}</li>`).join(''); return c; };
    tx.oninput = tt.oninput = upd; upd();
    $$('[data-ins]').forEach(b => b.onclick = () => { const s = tx.selectionStart ?? tx.value.length, v = tx.value; const pre = v.slice(0, s), ins = (pre && !/\s$/.test(pre) ? ' ' : '') + b.dataset.ins + ' '; tx.value = pre + ins + v.slice(s); tx.focus(); tx.selectionStart = tx.selectionEnd = s + ins.length; upd(); });
    $('#done').onclick = () => {
      const c = upd(); const n = c.list.slice(0, 5).filter(x => x[0]).length; const ok = n >= 4;
      if (ok) grade('story:' + id, 'ok', { set: 3 }); else if (c.words > 10) grade('story:' + id, 'typo');
      $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'mid'}">${ok ? 'Sehr gut! Deine Geschichte erfüllt die Checkliste.' : `${n} von 5 Punkten erfüllt – schau dir die offenen Punkte oben an.`}<small>Lass deinen Text am besten noch von jemandem gegenlesen. Rechtschreibung kann die App nicht ganz prüfen.</small></div><div class="btns"><button class="btn alt" id="model">Muster-Geschichte zeigen</button></div><div id="md"></div>`;
      $('#model').onclick = () => $('#md').innerHTML = `<p class="textbox" style="margin-top:12px">${esc(P.model)}</p>`;
    };
  },

  // ----- Hilfen -----
  help() {
    header('Formulierungshilfen', false);
    const groups = [...CHECKLIST, { k: 'extra', area: 'Extra', text: 'Meinung sagen & Kompromiss finden (Unit 1)' }];
    main.innerHTML = groups.map(g => `<div class="card ph" style="margin-top:14px"><span class="tag">${g.area}</span><h3 style="font-size:17px">${esc(g.text)}</h3>${g.sb ? `<p class="hint" style="margin:0">${esc(g.sb)}</p>` : ''}
      ${PHRASES.filter(p => p.k === g.k).map(p => `<details><summary>${esc(p.title)}</summary><ul>${p.items.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul></details>`).join('')}</div>`).join('');
  },

  // ----- Fortschritt -----
  stats() {
    header('Mein Stand', false);
    const lv = level(), r = readiness();
    const vids = areaIds('vocab'), known = vids.filter(id => mastery(id) >= 1).length;
    main.innerHTML = `<div class="card" style="margin-top:14px"><h3>Spielstand</h3>
      <div class="row"><span class="lbl">Level ${lv.n}</span>${bar(lv.into / 200, '#e0307a')}<span class="pc">${lv.into}/200</span></div>
      <p style="margin:4px 0"><b>${lv.name}</b> · ${st.xp} XP · ${st.days.length} Lerntage · Serie: ${streak()}</p>
      <p class="hint">Richtige Antwort +10 XP · Tippfehler +5 · Versuch +2</p></div>
      <div class="card"><h3>Checkliste der Klausur</h3>
      ${CHECKLIST.map(c => `<div style="margin:12px 0"><span class="tag">${c.area}</span><p style="margin:2px 0 6px">${esc(c.text)}</p>${bar(areaPct(c.k))}<p class="hint" style="margin:4px 0">${pct(areaPct(c.k))} % · ${esc(c.sb)}</p></div>`).join('')}
      <div style="margin:12px 0"><span class="tag">Extra</span><p style="margin:2px 0 6px">Zeitformen, Konjugation, unregelmäßige Verben</p>${bar(areaPct('verbs'))}<p class="hint" style="margin:4px 0">${pct(areaPct('verbs'))} %</p></div>
      <p><b>Gesamt: ${pct(r)} % bereit</b> · ${known} von ${vids.length} Klausur-Vokabeln sicher</p></div>
      <div class="card"><h3>Einstellungen</h3>
        <label class="hint" for="ex">Datum der Klausur</label><input type="date" id="ex" value="${esc(st.set.exam)}" style="width:100%;font-size:17px;padding:10px;border-radius:12px;border:2px solid var(--line);background:var(--card);margin:4px 0 12px">
        <div class="btns"><button class="btn alt" id="tut">Tutorial ansehen</button><button class="btn alt" id="home">Auf den Home-Bildschirm</button><button class="btn alt" id="reset" style="color:var(--bad)">Fortschritt löschen</button></div></div>`;
    $('#ex').onchange = e => { st.set.exam = e.target.value; save(); };
    $('#tut').onclick = () => tutorial(0);
    $('#home').onclick = () => tutorial(TUT.length - 2);
    $('#reset').onclick = () => dialog('Fortschritt löschen?', 'Alle Punkte, XP und Geschichten werden gelöscht. Das kann man nicht rückgängig machen.', 'Ja, löschen', () => { const tut = st.set.tut; st = JSON.parse(JSON.stringify(DEF)); st.set.tut = tut; save(); render(); toast('Gelöscht'); });
  }
};

// ---------------- Geschichte prüfen ----------------
const PAST = new Set(VERBS.flatMap(v => v[1].split('/')).concat(['was', 'were', 'had', 'did', 'could', 'said', 'went']));
const PP = new Set(VERBS.map(v => v[2]));
const CONN = ['first', 'then', 'after that', 'suddenly', 'when', 'because', 'but', 'later', 'finally', 'in the end', 'so', 'while', 'before', 'after', 'at last', 'next', 'one day', 'meanwhile', 'although'];
function storyCheck(S) {
  const t = S.text.toLowerCase().replace(/[’]/g, "'");
  const words = (t.match(/[a-z']+/g) || []);
  const past = new Set(words.filter(w => PAST.has(w) || (w.length > 4 && /ed$/.test(w) && !['need', 'feed', 'speed', 'bored', 'tired', 'scared', 'excited', 'surprised', 'interested', 'worried'].includes(w))));
  const adj = new Set(words.filter(w => ADJECTIVES.includes(w)));
  const conn = CONN.filter(c => new RegExp(`\\b${c}\\b`).test(t));
  const passive = /\b(is|are|was|were|has been|have been)\s+(\w+ed|\w+)\b/g;
  let pas = false; for (const m of t.matchAll(passive)) { const w = m[2]; if (PP.has(w) || /ed$/.test(w)) { pas = true; break; } }
  return {
    words: words.length, list: [
      [S.title.trim().length > 1, 'Überschrift'],
      [words.length >= 60, `Mindestens 60 Wörter (${words.length})`],
      [past.size >= 4, `Simple Past benutzt (${past.size} Verben, Ziel 4+)`],
      [adj.size >= 3, `Mindestens 3 Adjektive (${adj.size}${adj.size ? ': ' + [...adj].slice(0, 5).join(', ') : ''})`],
      [conn.length >= 3, `Mindestens 3 Verbindungswörter (${conn.length}${conn.length ? ': ' + conn.slice(0, 5).join(', ') : ''})`],
      [pas, 'Bonus: ein Passivsatz (z. B. „was found by …“)']
    ]
  };
}

// ---------------- Runden (Sessions) ----------------
function pickItems(list, n) {
  const now = Date.now();
  return list.map(i => { const r = rec(i.id); return [i, r.b * 10 + (r.n ? Math.min((now - r.t) / 6e5, 1) * -3 : -2) + Math.random() * 4]; })
    .sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]).sort(() => Math.random() - .5);
}
let S = null;
function startSession(title, items, noPush) {
  if (!items.length) { toast('Keine Aufgaben gefunden'); return; }
  S = { title, q: items.slice(), i: 0, ok: 0, done: 0, retried: new Set(), xp0: st.xp, r0: readiness() };
  if (noPush) { curArg = null; render(); } else go('session');
}
VIEWS.session = () => {
  if (!S) return go('home', null, false);
  header(S.title);
  if (S.i >= S.q.length) return sessionEnd();
  const it = S.q[S.i];
  main.innerHTML = `<div class="prog"><span class="hint">${S.i + 1}/${S.q.length}</span>${bar(S.i / S.q.length, '#e0307a')}<span class="hint">${st.xp - S.xp0} XP</span></div><div class="card" id="qc"></div>`;
  renderQ(it, $('#qc'));
};
function typeInput(ph = 'Antwort eintippen') { return `<input type="text" id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${ph}"><button class="btn wide" id="ok" style="margin-top:12px">Prüfen</button>`; }
function gapSentence(s) { return esc(s).replace('___', '<span style="border-bottom:3px solid var(--blue);display:inline-block;min-width:60px">&nbsp;</span>'); }

function renderQ(it, box) {
  const r = rec(it.id);
  const finish = (res, solution, extra = '', opts = {}) => {
    grade(it.id, res, opts);
    if (res === 'ok') S.ok++;
    S.done++;
    if (res !== 'ok' && !S.retried.has(it.id)) { S.retried.add(it.id); S.q.push(it); }
    const msg = res === 'ok' ? ['ok', ['Richtig!', 'Super!', 'Stark!', 'Genau!', 'Perfekt!'][Math.random() * 5 | 0]] : res === 'typo' ? ['mid', 'Fast! Kleiner Tippfehler.'] : ['bad', 'Leider falsch.'];
    box.insertAdjacentHTML('beforeend', `<div class="fb ${msg[0]} pop">${msg[1]}${res !== 'ok' && solution ? `<small>Richtig ist: <b>${esc(solution)}</b></small>` : ''}${extra ? `<small>${extra}</small>` : ''}</div>
      ${res === 'bad' && opts.typed ? '<button class="btn alt wide" id="ovr" style="margin-top:8px">Meine Antwort war auch richtig</button>' : ''}
      <button class="btn wide" id="next" style="margin-top:10px">Weiter</button>`);
    $$('input,.opt', box).forEach(x => x.disabled = true); $('#ok', box)?.remove();
    const nx = $('#next'); nx.focus();
    nx.onclick = () => { S.i++; render(); };
    $('#ovr') && ($('#ovr').onclick = () => { grade(it.id, 'ok'); grade(it.id, 'ok'); S.ok++; S.q.pop(); S.retried.delete(it.id); toast('Okay, zählt als richtig'); $('#ovr').remove(); });
  };
  const mc = (q, opts, right, tag, solution, cap) => {
    const order = shuffle(opts.map((o, i) => [o, i]));
    box.innerHTML = `${tag ? `<span class="tag">${esc(tag)}</span>` : ''}<p class="q">${q}</p><div class="opts">${order.map(([o, i]) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
    $$('.opt', box).forEach(b => b.onclick = () => {
      const ok = +b.dataset.i === right;
      $$('.opt', box).forEach(x => { if (+x.dataset.i === right) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      finish(ok ? 'ok' : 'bad', solution ?? opts[right], '', { cap });
    });
  };
  const typed = (q, tag, answers, vocab, extraFn) => {
    box.innerHTML = `${tag ? `<span class="tag">${esc(tag)}</span>` : ''}<p class="q">${q}</p>${typeInput()}`;
    const inp = $('#ans', box); setTimeout(() => inp.focus(), 50);
    const check = () => { if (!inp.value.trim()) return; const res = match(inp.value, answers, vocab); inp.style.borderColor = res === 'ok' ? 'var(--ok)' : res === 'typo' ? 'var(--warn)' : 'var(--bad)'; finish(res, answers[0], extraFn ? extraFn(res) : '', { typed: true }); };
    $('#ok', box).onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
  };

  if (it.kind === 'vocab') {
    const pool = Object.values(ITEMS).filter(x => x.kind === 'vocab' && x.id !== it.id && (x.set === it.set || st.set.vsets.includes(x.set)));
    if (r.b < 2) {
      const dir = Math.random() < .5;
      const others = shuffle(pool).filter(x => (dir ? x.de : x.en) !== (dir ? it.de : it.en)).slice(0, 3);
      const opts = [dir ? it.de : it.en, ...others.map(x => dir ? x.de : x.en)];
      mc(dir ? `Was heißt <b>${esc(it.en)}</b>?` : `Was heißt <b>${esc(it.de)}</b> auf Englisch?`, opts, 0, 'Vokabel · Auswahl', null, 2);
    } else {
      typed(`Was heißt <b>${esc(it.de)}</b> auf Englisch?<br><span class="hint" style="font-weight:600">${it.ex.includes('___') ? 'Tipp: ' + esc(it.ex) : ''}</span>`, 'Vokabel · Eintippen', vocabAnswers(it), true, res => res === 'typo' ? 'Achte auf die genaue Schreibung – in der Klausur zählt jeder Buchstabe!' : '');
    }
  } else if (it.kind === 'pfill') {
    typed(gapSentence(it.s), it.tense, it.a, false);
  } else if (it.kind === 'pmc') {
    mc(esc(it.s).replace('___', '_____'), it.o, it.a, it.tense);
  } else if (it.kind === 'ptr') {
    box.innerHTML = `<span class="tag">Aktiv → Passiv · ${esc(it.tense)}</span><p class="q">${esc(it.s)}</p><p class="hint">Schreib den Satz im Passiv – <b>${it.agent ? 'mit' : 'ohne'} by-agent</b>.</p>${typeInput('Passivsatz eintippen')}`;
    const inp = $('#ans', box); setTimeout(() => inp.focus(), 50);
    const check = () => { if (!inp.value.trim()) return; const res = match(inp.value, it.a, false); finish(res, it.a[0], res !== 'ok' ? `Tipp: Objekt nach vorne · ${it.tense === 'Simple Present' ? 'am/is/are' : it.tense === 'Simple Past' ? 'was/were' : 'has/have been'} + Past Participle${it.agent ? ' · by + Täter' : ''}.` : '', { typed: true }); };
    $('#ok', box).onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
  } else if (it.kind === 'verb') {
    box.innerHTML = `<span class="tag">Unregelmäßiges Verb</span><p class="q"><b>${esc(it.inf)}</b> <span class="hint">(${esc(it.de)})</span></p>
      <div class="verbrow"><div><label for="a1">Simple Past</label><input type="text" id="a1" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></div><div><label for="a2">Past Participle</label><input type="text" id="a2" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"></div></div>
      <button class="btn wide" id="ok" style="margin-top:12px">Prüfen</button>`;
    const a1 = $('#a1', box), a2 = $('#a2', box); setTimeout(() => a1.focus(), 50);
    const check = () => {
      const r1 = match(a1.value, it.past.split('/').concat(it.past === 'was/were' ? ['was/were', 'was were'] : []), false), r2 = match(a2.value, it.pp.split('/'), false);
      a1.style.borderColor = r1 === 'ok' ? 'var(--ok)' : 'var(--bad)'; a2.style.borderColor = r2 === 'ok' ? 'var(--ok)' : 'var(--bad)';
      const res = r1 === 'ok' && r2 === 'ok' ? 'ok' : (r1 !== 'bad' && r2 !== 'bad') ? 'typo' : 'bad';
      finish(res, `${it.inf} – ${it.past} – ${it.pp}`, res === 'ok' ? `${it.inf} – ${it.past} – ${it.pp}` : '', { typed: true });
    };
    $('#ok', box).onclick = check; a1.onkeydown = e => { if (e.key === 'Enter') a2.focus(); }; a2.onkeydown = e => { if (e.key === 'Enter') check(); };
  }
}
function sessionEnd() {
  const r1 = readiness(), gained = st.xp - S.xp0, pc = S.done ? S.ok / S.done : 0;
  if (pc === 1 && S.done >= 5) { st.xp += 20; save(); }
  main.innerHTML = `<div class="card pop" style="margin-top:14px;text-align:center">
    <h2>Runde geschafft!</h2>
    <div class="big">${S.ok}/${S.done}</div><p class="hint">Antworten richtig</p>
    <p><b>+${st.xp - S.xp0} XP</b>${pc === 1 && S.done >= 5 ? ' (inkl. +20 Perfekt-Bonus!)' : ''}</p>
    <p>Klausur-Bereitschaft: <b>${pct(S.r0)} % → ${pct(r1)} %</b></p>
    <div class="btns" style="justify-content:center"><button class="btn" id="again">Noch eine Runde</button><button class="btn alt" id="home">Zur Übersicht</button></div></div>`;
  const prev = stack[stack.length - 1];
  $('#again').onclick = () => { const t = S.title; S = null; if (t === 'Klausur-Mix') VIEWS.mix(); else back(); };
  $('#home').onclick = () => { S = null; setTab('home'); };
  void gained; void prev;
}

// ---------------- Dialoge & Tutorial ----------------
function dialog(title, text, okText, onOk) {
  const ov = document.createElement('div'); ov.className = 'ov';
  ov.innerHTML = `<div class="box pop"><h2>${esc(title)}</h2><p>${esc(text)}</p><div class="btns"><button class="btn alt" id="dno">Abbrechen</button><button class="btn pink" id="dok">${esc(okText)}</button></div></div>`;
  document.body.append(ov); $('#dno', ov).onclick = () => ov.remove(); $('#dok', ov).onclick = () => { ov.remove(); onOk(); };
}
const TUT = [
  ['Hi Lukas!', 'Diese App bereitet dich auf deine <b>Englisch-Klausur</b> vor: Unit 2 – <i>Let’s go to Scotland!</i> Alles, was auf deiner Checkliste steht, kannst du hier üben.', 'Hi!'],
  ['Wie bereit bist du?', 'Der große Kreis auf der Startseite zeigt in <b>Prozent</b>, wie gut du vorbereitet bist. Jede Aufgabe zählt voll, wenn du sie <b>3× richtig</b> hattest. Vokabeln und Passiv zählen am meisten (je 30 %), Hören und Schreiben je 15 %, Zeiten & Verben 10 %.', '%'],
  ['So läuft eine Runde', 'Eine Runde hat ca. 10 Aufgaben. Neue Vokabeln kommen erst als <b>Multiple Choice</b>, danach musst du sie <b>selbst eintippen</b>. Fehler kommen am Ende der Runde noch einmal. Was du schon gut kannst, kommt seltener dran.', '10'],
  ['Alle Bereiche', '<b>Vokabeln</b> · <b>Passiv</b> (Lücken, Multiple Choice, Aktiv → Passiv) · <b>Zeiten & Verben</b> (see – saw – seen) · <b>Hörverstehen</b> · <b>Bilder & Adjektive</b> · <b>Geschichte schreiben</b> · <b>Klausur-Mix</b>.', '★'],
  ['Hörverstehen', 'Das iPhone liest dir die Texte auf Englisch vor. Mach den <b>Ton laut</b> und schalte den <b>Stumm-Schalter aus</b>. Du kannst die Geschwindigkeit ändern und so oft hören, wie du willst.', '♪'],
  ['Schreiben & Hilfen', 'Bei <b>Geschichte schreiben</b> prüft die App, ob du Simple Past, Adjektive und Verbindungswörter benutzt. Unter <b>Hilfen</b> findest du Formulierungen, sortiert nach den Punkten deiner Checkliste.', '✎'],
  ['Spielstand', 'Für jede richtige Antwort gibt es <b>XP</b>. Damit steigst du im Level auf – vom <i>Tourist</i> bis zur <i>Scotland Legend</i>. Lern jeden Tag ein bisschen, dann wächst deine Serie.', 'XP'],
  ['Auf den Home-Bildschirm', 'Öffne diese Seite in <b>Safari</b>, tippe unten auf <b>Teilen</b> (Quadrat mit Pfeil) und dann auf <b>„Zum Home-Bildschirm“</b>. Dann startet die App wie eine richtige App – auch ohne Internet.', '⇧'],
  ['Los geht’s!', 'Tipp: Drück auf der Startseite auf <b>„Empfohlen“</b> – dann übst du immer das, was du am meisten brauchst. Das Tutorial findest du jederzeit oben rechts beim <b>?</b>. Viel Erfolg!', 'Go']
];
function tutorial(i) {
  $('.ov')?.remove();
  const [t, x, art] = TUT[i];
  const ov = document.createElement('div'); ov.className = 'ov';
  ov.innerHTML = `<div class="box pop"><div style="width:84px;height:84px;border-radius:24px;background:var(--blue);color:#fff;display:grid;place-items:center;margin:0 auto 12px;font:700 30px Fredoka,sans-serif">${art}</div><h2 style="text-align:center">${t}</h2><p>${x}</p><div class="dots">${TUT.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div><div class="btns" style="justify-content:space-between"><button class="btn alt" id="tskip">${i ? 'Zurück' : 'Überspringen'}</button><button class="btn" id="tnext">${i === TUT.length - 1 ? 'Starten' : 'Weiter'}</button></div></div>`;
  document.body.append(ov);
  const close = () => { ov.remove(); st.set.tut = true; save(); render(); };
  $('#tskip', ov).onclick = () => i ? tutorial(i - 1) : close();
  $('#tnext', ov).onclick = () => i === TUT.length - 1 ? close() : tutorial(i + 1);
}

// ---------------- Start ----------------
render();
if (!st.set.tut) tutorial(0);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
}
