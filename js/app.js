// Views, exam engine, drills and routing.
const LEVEL = { 1: 'Non-user: только отдельные слова.', 2: 'Intermittent: понимать речь и текст очень трудно.', 3: 'Extremely limited: общий смысл в самых знакомых ситуациях.', 4: 'Limited: хватает для привычных ситуаций, часто не хватает слов.', 5: 'Modest: общий смысл понятен, но ошибок много.', 6: 'Competent: язык в целом рабочий, сложное даётся в знакомых темах.', 7: 'Good: уверенно работаешь со сложными текстами и аргументами, ошибки случайны.', 8: 'Very good: полное владение, редкие неточности.', 9: 'Expert: точно, свободно и с полным пониманием.' };
const HC = ['#ffd53d', '#ff9f45', '#ff86ac', '#79adff', '#45d6ac', '#ffd53d', '#ff9f45', '#79adff', '#45d6ac'], RC = ['#e2365f', '#2c62d6', '#12826a', '#e2365f', '#d9541e', '#2c62d6', '#12826a', '#e2365f', '#d9541e'];
const TIPS = {
  'True / False / Not Given': 'FALSE значит, что текст говорит обратное. NOT GIVEN значит, что текст об этом молчит. Проверяй слова all, only, first, never.',
  'Yes / No / Not Given': 'Здесь важно мнение автора, а не факты. Ищи оценочные слова: mistake, justified, less optimistic.',
  'Matching headings': 'Прочитай первое и последнее предложения абзаца и сформулируй мысль сам, а уже потом смотри на заголовки.',
  'Matching features': 'Обведи в тексте все имена и названия, потом ищи перефразирование рядом с ними.',
  'Summary completion': 'Определи часть речи для пропуска. Слово копируй из текста без изменений.', 'Note completion': 'Следи за лимитом слов и предугадывай тип ответа: число, имя, материал.', 'Sentence completion': 'Готовое предложение должно быть грамматически верным.', 'Form completion': 'Жди исправлений: первое число или дата часто оказываются ложными.',
  'Multiple choice': 'В неверных вариантах часто стоят слова прямо из текста. Верный обычно перефразирован.', 'Matching sentence endings': 'Сначала найди в тексте мысль, потом подбирай окончание. Грамматика тоже подсказывает.',
  'Map labelling': 'До начала записи найди вход и стороны света. Слушай предлоги: past, opposite, halfway along.', 'Choose two': 'Вычёркивай варианты, от которых говорящие отказались.', 'Matching': 'Варианты перефразированы. Подчеркни в каждом ключевую идею до начала записи.',
};
const testOf = n => TESTS.find(t => t.n === (+n || 1)) || TESTS[0];
const doneIn = (n, k) => S.hist.find(h => h.mock && (h.t || 1) === n && h.secs.includes(k));
// The first test whose section has not been taken yet; when all are done, the one taken longest ago.
const nextTest = k => (TESTS.find(t => !doneIn(t.n, k)) || TESTS.reduce((a, b) => doneIn(b.n, k).ts < doneIn(a.n, k).ts ? b : a)).n;
let R = LS.get('nl-run'), tick = null, marks = {}, drill = null, busy = false;
const app = $('#app');
$('#lg').innerHTML = CAT;
const saveRun = () => LS.set('nl-run', R);
const go = h => { if (location.hash === '#' + h) render(); else location.hash = h; };
const lastBand = k => S.hist.find(h => h.band?.[k] != null)?.band[k];
function typeStats() { const t = {}; for (const h of S.hist) for (const [k, v] of Object.entries(h.types || {})) { t[k] = t[k] || [0, 0]; t[k][0] += v[0]; t[k][1] += v[1]; } return Object.entries(t).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]); }
const bar = (n, v, max, txt, c, mark) => `<div class="bar"><span>${e(n)}</span><div class="tr"><i style="width:${v / max * 100}%;--f:${c || 'var(--c1)'}"></i>${mark ? `<u style="left:${mark / max * 100}%"></u>` : ''}</div><b>${e(txt)}</b></div>`;

/* ---------- home ---------- */
const V = {};
function plan() {
  const w = typeStats()[0], due = Object.values(VOCAB).flat().filter(x => { const s = S.srs[x[0]]; return !s || s[1] <= Date.now(); }).length, d = new Date().getDate();
  const out = [];
  if (!S.hist.some(h => h.raw)) out.push(['Пройди экспресс-тест', 'Одна часть Listening и один текст Reading, около 30 минут. После него появятся слабые места.', 'express', 'Начать']);
  else if (w) out.push([w[0], `Точность ${Math.round(w[1][0] / w[1][1] * 100)}%. ${TIPS[w[0]] || ''}`, 'to:practice', 'Тренировать']);
  out.push(d % 2 ? ['Одно эссе Task 2', W2[d % W2.length].prompt.split('\n')[0], 'write:' + W2[d % W2.length].id, 'Писать'] : ['Две минуты речи', SPK[d % SPK.length].p2[0], 'speak:' + SPK[d % SPK.length].id, 'Говорить']);
  out.push([`${Math.min(due, 12)} ${plural(Math.min(due, 12), 'слово', 'слова', 'слов')} на повторение`, 'Карточки возвращаются через 1, 3, 7 и 21 день.', 'to:words', 'Повторить']);
  return out;
}
const actAttr = a => { const [k, v] = a.split(':'); return `data-act="${k}"${v ? ` data-v="${e(v)}"` : ''}`; };
V.home = () => {
  const t = S.target, left = S.exam ? Math.ceil((parseDay(S.exam) - parseDay(today())) / 864e5) : null;
  return `<section class="hero"><svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="930" cy="150" r="92" fill="var(--orb)"/><g fill="var(--cloud)" transform="translate(60)"><path d="M640 210h190a30 30 0 0 0 0-60 46 46 0 0 0-84-22 38 38 0 0 0-66 28 28 28 0 0 0-40 54zM1010 280h150a24 24 0 0 0 0-48 38 38 0 0 0-70-16 30 30 0 0 0-52 20 24 24 0 0 0-28 44z"/></g><path d="M0 640V400l50-40 50 40v-50h70v60l60-50 60 50v-90h20v-30h20v30h20v80l70-50 70 50v-40h80v-60l50-50 50 50v90l70-60 70 60v-80h90v50l60-50 60 50v-60h60v90h100v240z" fill="var(--far)"/></svg>
  <div class="txt"><h1>Девять жизней, чтобы взять свой балл IELTS</h1><p>${TESTS.length} мок-тестов в формате экзамена, разбор каждого ответа и проверка эссе с ИИ. Кот поднимается по крышам вместе с тобой.</p>
  <div class="row"><a class="btn" href="#tests">Пройти мок-тест</a><button class="btn o" data-act="to" data-v="life">Играть в 9 жизней</button></div>
  <div class="goal"><span>Моя цель</span><button data-act="goal" data-v="-0.5" aria-label="Меньше">−</button><output>${fb(t)}</output><button data-act="goal" data-v="0.5" aria-label="Больше">+</button></div></div>
  <div class="roofs" style="--t:${Math.floor(t)}">${HC.map((c, i) => `<button style="--i:${i + 1};--c:${c};--r:${RC[i]}" class="${Math.floor(t) === i + 1 ? 'on' : ''}" data-act="goalset" data-v="${i + 1}" aria-label="Поставить цель Band ${i + 1}">${i + 1}</button>`).join('')}<div class="cat">${CAT}</div></div>
  <div class="lvl"><p>Band ${Math.floor(t)}. ${LEVEL[Math.floor(t)]}</p></div></section>
  <section class="band tint"><div class="in stk"><div class="row sp"><h2>${left > 0 ? `До экзамена ${left} ${plural(left, 'день', 'дня', 'дней')}` : left === 0 ? 'Экзамен сегодня. Удачи!' : 'План на сегодня'}</h2><label class="row" for="exam"><span>Дата экзамена</span><input type="date" id="exam" value="${e(S.exam)}" style="width:auto"></label></div>
  ${plan().map(p => `<div class="li"><div><h3>${e(p[0])}</h3><p>${e(p[1])}</p></div><button class="btn" ${actAttr(p[2])}>${p[3]}</button></div>`).join('')}</div></section>
  <section class="four on-c">${[['L', '40 вопросов', 'Четыре части с озвучкой: разговор, монолог, обсуждение, лекция.', 'sec:L'], ['R', '60 минут', 'Три академических текста, маркер для выделения и карта вопросов.', 'sec:R'], ['W', '2 задания', 'График и эссе. Счётчик слов, быстрая проверка и оценка ИИ по четырём критериям.', 'sec:W'], ['S', '3 части', 'Экзаменатор задаёт вопросы вслух, ты отвечаешь голосом или текстом.', 'sec:S']].map(x => `<div class="c${x[0]}"><h3>${SK[x[0]]}</h3><div class="big">${x[1]}</div><p>${x[2]}</p><button class="btn" ${actAttr(x[3])}>Начать ${SK[x[0]]}</button></div>`).join('')}</section>
  <section class="band"><div class="in stk"><h2>Чего обычно не хватает на сайтах с тестами</h2><div class="g3">
  <div class="card cY"><h3>Игра «9 жизней»</h3><p>Синонимы, предлоги и ловушки IELTS на время. Ошибся, и кот теряет жизнь.${S.best ? ` Рекорд: ${S.best}.` : ''}</p><button class="btn" data-act="to" data-v="life">Играть</button></div>
  <div class="card cS"><h3>Разбор ловушек</h3><p>У каждого вопроса есть цитата из текста и объяснение, почему неверный вариант казался верным.</p><button class="btn" data-act="to" data-v="tfng">Тренировать ловушки</button></div>
  <div class="card cL"><h3>Диктант под Listening</h3><p>Одна пропущенная буква на экзамене стоит балла. Слушай фразу, пиши и сразу смотри отличия.</p><button class="btn" data-act="to" data-v="dict">Открыть диктант</button></div></div></div></section>`;
};

