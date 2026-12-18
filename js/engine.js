/* Lernlogik ohne Oberfläche: Wiederholungen, Fehleranalyse, Auswahl der Übungen. Läuft auch in Node (tests/). */
(function (root) {
  const MIN = 60e3, DAY = 864e5;
  // Abstand bis zur nächsten Wiederholung je Stufe 0–7
  const IV = [0, 10 * MIN, DAY, 3 * DAY, 8 * DAY, 20 * DAY, 50 * DAY, 120 * DAY];
  const LEARNED = 3, SAFE = 5;
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const TRACKS = {
    MAIN: 'Hauptkurs', SATZ: 'Sätze & Zeiten', PLUS: 'Mehr Wörter', TALK: 'Gespräche', FLIRT: 'Flirten',
    PROG: 'Programmierung & Software', CICD: 'Software-Pipelines', ELEK: 'Schaltschrank & SPS', PLAN: 'Planung, Angebote & Recht', ROHR: 'Rohrleitungsbau', ME: 'Meine Wörter'
  };
  const LANGS = { es: 'Spanisch', en: 'Englisch', it: 'Italienisch' };
  // d = Schwierigkeit, sk = trainierte Fähigkeit
  const TYPES = {
    mcT: { d: 1, sk: 'lesen' }, pic: { d: 0.9, sk: 'lesen' }, listenMc: { d: 1.4, sk: 'hoeren' }, mcD: { d: 2, sk: 'abrufen' },
    clozeMc: { d: 2.3, sk: 'luecke', sent: 1 }, build: { d: 3, sk: 'satzbau', sent: 1 }, speak: { d: 3, sk: 'sprechen' },
    type: { d: 3.4, sk: 'schreiben' }, clozeType: { d: 4, sk: 'luecke', sent: 1 },
    listenType: { d: 4.2, sk: 'hoeren' }, translate: { d: 5, sk: 'satzbau', sent: 1 }
  };
  const SKILLS = { lesen: 'Verstehen', hoeren: 'Hören', abrufen: 'Wort finden', schreiben: 'Schreiben', luecke: 'Wort im Satz', satzbau: 'Sätze bilden', sprechen: 'Sprechen' };
  const ERR = {
    article: 'Artikel (el/la)', accent: 'Akzente', spelling: 'Rechtschreibung', mixup: 'Wörter verwechselt',
    form: 'Falsche Wortform', order: 'Wortstellung', meaning: 'Bedeutung vergessen'
  };

  /* ---------- Vokabeln aufbereiten ---------- */
  const first = s => s.split('/')[0].trim();
  function parseVocab(V) {
    const units = [], words = {};
    for (const u of V.units) {
      const main = LEVELS.includes(u.level);
      const unit = { id: u.id, title: u.title, icon: u.icon, track: main ? 'MAIN' : u.level, level: main ? u.level : null, words: [] };
      for (const line of u.lines.trim().split('\n')) {
        const [de, en, es, sde, sen, ses] = line.split('|').map(x => x.trim());
        const w = { id: u.id + ':' + first(en) + '/' + first(es), unit: u.id, level: unit.level, track: unit.track, de, en, es };
        if (ses) w.s = { de: sde, en: sen, es: ses };
        const it = root.VOCAB_IT && root.VOCAB_IT[u.id][unit.words.length]; if (it) { const [a, b] = it.split('|'); w.it = a; if (b) w.s.it = b; }
        words[w.id] = w; unit.words.push(w.id);
      }
      units.push(unit);
    }
    return { units, words };
  }
  const show = (w, l) => first(w[l]);
  const plain = s => s.replace(/\*/g, '');
  const cloze = s => {
    const parts = s.split('*');
    return { answer: parts.filter((_, i) => i % 2).join(' '), html: parts.map((p, i) => i % 2 ? '___' : p).join('') };
  };

  /* ---------- Antworten prüfen ---------- */
  const CONTR = [["i'm", 'i am'], ["can't", 'can not'], ['cannot', 'can not'], ["won't", 'will not'], ["shan't", 'shall not'], ["let's", 'let us'],
    ["it's", 'it is'], ["that's", 'that is'], ["he's", 'he is'], ["she's", 'she is'], ["what's", 'what is'], ["there's", 'there is'], ["how's", 'how is']];
  // Apostrophe darf man weglassen: dont = don't
  const NOAP = { dont: 'do not', doesnt: 'does not', didnt: 'did not', isnt: 'is not', arent: 'are not', wasnt: 'was not', werent: 'were not', cant: 'can not', wont: 'will not', couldnt: 'could not', wouldnt: 'would not', shouldnt: 'should not', havent: 'have not', hasnt: 'has not', hadnt: 'had not', im: 'i am', ive: 'i have', youre: 'you are', youve: 'you have', theyre: 'they are', theyve: 'they have', weve: 'we have', thats: 'that is', whats: 'what is', hes: 'he is', shes: 'she is', theres: 'there is', lets: 'let us', hows: 'how is' };
  // l'acqua = l acqua = lacqua: italienische Apostrophe sind beim Tippen egal
  const ELI = "(l|un|dell|all|nell|sull|dall|c|d|quell|quest|dov|com|cos|bell|sant|buon|n|s|m|t|v|quand|anch|senz|mezz|tutt|nient|qualcos|nessun)";
  const ELI_RE = new RegExp('(?<= )' + ELI + "'(?=[\\p{L}])", 'gu'), ELI_FULL = new RegExp('^' + ELI + '$');
  function norm(s) {
    s = ' ' + s.toLowerCase().replace(/[’´`]/g, "'").replace(/[¿¡.,!?;:"„“”«»…()]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    // getrennt getippt: don t = don't, I m = I'm, it s = it's
    s = s.replace(/(?<= )(do|does|did|is|are|was|were|ca|wo|could|would|should|have|has|had|must|need)(n) t(?= )/g, "$1n't").replace(/(?<= )(i|you|we|they|he|she|it|that|there|what|where|who|how|let) (m|re|ve|ll|s|d)(?= )/g, "$1'$2");
    for (const [a, b] of CONTR) s = s.split(' ' + a + ' ').join(' ' + b + ' ');
    s = s.replace(/\p{L}+/gu, w => (Object.hasOwn(NOAP, w) ? NOAP[w] : w));
    s = s.replace(ELI_RE, (x, a, i, t) => ['s', 'm', 't', 'd', 'n', 'c', 'v'].includes(a) && !/^[aeiouàèéìòùh]/.test(t.slice(i + x.length)) ? x : a + ' ').replace(/(?<=\p{L}{2})'(?= )/gu, '');
    return s.replace(/n't /g, ' not ').replace(/'re /g, ' are ').replace(/'ll /g, ' will ').replace(/'ve /g, ' have ').replace(/'d /g, ' would ').replace(/\s+/g, ' ').trim();
  }
  const bare = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  const ARTS = { es: /^(el|la|los|las|un|una) /, en: /^(the|a|an|to) /, it: /^(il|lo|la|l|i|gli|le|un|uno|una) / };
  const noArt = (s, l) => s.replace(ARTS[l], '');
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m || !n) return m + n;
    let p = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const c = [i];
      for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = c;
    }
    return p[n];
  }
  /* opts.strict: Tippfehler zählen (Lücken, Verbformen). opts.known: Menge anderer echter Wörter. */
  function check(input, answers, lang, opts = {}) {
    const inp = norm(input), list = answers.map(a => a.trim());
    const res = (ok, i, note, err) => ({ ok, best: list[i], note, err });
    if (!inp) return res(false, 0, null, 'meaning');
    const N = list.map(norm);
    let i = N.indexOf(inp); if (i >= 0) return res(true, i);
    const hasArt = s => lang !== 'en' && ARTS[lang].test(s);
    i = N.findIndex(a => noArt(a, lang) === noArt(inp, lang));
    if (i >= 0) {
      if (hasArt(N[i]) && hasArt(inp)) return res(false, i, 'Das Wort stimmt, der Artikel nicht.', 'article');
      return res(true, i, hasArt(N[i]) ? 'Merke dir den Artikel dazu.' : null);
    }
    i = N.findIndex(a => bare(noArt(a, lang)) === bare(noArt(inp, lang)));
    if (i >= 0) {
      if (hasArt(N[i]) && hasArt(inp) && N[i].split(' ')[0] !== inp.split(' ')[0]) return res(false, i, 'Das Wort stimmt, der Artikel nicht.', 'article');
      return { ok: true, best: list[i], show: true }; // Akzente muss man nicht tippen, nur lesen
    }
    const tight = x => bare(noArt(x, lang)).replace(/[ ']/g, ''), all = x => bare(x).replace(/[ ']/g, ''); i = N.findIndex(a => tight(a) === tight(inp) || all(a) === all(inp)); if (i >= 0) return { ok: true, best: list[i], show: true };
    const ds = N.map(a => lev(bare(noArt(a, lang)), bare(noArt(inp, lang))));
    i = ds.indexOf(Math.min(...ds));
    const len = noArt(N[i], lang).length;
    if (opts.strict) return res(false, i, null, ds[i] <= 3 && len > 3 ? 'form' : 'meaning');
    const known = opts.known && opts.known.has(noArt(inp, lang));
    if (known) return res(false, i, null, 'mixup');
    if ((len >= 5 && ds[i] <= 1) || (len >= 10 && ds[i] <= 2)) return res(true, i, 'Kleiner Tippfehler.', 'spelling');
    return res(false, i, null, ds[i] <= 2 && len >= 4 ? 'spelling' : 'meaning');
  }
  /* Ähnlichkeit zweier Sätze 0–1 (Wortebene) */
  function similar(a, b) {
    const A = bare(norm(a)).split(' ').filter(Boolean), B = bare(norm(b)).split(' ').filter(Boolean);
    if (!A.length || !B.length) return 0;
    let p = Array.from({ length: B.length + 1 }, (_, i) => i);
    for (let i = 1; i <= A.length; i++) {
      const c = [i];
      for (let j = 1; j <= B.length; j++) {
        const cost = A[i - 1] === B[j - 1] ? 0 : (A[i - 1].length > 3 && lev(A[i - 1], B[j - 1]) <= 1 ? 0.2 : 1);
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + cost);
      }
      p = c;
    }
    return 1 - p[B.length] / Math.max(A.length, B.length);
  }

  /* ---------- Lernstand ---------- */
  const newCourse = () => ({ words: {}, conf: {}, skills: {}, err: {}, gram: {}, verbs: {}, units: {}, talks: {}, passed: {}, pat: {}, mist: {}, vp: {}, steps: {}, aux: {} });
  const newState = () => ({ v: 1, updated: 0, settings: { course: 'es', goal: 40, chunk: 5, minutes: 10, audio: true, mic: false, auto: true, ready: false }, days: {}, custom: [], game: { xp: 0, badges: {} }, c: { es: newCourse(), en: newCourse(), it: newCourse() } });
  function dayKey(t = Date.now()) { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function day(st, now) { const k = dayKey(now); return st.days[k] = st.days[k] || { ok: 0, bad: 0, neu: 0, learned: 0 }; }
  function streak(st, now = Date.now()) {
    let n = 0; const d = new Date(now); d.setHours(12, 0, 0, 0);
    if (!(st.days[dayKey(+d)] || {}).ok) d.setDate(d.getDate() - 1);
    while ((st.days[dayKey(+d)] || {}).ok) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  const ew = (o, k, ok) => { const s = o[k] = o[k] || { n: 0, p: 0.7 }; s.n++; s.p = +(s.p * 0.85 + (ok ? 0.15 : 0)).toFixed(3); return s; };

  function seen(st, lang, id, now = Date.now()) {
    const c = st.c[lang]; if (c.words[id]) return;
    c.words[id] = { s: 0, ef: 1, due: now, ok: 0, bad: 0, last: now }; day(st, now).neu++;
  }
  /* Antwort verbuchen. info: {type, err, mixId} */
  function record(st, lang, id, ok, info = {}, now = Date.now()) {
    seen(st, lang, id, now);
    const c = st.c[lang], w = c.words[id], t = TYPES[info.type] || { d: 1 };
    const wasDue = w.due <= now, before = w.s;
    if (t.sk) ew(c.skills, t.sk, ok);
    if (info.err) c.err[info.err] = (c.err[info.err] || 0) + 1;
    if (ok) {
      w.ok++;
      const cap = t.d < 2 ? 3 : 7; // reines Wiedererkennen reicht nicht für „sicher“
      if (w.s < 2 || wasDue) w.s = Math.max(w.s, Math.min(cap, w.s + 1));
      if (w.s <= 2 || wasDue) w.due = now + IV[w.s] * w.ef;
      if (info.err !== 'spelling') w.ef = Math.min(1.4, w.ef + 0.02);
    } else {
      w.bad++; w.s = Math.max(0, w.s - (info.half ? 1 : 2)); w.ef = Math.max(0.5, w.ef - (info.half ? 0.06 : 0.12)); w.due = now;
      if (info.mixId && info.mixId !== id) {
        const k = [id, info.mixId].sort().join('~'); c.conf[k] = (c.conf[k] || 0) + 1;
        if (!info.err) c.err.mixup = (c.err.mixup || 0) + 1;
      }
    }
    w.ef = +w.ef.toFixed(2); w.last = now;
    const d = day(st, now); ok ? d.ok++ : d.bad++;
    if (before < LEARNED && w.s >= LEARNED) d.learned++;
    return w;
  }
  function recordGram(st, lang, id, ok, now = Date.now()) {
    const g = ew(st.c[lang].gram, id, ok);
    g.s = ok ? Math.min(6, (g.s || 0) + 0.34) : Math.max(0, (g.s || 0) - 1);
    g.due = now + IV[Math.max(1, Math.floor(g.s))]; g.last = now;
    const d = day(st, now); ok ? d.ok++ : d.bad++;
  }
  function recordVerb(st, lang, key, ok, now = Date.now()) {
    ew(st.c[lang].verbs, key, ok).last = now; const d = day(st, now); ok ? d.ok++ : d.bad++;
  }

  function recordPat(st, lang, id, ok, half, now = Date.now()) {
    const r = ew(st.c[lang].pat, id, ok); r.last = now; if (ok) { r.ok = (r.ok || 0) + 1; const x = day(st, now); x.sent = (x.sent || 0) + 1; } else if (half) { r.p = +(r.p + 0.07).toFixed(3); r.ok = (r.ok || 0) + 0.5; }
    const d = day(st, now); ok ? d.ok++ : d.bad++;
  }
  /* Fehlerliste. key: w:Wort, s:Satz, g:Grammatik, v:Verbform, k:Klangpaar */
  function miss(st, lang, key, given, now = Date.now()) {
    const M = st.c[lang].mist, e = M[key] = M[key] || { n: 0 };
    e.n++; e.r = 0; e.last = now; delete e.done; if (given) e.g = String(given).slice(0, 120);
    const ks = Object.keys(M); if (ks.length > 600) ks.sort((a, b) => (M[b].done || 0) - (M[a].done || 0) || M[a].last - M[b].last).slice(0, 100).forEach(k => delete M[k]);
  }
  function hit(st, lang, key, now = Date.now()) {
    const e = st.c[lang].mist[key]; if (!e || e.done) return;
    e.r = (e.r || 0) + 1; e.last = now; if (e.r >= 2) { e.done = 1; st.game.fixed = (st.game.fixed || 0) + 1; const d = day(st, now); d.fixed = (d.fixed || 0) + 1; }   // zweimal in Folge richtig: erledigt
  }
  const mistakes = (st, lang) => Object.entries(st.c[lang].mist).filter(([, e]) => !e.done).sort((a, b) => b[1].n - a[1].n || b[1].last - a[1].last);

  /* Satz Wort für Wort vergleichen. Liefert zur besten Lösung, welche Wörter schon stimmen. */
  /* Wörter mit Apostroph gelten auch ohne (oclock) oder getrennt (o clock) */
  function apos(a, b) {
    const SH = { is: 's', us: 's', will: 'll', would: 'd', have: 've', are: 're', am: 'm', has: 's' }, P = new Map(b.slice(1).map((y, i) => [b[i] + SH[y], [b[i], y]]).filter(([k, [, y]]) => SH[y] && !b.includes(k)));
    a = a.flatMap(x => P.get(x) || [x]); // its, ill, id, lets
    const cut = x => bare(x).replace(/'/g, ''), A = new Map(b.filter(x => x.includes("'")).map(x => [cut(x), x])); if (!A.size) return a;
    const out = []; for (let i = 0; i < a.length; i++) { const two = a[i + 1] && A.get(cut(a[i] + a[i + 1])); if (two) { out.push(two); i++; } else out.push(A.get(cut(a[i])) || a[i]); } return out;
  }
  function grade(input, answers) {
    const raw = norm(input).split(' ').filter(Boolean), verbs = new Set(answers.flatMap(s => s.split('*').filter((_, i) => i % 2)).flatMap(x => norm(x).split(' ')));
    const eq = (x, y) => canon(x) === canon(y) || bare(x) === bare(y) || (y.length > 4 && !verbs.has(y) && lev(bare(x), bare(y)) <= 1);
    let best = null, a = raw;
    for (const s of answers) {
      const b = norm(plain(s)).split(' '), J = new Map(b.slice(1).map((x, i) => [bare(b[i] + x), [b[i], x]]).filter(([, p]) => ELI_FULL.test(p[0]))); a = raw.flatMap(x => !b.includes(x) && J.get(bare(x)) || [x]); a = apos(a, b); const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
      for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = eq(a[i], b[j]) ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
      const flags = new Array(n).fill(false), extra = []; let i = 0, j = 0;
      while (i < m && j < n) { if (eq(a[i], b[j])) { flags[j++] = true; i++; } else if (d[i + 1][j] >= d[i][j + 1]) extra.push(a[i++]); else j++; }
      while (i < m) extra.push(a[i++]);
      const score = 2 * d[0][0] / (m + n); if (!best || score > best.score + 1e-9) best = { score, sol: plain(s), tokens: b, flags, extra, ok: d[0][0] === n && m === n, hits: d[0][0], a };
    }
    best.exact = best.ok && bare(best.a.join(' ')) === bare(best.tokens.join(' ')); best.show = best.a.join(' ') !== best.tokens.join(' '); best.eq = eq; return best;
  }
  // gleichwertige Wörter (britisch/amerikanisch, Spanien/Lateinamerika)
  const SAME = { movie: 'film', soccer: 'football', bicycle: 'bike', email: 'mail', neighbors: 'neighbours', organize: 'organise', organized: 'organised', organizing: 'organising', analyze: 'analyse', analyzed: 'analysed', analyzing: 'analysing', learnt: 'learned', carro: 'coche', auto: 'coche', email2: 'correo', costos: 'costes', todavia: 'aún', pictures: 'photos', tomar: 'beber' };
  const canon = x => SAME[x] || x;
  /* Welche Buchstaben eines Worts stimmen schon? „cosa“ für „casa“ → c _ s a */
  function mask(input, sol) {
    const t = [...sol], a = [...bare(norm(input))], b = t.map(c => bare(c.toLowerCase())), m = a.length, n = b.length, d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    const f = new Array(n).fill(false); let i = 0, j = 0; while (i < m && j < n) { if (a[i] === b[j]) { f[j++] = true; i++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; }
    if (d[0][0] < n * 0.4) f.fill(false); f[0] = true;
    return t.map((c, k) => f[k] || /[\s¿?¡!']/.test(c) ? c : '_').join('');
  }

  /* Zwei Lernstände zusammenführen (z. B. Handy und Laptop) */
  function merge(a, b) {
    if (!a) return b; if (!b) return a;
    const [old, neu] = (a.updated || 0) <= (b.updated || 0) ? [a, b] : [b, a];
    const out = JSON.parse(JSON.stringify(neu));
    const maxMap = (x, y) => { const r = { ...x }; for (const k in y) r[k] = Math.max(r[k] || 0, y[k]); return r; };
    const lastMap = (x, y) => { const r = { ...x }; for (const k in y) if (!r[k] || (y[k].last || y[k].n || 0) > (r[k].last || r[k].n || 0)) r[k] = y[k]; return r; };
    for (const l of Object.keys(LANGS)) {
      const N = Object.assign(newCourse(), out.c[l]), O = Object.assign(newCourse(), old.c[l]);
      for (const k of ['words', 'gram', 'verbs', 'skills', 'pat', 'mist', 'aux']) N[k] = lastMap(N[k], O[k]);
      for (const k of ['conf', 'err', 'units', 'talks', 'passed', 'vp', 'steps']) N[k] = maxMap(N[k], O[k]);
      out.c[l] = N;
    }
    const ga = old.game || {}, gb = neu.game || {}; out.game = { ...maxMap({ ...gb, badges: 0 }, { ...ga, badges: 0 }), badges: maxMap(gb.badges || {}, ga.badges || {}) }; out.game.xp = out.game.xp || 0;
    out.settings = { ...old.settings, ...neu.settings };
    for (const k in old.days) out.days[k] = maxMap(out.days[k] || {}, old.days[k]);
    const cs = {}; for (const w of [...old.custom, ...out.custom]) cs[w.id] = cs[w.id] && cs[w.id].del ? cs[w.id] : w;
    out.custom = Object.values(cs);
    return JSON.parse(JSON.stringify(out));
  }

  /* ---------- Übungen auswählen ---------- */
  function pickType(c, word, target, can, last, rnd = Math.random) {
    const opts = [];
    for (const k in TYPES) {
      const t = TYPES[k];
      if (t.sent && !word.s) continue;
      if (can && !can(k)) continue;
      const sk = c.skills[t.sk], p = sk && sk.n >= 4 ? sk.p : 0.7;
      const d = t.d + (p < 0.5 && t.d > 2 ? 0.8 : 0);            // schwache Fähigkeit: zuerst leichtere Form
      let w = Math.exp(-1.6 * Math.abs(d - target)) * (1 + 1.6 * (1 - p)); // … aber häufiger üben
      if (k === last) w *= 0.25;
      opts.push([k, w]);
    }
    let r = rnd() * opts.reduce((s, o) => s + o[1], 0);
    for (const [k, w] of opts) if ((r -= w) <= 0) return k;
    return opts[opts.length - 1][0];
  }
  /* Schwierigkeit, die zum Wort und zur Form des Tages passt */
  function target(rec, want, adj = 0) {
    const s = rec ? rec.s : 0, miss = rec && rec.bad > rec.ok ? 0.7 : 0;
    return Math.max(1, Math.min(want, s + 1.8 - miss) + adj);
  }
  /* Vorberechnetes je Wort und Sprache, damit die Auswahl der falschen Antworten schnell geht */
  const PRE = new WeakMap();
  function pre(w, lang) {
    let m = PRE.get(w); if (!m) PRE.set(w, m = {}); if (m[lang]) return m[lang];
    const v = show(w, lang).toLowerCase(), d = w.de.toLowerCase(), c = /^to /.test(w.en) ? 1 : /^the /.test(w.en) ? 2 : 0;
    return m[lang] = { v, d, b: bare(v), c, syn: w[lang].split('/').map(x => norm(x)), parts: d.replace(/\(.*?\)/g, '').split('/').map(x => x.trim()) };
  }
  function distractors(words, word, lang, n, conf = {}, field = 't', rnd = Math.random) {
    const P = w => pre(w, lang), me = P(word), val = p => field === 'de' ? p.d : p.v, ck = Object.keys(conf).length;
    const mine = new Set(me.parts), taken = new Set([val(me)]), syn = new Set(me.syn), y = me.b, far = Math.max(2, y.length * 0.35);
    const score = w => {
      const p = P(w); let s = rnd();
      if (ck && conf[[w.id, word.id].sort().join('~')]) s += 5;           // schon einmal verwechselt
      if (w.unit === word.unit) s += 1; if (w.level && w.level === word.level) s += 0.4;
      if ((p.c === 1) === (me.c === 1)) s += 0.8; if ((p.c === 2) === (me.c === 2)) s += 0.5;
      if (field !== 'de' && Math.abs(p.b.length - y.length) < 3 && lev(p.b, y) <= far) s += 2; // klingt ähnlich
      return s;
    };
    const out = [];
    for (const [w] of words.filter(w => w.id !== word.id && w[lang]).map(w => [w, score(w)]).sort((a, b) => b[1] - a[1])) {
      const p = P(w), v = val(p);
      if (taken.has(v) || p.b === y || p.parts.some(x => mine.has(x)) || p.syn.some(x => syn.has(x))) continue;
      taken.add(v); out.push(w); if (out.length === n) break;
    }
    return out;
  }

  /* ---------- Auswertung ---------- */
  const due = (st, lang, ids, now = Date.now()) => ids.filter(id => { const w = st.c[lang].words[id]; return w && w.due <= now; })
    .sort((a, b) => st.c[lang].words[a].s - st.c[lang].words[b].s || st.c[lang].words[a].due - st.c[lang].words[b].due);
  const hard = (st, lang, ids) => ids.map(id => [id, st.c[lang].words[id]]).filter(([, w]) => w && w.bad > 0 && w.s < SAFE)
    .map(([id, w]) => [id, w.bad / (w.ok + w.bad) + w.bad * 0.05 - w.s * 0.08]).filter(x => x[1] > 0.1).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  function count(st, lang, ids) {
    const r = { total: ids.length, seen: 0, learned: 0, safe: 0 };
    for (const id of ids) { const w = st.c[lang].words[id]; if (!w) continue; r.seen++; if (w.s >= LEARNED) r.learned++; if (w.s >= SAFE) r.safe++; }
    return r;
  }
  function insights(st, lang, words, grammar) {
    const c = st.c[lang], out = [];
    const sk = Object.entries(c.skills).filter(([, v]) => v.n >= 6 && v.p < 0.75).sort((a, b) => a[1].p - b[1].p)[0];
    if (sk) out.push({ kind: 'skill', key: sk[0], text: `${SKILLS[sk[0]]} fällt dir gerade am schwersten.`, sub: 'Du bekommst mehr davon, zuerst in leichter Form.' });
    const er = Object.entries(c.err).filter(e => e[1] >= 4).sort((a, b) => b[1] - a[1])[0];
    if (er) out.push({ kind: 'err', key: er[0], text: `Häufigster Fehler: ${ERR[er[0]]}.`, sub: `${er[1]}-mal bisher.` });
    const cf = Object.entries(c.conf).sort((a, b) => b[1] - a[1])[0];
    if (cf) { const [a, b] = cf[0].split('~').map(i => words[i]); if (a && b && a[lang] && b[lang]) out.push({ kind: 'conf', key: cf[0], text: `Du verwechselst „${show(a, lang)}“ und „${show(b, lang)}“.`, sub: `${a.de} / ${b.de}` }); }
    const gr = Object.entries(c.gram).filter(([, v]) => v.n >= 3 && v.p < 0.72).sort((a, b) => a[1].p - b[1].p)[0];
    const G = gr && grammar.find(g => g.id === gr[0]);
    if (G) out.push({ kind: 'gram', key: G.id, text: `Grammatik „${G.title}“ sitzt noch nicht.`, sub: 'Regel ansehen und üben.' });
    return out;
  }

  const api = { LEVELS, TRACKS, LANGS, TYPES, SKILLS, ERR, LEARNED, SAFE, IV, DAY, parseVocab, first, show, plain, cloze, norm, bare, lev, check, similar,
    twin: (a, b) => pre(a, 'de').parts.some(x => pre(b, 'de').parts.includes(x)), newState, newCourse, dayKey, day, streak, seen, noArt, record, recordGram, recordVerb, recordPat, miss, hit, mistakes, grade, mask, merge, pickType, target, distractors, due, hard, count, insights };
  root.ENGINE = api; if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
