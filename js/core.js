// Shared helpers: escaping, storage, scoring, audio, AI.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const parseDay = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const plural = (n, a, b, c) => { const m = n % 100, k = n % 10; return m > 10 && m < 20 ? c : k === 1 ? a : k > 1 && k < 5 ? b : c; };
const words = t => (String(t || '').match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || []).length;
const SK = { L: 'Listening', R: 'Reading', W: 'Writing', S: 'Speaking' };
const CAT = '<svg viewBox="0 0 124 130" aria-hidden="true"><path d="M86 114C124 116 120 74 102 62" fill="none" stroke="var(--cat)" stroke-width="11" stroke-linecap="round"/><path d="M32 124C26 82 42 58 60 58s34 24 28 66z" fill="var(--cat)"/><path d="M33 34 31 5l24 15zM87 34 89 5 65 20z" fill="var(--cat)"/><path d="m37 25-1-12 11 8zM83 25l1-12-11 8z" fill="#ff86ac"/><ellipse cx="60" cy="42" rx="30" ry="25" fill="var(--cat)"/><path d="M38 63q22 14 44 0l-2 9q-20 11-40 0z" fill="#ff3d6e"/><circle cx="60" cy="75" r="6" fill="#ffd53d"/><ellipse cx="48" cy="40" rx="8" ry="9" fill="var(--eye)"/><ellipse cx="72" cy="40" rx="8" ry="9" fill="var(--eye)"/><ellipse cx="49" cy="41" rx="3" ry="7" fill="#1c1233"/><ellipse cx="73" cy="41" rx="3" ry="7" fill="#1c1233"/><path d="M56 52h8l-4 5z" fill="#ff86ac"/><path d="M20 48l16 3M20 57l16-1M100 48l-16 3M100 57l-16-1" stroke="var(--cat)" stroke-width="2"/></svg>';
const HEAD = '<svg viewBox="26 0 68 72" aria-hidden="true"><path d="M33 34 31 5l24 15zM87 34 89 5 65 20z" fill="#1c1233"/><ellipse cx="60" cy="42" rx="30" ry="25" fill="#1c1233"/><ellipse cx="48" cy="40" rx="8" ry="9" fill="#ffd53d"/><ellipse cx="72" cy="40" rx="8" ry="9" fill="#ffd53d"/><ellipse cx="49" cy="41" rx="3" ry="7" fill="#1c1233"/><ellipse cx="73" cy="41" rx="3" ry="7" fill="#1c1233"/><path d="M56 52h8l-4 5z" fill="#ff86ac"/></svg>';