/* ---------- tests ---------- */
V.tests = () => `<section class="band"><div class="in stk"><h1>Мок-тесты</h1>
  ${R ? `<div class="block cY on-c stk"><h2>Есть незаконченный тест</h2><p>${e(R.name)}. Время остановлено, ответы сохранены.</p><div class="row"><a class="btn" href="#run">Продолжить</a><button class="btn o" data-act="drop">Удалить</button></div></div>` : ''}
  <div class="block cR on-c stk"><div class="row sp"><h2>${TESTS.length} ${plural(TESTS.length, 'полный тест', 'полных теста', 'полных тестов')} Academic</h2><span class="big">2 ч 45 мин</span></div><p>В каждом Listening, Reading, Writing и Speaking с таймером. В конце получишь балл по каждой части и общий балл с официальным округлением.</p><div class="row"><button class="btn" data-act="full">Начать тест ${nextTest('R')}</button><button class="btn o" data-act="express">Экспресс на 30 минут</button></div></div>
  <h2>Выбери тест</h2><div class="tg">${TESTS.map((t, i) => { const dn = ['L', 'R', 'W', 'S'].filter(k => doneIn(t.n, k)); return `<a class="tc ${['cY', 'cL', 'cS', 'cR', 'cW'][i % 5]}" href="#test-${t.n}"><span class="big">${t.n}</span><b>${dn.length ? dn.map(k => { const h = doneIn(t.n, k); return SK[k] + ' ' + (h.band[k] != null ? fb(h.band[k]) : 'пройден'); }).join(', ') : 'Ещё не пройден'}</b><span lang="en">${t.R.map(p => e(p.title)).join(' · ')}</span></a>`; }).join('')}</div>
  <p class="sm">Записи Listening читает синтезатор речи, поэтому они немного короче и ровнее настоящих. Границы баллов приблизительные: на экзамене они слегка меняются от варианта к варианту.</p></div></section>`;

function testPage(n) {
  const t = testOf(n), i = TESTS.indexOf(t), near = (d, s) => TESTS[i + d] ? `<a class="btn o" href="#test-${TESTS[i + d].n}">${s}</a>` : '';
  return `<section class="band"><div class="in stk"><div class="row sp"><h1>Тест ${t.n}</h1><div class="row">${near(-1, 'Предыдущий')}${near(1, 'Следующий')}<a class="btn o" href="#tests">Все тесты</a></div></div>
  <div class="block cY on-c stk"><h2>Весь тест подряд</h2><p>Между частями можно передохнуть, ответы сохраняются.</p><div class="row"><button class="btn" data-act="full" data-v="${t.n}">Начать, 2 ч 45 мин</button><button class="btn o" data-act="express" data-v="${t.n}">Экспресс на 30 минут</button></div></div>
  <h2>Одна секция</h2><div class="g2">${[['L', '4 части, 40 вопросов, 32 минуты. Запись звучит один раз.'], ['R', '3 текста, 40 вопросов, 60 минут.'], ['W', 'Task 1 и Task 2, 60 минут.'], ['S', '3 части, до 14 минут.']].map(x => { const h = doneIn(t.n, x[0]); return `<div class="card c${x[0]} on-c"><h3>${SK[x[0]]}</h3><p>${x[1]}</p><div class="row"><button class="btn" data-act="sec" data-v="${x[0]}${t.n}">${h ? 'Пройти ещё раз' : 'Начать'}</button>${h ? `<a class="btn o" href="#result-${h.id}">Результат</a>` : ''}</div></div>`; }).join('')}</div>
  <h2>Отдельные части</h2><div>${['L', 'R'].map(k => t[k].map((p, j) => `<div class="li"><div><b lang="en">${e(p.title)}</b><div class="sm">${SK[k]} · ${e(p.topic)} · ${flat(p).length} вопросов</div></div><button class="btn o" data-act="part" data-v="${k}-${t.n}-${j}">Решать</button></div>`).join('')).join('')}</div></div></section>`;
}
function start(o) {
  const go2 = () => { const T = testOf(o.t); R = Object.assign({ id: Date.now().toString(36), ts: Date.now(), i: 0, p: 0, a: { L: {}, R: {} }, w: {}, s: {}, played: {}, wait: false, W: T.W, spk: T.S, left: null }, o); setTime(); saveRun(); marks = {}; go('run'); };
  if (R) ask('Начать новый тест?', `Незаконченный тест «${R.name}» будет удалён.`, 'Начать новый').then(y => y && go2()); else go2();
}
const sk = () => R.secs[R.i];
const parts = (r, k) => r.custom ? [r.custom] : r.only ? [testOf(r.t)[k][r.only[k]]] : testOf(r.t)[k];
function setTime() { const k = sk(), n = R.custom || R.only ? 1 : 0; R.left = 60 * (k === 'L' ? (n ? 8 : 32) : k === 'R' ? (n ? 20 : 60) : k === 'W' ? (R.W.length > 1 ? 60 : R.W[0][1] === '1' ? 20 : 40) : 14); }
const spkItems = id => { const s = SPK.find(x => x.id === id); return [...s.p1.map(q => ({ part: 1, q })), { part: 2, q: s.p2[0], cue: s.p2[1] }, ...s.p3.map(q => ({ part: 3, q }))]; };
const task = id => [...W1, ...W2].find(x => x.id === id);
const mmss = s => Math.floor(s / 60) + ':' + String(Math.max(0, s % 60)).padStart(2, '0');

