// Turns the compact test files in js/tests/ into the format the exam engine uses.
// Questions are numbered automatically. In gap lines the answer stands in braces: "Built in {1920}".
window.TESTS = [{ n: 1, L: LISTENING, R: READING, W: ['w1a', 'w2a'], S: 's1' }];
window.addTest = (n, t) => {
  const VO = { r: { v: 'rounded', a: 'en-GB', m: 1 }, a: { v: 'airy', a: 'en-AU' }, g: { v: 'glassy', a: 'en-US', m: 1 }, b: { v: 'buttery', a: 'en-GB' } };
  const ROM = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'], FULL = { T: 'TRUE', F: 'FALSE', N: 'NOT GIVEN', Y: 'YES', X: 'NO' };
  // Rotates the options so that right answers are spread over A-D; lists of numbers keep their order.
  const turn = (o, k, by) => { if (o.every(x => /^\W*\d/.test(x))) return [o, k]; const r = ('ABCD'.indexOf(k) - by % o.length + o.length) % o.length; return [[...o.slice(r), ...o.slice(0, r)], 'ABCD'[by % o.length]]; };
  const build = (p, sk, i, from) => {
    let q = from; const key = {}, groups = [];
    for (const [t, ...x] of p.g) {
      const a = q; let g;
      if (t === 'tf' || t === 'yn') {
        const y = t === 'yn';
        g = { t: 'choice', type: y ? 'Yes / No / Not Given' : 'True / False / Not Given', opts: y ? ['YES', 'NO', 'NOT GIVEN'] : ['TRUE', 'FALSE', 'NOT GIVEN'], ins: y ? 'Do the following statements agree with the claims of the writer in the passage? Choose YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.' : 'Do the following statements agree with the information given in the passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.', qs: x[0].map(s => { key[q] = [FULL[s[1]], s[2]]; return [q++, s[0]]; }) };
      } else if (t === 'gap') {
        const [type, title, limit, lines, why] = x; let k = 0;
        g = { t: 'gap', type, title, ins: (sk === 'R' ? 'Complete the ' + type.split(' ')[0].toLowerCase() + ' below. Choose ' + limit + ' from the passage for each answer.' : 'Complete the ' + type.split(' ')[0].toLowerCase() + ' below. Write ' + limit + ' for each answer.'), lines: lines.map(l => l.replace(/\{([^}]+)\}/g, (_, v) => { key[q] = [v, why[k++]]; return '[[' + q++ + ']]'; })) };
      } else if (t === 'mc') g = { t: 'mcq', type: 'Multiple choice', ins: 'Choose the correct letter, ' + (x[0][0][1].length === 3 ? 'A, B or C.' : 'A, B, C or D.'), qs: x[0].map((s, j) => { const [o, k] = turn(s[1], s[2], j * (s[1].length - 1) + n + i); key[q] = [k, s[3]]; return [q++, s[0], o]; }) };
      else if (t === 'head') g = { t: 'match', type: 'Matching headings', title: 'List of headings', ins: 'Choose the correct heading for each paragraph from the list of headings below. There are more headings than paragraphs.', opts: x[0].map((h, j) => [ROM[j], h]), qs: x[1].map(s => { key[q] = [s[1], s[2]]; return [q++, 'Paragraph ' + s[0]]; }) };
      else if (t === 'match') g = { t: 'match', type: x[0], ins: x[1], title: x[2], opts: x[3].map((h, j) => ['ABCDEFGH'[j], h]), qs: x[4].map(s => { key[q] = [s[1], s[2]]; return [q++, s[0]]; }) };
      else if (t === 'map') g = { t: 'match', map: x[0], type: 'Map labelling', ins: 'Label the map below. Choose the correct letter, A–H, for each place.', opts: [...'ABCDEFGH'].map(l => [l, '']), qs: x[1].map(s => { key[q] = [s[1], s[2]]; return [q++, s[0]]; }) };
      else if (t === 'two') { g = { t: 'multi', type: 'Choose two', ins: 'Choose TWO letters, A–E.', stem: x[0], opts: x[1], n: [q, q + 1] }; key[q++] = [x[2][0], x[3]]; key[q++] = [x[2][1], x[3]]; }
      g.range = a + '–' + (q - 1); groups.push(g);
    }
    const o = { id: sk + n + '-' + (i + 1), skill: sk, title: sk === 'L' ? 'Part ' + (i + 1) + '. ' + p.title : p.title, topic: p.topic, groups, key };
    if (sk === 'R') o.text = p.text.trim().split(/\n\s*\n/).map(s => { const m = s.trim().match(/^([A-H])\| /); return m ? [m[1], s.trim().slice(3)] : ['', s.trim()]; });
    else { o.intro = p.intro; o.voices = Object.fromEntries(Object.entries(p.who).map(([k, v]) => [k, VO[v]])); const names = Object.keys(p.who); o.script = p.script.trim().split('\n').map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^([A-Z][\w ]*): /); return m && names.includes(m[1]) ? [m[1], s.slice(m[0].length)] : [names[0], s]; }); }
    return [o, q];
  };
  const run = sk => { let q = 1; return t[sk].map((p, i) => { const [o, z] = build(p, sk, i, q); q = z; return o; }); };
  W1.push({ id: 'w1t' + n, name: t.w1.name, prompt: t.w1.prompt, chart: t.w1.chart });
  W2.push({ id: 'w2t' + n, kind: t.w2[0], prompt: t.w2[1] });
  SPK.push({ id: 's' + (n + 100), name: t.s.name, p1: t.s.p1, p2: t.s.p2, p3: t.s.p3 });
  TESTS.push({ n, L: run('L'), R: run('R'), W: ['w1t' + n, 'w2t' + n], S: 's' + (n + 100) });
};