/* ---------- storage: browser copy + private per-user db ---------- */
const LS = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } }, del(k) { try { localStorage.removeItem(k); } catch { } } };
const S = Object.assign({ ts: 0, reset: 0, target: 7, exam: '', hist: [], srs: {}, best: 0, miss: [], days: {} }, LS.get('nl-state') || {});
let cloud = null, cloudT = {};
const mainDoc = () => { const { hist, ...m } = S; return JSON.parse(JSON.stringify(m)); };
function push(id, val) {
  if (!cloud) return;
  clearTimeout(cloudT[id]);
  cloudT[id] = setTimeout(() => cloud.db.doc(cloud.base + '/' + id).set(val()).catch(() => { }), 900);
}
function save(rec) {
  S.ts = Date.now(); S.days[today()] = 1; LS.set('nl-state', S);
  push('main', mainDoc); if (rec) push('h-' + rec.id, () => JSON.parse(JSON.stringify(rec)));
}
function mergeRemote(docs) {
  const main = docs.find(d => d.id === 'main')?.d;
  if (main) {
    if (main.ts > S.ts) { S.target = main.target; S.exam = main.exam; S.miss = main.miss || []; }
    S.reset = Math.max(S.reset, main.reset || 0); S.best = Math.max(S.best, main.best || 0);
    for (const [w, v] of Object.entries(main.srs || {})) if (!S.srs[w] || v[2] > S.srs[w][2]) S.srs[w] = v;
    Object.assign(S.days, main.days || {});
  }
  const seen = new Set(S.hist.map(h => h.id));
  for (const x of docs) if (x.id.startsWith('h-') && !seen.has(x.d.id)) S.hist.push(x.d);
  S.hist = S.hist.filter(h => h.ts > S.reset).sort((a, b) => b.ts - a.ts);
  LS.set('nl-state', S);
  if (S.ts) push('main', mainDoc);
  const have = new Set(docs.map(x => x.id));
  for (const h of S.hist) if (!have.has('h-' + h.id)) push('h-' + h.id, () => JSON.parse(JSON.stringify(h)));
}
let AI = null, TTS = null, MIC = null;
// Outside claude.ai: the AI answers through /api/ai, the voice and the microphone are the browser's own.
async function connectWeb(onChange) {
  MIC = webMic(); if (MIC) { micSetup(); onChange(); }
  try {
    const r = await fetch('/api/ai'); if (!r.ok || !(await r.json()).ai) return;
    AI = async (kind, data) => {
      const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, data }) });
      const j = await r.json().catch(() => ({})); if (!r.ok) throw { code: r.status === 429 ? 'rate_limited' : j.code }; return j;
    };
    onChange();
  } catch { }
}
function webMic() {
  const C = window.SpeechRecognition || window.webkitSpeechRecognition; if (!C) return null;
  const r = new C(), on = {}; let want = false; r.lang = 'en-GB'; r.continuous = r.interimResults = true;
  r.onresult = ev => { let part = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { const x = ev.results[i], text = x[0].transcript.trim(); if (x.isFinal) on.final({ text }); else part += ' ' + text; } on.partial({ text: part.trim() }); };
  r.onerror = x => { if (x.error !== 'no-speech' && x.error !== 'aborted') { want = false; on.partial({ text: 'Микрофон недоступен. Можно написать ответ текстом.' }); } };
  r.onend = () => { if (want) try { return r.start(); } catch { want = false; } on.state({ state: 'idle' }); }; // browsers stop after a pause: keep listening
  return { onFinal: f => { on.final = f; }, onPartial: f => { on.partial = f; }, onState: f => { on.state = f; }, start: async () => { r.start(); want = true; on.state({ state: 'listening' }); }, stop: () => { want = false; r.stop(); } };
}
async function connect(onChange) {
  const use = window.claude?.use; if (!use) return connectWeb(onChange);
  use.call(window.claude, 'sample').then(x => { if (x) { AI = (kind, data) => x(PROMPTS[kind](data), { modelTier: 'default' }); onChange(); } }).catch(() => { });
  use.call(window.claude, 'tts').then(x => { TTS = x; x?.onLine?.(({ id }) => { P.i = +id || 0; P.cb?.(P.i); }); }).catch(() => { });
  use.call(window.claude, 'dictation').then(x => { MIC = x; if (x) { micSetup(); onChange(); } }).catch(() => { });
  try {
    const [db, user] = await Promise.all([use.call(window.claude, 'db'), use.call(window.claude, 'user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const base = 'data/users/' + id, snap = await db.collection(base).get();
    if (snap.metadata?.fromCache) return;
    cloud = { db, base };
    mergeRemote(snap.docs.map(d => ({ id: d.id, d: JSON.parse(JSON.stringify(d.data())) }))); onChange();
  } catch { }
}

/* ---------- dialog ---------- */
function ask(t, p, yes = 'Да', no = 'Отмена') {
  const d = $('#dlg'); $('#dlgt').textContent = t; $('#dlgp').textContent = p; $('#dlgy').textContent = yes; $('#dlgn').textContent = no;
  return new Promise(r => { let v = false; $('#dlgy').onclick = () => { v = true; d.close(); }; $('#dlgn').onclick = () => d.close(); d.onclose = () => r(v); d.showModal(); });
}

/* ---------- scoring ---------- */
// ielts.org anchors: Listening 16/23/30/35 and Academic Reading 15/23/30/35 for bands 5/6/7/8; the steps between are approximate.
const CUT = { L: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [1, 1]], R: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [1, 1]] };
const toBand = (sk, raw) => (CUT[sk].find(c => raw >= c[0]) || [0, 0])[1];
const half = x => Math.round(x * 2) / 2;
const overall = b => half((b.L + b.R + b.W + b.S) / 4);
const fb = b => b == null ? '–' : Number(b).toFixed(1);
const norm = s => String(s ?? '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[£$€%]/g, '').replace(/[-–]/g, ' ').replace(/(\d)\s*[ap]\.?m\.?$/, '$1').replace(/\.$/, '').replace(/\s+/g, ' ').trim();
function flat(part) {
  const out = [];
  for (const g of part.groups) {
    if (g.t === 'gap') { let head = ''; for (const l of g.lines) { if (l[0] === '#') { head = l.slice(2); continue; } for (const m of l.matchAll(/\[\[(\d+)\]\]/g)) out.push({ n: +m[1], g, type: g.type, text: l.replace(/\[\[(\d+)\]\]/g, (_, k) => +k === +m[1] ? '_____' : '(' + k + ')') }); } }
    else if (g.t === 'multi') g.n.forEach(n => out.push({ n, g, type: g.type, text: g.stem }));
    else g.qs.forEach(q => out.push({ n: q[0], g, type: g.type, text: q[1], opts: q[2] }));
  }
  return out;
}
function grade(part, a) {
  return flat(part).map(q => {
    const k = part.key[q.n]; let mine, ok, right = k[0];
    if (q.g.t === 'multi') { const sel = a[q.g.n[0]] || []; mine = sel.join(', '); ok = sel.includes(k[0]); right = k[0] + ' (' + q.g.opts['ABCDE'.indexOf(k[0])] + ')'; }
    else if (q.g.t === 'gap') { mine = a[q.n] || ''; ok = k[0].split('|').some(x => norm(x) === norm(mine)) && norm(mine) !== ''; right = k[0].split('|')[0]; }
    else {
      mine = a[q.n] || ''; ok = mine === k[0];
      if (q.g.t === 'mcq') right = k[0] + ' (' + q.opts['ABCD'.indexOf(k[0])] + ')';
      if (q.g.t === 'match' && !q.g.map) right = k[0] + ' (' + q.g.opts.find(o => o[0] === k[0])[1] + ')';
    }
    return { n: q.n, type: q.type, text: q.text, mine, ok, right, why: k[1] };
  });
}

/* ---------- audio ---------- */
const P = { run: 0, i: 0, cb: null };
function hush() { P.run++; P.cb = null; try { TTS?.stop(); } catch { } try { speechSynthesis.cancel(); } catch { } }
try { speechSynthesis.getVoices(); } catch { }
function pickVoice(v, k) {
  const all = speechSynthesis.getVoices().filter(x => /^en/i.test(x.lang)); if (!all.length) return null;
  const same = all.filter(x => x.lang.replace('_', '-') === v.a), male = /david|mark|george|ryan|guy|daniel|male\b|james|william|thomas/i, fem = /female|zira|hazel|susan|libby|sonia|aria|jenny|catherine|samantha/i;
  const want = l => l.find(x => (v.m ? male : fem).test(x.name) && !(v.m && /female/i.test(x.name)));
  return want(same) || want(all) || same[0] || all[k % all.length];
}
async function play(lines, voices, o = {}) {
  hush(); const my = P.run, live = () => my === P.run; let from = o.from || 0; P.i = from; P.cb = o.onLine;
  const who = Object.keys(voices);
  if (TTS) {
    try {
      await TTS.speak(lines.slice(from).map((l, k) => ({ text: l[1], voice: voices[l[0]]?.v, rate: o.rate || 1, language: 'en', id: String(from + k) })));
      if (live()) o.onEnd?.(); return;
    } catch (x) { if (!live()) return; if (/stop|cancel|hidden|time_limit/.test((x?.code || '') + (x?.reason || ''))) return o.onStop?.(P.i); from = P.i; }
  }
  if (!('speechSynthesis' in window)) return o.onFail?.();
  for (let i = from; i < lines.length; i++) {
    P.i = i; o.onLine?.(i); const v = voices[lines[i][0]] || { a: 'en-GB' };
    for (const s of lines[i][1].match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []) {
      const r = await new Promise(res => {
        const u = new SpeechSynthesisUtterance(s.trim()); u.lang = v.a; u.rate = (o.rate || 1) * .95; u.pitch = v.m ? .85 : 1.08;
        const vc = pickVoice(v, who.indexOf(lines[i][0])); if (vc) u.voice = vc;
        let on = false; const t0 = Date.now(), t = setTimeout(() => on || res('dead'), 6000);
        u.onstart = () => { on = true; }; u.onend = () => { clearTimeout(t); res(Date.now() - t0 < s.length * 12 ? 'dead' : 'ok'); }; // ended far too fast: nothing was heard
         u.onerror = () => { clearTimeout(t); res('dead'); };
        P.u = u; speechSynthesis.speak(u);
      });
      if (!live()) return; if (r === 'dead') return o.onFail?.();
    }
  }
  o.onEnd?.();
}
const say = (t, o) => play([['x', t]], { x: { v: 'buttery', a: 'en-GB' } }, o);

/* ---------- microphone to text ---------- */
let micTo = null, micOn = false, micQ = 0; // micQ: the question being answered, so late words never land in the next one
function micSetup() {
  MIC.onFinal(({ text }) => { if (R?.p !== micQ) return; const el = micTo && document.getElementById(micTo); if (el) { el.value = (el.value + ' ' + text).trim(); el.dispatchEvent(new Event('input', { bubbles: true })); } const p = $('#partial'); if (p) p.textContent = ''; });
  MIC.onPartial(({ text }) => { const p = $('#partial'); if (p) p.textContent = text; });
  MIC.onState(({ state }) => { micOn = state === 'listening'; const b = $('#mic'); if (b) b.textContent = micOn ? 'Остановить запись' : 'Говорить'; });
}

/* ---------- AI ---------- */
async function askAI(kind, data) {
  let r;
  try { r = await AI(kind, data); }
  catch (x) { throw new Error(x?.code === 'rate_limited' ? 'Слишком много запросов. Подожди немного и попробуй снова.' : x?.code === 'not_granted' ? 'Доступ к ИИ не разрешён, поэтому проверка недоступна.' : x?.code === 'bad_request' ? 'Ответ слишком длинный для проверки. Сократи его и попробуй снова.' : 'ИИ не ответил. Попробуй ещё раз.'); }
  const t = r.text, a = t.indexOf('{'), b = t.lastIndexOf('}');
  try { return JSON.parse(t.slice(a, b + 1)); } catch { throw new Error('ИИ прислал неполный ответ. Попробуй ещё раз.'); }
}
const clampBand = x => Math.min(9, Math.max(0, half(Number(x) || 0)));
const CRIT = { TR: 'Task Achievement / Response', CC: 'Coherence and Cohesion', LR: 'Lexical Resource', GRA: 'Grammatical Range and Accuracy', FC: 'Fluency and Coherence' };
function cleanAI(j, keys) {
  const c = {}; for (const k of keys) c[k] = { band: clampBand(j.criteria?.[k]?.band), why: String(j.criteria?.[k]?.why || '') };
  return { c, band: half(keys.reduce((s, k) => s + c[k].band, 0) / keys.length), fixes: (Array.isArray(j.fixes) ? j.fixes : []).slice(0, 6).map(f => ({ was: String(f.was || ''), now: String(f.now || ''), why: String(f.why || '') })), next: String(j.next || ''), better: String(j.better || '') };
}
async function markWriting(task, isT1, text) {
  const j = await askAI('writing', { one: isT1, prompt: task.prompt, chart: task.chart, text });
  return cleanAI(j, ['TR', 'CC', 'LR', 'GRA']);
}
async function markSpeaking(items, texts) {
  const j = await askAI('speaking', { items: items.map((q, i) => ({ part: q.part, q: q.q, a: texts[i] || '' })) });
  return cleanAI(j, ['FC', 'LR', 'GRA']);
}
async function makePart(sk, topic, level) {
  const j = await askAI('part', { sk, topic: topic.slice(0, 80), level });
  const str = x => String(x || ''), T = Array.isArray(j.text) ? j.text : [], key = {}; let n = 1;
  const body = T.map(p => typeof p === 'string' ? p : str(p?.say)).join(' ').toLowerCase();
  const tf = (j.tfng || []).filter(q => ['TRUE', 'FALSE', 'NOT GIVEN'].includes(q.a) && q.s).map(q => { key[n] = [q.a, str(q.why)]; return [n++, str(q.s)]; });
  const gp = (j.gaps || []).filter(q => /_{2,}/.test(str(q.line)) && q.a && body.includes(str(q.a).toLowerCase())).map(q => { key[n] = [str(q.a).replace(/\|/g, ''), str(q.why)]; return str(q.line).replace(/\[\[|\]\]/g, '').replace(/^#/, '').replace(/_{2,}/, '[[' + n++ + ']]'); });
  const mc = (j.mcq || []).filter(q => Array.isArray(q.o) && q.o.length === 3 && ['A', 'B', 'C'].includes(q.a)).map(q => { key[n] = [q.a, str(q.why)]; return [n++, str(q.q), q.o.map(str)]; });
  if (n < 6 || body.length < 400) throw new Error('Задание получилось неполным. Попробуй ещё раз.');
  const groups = [];
  if (tf.length) groups.push({ t: 'choice', type: 'True / False / Not Given', range: '', ins: 'Choose TRUE, FALSE or NOT GIVEN.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], qs: tf });
  if (gp.length) groups.push({ t: 'gap', type: 'Sentence completion', range: '', ins: 'Complete the sentences. Write ONE WORD ONLY from the ' + (sk === 'R' ? 'passage.' : 'recording.'), title: '', lines: gp });
  if (mc.length) groups.push({ t: 'mcq', type: 'Multiple choice', range: '', ins: 'Choose the correct letter, A, B or C.', qs: mc });
  const part = { id: 'ai' + Date.now(), skill: sk, title: str(j.title) || topic, topic: 'Создано ИИ', groups, key };
  if (sk === 'R') part.text = T.map(p => ['', str(p)]);
  else { part.script = T.map(p => [str(p?.who) === 'Mark' ? 'Mark' : 'Anna', str(p?.say).slice(0, 1900)]).filter(l => l[1]); part.voices = { Anna: { v: 'airy', a: 'en-GB' }, Mark: { v: 'rounded', a: 'en-AU', m: 1 } }; part.intro = 'You will hear a conversation between Anna and Mark.'; }
  return part;
}
