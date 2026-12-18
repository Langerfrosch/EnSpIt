/* Lehrplan: teilt alles in Einheiten von etwa 10 Minuten, die aufeinander aufbauen.
   PLAN  = Reihenfolge der Wortschatz-Einheiten je Stufe
   FOCUS = Reihenfolge der Grammatik-Happen und Satzmuster je Sprache und Stufe
   Jede Einheit: wenige neue Wörter + ein Happen Grammatik + Sätze aus bereits gelernten Wörtern. */
(function (root) {
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const PLAN = {
    A1: 'a1-1 a1-2 a1-5 a1-3 a1-4 a1-6 a1-7 wp-6 a1-8 wp-9 wp-5 wp-15',
    A2: 'wp-7 a2-1 wp-2 wp-1 ge-1 wp-12 a2-3 wp-13 wp-16 a2-2 wp-11 wp-8 a2-4 wp-4 fl-1 a2-5 wp-10 a2-6 a2-7 ge-2',
    B1: 'wp-37 b1-1 wp-18 wp-41 b1-2 wp-35 fl-2 wp-43 wp-17 b1-3 wp-14 wp-3 b1-4 wp-36 wp-33 b1-5 wp-47 fl-3 wp-34 b1-6',
    B2: 'wp-22 b2-1 wp-38 b2-2 wp-45 b2-3 wp-23 b2-4 wp-46 b2-5 wp-44 b2-6 b2-7 wp-39 b2-8 wp-49 b2-9 wp-48 b2-10',
    C1: 'c1-1 wp-42 c1-2 c1-3 c1-4 wp-50 c1-5 c1-6 c1-7 c1-8 c1-9 c1-10 c1-11 c1-12',
    C2: 'c2-1 wp-40 c2-2 c2-3 c2-4 c2-5 c2-6 c2-7 c2-8 c2-9 c2-10 c2-11 c2-12'
  };
  const FACH = {
    FLIRT: 'fl-1 fl-2 fl-3 wp-34', PROG: 'pr-6 wp-20 pr-1 wp-21 pr-2 pr-3 pr-4 pr-5 pr-7', CICD: 'sp-1 sp-2 wp-27 sp-3 sp-4',
    ELEK: 'el-2 wp-19 el-1 el-3 wp-25 el-5 el-4 wp-30 el-6 wp-26 el-7 el-8', PLAN: 'pl-1 wp-32 pl-2 wp-28 wp-24 pl-3 pl-4 wp-29', ROHR: 'rb-5 wp-31 rb-1 rb-2 rb-3 rb-4'
  };
  const TOPIC = { FLIRT: 'F', PROG: 'P', CICD: 'P', ELEK: 'E', PLAN: 'E', ROHR: 'R' };
  // Kürzel mit es-/en- = Grammatikthema, sonst Satzmuster aus saetze.js
  const FOCUS = {
    es: {
      A1: 'es-pronombres es-artikel es-presente pres es-serestar es-plural presq es-hay es-preguntas want es-posesivos presneg es-gustar es-lugar must es-muy',
      A2: 'es-futuro1 fut es-reflexiv can prog es-demostr es-s es-gerundio es-cantidad es-indefinido past pastq es-corto es-comparar pastneg whyq es-saber should es-tampoco',
      B1: 'es-perfecto perf es-imperfecto used wasprog es-todo es-porpara es-tiempo es-causa es-pronomen would es-mente es-traer es-superl',
      B2: 'es-imperativo es-cond es-relativ es-pluscuam plusq es-dimin es-subj1 subj doubt es-verbprep soon cond',
      C1: 'es-si cond3 es-se es-indirekt said es-impersubj wish asif es-cambio es-konnektoren es-vermutung futperf',
      C2: 'es-perifrasis es-subjfein insist es-stil hadi es-serestar2 hardly'
    },
    en: {
      A1: 'en-pronouns en-be en-simple pres en-s en-artikel en-plural en-question presq en-possess want en-prep en-thereis en-lets must',
      A2: 'en-cont prog presneg can en-past past pastq en-menge en-muchmany pastneg en-few en-thisthat en-futur fut en-vergleich whyq en-object en-domake should en-saytell',
      B1: 'en-perfect perf en-perfcont en-modal used wasprog en-adverb en-tags en-every would en-tooenough en-sosuch en-self en-sodoi en-both',
      B2: 'en-phrasal en-passiv en-gerund subj en-relativ plusq en-if cond en-although doubt en-havedone soon en-themore',
      C1: 'en-usedto en-pastperf cond3 en-reported said en-wish wish asif en-modalperf en-mixed en-participle futperf',
      C2: 'en-inversion hadi hardly en-cleft en-subj insist en-register'
    },
    it: {
      A1: 'it-pronomi it-essere it-presente pres it-articoli it-plurale presq it-ce it-domande want it-possessivi presneg it-piacere it-dove must it-molto',
      A2: 'it-isc it-preart it-riflessivi can it-stare prog it-questo it-quantita it-passato past it-ausiliare pastq it-bello pastneg whyq it-comparare it-numeri it-futuro fut it-lei it-sapere should',
      B1: 'perf it-imperfetto used wasprog it-pronomi2 it-tempo it-partitivo it-ogni it-perche would it-ci it-ne it-mente it-imperativo it-superl',
      B2: 'it-cond it-relativi plusq it-cong subj doubt it-verbprep it-generi soon it-combinati cond it-alterati it-passivo',
      C1: 'it-congimp it-se cond3 it-si it-indiretto said wish asif it-connettivi it-supposizione futperf it-accordo',
      C2: 'it-remoto it-concordanza insist it-congfine hadi it-gerundio hardly it-rilievo it-stile'
    }
  };
  const sp = s => s.split(' ');
  /* Jeder Happen kommt zweimal: erst erklärt, zwei Einheiten später kurz aufgefrischt.
     Bleiben Plätze frei, wird dort das wiederholt, was gerade am schwächsten ist (null). */
  function spread(list, n) {
    const seq = []; list.forEach((f, i) => { seq.push({ f, stage: 1 }); if (i > 0) seq.push({ f: list[i - 1], stage: 2 }); }); if (list.length) seq.push({ f: list[list.length - 1], stage: 2 });
    while (seq.length > n) { const i = seq.map(x => x.stage).lastIndexOf(2); if (i < 0) break; seq.splice(i, 1); }
    const out = new Array(n).fill(null); seq.slice(0, n).forEach((x, i) => out[Math.floor(i * n / seq.length)] = x); return out;
  }
  const SMALL = new Set('the a an to el la los las un una al del de en con por a for at in with su mi il lo i gli le uno di da per al alla nel nella'.split(' '));
  const lemmas = s => s.toLowerCase().replace(/\b(l|d|un|all|dell|nell)'/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zñ/ ]/g, '').split(/[ /]+/).filter(x => x && !SMALL.has(x));

  const cache = {};
  /* steps('es', 'A1') oder steps('es', 'ELEK') */
  function steps(lang, key, units) {
    const ck = lang + key; if (cache[ck]) return cache[ck];
    const main = LV.includes(key), list = sp(main ? PLAN[key] : FACH[key]).map(id => units.find(u => u.id === id)), out = [];
    for (const u of list) {
      const size = u.words.length <= 10 ? 5 : key === 'A1' ? 5 : 7, parts = Math.ceil(u.words.length / size);
      for (let i = 0; i < parts; i++) out.push({ id: u.id + ':' + i, unit: u.id, title: u.title, icon: u.icon, part: i + 1, parts, words: u.words.slice(i * size, (i + 1) * size) });
    }
    // Grammatik verteilen
    const fs = main ? spread(sp(FOCUS[lang][key]), out.length) : out.map(() => null);
    out.forEach((s, i) => { s.focus = fs[i]; s.n = i + 1; s.key = key; });
    if (main) { const k = LV.indexOf(key); s0(out, LV.slice(0, k).reduce((n, l) => n + steps(lang, l, units).length, 0)); }
    // Je Einheit höchstens eine neue Wendung, und zwar eine, deren Wörter schon bekannt sind
    const X = root.SAETZE, prev = main ? LV.slice(0, LV.indexOf(key)).flatMap(l => steps(lang, l, units)) : [], used = new Set(prev.map(s => s.vp).filter(Boolean)), known = new Set(), has = (K, x) => K.has(x) || K.has(x + 's') || (x.endsWith('s') && K.has(x.slice(0, -1)));
    const W = cache.words; prev.forEach(s => s.words.forEach(id => lemmas(W[id][lang]).forEach(x => known.add(x))));
    const toks = cache['t' + lang] = cache['t' + lang] || {}, tok = v => lang === 'it' ? lemmas(v.i.inf + ' ' + v.i.r.replace(/\b(l|d|un|all|dell)'/g, '$1 ')) : lang === 'es' ? lemmas(v.es.inf + ' ' + v.sr) : lemmas(v.e.b + ' ' + v.e.r);
    const maxL = main ? key : 'C2', topics = main ? ['A', 'F'] : [TOPIC[key]];
    for (const s of out) {
      const now = new Set(s.words.flatMap(id => lemmas(W[id][lang]))); now.forEach(x => known.add(x));
      let best = null;
      for (const v of X.VP) {
        if (used.has(v.id) || !topics.includes(v.topic) || v.level > maxL) continue;
        const t = toks[v.id] = toks[v.id] || tok(v), miss = t.filter(x => !has(known, x)).length, hit = t.some(x => has(now, x));
        const c = miss * 2 - (hit ? 3 : 0); if (!best || c < best.c) best = { c, v, miss };
      }
      if (best && (best.miss <= 1 || s.n % 3 === 0)) { s.vp = best.v.id; used.add(best.v.id); }
    }
    return cache[ck] = out;
  }
  const s0 = (out, base) => out.forEach(s => s.no = base + s.n);
  /* Alles, was bis zu dieser Einheit eingeführt wurde */
  function before(lang, key, idx, units) {
    const main = LV.includes(key), prev = main ? LV.slice(0, LV.indexOf(key)).flatMap(l => steps(lang, l, units)) : [], all = [...prev, ...steps(lang, key, units).slice(0, idx)];
    return { steps: all, focus: new Set(all.filter(s => s.focus).map(s => s.focus.f)), vps: all.map(s => s.vp).filter(Boolean) };
  }
  function setup(units, words) { cache.words = words; for (const l of LV) for (const id of sp(PLAN[l])) { const u = units.find(u => u.id === id); u.words.forEach(w => words[w].level = l); } }
  const unitsOf = key => sp(LV.includes(key) ? PLAN[key] : FACH[key]);
  root.KURS = { LV, PLAN, FACH, FOCUS, steps, before, setup, unitsOf, spread };
})(typeof window !== 'undefined' ? window : globalThis);