function qBlock(g, a) {
  const v = n => a[n] || '', num = n => `<span class="n">${n}</span>`;
  let h = `<h3>${g.range ? `Questions ${g.range}` : e(g.type)}</h3><p class="ins">${e(g.ins)}</p>`;
  if (g.t === 'gap') h += `<div class="notes" lang="en">${g.title ? `<h3>${e(g.title)}</h3>` : ''}${g.lines.map(l => l[0] === '#' ? `<h4>${e(l.slice(2))}</h4>` : `<div>${e(l).replace(/\[\[(\d+)\]\]/g, (_, n) => `<span class="gn" style="margin:0">${n}</span><input type="text" id="q${n}" data-q="${n}" value="${e(v(n))}" aria-label="Ответ ${n}" autocomplete="off" autocapitalize="off" spellcheck="false">`)}</div>`).join('')}</div>`;
  if (g.t === 'choice') h += g.qs.map(q => `<div class="q" id="q${q[0]}"><div>${num(q[0])}${e(q[1])}</div><div class="inl">${g.opts.map(o => `<label class="opt"><input type="radio" name="r${q[0]}" data-q="${q[0]}" value="${o}" ${v(q[0]) === o ? 'checked' : ''}>${o}</label>`).join('')}</div></div>`).join('');
  if (g.t === 'mcq') h += g.qs.map(q => `<div class="q" id="q${q[0]}"><div>${num(q[0])}${e(q[1])}</div>${q[2].map((o, i) => { const L = 'ABCD'[i]; return `<label class="opt"><input type="radio" name="r${q[0]}" data-q="${q[0]}" value="${L}" ${v(q[0]) === L ? 'checked' : ''}><b>${L}</b><span>${e(o)}</span></label>`; }).join('')}</div>`).join('');
  if (g.t === 'multi') h += `<div class="q" id="q${g.n[0]}"><div>${num(g.n.join('–'))}${e(g.stem)}</div>${g.opts.map((o, i) => { const L = 'ABCDE'[i]; return `<label class="opt"><input type="checkbox" data-m="${g.n[0]}" value="${L}" ${(a[g.n[0]] || []).includes(L) ? 'checked' : ''}><b>${L}</b><span>${e(o)}</span></label>`; }).join('')}</div>`;
  if (g.t === 'match') h += (g.map ? mapOf(g.map === 1 ? 'Lake' : g.map) : `<div class="lst" lang="en"><b>${e(g.title)}</b>${g.opts.map(o => `<div><b>${o[0]}</b> ${e(o[1])}</div>`).join('')}</div>`) + g.qs.map(q => `<div class="mrow"><label for="q${q[0]}">${num(q[0])}${e(q[1])}</label><select id="q${q[0]}" data-q="${q[0]}"><option value="">–</option>${g.opts.map(o => `<option ${v(q[0]) === o[0] ? 'selected' : ''}>${o[0]}</option>`).join('')}</select></div>`).join('');
  return `<section class="qs">${h}</section>`;
}
// The middle of the map is water, a building or a lawn, depending on the test.
const mapOf = c => { const m = MAP.replace('>Lake<', '>' + e(c) + '<'); return /lake|pond|harbour|fountain/i.test(c) ? m : m.replace(/<path d="M240 180[^>]*>/, '').replace('fill="#79adff"', /lawn|green$|tree|hill/i.test(c) ? 'fill="#7fd99a"' : 'fill="#ffc08a"'); };
const MAP = `<svg class="map" viewBox="0 0 640 440" role="img" aria-label="Карта: вход снизу посередине, буквы A–H отмечают места"><rect width="640" height="440" fill="#bdeecb"/><path d="M320 420V360M320 366C90 366 88 340 88 220S90 76 320 76s232 24 232 144-2 146-232 146" fill="none" stroke="#fff4cf" stroke-width="22"/><ellipse cx="320" cy="215" rx="158" ry="88" fill="#79adff"/><path d="M240 180q14-10 28 0t28 0M340 258q14-10 28 0t28 0" fill="none" stroke="#fff" stroke-width="4"/><text x="320" y="222" text-anchor="middle" font-size="22" font-weight="700" fill="#1c1233">Lake</text><g fill="#2f9e6b"><circle cx="30" cy="150" r="20"/><circle cx="26" cy="300" r="24"/><circle cx="612" cy="130" r="22"/><circle cx="608" cy="310" r="18"/><circle cx="200" cy="28" r="16"/><circle cx="450" cy="24" r="18"/></g><rect x="262" y="408" width="116" height="32" fill="#1c1233"/><text x="320" y="430" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">Entrance</text>${[['A', 88, 66], ['B', 320, 50], ['C', 552, 66], ['D', 88, 215], ['E', 552, 215], ['F', 96, 366], ['G', 320, 318], ['H', 544, 366]].map(m => `<rect x="${m[1] - 24}" y="${m[2] - 22}" width="48" height="44" rx="8" fill="#ffd53d" stroke="#1c1233" stroke-width="3"/><text x="${m[1]}" y="${m[2] + 9}" text-anchor="middle" font-size="25" font-weight="800" fill="#1c1233">${m[0]}</text>`).join('')}<text x="616" y="40" font-size="18" font-weight="700" text-anchor="middle" fill="#1c1233">N ↑</text></svg>`;

function chart(c) {
  const W = 620, H = 340, l = 44, b = 36, t = 24, all = c.series.flatMap(s => s[1]), top = Math.max(...all), step = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000].find(s => top / s <= 6), max = Math.ceil(top / step) * step, y = v => H - b - v / max * (H - b - t), C = ['var(--c1)', 'var(--c2)', 'var(--c3)'];
  let g = ''; for (let v = 0; v <= max; v += step) g += `<path d="M${l} ${y(v)}H${W}" stroke="var(--line)"/><text x="${l - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  const w = (W - l) / c.x.length;
  if (c.kind === 'bars') { const bw = Math.min(38, w / (c.series.length + 1)); c.x.forEach((x, i) => { const x0 = l + w * i + (w - bw * c.series.length) / 2; c.series.forEach((s, k) => { const v = s[1][i]; g += `<path d="M${x0 + k * bw + 1} ${y(0)}V${y(v) + 4}q0-4 4-4h${bw - 10}q4 0 4 4V${y(0)}z" fill="${C[k]}"><title>${x}, ${s[0]}: ${v}${c.unit}</title></path><text x="${x0 + k * bw + bw / 2}" y="${y(v) - 6}" text-anchor="middle">${v}</text>`; }); g += `<text x="${l + w * (i + .5)}" y="${H - 12}" text-anchor="middle">${x}</text>`; }); }
  else c.series.forEach((s, k) => { const pt = s[1].map((v, i) => [l + w * (i + .5), y(v)]); g += `<path d="M${pt.map(p => p.join(' ')).join('L')}" fill="none" stroke="${C[k]}" stroke-width="2.5"/>` + pt.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${C[k]}" stroke="var(--card)" stroke-width="2"><title>${c.x[i]}, ${s[0]}: ${s[1][i]}${c.unit}</title></circle>`).join('') + (k ? '' : c.x.map((x, i) => `<text x="${pt[i][0]}" y="${H - 12}" text-anchor="middle">${x}</text>`).join('')); });
  return `<div class="card" lang="en"><div class="leg">${c.series.map((s, k) => `<span><i style="background:${C[k]}"></i>${s[0]}</span>`).join('')}<span class="sm">${c.unit === '%' ? '%' : e(c.label || 'litres per person per day')}</span></div><svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Chart">${g}</svg><details><summary>Данные таблицей</summary><div class="scroll"><table><tr><th></th>${c.x.map(x => `<th>${x}</th>`).join('')}</tr>${c.series.map(s => `<tr><th>${s[0]}</th>${s[1].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table></div></details></div>`;
}

V.run = () => {
  if (!R) return `<section class="band"><div class="in stk"><h1>Нет активного теста</h1><a class="btn" style="justify-self:start" href="#tests">Выбрать тест</a></div></section>`;
  const k = sk();
  if (R.wait) return `<section class="band c${k}" style="min-height:100dvh;display:grid;place-items:center"><div class="stk on-c" style="max-width:560px"><div class="kitty">${CAT}</div><h1>Дальше ${SK[k]}</h1><p>Таймер пойдёт, когда нажмёшь кнопку. На эту часть ${Math.round(R.left / 60)} минут.</p><div class="row"><button class="btn" data-act="cont">Начать ${SK[k]}</button><button class="btn o" data-act="pause">Выйти и сохранить</button></div></div></section>`;
  const top = `<div class="ex c${k} on-c"><b>${SK[k]}</b><span class="hide">${e(R.name)}</span><span class="tm ${R.left < 300 ? 'low' : ''}" id="tm" role="timer">${mmss(R.left)}</span><button class="btn o" data-act="pause">Выйти</button><button class="btn" data-act="finish">Сдать</button></div>`;
  return top + ({ L: runL, R: runR, W: runW, S: runS })[k]();
};
const answered = (q, a) => q.g.t === 'multi' ? (a[q.g.n[0]] || []).length > q.g.n.indexOf(q.n) : !!a[q.n];
function palette(ps, a) {
  return `<div class="pal">${ps.length > 1 ? ps.map((p, i) => `<button class="pt ${i === R.p ? 'on' : ''}" data-act="pt" data-v="${i}">${sk() === 'R' ? 'Passage' : 'Part'} ${i + 1}</button>`).join('') : ''}${flat(ps[R.p]).map(q => `<button data-act="jump" data-v="${q.g.t === 'multi' ? q.g.n[0] : q.n}" id="n${q.n}" class="${answered(q, a) ? 'a' : ''}" aria-label="Вопрос ${q.n}">${q.n}</button>`).join('')}</div>`;
}
function runR() {
  const ps = parts(R, 'R'), p = ps[R.p], a = R.a.R;
  return `<div class="seg"><button data-act="seg" data-v="t" class="${R.v !== 'q' ? 'on' : ''}">Текст</button><button data-act="seg" data-v="q" class="${R.v === 'q' ? 'on' : ''}">Вопросы</button></div>
  <div class="panes" data-v="${R.v || 't'}"><article class="pane txtp" id="psg" lang="en"><h2>${e(p.title)}</h2><p class="sm" lang="ru">Выдели фразу мышкой или пальцем, и она закрасится. Нажми на неё, чтобы убрать.</p><div id="ptx">${marks[p.id] || p.text.map(x => `<p>${x[0] ? `<b>${e(x[0])}</b>&ensp;` : ''}<span>${e(x[1])}</span></p>`).join('')}</div></article><div class="pane" id="qpane">${p.groups.map(g => qBlock(g, a)).join('')}</div></div>${palette(ps, a)}`;
}
function runL() {
  const ps = parts(R, 'L'), p = ps[R.p], a = R.a.L, st = R.played[p.id], once = R.mock;
  const lab = st === 'done' ? (once ? 'Запись прозвучала' : 'Послушать ещё раз') : st > 0 ? 'Продолжить запись' : 'Включить запись';
  return `<div class="solo"><h2>${e(p.title)}</h2><p style="margin:10px 0 18px" lang="en">${e(p.intro)}</p><div class="player"><button class="btn" id="pl" data-act="listen" ${st === 'done' && once ? 'disabled' : ''}>${lab}</button><div class="tr"><i id="pb" style="width:${st === 'done' ? 100 : (st || 0) / p.script.length * 100}%"></i></div><span id="ps">${once ? 'Звучит один раз. Сначала прочитай вопросы.' : 'В тренировке можно слушать повторно.'}</span></div>${p.groups.map(g => qBlock(g, a)).join('')}</div>${palette(ps, a)}`;
}
function runW() {
  const t = task(R.W[R.p]), one = t.id[1] === '1', min = one ? 150 : 250, txt = R.w[t.id] || '';
  return `<div class="panes" data-v="b" style="--x:1"><div class="pane stk"><h2>Writing Task ${one ? 1 : 2}</h2><p class="sm">Рекомендуем ${one ? 20 : 40} минут</p><div lang="en" class="essay b">${e(t.prompt)}</div>${one ? `<p lang="en">Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p>${chart(t.chart)}` : '<p lang="en">Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p>'}<p lang="en">Write at least ${min} words.</p></div>
  <div class="pane stk"><label class="f" for="essay">Твой ответ</label><textarea id="essay" lang="en" data-w="${t.id}" style="min-height:52vh" spellcheck="false" placeholder="Start writing here">${e(txt)}</textarea><div class="b" id="wc">${words(txt)} из ${min} слов</div></div></div><div class="pal">${R.W.length > 1 ? R.W.map((w, i) => `<button class="pt ${i === R.p ? 'on' : ''}" data-act="pt" data-v="${i}">Task ${i + 1}</button>`).join('') : '<span class="sm">Ответ сохраняется автоматически</span>'}</div>`;
}
function runS() {
  const it = spkItems(R.spk), q = it[R.p];
  return `<div class="solo stk"><span class="tag" style="justify-self:start">Part ${q.part}, вопрос ${R.p + 1} из ${it.length}</span><h2 lang="en">${e(q.q)}</h2>${q.cue ? `<div class="block cS" lang="en"><p class="b">You should say:</p><ul>${q.cue.map(c => `<li>${e(c)}</li>`).join('')}</ul></div><div class="row"><button class="btn o" data-act="cue" data-v="60">Минута на подготовку</button><button class="btn o" data-act="cue" data-v="120">Говорить 2 минуты</button><b class="big" id="cue" role="timer"></b></div>` : `<p class="sm">${q.part === 1 ? 'Отвечай двумя-тремя предложениями.' : 'Развёрнутый ответ: мысль, причина, пример.'}</p>`}
  <div class="row"><button class="btn" data-act="sayq">Озвучить вопрос</button>${MIC ? '<button class="btn o" id="mic" data-act="mic">Говорить</button>' : ''}</div><label class="f" for="spk">${MIC ? 'Твоя речь появится здесь, её можно править' : 'Ответь вслух, а сюда запиши свой ответ так, как сказал'}</label><textarea id="spk" lang="en" data-s="${R.p}" rows="7">${e(R.s[R.p] || '')}</textarea><p class="sm" id="partial"></p>
  <div class="row sp"><button class="btn o" data-act="sq" data-v="-1" ${R.p ? '' : 'disabled'}>Назад</button>${R.p < it.length - 1 ? '<button class="btn" data-act="sq" data-v="1">Следующий вопрос</button>' : '<button class="btn" data-act="finish">Закончить</button>'}</div></div>`;
}
let endAt = 0;
function timer() {
  clearInterval(tick); if (!R || R.wait || location.hash !== '#run') return;
  endAt = Date.now() + R.left * 1000;
  tick = setInterval(() => {
    if (!R) return clearInterval(tick);
    R.left = Math.max(0, Math.round((endAt - Date.now()) / 1000)); const t = $('#tm'); if (t) { t.textContent = mmss(R.left); t.classList.toggle('low', R.left < 300); }
    if (R.left % 5 === 0) saveRun(); if (!R.left) { clearInterval(tick); endSection(); }
  }, 1000);
}
function endSection() {
  hush(); if (micOn) MIC?.stop();
  if (R.i < R.secs.length - 1) { R.i++; R.p = 0; R.wait = true; setTime(); saveRun(); render(); scrollTo(0, 0); return; }
  const rec = { id: R.id, ts: Date.now(), name: R.name, secs: R.secs, mock: !!R.mock, a: R.a, w: R.w, s: R.s, W: R.W, spk: R.spk, band: {}, raw: {}, types: {}, ai: {} };
  if (R.t) rec.t = R.t; if (R.only) rec.only = R.only; if (R.custom) rec.custom = R.custom;
  for (const k of ['L', 'R']) if (R.secs.includes(k)) {
    const g = parts(R, k).flatMap(p => grade(p, R.a[k]).map(x => ({ ...x, src: p.title, sk: k })));
    const ok = g.filter(x => x.ok).length; rec.raw[k] = [ok, g.length]; if (g.length === 40) rec.band[k] = toBand(k, ok);
    for (const x of g) { const t = rec.types[x.type] = rec.types[x.type] || [0, 0]; t[1]++; if (x.ok) t[0]++; else S.miss.unshift({ id: rec.id + k + x.n, src: x.src, sk: k, n: x.n, type: x.type, text: x.text, mine: x.mine, right: x.right, why: x.why }); }
  }
  S.miss = S.miss.slice(0, 80); S.hist.unshift(rec); R = null; LS.del('nl-run'); clearInterval(tick); save(rec); location.replace('#result-' + rec.id);
}

/* ---------- result ---------- */
function quick(text, one) {
  const w = words(text), min = one ? 150 : 250, para = text.split(/\n+/).filter(x => x.trim()).length, link = ['however', 'therefore', 'whereas', 'although', 'for example', 'for instance', 'in contrast', 'moreover', 'as a result', 'overall', 'in conclusion', 'while', 'despite'].filter(x => text.toLowerCase().includes(x)), con = text.match(/\b\w+(?:n['’]t|['’](?:re|ve|ll|m))\b/gi) || [];
  const freq = {}; for (const x of text.toLowerCase().match(/[a-z]{5,}/g) || []) freq[x] = (freq[x] || 0) + 1; const rep = Object.entries(freq).filter(x => x[1] > 4).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const L = [[w >= min, `Объём: ${w} из ${min} слов`], [para >= (one ? 3 : 4), `Абзацев: ${para}, нужно хотя бы ${one ? 3 : 4}`], [link.length >= 3, link.length ? 'Связки: ' + link.join(', ') : 'Связок почти нет'], [!con.length, con.length ? 'Сокращения в академическом тексте: ' + con.slice(0, 5).join(', ') : 'Сокращений нет'], [!rep.length, rep.length ? 'Часто повторяются: ' + rep.map(r => `${r[0]} (${r[1]})`).join(', ') : 'Слова не повторяются слишком часто']];
  if (one) L.push([/\boverall\b|in general/i.test(text), 'Обзор (overview) со словом Overall']);
  return `<ul>${L.map(x => `<li><span class="${x[0] ? 'ok' : 'bad'}">${x[0] ? 'Хорошо.' : 'Исправь.'}</span> ${e(x[1])}</li>`).join('')}</ul>`;
}
function aiView(r) { return `<div class="stk"><div class="big">${fb(r.band)}</div>${Object.entries(r.c).map(([k, v]) => bar(CRIT[k], v.band, 9, fb(v.band)) + `<p class="sm">${e(v.why)}</p>`).join('')}${r.fixes.length ? `<h3>Что исправить</h3>${r.fixes.map(f => `<div class="li" style="grid-template-columns:1fr"><div lang="en"><span class="bad">${e(f.was)}</span><br><span class="ok">${e(f.now)}</span></div><p class="sm">${e(f.why)}</p></div>`).join('')}` : ''}<h3>Следующий шаг</h3><p>${e(r.next)}</p>${r.better ? `<details><summary>Абзац на балл выше</summary><p lang="en">${e(r.better)}</p></details>` : ''}<p class="sm">Это оценка ИИ, а не экзаменатора. Относись к ней как к ориентиру.</p></div>`; }
function setBands(h) {
  const self = h.self || {};
  if (h.secs.includes('W')) { const b = h.W.map(w => h.ai[w]?.band); if (b.every(x => x != null)) h.band.W = b.length > 1 ? half((b[0] + 2 * b[1]) / 3) : b[0]; else if (self.W) h.band.W = self.W; else delete h.band.W; }
  if (h.secs.includes('S')) { if (h.ai.spk) h.band.S = h.ai.spk.band; else if (self.S) h.band.S = self.S; else delete h.band.S; }
}
function result(id) {
  const h = S.hist.find(x => x.id === id); if (!h) return `<section class="band"><div class="in stk"><h1>Результат не найден</h1><a class="btn o" style="justify-self:start" href="#progress">К прогрессу</a></div></section>`;
  const all = ['L', 'R', 'W', 'S'].every(k => h.band[k] != null);
  const selfSel = k => `<label class="f" for="self${k}">Или оцени себя сам<select id="self${k}" data-self="${k}" data-id="${h.id}"><option value="">Не выбрано</option>${[4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9].map(b => `<option value="${b}" ${h.self?.[k] === b ? 'selected' : ''}>${fb(b)}</option>`).join('')}</select></label>`;
  const aiBtn = key => AI ? `<button class="btn" data-act="mark" data-v="${h.id}|${key}">Проверить с ИИ</button>` : '<p class="sm">Проверка ИИ сейчас недоступна.</p>';
  let out = `<section class="score">${h.secs.map(k => `<div class="c${k}"><b>${SK[k]}</b><span class="big">${h.band[k] != null ? fb(h.band[k]) : h.raw[k] ? h.raw[k].join('/') : '–'}</span><span>${h.raw[k] ? (h.band[k] != null ? `${h.raw[k][0]} из 40 верно` : 'верных ответов') : h.band[k] != null ? (k === 'S' && h.ai.spk ? 'без учёта произношения' : h.self?.[k] ? 'самооценка' : 'ориентир, оценка ИИ') : 'ждёт оценки ниже'}</span></div>`).join('')}${h.secs.length === 4 ? `<div class="cY"><b>Overall</b><span class="big">${all ? fb(overall(h.band)) : '–'}</span><span>${all ? (overall(h.band) >= S.target ? 'Цель взята!' : `До цели ${fb(S.target - overall(h.band))}`) : 'появится, когда будут все четыре балла'}</span></div>` : ''}</section><section class="band"><div class="in stk"><div class="row sp"><h1>${e(h.name)}</h1><a class="btn o" href="#tests">К тестам</a></div>`;
  const ty = Object.entries(h.types || {}); if (ty.length) out += `<h2>По типам вопросов</h2><div>${ty.map(([k, v]) => bar(k, v[0], v[1], v.join('/'))).join('')}</div>`;
  for (const k of ['L', 'R']) if (h.secs.includes(k)) out += `<h2>Разбор ${SK[k]}</h2>` + parts(h, k).map(p => `<h3>${e(p.title)}</h3><details><summary>${k === 'L' ? 'Текст записи' : 'Текст'}</summary><div lang="en" class="stk">${(k === 'L' ? p.script.map(l => `<p><b>${e(l[0])}:</b> ${e(l[1])}</p>`) : p.text.map(l => `<p>${l[0] ? `<b>${e(l[0])}</b> ` : ''}${e(l[1])}</p>`)).join('')}</div></details><div>${grade(p, h.a[k]).map(x => `<div class="ans"><span class="n">${x.n}</span><div><span lang="en">${e(x.text)}</span><span class="${x.ok ? 'ok' : 'bad'}">${x.ok ? 'Верно' : 'Неверно'}: ${e(x.mine || 'нет ответа')}</span>${x.ok ? '' : `<span class="b">Правильно: ${e(x.right)}</span>`}<span>${e(x.why)}</span></div></div>`).join('')}</div>`).join('');
  if (h.secs.includes('W')) out += `<h2>Writing</h2>` + h.W.map(id => { const t = task(id), x = h.w[id] || '', one = id[1] === '1'; return `<div class="card"><h3>Task ${one ? 1 : 2}</h3><p lang="en" class="essay">${e(t.prompt)}</p>${x.trim() ? `<details><summary>Мой ответ, ${words(x)} слов</summary><p lang="en" class="essay">${e(x)}</p></details><h3>Быстрая проверка</h3>${quick(x, one)}${h.ai[id] ? aiView(h.ai[id]) : aiBtn(id)}` : '<p>Ответа нет.</p>'}<p class="bad" id="er-${id}" role="alert"></p></div>`; }).join('') + (h.W.every(i => h.ai[i]) ? '' : selfSel('W'));
  if (h.secs.includes('S')) { const it = spkItems(h.spk), any = Object.values(h.s).some(x => x.trim()); out += `<h2>Speaking</h2><div class="card"><details><summary>Мои ответы</summary>${it.map((q, i) => `<p lang="en"><b>${e(q.q)}</b><br>${e(h.s[i] || 'Нет ответа')}</p>`).join('')}</details>${any ? (h.ai.spk ? aiView(h.ai.spk) : aiBtn('spk')) : '<p>Ответов нет.</p>'}<p class="bad" id="er-spk" role="alert"></p></div>${h.ai.spk ? '' : selfSel('S')}`; }
  return out + '</div></section>';
}

/* ---------- practice ---------- */
V.practice = () => `<section class="band"><div class="in stk"><h1>Тренажёры</h1><div class="g3">
  <div class="card cY on-c"><h3>9 жизней</h3><p>Быстрые вопросы на лексику и грамматику. 14 секунд на ответ.</p><button class="btn" data-act="to" data-v="life">Играть</button></div>
  <div class="card cR on-c"><h3>True, False или Not Given</h3><p>${TFNG.length} коротких ловушек с разбором.</p><button class="btn" data-act="to" data-v="tfng">Начать</button></div>
  <div class="card cL on-c"><h3>Диктант</h3><p>${DICT.length} фраз с датами, числами и трудным написанием.</p><button class="btn" data-act="to" data-v="dict">Начать</button></div></div>
  <div class="block cS on-c stk"><h2>Новое задание от ИИ</h2><p>Когда готовые тексты закончатся, создай свежий на любую тему. С вопросами, ключом и объяснениями.</p>${AI ? `<div class="g3"><label class="f" for="gs">Навык<select id="gs"><option value="R">Reading</option><option value="L">Listening</option></select></label><label class="f" for="gt">Тема<input type="text" id="gt" maxlength="80" placeholder="Например: volcanoes"></label><label class="f" for="gl">Уровень<select id="gl"><option>5</option><option selected>6</option><option>7</option><option>8</option></select></label></div><button class="btn" id="gb" data-act="gen" style="justify-self:start">Создать задание</button><p id="ge" role="alert" class="b"></p>` : '<p class="b">Сейчас недоступно.</p>'}</div>
  <h2>Writing: выбери тему</h2><div>${[[W1, 'Task 1: графики'], [W2, 'Task 2: эссе']].map(([l, s]) => `<details><summary>${s}, ${l.length} ${plural(l.length, 'тема', 'темы', 'тем')}</summary>${l.map(t => `<div class="li"><div><b>${e(t.chart ? t.name : t.kind)}</b><div class="sm" lang="en">${e(t.prompt.split('\n')[0])}</div></div><button class="btn o" data-act="write" data-v="${t.id}">Писать</button></div>`).join('')}</details>`).join('')}</div>
  <h2>Speaking: выбери карточку</h2><details><summary>${SPK.length} ${plural(SPK.length, 'карточка', 'карточки', 'карточек')}</summary>${SPK.map(t => `<div class="li"><div><b>${e(t.name)}</b><div class="sm" lang="en">${e(t.p2[0])}</div></div><button class="btn o" data-act="speak" data-v="${t.id}">Говорить</button></div>`).join('')}</details>
  <h2>Как решать каждый тип</h2><div class="g2">${Object.entries(TIPS).map(([k, v]) => `<div><h3>${k}</h3><p>${v}</p></div>`).join('')}</div></div></section>`;

/* ---------- drills ---------- */
const back = '<a class="btn o" href="#practice">К тренажёрам</a>';
V.life = () => {
  const d = drill;
  if (d?.k !== 'life') return `<section class="band cY on-c" style="min-height:70vh"><div class="drill stk"><div class="kitty">${CAT}</div><h1>9 жизней</h1><p>У кота девять жизней. Каждая ошибка или истёкшее время забирает одну. Сколько вопросов ты продержишься?</p>${S.best ? `<p class="b">Рекорд: ${S.best}</p>` : ''}<div class="row"><button class="btn" data-act="lifego">Начать</button>${back}</div></div></section>`;
  if (d.over) return `<section class="band cY on-c" style="min-height:70vh"><div class="drill stk"><h1>${d.lives ? 'Все вопросы пройдены!' : 'Жизни закончились'}</h1><div class="big">${d.sc} ${plural(d.sc, 'верный ответ', 'верных ответа', 'верных ответов')}</div><p>Рекорд: ${S.best}</p>${d.bad.length ? `<h3>Запомни</h3><ul>${d.bad.map(q => `<li><b lang="en">${e(q[0])} ${e(q[1])}</b>. ${e(q[4])}</li>`).join('')}</ul>` : ''}<div class="row"><button class="btn" data-act="lifego">Ещё раз</button>${back}</div></div></section>`;
  const q = d.qs[d.i];
  return `<section class="band cY on-c" style="min-height:70vh"><div class="drill stk"><div class="row sp"><div class="lives" role="img" aria-label="Осталось жизней: ${d.lives}">${Array.from({ length: 9 }, (_, i) => `<span class="${i < d.lives ? '' : 'x'}">${HEAD}</span>`).join('')}</div><b class="big">${d.sc}</b></div><div class="tick">${d.pick == null ? '<i></i>' : ''}</div><h2>${e(q[0])}</h2><div class="choice">${d.o.map((o, i) => `<button lang="en" data-act="lifepick" data-v="${i}" ${d.pick != null ? 'disabled' : ''} class="${d.pick != null ? (o === q[1] ? 'r' : i === d.pick ? 'w' : '') : ''}">${e(o)}</button>`).join('')}</div>${d.pick != null ? `<p class="b" role="status">${d.pick === -1 ? 'Время вышло. ' : ''}${e(q[4])}</p><button class="btn" data-act="lifenext" style="justify-self:start">Дальше</button>` : ''}</div></section>`;
};
let lt = null;
function lifePick(i) { clearTimeout(lt); const d = drill, q = d.qs[d.i]; if (d.pick != null) return; d.pick = i; if (d.o[i] === q[1]) d.sc++; else { d.lives--; d.bad.push(q); } if (d.sc > S.best) S.best = d.sc; save(); render(); $('[data-act=lifenext]')?.focus(); }
function lifeAsk() { const d = drill; d.pick = null; d.o = shuffle(d.qs[d.i].slice(1, 4)); clearTimeout(lt); lt = setTimeout(() => drill === d && location.hash === '#life' && lifePick(-1), 14000); render(); }
V.tfng = () => {
  if (drill?.k !== 'tfng') drill = { k: 'tfng', qs: shuffle(TFNG), i: 0, sc: 0, pick: null }; const d = drill, q = d.qs[d.i];
  if (!q) return `<section class="band cR on-c" style="min-height:70vh"><div class="drill stk"><h1>${d.sc} из ${d.qs.length}</h1><p>${TIPS['True / False / Not Given']}</p><div class="row"><button class="btn" data-act="again">Ещё раз</button>${back}</div></div></section>`;
  return `<section class="band cR on-c" style="min-height:70vh"><div class="drill stk"><div class="row sp"><b>${d.i + 1} из ${d.qs.length}</b>${back}</div><h2>True, False или Not Given?</h2><div class="card" lang="en"><p>${e(q[0])}</p></div><p class="b" lang="en" style="font-size:19px">${e(q[1])}</p><div class="choice">${['TRUE', 'FALSE', 'NOT GIVEN'].map(o => `<button data-act="tpick" data-v="${o}" ${d.pick ? 'disabled' : ''} class="${d.pick ? (o === q[2] ? 'r' : o === d.pick ? 'w' : '') : ''}">${o}</button>`).join('')}</div>${d.pick ? `<p class="b" role="status">${e(q[3])}</p><button class="btn" data-act="tnext" style="justify-self:start">Дальше</button>` : ''}</div></section>`;
};
function diff(want, got) {
  const A = want.replace(/[.,]/g, '').split(' '), B = got.replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean), n = A.length, m = B.length, eq = (x, y) => norm(x) === norm(y);
  const D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0)); for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = eq(A[i], B[j]) ? 1 + D[i + 1][j + 1] : Math.max(D[i + 1][j], D[i][j + 1]);
  let i = 0, j = 0; const out = []; while (i < n || j < m) { if (i < n && j < m && eq(A[i], B[j])) { out.push(['ok', A[i]]); i++; j++; } else if (j >= m || (i < n && D[i + 1][j] >= D[i][j + 1])) out.push(['miss', A[i++]]); else out.push(['bad', B[j++]]); }
  return { out, sc: Math.round(D[0][0] / Math.max(n, m, 1) * 100) };
}
V.dict = () => {
  if (drill?.k !== 'dict') drill = { k: 'dict', qs: shuffle(DICT), i: 0, res: null }; const d = drill;
  return `<section class="band cL on-c" style="min-height:70vh"><div class="drill stk"><div class="row sp"><b>Фраза ${d.i + 1} из ${d.qs.length}</b>${back}</div><h1>Диктант</h1><div class="row"><button class="btn" data-act="dsay" data-v="1">Слушать</button><button class="btn o" data-act="dsay" data-v=".75">Медленнее</button></div><label class="f" for="dt">Запиши, что слышишь. Числа пиши словами.</label><textarea id="dt" lang="en" rows="3" spellcheck="false" style="color:var(--ink)">${e(d.txt || '')}</textarea><p id="de" role="alert"></p>${d.res ? `<div class="card" role="status" style="color:var(--ink)"><b>${d.res.sc}% слов верно</b><p lang="en">${d.res.out.map(x => x[0] === 'ok' ? e(x[1]) : x[0] === 'miss' ? `<span class="ok">[${e(x[1])}]</span>` : `<s class="bad">${e(x[1])}</s>`).join(' ')}</p><p class="sm">В квадратных скобках слова, которых не хватило.</p></div><button class="btn" data-act="dnext" style="justify-self:start">Следующая</button>` : '<button class="btn" data-act="dcheck" style="justify-self:start">Проверить</button>'}</div></section>`;
};

/* ---------- words ---------- */
V.words = () => {
  const total = Object.values(VOCAB).flat(), known = total.filter(w => (S.srs[w[0]]?.[0] || 0) >= 3).length;
  if (drill?.k === 'flash') {
    const d = drill, w = d.qs[d.i];
    if (!w) return `<section class="band"><div class="drill stk"><h1>Готово на сегодня</h1><p>Повторено ${d.qs.length} ${plural(d.qs.length, 'слово', 'слова', 'слов')}. Кот доволен.</p><div class="kitty">${CAT}</div><button class="btn" data-act="wend" style="justify-self:start">К наборам</button></div></section>`;
    return `<section class="band"><div class="drill stk"><div class="row sp"><b>${d.i + 1} из ${d.qs.length}</b><button class="btn o" data-act="wend">Закончить</button></div><button class="flash ${['cY', 'cR', 'cL', 'cS', 'cW'][d.i % 5]}" data-act="flip"><span class="stk"><strong lang="en">${e(w[0])}</strong>${d.open ? `<span style="font-size:20px">${e(w[1])}</span><span lang="en">${e(w[2])}</span>` : '<span>Вспомни перевод и нажми</span>'}</span></button><div class="row"><button class="btn o" data-act="wsay">Произнести</button>${d.open ? '<button class="btn o" data-act="wrate" data-v="0">Не помню</button><button class="btn" data-act="wrate" data-v="1">Помню</button>' : ''}</div></div></section>`;
  }
  return `<section class="band"><div class="in stk"><div class="row sp"><h1>Слова по темам IELTS</h1><div class="big">${known} / ${total.length}</div></div><p>Слова выучены, когда ты вспомнил их три раза с перерывами. Забыл, и слово вернётся завтра.</p><div class="g3">${Object.entries(VOCAB).map(([k, v], i) => { const n = v.filter(w => { const s = S.srs[w[0]]; return !s || s[1] <= Date.now(); }).length; return `<div class="card ${['cL', 'cR', 'cS', 'cW', 'cY', 'cL'][i]} on-c"><h3>${e(k)}</h3><p>${n ? `${n} из ${v.length} ждут повторения` : 'Всё повторено, загляни позже'}</p><button class="btn" data-act="wgo" data-v="${e(k)}">${n ? 'Учить' : 'Пролистать'}</button></div>`; }).join('')}</div></div></section>`;
};

/* ---------- progress ---------- */
V.progress = () => {
  const ts = typeStats(), days = Array.from({ length: 28 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 27 + i); return today(d); });
  const bands = ['L', 'R', 'W', 'S'].map(k => lastBand(k));
  return `<section class="band"><div class="in stk"><h1>Прогресс</h1><div class="g2"><div class="card"><h3>Последние баллы и цель ${fb(S.target)}</h3>${['L', 'R', 'W', 'S'].map((k, i) => bar(SK[k], bands[i] || 0, 9, fb(bands[i]), '', S.target)).join('')}<p class="sm">${bands.some(b => b != null) ? 'Чёрточка показывает цель.' : 'Пройди целую секцию, и здесь появятся баллы.'}</p></div>
  <div class="card"><h3>Занятия за 28 дней</h3><div class="days">${days.map(d => `<i class="${S.days[d] ? 'd' : ''}" title="${d}"></i>`).join('')}</div><p class="sm">Дней с практикой: ${days.filter(d => S.days[d]).length}. ${cloud ? 'Прогресс сохраняется в твоём аккаунте.' : 'Прогресс хранится в этом браузере.'}</p></div></div>
  <h2>Точность по типам вопросов</h2>${ts.length ? `<div>${ts.map(([k, v]) => bar(k, v[0], v[1], Math.round(v[0] / v[1] * 100) + '%')).join('')}</div>` : '<p>Пока пусто. Реши любую часть Reading или Listening.</p>'}
  <div class="block cY on-c stk"><h2>Калькулятор Overall</h2><div class="four" style="gap:12px">${['L', 'R', 'W', 'S'].map((k, i) => `<label class="f" for="c${k}">${SK[k]}<select id="c${k}" data-calc style="color:var(--ink)">${Array.from({ length: 19 }, (_, n) => n / 2).map(b => `<option ${b === (bands[i] ?? 6) ? 'selected' : ''} value="${b}">${fb(b)}</option>`).join('')}</select></label>`).join('')}</div><div class="big" id="calc"></div></div>
  <h2>Работа над ошибками</h2>${S.miss.length ? `<div>${S.miss.slice(0, 15).map(m => `<div class="li"><div class="stk" style="gap:4px"><span class="sm">${e(m.type)} · ${e(m.src)}</span><b lang="en">${e(m.text)}</b><span class="bad">Ты: ${e(m.mine || 'нет ответа')}</span><span class="ok">Верно: ${e(m.right)}</span><span>${e(m.why)}</span></div><button class="btn o" data-act="gotit" data-v="${e(m.id)}">Понятно</button></div>`).join('')}</div>${S.miss.length > 15 ? `<p class="sm">И ещё ${S.miss.length - 15}. Разбери верхние, и появятся следующие.</p>` : ''}` : '<p>Ошибок в списке нет.</p>'}
  <h2>История</h2>${S.hist.length ? `<div>${S.hist.map(h => `<div class="li"><div><b>${e(h.name)}</b><div class="sm">${new Date(h.ts).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })} · ${h.secs.map(k => SK[k] + ' ' + (h.band[k] != null ? fb(h.band[k]) : h.raw[k] ? h.raw[k].join('/') : 'без оценки')).join(', ')}</div></div><a class="btn o" href="#result-${h.id}">Открыть</a></div>`).join('')}</div><button class="btn o" data-act="reset" style="justify-self:start">Сбросить весь прогресс</button>` : '<p>Здесь будут все твои тесты.</p>'}</div></section>`;
};

/* ---------- guide ---------- */
V.guide = () => `<section class="band"><div class="in stk"><h1>Как устроен IELTS Academic</h1><p>Экзамен длится около 2 часов 45 минут. Listening, Reading и Writing идут подряд без перерыва. Speaking бывает в тот же день или в пределах недели до или после.</p>
  <div>${bar('Listening', 30, 60, '30 мин', 'var(--L)')}${bar('Reading', 60, 60, '60 мин', 'var(--R)')}${bar('Writing', 60, 60, '60 мин', 'var(--W)')}${bar('Speaking', 14, 60, '11–14 мин', 'var(--S)')}</div></div></section>
  <section class="four">${[['L', '4 части по 10 вопросов', 'Бытовой диалог, бытовой монолог, учебное обсуждение, лекция. Запись звучит один раз, акценты разные.'], ['R', '3 длинных текста', 'Книги, журналы, газеты. 40 вопросов, отдельного времени на перенос ответов нет.'], ['W', '150 и 250 слов', 'Task 1: описать график, таблицу, карту или процесс. Task 2: эссе, оно весит больше.'], ['S', '3 части', 'Интервью, монолог по карточке после минуты подготовки, обсуждение. Разговор записывают.']].map(x => `<div class="c${x[0]}"><h3>${SK[x[0]]}</h3><b>${x[1]}</b><p>${x[2]}</p></div>`).join('')}</section>
  <section class="band"><div class="in stk"><h2>Сколько верных ответов нужно</h2><p>Каждый верный ответ даёт один балл, за ошибки не снимают. Поэтому не оставляй пропусков.</p><div class="scroll"><table><tr><th>Band</th><th>Listening</th><th>Academic Reading</th></tr>${[[5, 16, 15], [6, 23, 23], [7, 30, 30], [8, 35, 35]].map(r => `<tr><td class="b">${r[0]}</td><td>${r[1]} из 40</td><td>${r[2]} из 40</td></tr>`).join('')}</table></div><p class="sm">Средние значения с ielts.org. Точная граница немного меняется от варианта к варианту.</p>
  <h2>Как округляют общий балл</h2><p>Складывают четыре балла, делят на четыре и округляют до ближайшей половины. Среднее 6.25 превращается в 6.5, среднее 6.75 в 7.0, а 6.125 в 6.0.</p>
  <h2>За что ставят баллы в Writing и Speaking</h2><div class="g2"><div class="card cW"><h3>Writing</h3><ul><li><b>Task Achievement / Response.</b> Ответил ли ты на весь вопрос.</li><li><b>Coherence and Cohesion.</b> Логика абзацев и связок.</li><li><b>Lexical Resource.</b> Точность и разнообразие слов.</li><li><b>Grammatical Range and Accuracy.</b> Разные конструкции без ошибок.</li></ul></div><div class="card cS"><h3>Speaking</h3><ul><li><b>Fluency and Coherence.</b> Говоришь связно и без долгих пауз.</li><li><b>Lexical Resource.</b> Умеешь перефразировать.</li><li><b>Grammatical Range and Accuracy.</b> Сложные предложения и мало ошибок.</li><li><b>Pronunciation.</b> Тебя легко понимать. Акцент сам по себе не ошибка.</li></ul></div></div>
  <h2>В день экзамена</h2><ul><li>Возьми тот же документ, который указал при регистрации.</li><li>В Listening используй паузы, чтобы прочитать следующие вопросы.</li><li>В Reading дай каждому тексту около 20 минут и иди дальше, даже если остались вопросы.</li><li>В Writing начни с плана на 3–5 минут и оставь время на проверку.</li><li>В Speaking можно попросить повторить вопрос. Это не снижает балл.</li></ul></div></section>`;

/* ---------- actions ---------- */
const spkName = id => SPK.find(s => s.id === id).name;
const A = {
  to: v => { drill = null; go(v); }, goal: v => { S.target = Math.min(9, Math.max(1, S.target + +v)); home(); }, goalset: v => { S.target = +v; home(); },
  full: v => { const t = +v || nextTest('R'); start({ t, name: 'Тест ' + t, secs: ['L', 'R', 'W', 'S'], mock: 1 }); }, express: v => { const t = +v || nextTest('R'); start({ t, name: `Тест ${t}, экспресс`, secs: ['L', 'R'], only: { L: 0, R: 0 } }); },
  sec: v => { const k = v[0], t = +v.slice(1) || nextTest(k); start({ t, name: `Тест ${t}, ${SK[k]}`, secs: [k], mock: 1 }); }, part: v => { const [k, t, j] = v.split('-'); start({ t: +t, name: `Тест ${t}. ${testOf(t)[k][j].title}`, secs: [k], only: { [k]: +j } }); },
  write: v => start({ name: 'Writing Task ' + v[1], secs: ['W'], W: [v] }), speak: v => start({ name: 'Speaking: ' + spkName(v), secs: ['S'], spk: v }),
  drop: async () => { if (await ask('Удалить незаконченный тест?', 'Ответы в нём пропадут.', 'Удалить')) { R = null; LS.del('nl-run'); render(); } },
  cont: () => { R.wait = false; saveRun(); render(); scrollTo(0, 0); }, pause: () => { stopAudio(); saveRun(); go('tests'); },
  finish: async () => { const k = sk(); let left = 0; if (k === 'L' || k === 'R') left = parts(R, k).flatMap(flat).filter(q => !answered(q, R.a[k])).length; const r = R; if (await ask('Сдать ' + SK[k] + '?', left ? `Без ответа: ${left}. За ошибки баллы не снимают, так что лучше угадать.` : 'Вернуться и изменить ответы будет нельзя.', 'Сдать', 'Вернуться') && R === r) endSection(); },
  pt: v => { stopAudio(); R.p = +v; saveRun(); render(); scrollTo(0, 0); }, seg: v => { R.v = v; render(); scrollTo(0, 0); },
  jump: v => { if (sk() === 'R' && R.v !== 'q' && innerWidth <= 900) { R.v = 'q'; render(); } const x = document.getElementById('q' + v); x?.scrollIntoView({ block: 'center' }); (x?.matches('input,select') ? x : x?.querySelector('input'))?.focus({ preventScroll: true }); },
  listen: () => {
    const p = parts(R, 'L')[R.p], b = $('#pl'), info = $('#ps'), st = R.played[p.id], n = p.script.length;
    if (b.dataset.on) { if (R.mock) return; stopAudio(); render(); return; }
    b.dataset.on = 1; b.textContent = R.mock ? 'Идёт запись' : 'Остановить'; if (R.mock) b.disabled = true; info.textContent = 'Слушай и отвечай';
    play(p.script, p.voices, {
      from: st > 0 && st < n ? st : 0, onLine: i => { if (!R) return; R.played[p.id] = i; const x = $('#pb'); if (x) x.style.width = i / n * 100 + '%'; saveRun(); },
      onEnd: () => { R.played[p.id] = 'done'; saveRun(); if ($('#pb')) $('#pb').style.width = '100%'; if ($('#pl')) { delete b.dataset.on; b.textContent = R.mock ? 'Запись прозвучала' : 'Послушать ещё раз'; info.textContent = 'Проверь ответы'; } },
      onStop: () => { delete b.dataset.on; b.disabled = false; b.textContent = 'Продолжить запись'; info.textContent = 'Запись остановлена'; },
      onFail: () => { delete b.dataset.on; b.disabled = false; b.textContent = 'Попробовать ещё раз'; info.textContent = 'Озвучка не сработала в этом браузере. Попробуй ещё раз или открой сайт в Chrome или Edge.'; },
    });
  },
  sayq: () => { const q = spkItems(R.spk)[R.p]; say(q.q); }, mic: () => { if (micOn) return MIC.stop(); hush(); micTo = 'spk'; micQ = R.p; MIC.start().catch(() => { const p = $('#partial'); if (p) p.textContent = 'Микрофон недоступен. Можно написать ответ текстом.'; }); },
  cue: v => { clearInterval(cueT); let n = +v; const f = () => { const x = $('#cue'); if (!x) return clearInterval(cueT); x.textContent = n ? mmss(n) : 'Время!'; if (!n--) clearInterval(cueT); }; f(); cueT = setInterval(f, 1000); },
  sq: v => { if (micOn) MIC.stop(); clearInterval(cueT); R.p += +v; saveRun(); render(); scrollTo(0, 0); say(spkItems(R.spk)[R.p].q); },
  mark: async (v, b) => {
    if (busy) return; const [id, key] = v.split('|'), h = S.hist.find(x => x.id === id); busy = true; b.disabled = true; b.innerHTML = '<span class="wait">Проверяю, это займёт до минуты</span>';
    try { h.ai[key] = key === 'spk' ? await markSpeaking(spkItems(h.spk), h.s) : await markWriting(task(key), key[1] === '1', h.w[key]); setBands(h); save(h); busy = false; if (location.hash === '#result-' + id) { const y = scrollY; render(); scrollTo(0, y); } }
    catch (x) { busy = false; b.disabled = false; b.textContent = 'Проверить с ИИ'; const er = document.getElementById('er-' + key); if (er) er.textContent = x.message; }
  },
  gen: async (_, b) => {
    if (busy) return; const k = $('#gs').value, t = $('#gt').value.trim() || 'inventions', l = $('#gl').value; busy = true; b.disabled = true; b.innerHTML = '<span class="wait">Пишу задание, обычно до минуты</span>'; $('#ge').textContent = '';
    try { const p = await makePart(k, t, l); busy = false; start({ name: p.title, secs: [k], custom: p }); } catch (x) { if ($('#ge')) $('#ge').textContent = x.message; } busy = false; if (b.isConnected) { b.disabled = false; b.textContent = 'Создать задание'; }
  },
  lifego: () => { drill = { k: 'life', qs: shuffle(GAME), i: 0, lives: 9, sc: 0, bad: [] }; lifeAsk(); }, lifepick: v => lifePick(+v), lifenext: () => { const d = drill; if (!d.lives || d.i >= d.qs.length - 1) { d.over = 1; render(); } else { d.i++; lifeAsk(); } },
  tpick: v => { const d = drill; d.pick = v; if (v === d.qs[d.i][2]) d.sc++; save(); render(); $('[data-act=tnext]')?.focus(); }, tnext: () => { drill.i++; drill.pick = null; render(); }, again: () => { drill = null; render(); },
  dsay: v => say(drill.qs[drill.i], { rate: +v, onFail: () => { const x = $('#de'); if (x) x.textContent = 'Озвучка не сработала в этом браузере. Попробуй ещё раз или открой сайт в Chrome или Edge.'; } }), dcheck: () => { drill.txt = $('#dt').value; drill.res = diff(drill.qs[drill.i], drill.txt); save(); render(); }, dnext: () => { hush(); drill.i = (drill.i + 1) % drill.qs.length; drill.res = null; drill.txt = ''; render(); $('#dt').focus(); },
  wgo: v => { const all = VOCAB[v], due = all.filter(w => { const s = S.srs[w[0]]; return !s || s[1] <= Date.now(); }); drill = { k: 'flash', qs: shuffle(due.length ? due : all), i: 0, open: false }; render(); }, flip: () => { drill.open = !drill.open; render(); $('.flash').focus(); }, wsay: () => say(drill.qs[drill.i][0]),
  wrate: v => { const w = drill.qs[drill.i][0], b = +v ? Math.min(4, (S.srs[w]?.[0] || 0) + 1) : 0; S.srs[w] = [b, Date.now() + [1, 1, 3, 7, 21][b] * 864e5 - 36e5, Date.now()]; drill.i++; drill.open = false; save(); render(); }, wend: () => { drill = null; render(); },
  gotit: v => { S.miss = S.miss.filter(m => m.id !== v); save(); const y = scrollY; render(); scrollTo(0, y); },
  reset: async () => { if (await ask('Сбросить весь прогресс?', 'Удалятся история тестов, ошибки, слова и рекорд. Вернуть их будет нельзя.', 'Сбросить')) { const old = S.hist.map(h => h.id); Object.assign(S, { reset: Date.now(), hist: [], miss: [], srs: {}, best: 0, days: {} }); save(); if (cloud) for (const id of old) cloud.db.doc(cloud.base + '/h-' + id).delete().catch(() => { }); render(); } },
};
let cueT = null;
function stopAudio() { hush(); if (micOn) MIC?.stop(); clearInterval(cueT); }
function home() { save(); const y = scrollY, r = $('.roofs'); r.style.setProperty('--t', Math.floor(S.target)); $$('.roofs button').forEach((b, i) => b.classList.toggle('on', i + 1 === Math.floor(S.target))); $('.goal output').textContent = fb(S.target); $('.lvl p').textContent = `Band ${Math.floor(S.target)}. ${LEVEL[Math.floor(S.target)]}`; scrollTo(0, y); }
document.addEventListener('click', ev => {
  const m = ev.target.closest('mark'); if (m && $('#ptx')?.contains(m)) { const p = m.parentNode; m.replaceWith(...m.childNodes); p.normalize(); marks[parts(R, 'R')[R.p].id] = $('#ptx').innerHTML; return; }
  const b = ev.target.closest('[data-act]'); if (b && !b.disabled) A[b.dataset.act](b.dataset.v, b);
});
function highlight() {
  const box = $('#ptx'), s = getSelection(); if (!box || !s.rangeCount || s.isCollapsed) return; const r = s.getRangeAt(0);
  const up = n => (n.nodeType === 3 ? n.parentNode : n).closest?.('#ptx span'), a = up(r.startContainer), z = up(r.endContainer); if (!a || a !== z) return;
  const f = r.extractContents(); $$('mark', f).forEach(x => x.replaceWith(...x.childNodes)); const m = document.createElement('mark'); m.append(f); if (!m.textContent.trim()) { r.insertNode(document.createTextNode(m.textContent)); return; } r.insertNode(m); a.normalize(); $$('mark', a).forEach(x => x.textContent || x.remove()); s.removeAllRanges(); marks[parts(R, 'R')[R.p].id] = box.innerHTML;
}
document.addEventListener('mouseup', () => setTimeout(highlight)); document.addEventListener('touchend', () => setTimeout(highlight, 350));
function calc() { const o = $('#calc'); if (!o) return; const b = {}; for (const k of 'LRWS') b[k] = +$('#c' + k).value; o.textContent = 'Overall ' + fb(overall(b)); }
document.addEventListener('input', ev => {
  const t = ev.target, d = t.dataset;
  if (R && location.hash === '#run' && (d.q || d.m)) {
    const a = R.a[sk()];
    if (d.m) { let v = a[d.m] || []; if (t.checked) { if (v.length >= 2) { t.checked = false; return; } v = [...v, t.value].sort(); } else v = v.filter(x => x !== t.value); a[d.m] = v; } else a[d.q] = t.value;
    for (const q of flat(parts(R, sk())[R.p])) $('#n' + q.n)?.classList.toggle('a', answered(q, a)); saveRun();
  }
  if (d.w && R) { R.w[d.w] = t.value; $('#wc').textContent = `${words(t.value)} из ${d.w[1] === '1' ? 150 : 250} слов`; saveRun(); }
  if (d.s && R) { R.s[d.s] = t.value; saveRun(); }
  if (t.id === 'dt') drill.txt = t.value;
  if ('calc' in d) calc();
});
document.addEventListener('change', ev => {
  const t = ev.target; if (t.id === 'exam') { S.exam = t.value; save(); const y = scrollY; render(); scrollTo(0, y); }
  if (t.dataset.self) { const h = S.hist.find(x => x.id === t.dataset.id); h.self = h.self || {}; h.self[t.dataset.self] = +t.value || null; setBands(h); save(h); const y = scrollY; render(); scrollTo(0, y); }
});
let prev = null;
function render() {
  const h = location.hash.slice(1) || 'home', v = h.startsWith('result-') ? () => result(h.slice(7)) : h.startsWith('test-') ? () => testPage(h.slice(5)) : V[h] || V.home;
  if (h !== prev) { if (prev !== null) stopAudio(); if (prev === 'life') { clearTimeout(lt); } if (!(h === 'words' && drill?.k === 'flash') && drill && drill.k !== h) drill = null; if (h === 'life' && prev !== 'life') drill = null; }
  document.body.classList.toggle('focus', h === 'run' && !!R);
  app.innerHTML = v(); $$('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + h));
  if (h !== prev) scrollTo(0, 0); prev = h; if (h === 'run') timer(); else clearInterval(tick); calc();
}
addEventListener('hashchange', render); addEventListener('pagehide', () => R && saveRun());
render();
// A late capability must not wipe what is being typed: redraw only pages without open fields.
connect(() => { const h = location.hash.slice(1); if (h === 'run' ? R && sk() === 'S' && !$('#mic') && document.activeElement?.tagName !== 'TEXTAREA' : !['life', 'dict', 'tfng'].includes(h) && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName || '') && !$('#dlg').open && !busy) { const y = scrollY; render(); scrollTo(0, y); } });
