/* Oberfläche: Startseite, Lernsitzung, Üben, Sprechen, Wörter, Lernstand */
(function () {
  const E = ENGINE, S = STORE, { units, words } = E.parseVocab(VOCAB);
  KURS.setup(units, words); SAETZE.nouns(words);
  const $ = s => document.querySelector(s), app = $('#app');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const num = n => n.toLocaleString('de-DE');
  const st = () => S.state, L = () => st().settings.course, C = () => st().c[L()], set = () => st().settings;
  const LN = () => E.LANGS[L()];
  const de = s => esc(s).replace(/\s*(\([^)]*\))/g, ' <small>$1</small>');
  const ICON = {
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', talk: '<path d="M4 5h16v11H10l-4 4v-4H4z"/>', play: '<path d="M7 4v16l13-8z"/>',
    words: '<path d="M5 4h14v16H5zM9 9h6M9 13h6"/>', stats: '<path d="M5 20v-7M12 20V5M19 20v-10"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>', vol: '<path d="M4 10v4h4l5 4V6l-5 4zM16 9c1.5 1.8 1.5 4.2 0 6M18.5 6.5c3 3.3 3 7.700 0 11"/>', mic: '<path d="M12 4a2.500 2.500 0 0 1 2.500 2.500v5a2.500 2.500 0 0 1-5 0v-5A2.500 2.500 0 0 1 12 4zM6.500 11.500a5.500 5.500 0 0 0 11 0M12 17v3"/>',
    gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', down: '<path d="M6 9l6 6 6-6"/>',
    check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', lock: '<path d="M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3"/>', back: '<path d="M15 5l-7 7 7 7"/>'
  };
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

  /* ---------- Wörter & Pfade ---------- */
  function mine() { // eigene Wörter der aktuellen Sprache
    return st().custom.filter(w => !w.del && w.lang === L()).map(w => ({ id: w.id, unit: 'me', track: 'ME', level: null, de: w.de, en: '', es: '', it: '', [w.lang]: w.t, custom: true }));
  }
  const W = id => words[id] || mine().find(w => w.id === id);
  const all = () => [...Object.values(words), ...mine()];
  const myUnit = () => ({ id: 'me', title: 'Meine Wörter', icon: '⭐', track: 'ME', level: null, words: mine().map(w => w.id) });
  const U = id => id === 'me' ? myUnit() : units.find(u => u.id === id);
  const gramOf = lvl => GRAMMAR.filter(g => g.lang === L() && (!lvl || g.level === lvl));
  const G = id => GRAMMAR.find(g => g.id === id);
  const fresh = u => u.words.filter(id => !C().words[id]);
  const stage = u => C().units[u.id] || 0;
  const unitDone = u => u.words.length && !fresh(u).length && stage(u) >= 2;
  const unitPct = u => u.words.length ? (u.words.length - fresh(u).length) / u.words.length * 0.6 + Math.min(2, stage(u)) * 0.2 : 0;
  const gramDone = g => (C().gram[g.id] || {}).s > 0.9;
  function path(track, level) {
    if (track === 'SATZ') return SAETZE.PAT.map(p => ({ k: 'pat', p }));
    if (track === 'ME') return [{ k: 'unit', u: myUnit() }];
    return coursePath(track === 'MAIN' ? level : track);
  }
  const patDone = p => { const r = C().pat[p.id]; return !!r && r.ok >= 12 && r.p >= 0.6; };
  const nodeDone = n => n.k === 'step' ? stepDone(n.s) : n.k === 'talk' ? C().talks[n.d.id] != null : n.k === 'story' ? C().talks[n.g.id] != null : n.k === 'pat' ? patDone(n.p) : n.k === 'unit' ? unitDone(n.u) : n.k === 'gram' ? gramDone(n.g) : !!C().passed[n.level];
  const nodePct = n => n.k === 'step' ? stepPct(n.s) : n.k === 'talk' || n.k === 'story' ? (nodeDone(n) ? 1 : 0) : n.k === 'pat' ? (patDone(n.p) ? 1 : Math.min(0.95, ((C().pat[n.p.id] || {}).ok || 0) / 12)) : n.k === 'unit' ? unitPct(n.u) : nodeDone(n) ? 1 : 0;
  const curLevel = () => E.LEVELS.find(l => !C().passed[l]) || 'C2';

  /* ---------- Sprache hören & sprechen ---------- */
  const VOICE = { es: 'es-ES', en: 'en-US', it: 'it-IT' };
  const canSay = () => 'speechSynthesis' in window && set().audio;
  function say(text, rate = 0.95, lang = L(), done) {
    if (!('speechSynthesis' in window)) return done && done();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/…/g, '')); u.lang = VOICE[lang]; u.rate = rate;
    const v = speechSynthesis.getVoices().filter(v => v.lang.replace('_', '-').startsWith(lang));
    u.voice = v.find(x => x.lang.replace('_', '-') === VOICE[lang]) || v[0] || null;
    if (done) u.onend = done;
    speechSynthesis.speak(u);
  }
  if ('speechSynthesis' in window) speechSynthesis.getVoices();
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function listen(cb, fail) {
    const r = new SR(); r.lang = VOICE[L()]; r.maxAlternatives = 4; r.interimResults = false;
    let got = false;
    r.onresult = e => { got = true; cb([...e.results[0]].map(a => a.transcript)); };
    r.onerror = e => { got = true; fail(e.error === 'not-allowed' ? 'Das Mikrofon ist nicht freigegeben.' : 'Ich habe nichts verstanden. Versuch es noch einmal.'); };
    r.onend = () => { if (!got) fail('Ich habe nichts gehört. Versuch es noch einmal.'); };
    r.start(); return r;
  }
  const spk = (t, big) => canSay() ? `<button class="spk${big ? ' big' : ''}" data-a="say" data-t="${esc(t)}" aria-label="Anhören">${ic('vol')}</button>` : '';

  /* ---------- Grundgerüst ---------- */
  let fresher = false; // neue App-Version geladen: beim nächsten Seitenwechsel übernehmen
  let tab = 'home', act = {}, track = 'MAIN', level = null, keyFn = null, cleanup = null;
  const TABS = [['home', 'Lernen', 'home'], ['train', 'Üben', 'play'], ['talk', 'Sprechen', 'talk'], ['words', 'Wörter', 'words'], ['stats', 'Lernstand', 'stats']];
  function leave() { if (cleanup) cleanup(); cleanup = null; keyFn = null; }
  const pos = {}; let inFull = false, shown = 0;
  function page(html, acts = {}) {
    const back = inFull; inFull = false; leave(); act = acts; document.body.className = '';
    app.innerHTML = `<main class="page">${html}</main><nav class="tabs">${TABS.map(([k, t, i]) => `<button data-a="tab" data-t="${k}" ${k === tab ? 'aria-current="page"' : ''}>${ic(i)}<span>${t}</span></button>`).join('')}</nav>`;
    if (back) window.scrollTo(0, pos[tab] || 0); nav();
  }
  function full(html, acts = {}) {
    if (!inFull) pos[tab] = window.scrollY; inFull = true; shown = performance.now();
    leave(); act = acts; document.body.className = 'focus'; app.innerHTML = html; window.scrollTo(0, 0); nav();
  }
  /* Zurück-Taste und Zurück-Wischen: erst Hinweisfenster, dann Lektion oder Seite, dann Startseite, dann App verlassen */
  let guard = false, mute = false; if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const exitBtn = () => $('.ses>header .x, .ses footer [data-a=ok]');
  function nav() {
    const need = inFull ? !!exitBtn() : tab !== 'home';
    if (need && !guard) { guard = true; history.pushState({ wl: 1 }, ''); } else if (!need && guard) { guard = false; mute = true; history.back(); }
  }
  window.addEventListener('popstate', () => {
    if (mute) { mute = false; return; } guard = false;
    const d = $('dialog.sheet'); if (d) { d.close(); d.remove(); return nav(); }
    if (inFull) { const b = exitBtn(); if (b) b.click(); if (inFull) nav(); } else if (tab !== 'home') { go('home'); window.scrollTo(0, 0); }
  });
  /* Tastatur: Die Lektion passt sich an den sichtbaren Bereich an, damit nichts verdeckt wird */
  if (window.visualViewport) { const vv = visualViewport, fit = () => { const H = document.documentElement; H.style.setProperty('--vh', Math.round(vv.height * vv.scale) + 'px'); H.classList.toggle('kb', vv.scale < 1.05 && /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName) && vv.height < screen.height * 0.72); }; vv.addEventListener('resize', fit); document.addEventListener('focusin', fit); document.addEventListener('focusout', () => setTimeout(fit, 60)); fit(); }
  function go(t = tab) { if (fresher) return location.reload(); tab = t; ({ home, talk, train, words: wordsTab, stats })[t](); }
  /* Nach dem Start kommen Gespräche, Geschichten, Worterklärungen und Spiele Stück für Stück dazu.
     Tippst du vorher auf etwas, das sie braucht, geht es von selbst weiter, sobald alles da ist. */
  let ready = false, loading = null, wanted = null;
  const idle = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 400 }) : setTimeout(f, 30);
  const LIGHT = new Set(['l', 'lang', 'track', 'lvl', 'way', 'wf', 'more', 'say', 'gh', 'b', 'zero', 'r', 'g', 'retry', 'tro', 'set', 'kurs', 'off', 'exp', 'del']);
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(new Error(src)); }; document.body.append(s); });
  const loadRest = () => loading = loading || (async () => {
    for (const t of document.querySelectorAll('script[data-rest]')) { await script(t.getAttribute('src')); t.remove(); if (!wanted) await new Promise(idle); }
    names(); ready = true; document.body.classList.remove('wait'); const f = wanted; wanted = null;
    if (f) f(); else if (!inFull && tab === 'home' && S.state) { const y = window.scrollY; home(); window.scrollTo(0, y); }
    if (S.state) GLOSSAR.warm(L(), words, idle);
  })().catch(() => { loading = null; document.body.classList.remove('wait'); if (wanted) toast('Ein Teil der App wurde nicht geladen. Prüfe die Verbindung und tippe noch einmal.'); wanted = null; });
  app.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
    if (!ready && !LIGHT.has(b.dataset.a) && !(b.dataset.a === 'tab' && b.dataset.t !== 'talk')) { const f = act[b.dataset.a], t = b.dataset; wanted = t.a === 'tab' ? () => go(t.t) : () => f && f(b, e); document.body.classList.add('wait'); return loadRest(); }
    const a = b.dataset.a; if (ses && /^(pick|go)$/.test(a) && performance.now() - shown < 180) return; // Doppeltipp soll nicht die nächste Aufgabe beantworten
    if (a === 'tab') { go(b.dataset.t); window.scrollTo(0, 0); }
    else if (a === 'say') { say(b.dataset.t, b.dataset.slow ? 0.6 : 0.95); b.dataset.slow = b.dataset.slow ? '' : '1'; }
    else if (a === 'w') explain(b.textContent);
    else if (act[a]) act[a](b, e);
  });
  app.addEventListener('submit', e => { e.preventDefault(); if (act.submit) act.submit(e.target); });
  document.addEventListener('keydown', e => { if (keyFn) keyFn(e); });
  function sheet(html, acts) {
    const d = document.createElement('dialog'); d.className = 'sheet'; d.innerHTML = html; document.body.append(d);
    const close = () => { d.close(); d.remove(); };
    d.addEventListener('click', e => { if (e.target === d) return close(); const b = e.target.closest('[data-s]'); if (!b) return; close(); const f = acts[b.dataset.s]; if (f) f(b); });
    d.addEventListener('cancel', () => d.remove());
    d.showModal();
  }
  const ask = (t, sub, yes, fn) => sheet(`<h2>${t}</h2><p>${sub}</p><button class="btn" data-s="y">${yes}</button><button class="btn ghost" data-s="n">Abbrechen</button>`, { y: fn });
  const bar = (p, label) => `<div class="bar" role="img" aria-label="${label || Math.round(p * 100) + ' Prozent'}"><i style="width:${Math.max(0, Math.min(1, p)) * 100}%"></i></div>`;

  /* ---------- Startseite ---------- */
  function syncLine() {
    if (!S.cfg) return `<button class="sync warn" data-a="gh">Noch nicht mit GitHub verbunden</button>`;
    return { sync: '<span class="sync">Speichert auf GitHub …</span>', ok: '<span class="sync">Auf GitHub gespeichert</span>', error: `<button class="sync warn" data-a="retry">Nicht gespeichert: ${esc(S.error)} Erneut versuchen</button>`, local: '' }[S.status];
  }
  S.onstatus = () => { const e = $('#sync'); if (e) e.innerHTML = syncLine(); };
  const syncActs = { gh: () => ghScreen(), retry: () => S.push() };

  function next() {
    const pk = parked(); if (pk) return { label: 'Weitermachen', sub: `Einheit ${pk.s.no || pk.s.n}: ${stepName(pk.s)}, ${Math.round(pk.o.i / pk.o.Q.length * 100)} % geschafft`, run: () => resume(pk) };
    const ids = all().filter(w => w[L()]).map(w => w.id), d = E.due(st(), L(), ids);
    if (d.length >= 40) return { label: 'Wiederholen', sub: `${d.length} Wörter sind wieder dran`, run: () => review(d) };
    const lvl = level || curLevel(), p = path(track, track === 'MAIN' ? lvl : null), n = p.find(n => !nodeDone(n) && !(n.k === 'unit' && !n.u.words.length));
    if (n) return { label: Object.keys(C().words).length ? 'Weiterlernen' : 'Loslegen', sub: nodeTitle(n) + (n.k === 'step' ? `, etwa ${set().minutes || 10} Minuten` : ''), run: () => openNode(n) };
    if (d.length) return { label: 'Wiederholen', sub: `${d.length} Wörter`, run: () => review(d) };
    return { label: 'Schwächen üben', sub: 'Hier ist alles geschafft', run: () => weak() };
  }
  const nodeTitle = n => n.k === 'step' ? `Einheit ${n.s.no || n.s.n}: ${stepName(n.s)}` : n.k === 'talk' ? 'Gespräch: ' + n.d.title : n.k === 'story' ? 'Geschichte: ' + n.g.title : n.k === 'pat' ? 'Sätze: ' + n.p.name : n.k === 'unit' ? n.u.title : n.k === 'gram' ? 'Grammatik: ' + n.g.title : 'Abschlusstest ' + n.level;
  function home() {
    const ids = all().filter(w => w[L()]).map(w => w.id), c = E.count(st(), L(), ids), d = E.day(st()), s = E.streak(st());
    level = level || curLevel();
    const tracks = Object.entries(E.TRACKS).filter(([k]) => !['PLUS', 'TALK'].includes(k) && (k !== 'ME' || mine().length)), n = next();
    page(`
      <header class="top">
        <div class="seg" role="group" aria-label="Sprache">${Object.entries(E.LANGS).map(([k, v]) => `<button data-a="lang" data-l="${k}" aria-pressed="${k === L()}">${v}</button>`).join('')}</div>
        <button class="streak" data-a="tro"><b>Level ${levelOf(GM().xp)}</b> ${rank(levelOf(GM().xp))}</button><button class="x" data-a="set" aria-label="Einstellungen">${ic('gear')}</button>
      </header>
      <section class="now">
        <p class="count"><b>${num(c.learned)}</b> von ${num(c.total)} Wörtern gelernt</p>
        <p class="muted">${c.seen > c.learned ? num(c.seen - c.learned) + ' weitere angefangen. ' : ''}${s ? `${s} ${s === 1 ? 'Tag' : 'Tage'} in Folge gelernt.` : 'Lerne heute, um eine Serie zu starten.'}</p>
        ${picker('Kurs', trackName(track), 'kurs')}
        <button class="btn go" data-a="next"><span>${n.label}</span><small>${esc(n.sub)}</small></button>
        ${E.mistakes(st(), L()).length ? `<button class="link left" data-a="fehler">Meine Fehler ansehen (${E.mistakes(st(), L()).length})</button>` : ''}
        <p id="sync">${syncLine()}</p>
      </section>
      <section class="today">${bar(d.ok / set().goal, `${d.ok} von ${set().goal} richtigen Antworten`)}<p class="muted">${d.ok >= set().goal ? `Tagesziel geschafft, ${d.ok} richtige Antworten. Stark!` : `${d.ok} von ${set().goal} richtigen Antworten heute`}</p><details class="more"><summary>Tagesaufgaben (${quests().filter(q => q.have >= q.n).length} von 3 geschafft)</summary>${questList()}</details></section>
      ${track === 'MAIN' ? `<div class="levels" role="group" aria-label="Stufe">${E.LEVELS.map(l => `<button data-a="lvl" data-k="${l}" aria-pressed="${l === level}">${l}${C().passed[l] ? ic('check') : ''}</button>`).join('')}</div>` : ''}
      ${pipe(path(track, track === 'MAIN' ? level : null))}`, {
      way: () => { whole = !whole; home(); },
      ...syncActs, set: () => settings(), next: () => n.run(), tro: () => trophies(), fehler: () => fehler(),
      lang: b => { set().course = b.dataset.l; level = null; whole = false; S.touch(); home(); warm(); },
      kurs: () => choose('Welcher Kurs?', tracks.map(([k, v]) => { const N = path(k, k === 'MAIN' ? level : null).filter(n => n.k === 'step' || n.k === 'pat' || n.k === 'unit'), A = k === 'MAIN' ? allSteps().map(x => ({ k: 'step', s: x })) : N; return [k, v, `${A.filter(nodeDone).length} von ${A.length} geschafft`]; }), track, k => { track = set().track = k; whole = false; S.touch(); home(); }),
      lvl: b => { level = b.dataset.k; whole = false; home(); },
      node: b => { const n = path(track, track === 'MAIN' ? level : null)[+b.dataset.i]; b.classList.contains('locked') ? locked(n) : openNode(n); }
    });
  }
  /* Der Lernpfad als Rohrleitung: Was geschafft ist, füllt sich. */
  let whole = false;
  const trackName = k => E.TRACKS[k];
  /* Auswahl an einer Stelle: Knopf zeigt, was gewählt ist, und öffnet unten die ganze Liste */
  const picker = (label, value, a) => `<button class="pick" data-a="${a}"><small>${label}</small><b>${value}</b>${ic('down')}</button>`;
  function choose(title, rows, cur, fn) { sheet(`<h2>${title}</h2><div class="rows">${rows.map(([k, t, sub]) => `<button class="row side" data-s="p" data-k="${k}" ${k === cur ? 'aria-current="true"' : ''}><b>${t}</b><small>${sub}</small></button>`).join('')}</div>`, { p: b => fn(b.dataset.k) }); }
  function pipe(every) {
    const Wd = 340, H = 104, X = [52, 288], y = i => 46 + i * H, x = i => X[i % 2], r = 22;
    const seg = i => { const a = x(i), b = x(i + 1), m = y(i) + H / 2, s = Math.sign(b - a); return `V${m - r} Q${a} ${m} ${a + s * r} ${m} H${b - s * r} Q${b} ${m} ${b} ${m + r} V${y(i + 1)}`; };
    const free = track !== 'MAIN', open0 = every.findIndex(n => !nodeDone(n) && !['talk', 'story'].includes(n.k));
    // Lange Wege kürzen: zwei geschaffte Einheiten, dann was als Nächstes kommt
    const from = whole || free || open0 < 4 ? 0 : open0 - 2, to = whole || free ? every.length : Math.min(every.length, Math.max(from + 9, open0 + 7)), nodes = every.slice(from, to), firstOpen = open0 < 0 ? -1 : open0 - from;
    const way = !free && (whole || nodes.length < every.length) ? `<button class="link" data-a="way">${whole ? 'Weg kürzen' : `Ganzen Weg zeigen (${every.length} Stationen, ${every.filter(nodeDone).length} geschafft)`}</button>` : '';
    let d = `M${x(0)} ${y(0)} `, f = d;
    for (let i = 0; i < nodes.length - 1; i++) { d += seg(i); if (nodeDone(nodes[i]) && (firstOpen < 0 || i < firstOpen)) f += seg(i); }
    const h = y(nodes.length - 1) + 58;
    return `${whole ? way : ''}<div class="pipe" style="height:${h}px"><svg viewBox="0 0 ${Wd} ${h}" aria-hidden="true"><path class="p1" d="${d}"/><path class="p2" d="${d}"/><path class="p3" d="${f}"/></svg>
      ${nodes.map((n, i) => {
        const done = nodeDone(n), lock = !free && n.k !== 'test' && firstOpen >= 0 && i > firstOpen && !nodePct(n);
        const inner = n.k === 'step' ? n.s.icon : n.k === 'talk' ? '💬' : n.k === 'story' ? '📖' : n.k === 'pat' ? { now: 'jetzt', past: 'früher', fut: 'bald', cond: 'wenn' }[n.p.time] : n.k === 'unit' ? n.u.icon : n.k === 'gram' ? 'Aa' : n.level;
        const sub = n.k === 'step' ? (done ? `Einheit ${n.s.no || n.s.n}, geschafft` : `Einheit ${n.s.no || n.s.n}${n.s.focus ? ', ' + esc(focusName(n.s.focus.f)) : ''}`) : n.k === 'talk' ? 'Gespräch' : n.k === 'story' ? 'Geschichte' : n.k === 'pat' ? (done ? 'Geschafft' : esc(n.p.hint)) : n.k === 'gram' ? (done ? 'Grammatik, geschafft' : 'Grammatik') : n.k === 'test' ? (done ? 'Bestanden' : 'Boss-Runde: bestehen oder überspringen') : done ? 'Geschafft' : `${n.u.words.length - fresh(n.u).length} von ${n.u.words.length} Wörtern`;
        return `<button class="node ${i % 2 ? 'r' : 'l'} k-${n.k} ${done ? 'done' : ''} ${lock ? 'locked' : ''} ${i === firstOpen ? 'cur' : ''}" style="top:${y(i) - 34}px" data-a="node" data-i="${i + from}">
          <span class="valve" style="--p:${nodePct(n) * 360}deg"><span>${inner}</span></span>
          <span class="lab"><b>${esc(n.k === 'step' ? stepName(n.s) : n.k === 'talk' ? n.d.title : n.k === 'story' ? n.g.title : n.k === 'test' ? 'Test ' + n.level : n.k === 'gram' ? n.g.title : n.k === 'pat' ? n.p.name : n.u.title)}</b><small>${sub}</small></span></button>`;
      }).join('')}</div>${whole ? '' : way}`;
  }
  function locked(n) {
    sheet(`<h2>${esc(nodeTitle(n))}</h2><p>Das kommt später im Lernpfad. Du kannst trotzdem schon anfangen oder die Stufe mit dem Test überspringen.</p>
      <button class="btn" data-s="o">Jetzt schon anfangen</button>${track === 'MAIN' ? `<button class="btn ghost" data-s="t">Test ${level} machen</button>` : ''}<button class="btn ghost" data-s="c">Schließen</button>`,
      { o: () => openNode(n), t: () => test(level) });
  }
  function openNode(n) {
    if (n.k === 'step') { const pk = parked(); return pk && pk.s.id === n.s.id ? resume(pk) : runStep(n.s); } if (n.k === 'talk') return dialogPre(n.d); if (n.k === 'story') return story(n.g);
    if (n.k === 'pat') return patLesson(n.p);
    if (n.k === 'gram') return gramPage(n.g);
    if (n.k === 'test') return test(n.level);
    if (!n.u.words.length) return go('words');
    lesson(n.u);
  }

  /* ---------- Lernsitzung ---------- */
  let ses = null;
  const q = (id, want = 3) => ({ k: 'q', id, want }), intro = id => ({ k: 'intro', id });
  const langIds = () => all().filter(w => w[L()]).map(w => w.id);
  function lesson(u) {
    const nu = fresh(u).slice(0, set().chunk), old = E.due(st(), L(), langIds().filter(i => W(i).unit !== u.id)).slice(0, 3), Q = [];
    let title = u.title, onEnd;
    if (nu.length) {
      Q.push({ k: 'vocab', ids: nu });               // erst alle Wörter im Überblick
      nu.forEach((id, i) => {                        // dann einzeln, Verben mit allen Formen, sofort abfragen
        Q.push(intro(id)); const inf = verbOf(W(id)); if (inf) Q.push({ k: 'conj', inf, de: W(id).de }); if (i) Q.push(q(nu[i - 1], 1.2));
        if (i === nu.length - 1) Q.push(q(id, 1.2));
      });
      if (nu.length >= 4) Q.push({ k: 'match', ids: shuffle(nu).slice(0, 5) });
      shuffle(nu).forEach(id => { Q.push(q(id, 2.5)); const inf = verbOf(W(id)); if (inf) Q.push(verbQ(inf)); });
      shuffle(nu).slice(0, 5).forEach(id => Q.push(q(id, 3.4)));
    } else {
      const s = stage(u), ids = shuffle(u.words).slice(0, 12);
      ids.forEach(id => Q.push({ ...q(id, s ? 4.4 : 3), min: s ? 3 : 2 }));
      title += s ? ' · Meistern' : ' · Festigen';
      onEnd = r => { if (r.ok / r.n >= 0.6) C().units[u.id] = Math.min(2, stage(u) + 1); else r.again = true; };
    }
    Q.push(...extras(nu.length ? 3 : 5, nu.length ? 2 : 1));
    old.forEach(id => Q.splice(3 + Math.random() * (Q.length - 3) | 0, 0, q(id, 3)));
    const g = weakGram()[0]; if (g) Q.splice(Q.length - 2, 0, gq(g));
    run({ title, Q, onEnd });
  }
  const gq = (id, i) => { const g = G(id), n = g.qs.trim().split('\n').length; return { k: 'gram', id, i: i ?? Math.random() * n | 0 }; };
  const weakGram = () => Object.entries(C().gram).filter(([id, v]) => G(id) && (v.due <= Date.now() || v.p < 0.65)).sort((a, b) => a[1].p - b[1].p).map(x => x[0]);
  function review(ids) {
    const Q = ids.slice(0, 18).map(id => q(id, 4)); weakGram().slice(0, 3).forEach((g, i) => Q.splice(5 * (i + 1), 0, gq(g)));
    extras(6, 0).forEach((x, i) => Q.splice(3 + i * 4, 0, x));
    run({ title: 'Wiederholen', Q });
  }
  function weak(ids) {
    const h = ids || E.hard(st(), L(), langIds()).slice(0, 10), gr = ids ? [] : weakGram().slice(0, 2), Q = [];
    h.forEach(id => Q.push(q(id, 1.6))); if (h.length >= 4) Q.push({ k: 'match', ids: h.slice(0, 5) }); shuffle(h).forEach(id => Q.push(q(id, 3.4)));
    gr.forEach(g => Q.push({ k: 'rule', id: g }, gq(g), gq(g)));
    if (!Q.length) return toast('Noch keine Schwächen gefunden. Lerne erst ein paar Wörter.');
    run({ title: 'Schwächen üben', Q });
  }
  function test(lvl, place) {
    const ids = KURS.unitsOf(lvl).flatMap(i => U(i).words);
    const n = place ? 8 : 16, Q = shuffle(ids).slice(0, n).map((id, i) => ({ k: 'q', id, type: i % 3 === 2 && !place ? 'type' : i % 2 ? 'mcD' : 'mcT' }));
    if (!place) shuffle(gramOf(lvl)).slice(0, 4).forEach(g => Q.push(gq(g.id)));
    run({
      title: place ? 'Einstufung ' + lvl : 'Test ' + lvl, Q, test: true, finish: r => {
        const ok = r.ok / r.n >= 0.8;
        if (ok) {
          C().passed[lvl] = 1;
          const now = Date.now();
          ids.forEach((id, i) => { const w = C().words[id]; if (!w) C().words[id] = { s: 3, ef: 1, due: now + E.DAY * (2 + i % 12), ok: 1, bad: 0, last: now, skip: 1 }; });
          KURS.unitsOf(lvl).forEach(i => C().units[i] = 2); level = null;
        }
        const nx = E.LEVELS[E.LEVELS.indexOf(lvl) + 1];
        if (place) return { h: ok ? `${lvl} kannst du schon` : `Du startest bei ${lvl}`, p: ok && nx ? `Die Stufe gilt als bestanden. Weiter mit ${nx}?` : 'Hier lernst du am meisten dazu.', more: ok && nx ? ['Weiter mit ' + nx, () => test(nx, true)] : null };
        return ok ? { h: `${lvl} bestanden`, p: nx ? `${r.ok} von ${r.n} richtig. ${nx} ist jetzt dran.` : `${r.ok} von ${r.n} richtig. Du hast alle Stufen geschafft.` }
          : { h: 'Noch nicht bestanden', p: `${r.ok} von ${r.n} richtig, nötig sind 80 %. Die falschen Wörter kommen jetzt öfter.` };
      }
    });
  }
  function run(o) { ses = { i: 0, ok: 0, n: 0, adj: 0, rowBad: 0, fam: {}, missed: [], combo: GM().combo || 0, xp: 0, lv0: levelOf(GM().xp), fx: GM().fixed || 0, wrong: new Set(), start: { ...E.count(st(), L(), langIds()) }, last: null, ...o }; step(); }
  function quit() { const back = () => { park(true); ses = null; S.push(); go(); }; ses.n ? ask('Lektion beenden?', ses.course ? 'Du kannst später genau hier weitermachen.' : 'Deine Antworten bis hierhin bleiben gespeichert.', 'Beenden', back) : back(); }
  function frame(body, foot = '') {
    full(`<div class="ses"><header><button class="x" data-a="quit" aria-label="Beenden">${ic('x')}</button>${bar(ses.i / ses.Q.length, `Aufgabe ${ses.i + 1} von ${ses.Q.length}`)}${ses.course && ses.Q[ses.i].k !== 'plan' ? `<small class="min">${ses.Q[ses.i].part || 'Sätze'}<br>noch ${Math.max(1, Math.round(ses.Q.slice(ses.i).reduce((n, x) => n + secs(x), 0) * pace() / 60))} Min.</small>` : ''}</header>
      <section class="task">${body}</section><footer id="foot">${foot}</footer></div>`, { quit });
  }
  function step() {
    $('#toast').classList.remove('on');
    { const now = Date.now(); if (ses.tItem) ses.active = (ses.active || 0) + Math.min(60, (now - ses.tItem) / 1000); ses.tItem = now; }
    if (ses.course && ses.active > (set().minutes || 10) * 60) ses.Q = ses.Q.filter((x, i) => i < ses.i || !x.opt); // Zeit um: freiwillige Wiederholungen weglassen
    if (ses.i >= ses.Q.length) return finish();
    park();
    helpCard();
    const it = ses.Q[ses.i]; ({ intro: vIntro, q: vWord, match: vMatch, gram: vGram, rule: vRule, verb: vVerb, gen: vGen, patrule: vPatRule, multi: vMulti, vocab: vVocab, conj: vConj, plan: vPlan, merk: vMerk, quiz: vQuiz, line: vLine, kollo: vKollo, klang: vKlang, reply: vReply, table: vTable })[it.k](it);
  }
  const adv = () => { ses.i++; step(); };
  function finish() {
    const s = ses; s.ended = true; if (s.course) unpark(); ses = null; if (s.onEnd) s.onEnd(s);
    if (s.course && s.active > 60) { const est = s.Q.reduce((n, x) => n + secs(x), 0); st().pace = +((st().pace || 1) * 0.6 + Math.max(0.5, Math.min(2.2, s.active / est)) * 0.4).toFixed(2); } // eigenes Tempo lernen
    const r = s.finish ? s.finish(s) : null, acc = s.n ? (s.clean || 0) / s.n : 1, stars = !s.n ? 0 : acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1, dd = E.day(st());
    GM().lessons = (GM().lessons || 0) + 1; dd.lessons = (dd.lessons || 0) + 1; GM().streak = Math.max(GM().streak || 0, E.streak(st()));
    if (stars === 3 && s.n >= 5) { GM().perfect = (GM().perfect || 0) + 1; dd.perfect = (dd.perfect || 0) + 1; }
    ses = s; gainXp(10 + stars * 10); const rew = settle(), lv = levelOf(GM().xp), up = lv > s.lv0; ses = null; if (up) rew.unshift({ icon: '🚀', t: `Aufgestiegen: Level ${lv}`, s: rank(lv) !== rank(s.lv0) ? `Dein neuer Rang: ${rank(lv)}` : rank(lv) });
    S.touch(); S.push(); sfx(stars > 1 || up ? 'win' : 'fix');
    const say1 = s.again ? 'Gut durchgehalten!' : pickOf(stars === 3 ? ['Überragend!', 'Meisterhaft!', 'Fehlerfrei stark!', 'Das sitzt richtig!'] : stars === 2 ? ['Stark gemacht!', 'Richtig gut!', 'Super Runde!'] : ['Gut durchgehalten!', 'Dranbleiben lohnt sich!', 'Weiter so!']);
    const c = E.count(st(), L(), langIds()), neu = c.seen - s.start.seen, gel = c.learned - s.start.learned, ds = [...s.wrong].slice(0, 5).map(W).filter(Boolean);
    full(`<div class="ses end">${stars > 1 || up ? party() : ''}<section class="task">${s.test ? '' : starRow(stars)}<h1>${r ? r.h : say1}</h1><p>${r ? r.p : `${s.ok} von ${s.n} Antworten richtig.${s.again ? ' Ab 60 % geht es weiter, deshalb kommt diese Runde noch einmal.' : ''}`}</p>${s.course ? `<p class="muted">${(m => m + (m === 1 ? ' Minute' : ' Minuten'))(Math.max(1, Math.round((s.active || 0) / 60)))} gelernt. ${s.again ? '' : s.next}</p>` : ''}
      <p class="gain">+${s.xp} Punkte</p>${xpBar()}${rewardList(rew)}
      ${r ? '' : `<dl class="facts"><div><dt>Neue Wörter</dt><dd>${Math.max(0, neu)}</dd></div><div><dt>Neu gelernt</dt><dd>${Math.max(0, gel)}</dd></div><div><dt>Gelernt gesamt</dt><dd>${num(c.learned)}</dd></div></dl>`}
      ${ds.length ? `<h2>Kommt bald wieder dran</h2><ul class="plain">${ds.map(w => `<li><b>${esc(E.show(w, L()))}</b> ${de(w.de)}</li>`).join('')}</ul>` : ''}</section>
      <footer>${s.missed.length ? `<button class="btn ghost" data-a="redo">Fehler wiederholen (${s.missed.length})</button>` : ''}${r && r.more ? `<button class="btn" data-a="more">${r.more[0]}</button><button class="btn ghost" data-a="ok">Hier anfangen</button>` : `<button class="btn" data-a="ok">Weiter</button>`}</footer></div>`,
      { redo: () => run({ title: 'Fehler wiederholen', Q: s.missed.slice(0, 15).map(x => ({ ...x, tries: 0 })) }), ok: () => { go(); window.scrollTo(0, 0); }, more: () => r.more[1]() });
    keyFn = e => { if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); $('footer [data-a=more], footer [data-a=ok]').click(); } };
  }

  /* Ergebnis einer Antwort zeigen und die Sitzung anpassen */
  function result(ok, { sol, note, why, it, speak, retry, fix, html, show }) {
    if ((!ok || fix) && !ses.missed.some(x => JSON.stringify([x.k, x.id, x.sid, x.n, x.v, x.i, x.tense, x.p]) === JSON.stringify([it.k, it.id, it.sid, it.n, it.v, it.i, it.tense, it.p]))) ses.missed.push({ ...it, type: undefined, mode: undefined });
    if (ok && !fix) { ses.combo++; gainXp(10 + Math.min(10, ses.combo)); } else { if (fix) gainXp(5); else gainXp(1); ses.combo = 0; }
    GM().combo = ses.combo; GM().best = Math.max(GM().best || 0, ses.combo); { const d = E.day(st()); d.combo = Math.max(d.combo || 0, ses.combo); }
    const cheer = praise(ok, fix); ses.fx = GM().fixed || 0; sfx(ok ? fix ? 'fix' : 'ok' : 'bad');
    ses.n++; if (ok) { if (!fix) ses.clean = (ses.clean || 0) + 1; ses.ok++; ses.rowBad = 0; if (ses.adj < 0) ses.adj += 0.25; }
    else {
      ses.rowBad++; if (ses.rowBad >= 2) ses.adj = Math.max(-1.2, ses.adj - 0.6);   // zu schwer: leichter weiter
      if (!ses.test && (it.tries || 0) < 2) ses.Q.splice(Math.min(ses.Q.length, ses.i + 4), 0, { ...it, type: undefined, i: undefined, sid: undefined, mode: undefined, tries: (it.tries || 0) + 1, want: Math.max(1, (it.want || 3) - 1), min: 0 });
      if (it.k === 'gram' && !ses.test) { ses.fam[it.id] = (ses.fam[it.id] || 0) + 1; if (ses.fam[it.id] === 2) ses.Q.splice(ses.i + 1, 0, { k: 'rule', id: it.id }); }
    }
    if (fix && !ses.test && it.k === 'gen' && (it.tries || 0) < 2) ses.Q.splice(Math.min(ses.Q.length, ses.i + 5), 0, { ...it, sid: undefined, mode: undefined, tries: (it.tries || 0) + 1 }); // gleiches Muster, neuer Satz
    S.touch();
    const f = $('#foot'); f.className = ok ? 'good' : 'bad';
    f.innerHTML = `<div class="fb" role="status"><b>${ok ? cheer : 'Richtig wäre'}${ok && ses.combo > 2 ? ` <i class="combo">${ses.combo}×</i>` : ''}</b>${!ok || note || fix || show ? `<span class="sol">${['gen', 'line', 'multi', 'kollo', 'klang', 'gram', 'reply'].includes(it.k) || / /.test(sol) ? tw(sol) : esc(sol)}</span>` : ''}${note ? `<span>${esc(note)}</span>` : ''}${why ? `<span>${esc(why)}</span>` : ''}${html || ''}${ok ? '' : `<small class="cheer">${cheer}</small>`}</div>
      <button class="btn" data-a="go">Weiter</button>${!ok && !ses.test ? '<button class="btn ghost" data-a="again">Gleich noch einmal</button>' : ''}${retry && !ok ? '<button class="link" data-a="fix">Meine Antwort war auch richtig</button>' : ''}`;
    if (speak && canSay()) say(speak);
    let t; const g = () => { clearTimeout(t); adv(); };
    act = { quit, go: g, again: () => { ses.Q.splice(ses.i + 1, 0, { ...it, type: undefined, mode: undefined, tries: 9 }); g(); }, fix: () => { retry(); g(); } };
    keyFn = e => { if (e.key === 'Enter') { e.preventDefault(); g(); } };
    if (ok && !note && !why && !fix && !html && set().auto) t = setTimeout(() => ses && g(), (speak && canSay() ? 1500 : 950) + (show ? 900 : 0));
    cleanup = () => clearTimeout(t);
    document.querySelectorAll('.task input, .task textarea, .task .opt, .task .tile, .task form .btn').forEach(x => { if (x.id === 'in' && ok) x.readOnly = true; else x.disabled = true; }); $('.ses').classList.add('done');
  }

  function vIntro(it) {
    const w = W(it.id), l = L(), t = E.show(w, l), alt = w[l].split('/').slice(1).join(', ');
    E.seen(st(), l, it.id); S.touch();
    frame(`<p class="do">Neues Wort</p>${PIC(w) ? `<p class="bigpic" aria-hidden="true">${PIC(w)}</p>` : ''}<div class="word"><h1 lang="${l}">${esc(t)}</h1>${spk(t, 1)}</div><p class="mean">${de(w.de)}</p>${alt ? `<p class="muted">auch: ${esc(alt)}</p>` : ''}
      ${w.s ? `<div class="ex"><p lang="${l}">${tw(w.s[l])}</p><p class="muted">${esc(w.s.de)}</p></div>` : ''}`, `<button class="btn" data-a="go">Weiter</button>`);
    act = { quit, go: adv }; keyFn = e => { if (e.key === 'Enter') { e.preventDefault(); adv(); } };
    if (canSay()) say(t);
  }

  let knownSet = {};
  const known = () => knownSet[L()] = knownSet[L()] || new Set(Object.values(words).flatMap(w => w[L()].split('/').map(x => E.noArt(E.norm(x), L()))));
  const PIC = w => w && BILDER[w.de.replace(/^(der|die|das) /, '').replace(/ ?\(.*/, '').trim()];
  const can = w => t => (t !== 'pic' || PIC(w)) && (t !== 'listenMc' && t !== 'listenType' || canSay()) && (t !== 'speak' || (set().mic && SR)) && (t !== 'build' || !w.s || E.plain(w.s[L()]).split(' ').length > 2);

  function vWord(it) {
    const l = L(), c = C(), w = W(it.id); if (!w) return adv();
    const rec = c.words[it.id], type = it.type || E.pickType(c, w, Math.max(it.min || 0, E.target(rec, it.want, ses.adj)), can(w), ses.last);
    ses.last = type;
    const t = E.show(w, l), T = w[l].split('/').map(s => s.trim()), sent = w.s && E.plain(w.s[l]);
    const done = (ok, x = {}) => {
      const before = JSON.stringify([c.words[it.id], c.err]);
      E.record(st(), l, it.id, ok && !x.fix, { type, err: x.err, mixId: x.mixId, half: x.fix });
      if (!ok || x.fix) { ses.wrong.add(it.id); E.miss(st(), l, 'w:' + it.id, x.given); } else E.hit(st(), l, 'w:' + it.id);
      const mix = x.mixId && W(x.mixId);
      result(ok, {
        it, sol: x.sol || t, note: x.note, fix: x.fix, show: x.show, speak: x.speak || (E.TYPES[type].sent ? sent : t),
        why: mix ? `„${E.show(mix, l)}“ heißt „${mix.de}“.` : x.why,
        retry: x.typed && (() => { const [r, er] = JSON.parse(before); if (r) c.words[it.id] = r; c.err = er; const d = E.day(st()); d.bad = Math.max(0, d.bad - 1); E.record(st(), l, it.id, true, { type }); ses.ok++; ses.wrong.delete(it.id); delete c.mist['w:' + it.id]; ses.missed = ses.missed.filter(z => z.id !== it.id); const j = ses.Q.findIndex((z, k) => k > ses.i && z.id === it.id && z.tries === (it.tries || 0) + 1); if (j > 0) ses.Q.splice(j, 1); S.touch(); })
      });
    };
    const mc = (head, field) => {
      const pool = all().filter(x => x[l]), ds = E.distractors(pool, w, l, 3, c.conf, field), opts = shuffle([w, ...ds]);
      frame(`${head}<div class="opts">${opts.map((o, i) => `<button class="opt" data-a="pick" data-i="${i}" ${field === 'de' ? '' : `lang="${l}"`}>${field === 'de' ? de(o.de) : esc(E.show(o, l))}</button>`).join('')}</div>`);
      const pick = b => { const o = opts[+b.dataset.i], ok = o.id === w.id; b.classList.add(ok ? 'yes' : 'no'); if (!ok) document.querySelectorAll('.opt')[opts.indexOf(w)].classList.add('yes'); done(ok, { mixId: ok ? null : o.id, given: ok ? null : field === 'de' ? o.de : E.show(o, l), sol: field === 'de' ? `${t} = ${w.de}` : t }); };
      act = { quit, pick }; keyFn = e => { const b = document.querySelectorAll('.opt')[+e.key - 1]; if (b) pick(b); };
    };
    const typed = (head, answers, o = {}) => {
      let bad = null, twice = false;
      frame(`${head}<p id="mask" class="mask" lang="${l}" aria-live="polite"></p><form><input id="in" lang="${l}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${LN()}" aria-label="Deine Antwort"><button class="btn">Prüfen</button></form><button class="link" data-a="dunno">Weiß ich nicht</button>`);
      const inp = $('#in'); inp.focus();
      act = { quit, submit: () => { if (!inp.value.trim()) return inp.focus(); o.grade ? o.grade(inp.value) : (() => { const r = E.check(inp.value, answers, l, { strict: o.strict, known: known() }); let mixId; if (r.err === 'mixup') { const n = E.norm(inp.value); const m = all().find(x => x[l] && x[l].split('/').some(y => E.noArt(E.norm(y), l) === E.noArt(n, l))); mixId = m && m.id; }
        const tw2 = !r.ok && !o.strict && !twice && mixId && mixId !== w.id && E.twin(W(mixId), w); // gleiches deutsches Wort, andere Bedeutung: zählt nicht als Fehler
        if (tw2) { twice = true; $('#mask').innerHTML = `<b>${esc(E.mask('', r.best))}</b><small>„${esc(inp.value.trim())}“ stimmt für „${esc(W(mixId).de)}“. Hier ist „${esc(w.de)}“ gesucht.</small>`; inp.value = ''; return inp.focus(); }
        if (!r.ok && !bad && !ses.test) { // zweiter Versuch: richtige Buchstaben bleiben stehen
          bad = { given: inp.value, mixId }; const mw = mixId && W(mixId);
          $('#mask').innerHTML = `<b>${esc(E.mask(inp.value, r.best))}</b><small>${r.err === 'article' ? 'Nur der Artikel stimmt nicht.' : mw ? `„${esc(inp.value.trim())}“ heißt „${esc(mw.de)}“.` : 'Fast. Fülle die fehlenden Buchstaben aus.'}</small>`;
          inp.value = ''; return inp.focus();
        }
        done(r.ok, { ...r, mixId, fix: r.ok && !!bad, given: bad ? bad.given : inp.value, err: bad && r.ok ? 'spelling' : r.err, sol: o.sol || r.best, typed: true }); })(); }, dunno: () => done(false, { given: bad && bad.given, err: 'meaning', sol: o.sol || answers[0] }) };
    };
    const H = (d, body) => `<p class="do">${d}</p>${body}`;
    const P = h => `<div class="word"><h1>${h}</h1></div>`;
    const cz = w.s && E.cloze(w.s[l]), czH = () => H('Was fehlt?', `<p class="sent" lang="${l}">${tw(cz.html)}</p><p class="muted">${esc(w.s.de)}</p>`);
    const V = {
      pic: () => { // Wort lesen und hören, das passende Bild antippen
        const o = [w]; for (const x of shuffle(all().filter(x => x[l] && PIC(x)))) { if (o.length === 4) break; if (!o.some(y => PIC(y) === PIC(x)) && (x.unit === w.unit || o.length > 1 || Math.random() < 0.3)) o.push(x); }
        const opts = shuffle(o); frame(H('Welches Bild passt?', `<div class="word"><h1 lang="${l}">${esc(t)}</h1>${spk(t)}</div>`) + `<div class="pics">${opts.map((x, i) => `<button class="opt" data-a="pick" data-i="${i}" aria-label="Bild ${i + 1}">${PIC(x)}</button>`).join('')}</div>`); if (canSay()) say(t);
        const pick = b => { const x = opts[+b.dataset.i], ok = x.id === w.id; b.classList.add(ok ? 'yes' : 'no'); if (!ok) document.querySelectorAll('.opt')[opts.indexOf(w)].classList.add('yes'); done(ok, { mixId: ok ? null : x.id, given: ok ? null : x.de, sol: `${t} = ${w.de}` }); };
        act = { quit, pick }; keyFn = e => { const b = document.querySelectorAll('.opt')[+e.key - 1]; if (b) pick(b); };
      },
      mcT: () => { mc(H('Was bedeutet das?', `<div class="word"><h1 lang="${l}">${esc(t)}</h1>${spk(t)}</div>`), 'de'); if (canSay()) say(t); },
      mcD: () => mc(H(`Wie heißt das auf ${LN()}?`, P(de(w.de))), 't'),
      listenMc: () => { mc(H('Was hörst du?', `<div class="word">${spk(t, 1)}</div>`), 'de'); say(t); },
      clozeMc: () => {
        const ds = E.distractors(all().filter(x => x.s && x[l] && x.unit === w.unit), w, l, 3, c.conf).map(x => ({ id: x.id, a: E.cloze(x.s[l]).answer })), opts = shuffle([{ id: w.id, a: cz.answer }, ...ds.filter((x, i, a) => E.norm(x.a) !== E.norm(cz.answer) && a.findIndex(y => E.norm(y.a) === E.norm(x.a)) === i)]);
        frame(`${czH()}<div class="opts">${opts.map((o, i) => `<button class="opt" lang="${l}" data-a="pick" data-i="${i}">${esc(lc(o.a))}</button>`).join('')}</div>`);
        const pick = b => { const o = opts[+b.dataset.i], ok = o.id === w.id; b.classList.add(ok ? 'yes' : 'no'); done(ok, { mixId: ok ? null : o.id, given: o.a, sol: cz.answer }); };
        act = { quit, pick }; keyFn = e => { const b = document.querySelectorAll('.opt')[+e.key - 1]; if (b) pick(b); };
      },
      type: () => typed(H(`Schreib es auf ${LN()}`, P(de(w.de))), T, { sol: t }),
      clozeType: () => typed(czH(), [cz.answer], { strict: true }),
      listenType: () => { typed(H('Schreib, was du hörst', `<div class="word">${spk(t, 1)}</div>`), [t]); say(t); },
      translate: () => writeTask({ head: H(`Übersetze ins ${LN()}e`, `<p class="sent">${esc(w.s.de)}</p>`), alts: [w.s[l]] }, r => done(r.ok, { ...r, typed: true, err: r.ok && !r.fix ? null : 'form' })),
      build: () => it.keep === 'sort' || Math.random() < 0.4 ? sortTask({ head: H('Ordne die Wörter', `<p class="sent">${esc(w.s.de)}</p>`), sol: sent }, r => done(r.ok, { ...r, typed: true, err: r.ok && !r.fix ? null : 'order' })) : buildTask({ head: H('Bilde den Satz', `<p class="sent">${esc(w.s.de)}</p>`), sol: sent, extra: shuffle(all().filter(x => x.s && x.unit === w.unit && x.id !== w.id)).slice(0, 3).map(x => E.plain(x.s[l])).join(' ') }, r => done(r.ok, { ...r, typed: true, err: r.ok && !r.fix ? null : 'order' })),
      speak: () => {
        frame(H(`Sag es auf ${LN()}`, P(de(w.de))) + `<button class="mic" data-a="mic" aria-label="Sprechen">${ic('mic')}</button><p class="muted" id="hint">Tippe auf das Mikrofon und sprich.</p>`, '<button class="link" data-a="skip">Kann gerade nicht sprechen</button>');
        let r; act = { quit, skip: () => { set().mic = false; step(); }, mic: b => {
          b.classList.add('on'); $('#hint').textContent = 'Ich höre zu …';
          r = listen(alts => { if (!ses) return; const ok = alts.some(a => E.check(a, T, l).ok || E.similar(a, t) > 0.79); done(ok, { sol: t, why: ok ? null : `Verstanden: „${alts[0]}“`, typed: true }); }, m => { if ($('#hint')) { $('#hint').textContent = m; b.classList.remove('on'); } });
        } };
        cleanup = () => { try { r && r.abort(); } catch (e) { } };
      }
    };
    V[type]();
  }

  /* Gespräch fortsetzen: Was antwortest du? */
  function replyItem(any) {
    const mx = any ? Math.max(1, lvI()) : lvI(), P = DIALOGE.filter(d => E.LEVELS.indexOf(d.level) <= mx).flatMap(d => d.lines.map((z, n) => ({ d, n })).filter(({ n }) => d.lines[n].r === 'P' && d.lines[n + 1] && d.lines[n + 1].r === 'U'));
    if (!P.length) return null; const x = pickOf(P); return { k: 'reply', id: x.d.id, n: x.n };
  }
  function vReply(it) {
    const l = L(), D = DIALOGE.find(d => d.id === it.id), p = D.lines[it.n], a = D.lines[it.n + 1];
    // falsche Antworten: eigenständige Sätze aus anderen Gesprächen, keine, die überall passen würden
    const pool = shuffle(DIALOGE.filter(d => d.id !== D.id).flatMap(d => d.lines.filter(z => z.r === 'U' && z.de.split(' ').length > 4 && !/^(Ja|Nein|Danke|Gern|Gut|Super|Perfekt|Hier|Nat|Sehr|Viel|In Ordnung|Schön|Das|Warum|Mir|Es tut|Und|Toll|Dann|Vers|Stimmt|Wie schön)/.test(z.de)).map(z => ({ z, v: Math.abs(E.LEVELS.indexOf(d.level) - E.LEVELS.indexOf(D.level)) })))).sort((x, y) => x.v - y.v).slice(0, 10);
    const o = shuffle([a, ...shuffle(pool).slice(0, 2).map(x => x.z)]);
    frame(`<p class="do">Was passt als Antwort?</p><div class="msg them"><small>${D.who}</small><p lang="${l}">${tw(p[l][0])}</p>${spk(p[l][0])}</div><div class="opts">${o.map((z, i) => `<button class="opt" lang="${l}" data-a="pick" data-i="${i}">${esc(z[l][0])}</button>`).join('')}</div>`); if (canSay()) say(p[l][0]);
    const pick = b => { const z = o[+b.dataset.i], ok = z === a; b.classList.add(ok ? 'yes' : 'no'); if (!ok) document.querySelectorAll('.opt')[o.indexOf(a)].classList.add('yes'); E.day(st())[ok ? 'ok' : 'bad']++; result(ok, { it, sol: a[l][0], speak: a[l][0], html: `<span>${esc(p.de)} ${esc(a.de)}</span>` }); };
    act = { quit, pick }; keyFn = e => { const b = document.querySelectorAll('.opt')[+e.key - 1]; if (b) pick(b); };
  }
  function vMatch(it) {
    const l = L(), ws = it.pairs ? it.pairs.map(r => ({ id: 'aux:' + r.key, de: r.de, t: r.t })) : it.ids.map(W).filter(Boolean), name = w => w.t || E.show(w, l), A = shuffle(ws), B = shuffle(ws), ear = canSay() && (it.ear || (it.ear === undefined && Math.random() < 0.25)); let sel = null, left = ws.length; it.ear = !!ear;
    frame(`<p class="do">${ear ? 'Hör zu und finde die Paare' : 'Finde die Paare'}</p><div class="match"><div>${A.map(w => `<button class="opt" data-a="m" data-s="a" data-id="${esc(w.id)}">${de(w.de)}</button>`).join('')}</div><div lang="${l}">${B.map(w => `<button class="opt" data-a="m" data-s="b" data-id="${esc(w.id)}" ${ear ? `aria-label="Anhören"` : ''}>${ear ? ic('vol') : esc(name(w))}</button>`).join('')}</div></div>`);
    act = { quit, m: b => {
      if (ear && b.dataset.s === 'b') say(name(ws.find(w => w.id === b.dataset.id)));
      if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
      const s = sel; sel = null; s.classList.remove('sel');
      if (s.dataset.id === b.dataset.id) { [s, b].forEach(x => { x.classList.add('yes'); x.disabled = true; if (ear && x.dataset.s === 'b') x.textContent = name(ws.find(w => w.id === x.dataset.id)); }); ses.n++; ses.ok++; ses.clean = (ses.clean || 0) + 1; if (it.pairs) { const a = C().aux[b.dataset.id.slice(4)]; if (a) { a.n++; a.last = Date.now(); } E.day(st()).ok++; } else E.record(st(), l, b.dataset.id, true, { type: 'mcT' }); if (!--left) { S.touch(); const id = setTimeout(adv, 500); cleanup = () => clearTimeout(id); } }
      else { [s, b].forEach(x => { x.classList.add('no'); setTimeout(() => x.classList.remove('no'), 500); }); if (it.pairs) return; const k = [s.dataset.id, b.dataset.id].sort().join('~'); C().conf[k] = (C().conf[k] || 0) + 1; }
    } };
  }
  const ruleHtml = g => `<p class="when">${g.when}</p><div class="rule">${g.body}</div><div class="ex">${g.ex.map(([a, b]) => `<p lang="${g.lang}"><b>${tw(a)}</b></p><p class="muted">${esc(b)}</p>`).join('')}</div>`;
  function vRule(it) {
    const g = G(it.id); frame(`<p class="do">Kurz erklärt</p><h1>${g.title}</h1>${ruleHtml(g)}`, `<button class="btn" data-a="go">Verstanden</button>`);
    act = { quit, go: adv }; keyFn = e => { if (e.key === 'Enter') { e.preventDefault(); adv(); } };
  }
  function vGram(it) {
    const g = G(it.id), qs = g.qs.trim().split('\n'), i = it.i ?? Math.random() * qs.length | 0, p = qs[i].split('|'), why = p.pop(), [s, ...o] = p, opts = shuffle(o); it.i = i;
    frame(`<p class="do">${g.title}</p><p class="sent" lang="${g.lang}">${tw(s)}</p><div class="opts">${opts.map((x, i) => `<button class="opt" lang="${g.lang}" data-a="pick" data-i="${i}">${esc(x)}</button>`).join('')}</div>`);
    const pick = b => {
      const a = opts[+b.dataset.i], ok = a === o[0]; b.classList.add(ok ? 'yes' : 'no'); E.recordGram(st(), g.lang, g.id, ok); it.i = i; ok ? E.hit(st(), g.lang, `g:${g.id}:${i}`) : E.miss(st(), g.lang, `g:${g.id}:${i}`, a);
      const f = s.replace('___', o[0] === '–' ? '' : o[0]).replace(/\s+/g, ' ');
      result(ok, { it, sol: f, why, speak: /→/.test(f) ? null : f.replace(/\(.*?\)/g, '') });
    };
    act = { quit, pick }; keyFn = e => { const b = document.querySelectorAll('.opt')[+e.key - 1]; if (b) pick(b); };
  }
  function gramPage(g, back) {
    const n = g.qs.trim().split('\n').length;
    full(`<div class="ses"><header><button class="x" data-a="b" aria-label="Zurück">${ic('back')}</button><span class="muted">Grammatik ${g.level}</span></header><section class="task"><h1>${g.title}</h1>${ruleHtml(g)}${glossBox(g.qs.trim().split('\n').map(x => { const p = x.split('|'); return p[0].replace('___', p[1]); }))}</section><footer><button class="btn" data-a="go">Üben</button></footer></div>`,
      { b: () => back ? back() : go(), go: () => run({ title: g.title, Q: shuffle([...Array(n).keys()]).map(i => gq(g.id, i)), onEnd: () => { const r = C().gram[g.id]; if (r && r.s < 1 && r.p > 0.6) r.s = 1; } }) });
    window.scrollTo(0, 0);
  }

  /* ---------- Spiel: Lob, Punkte, Ränge, Tagesaufgaben, Abzeichen ---------- */
  const GM = () => st().game, RANKS = ['Einsteiger', 'Lehrling', 'Geselle', 'Fachkraft', 'Techniker', 'Meister', 'Ingenieur', 'Experte', 'Sprachprofi', 'Legende'];
  const need = n => Math.round(250 * Math.pow(n - 1, 1.65)), levelOf = xp => { let n = 1; while (need(n + 1) <= xp) n++; return n; };
  const rank = n => RANKS[Math.min(RANKS.length - 1, (n - 1) / 4 | 0)], lvlPct = xp => { const n = levelOf(xp); return (xp - need(n)) / (need(n + 1) - need(n)); };
  const pickOf = a => a[Math.random() * a.length | 0];
  const PRAISE = ['Richtig!', 'Stark!', 'Sitzt!', 'Genau so!', 'Sehr gut!', 'Klasse!', 'Sauber!', 'Perfekt!', 'Super gemacht!', 'Volltreffer!', 'Läuft bei dir!', 'Bravo!'];
  const PFIX = ['Gut verbessert!', 'Selbst gefunden!', 'Dranbleiben zahlt sich aus!', 'Beim zweiten Mal geschafft!'];
  const COMBO = { 3: 'Drei in Folge!', 5: 'Fünf in Folge. Stark!', 10: 'Zehn in Folge. Du bist im Fluss!', 15: 'Fünfzehn in Folge. Beeindruckend!', 20: 'Zwanzig in Folge. Unglaublich!', 30: 'Dreißig in Folge. Meisterhaft!', 50: 'Fünfzig in Folge. Legendär!' };
  const CHEER = ['Nicht schlimm, genau so lernt man.', 'Das kommt gleich noch einmal.', 'Fast. Beim nächsten Mal hast du es.', 'Fehler gehören dazu.'];
  function praise(ok, fix) { // nennt, was gerade gut war
    if (!ok) return pickOf(CHEER); if (fix) return pickOf(PFIX);
    if (GM().fixed > (ses.fx ?? GM().fixed)) return 'Fehler besiegt! Den kannst du jetzt.';
    return COMBO[ses.combo] || pickOf(PRAISE);
  }
  let ac; function sfx(kind) {
    if (set().sfx === false) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      const N = { ok: [[660, 0], [880, 0.07]], fix: [[587, 0], [698, 0.08]], bad: [[220, 0]], win: [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.3]] }[kind];
      for (const [f, t] of N) { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.08, s + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.22); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + 0.24); }
    } catch (e) { }
  }
  function gainXp(n) { GM().xp += n; const d = E.day(st()); d.xp = (d.xp || 0) + n; if (ses) ses.xp += n; }
  const QUEST = [
    ['ok', 30, 'richtige Antworten'], ['sent', 12, 'Sätze bilden'], ['combo', 10, 'Antworten in Folge richtig'], ['fixed', 3, 'alte Fehler besiegen'], ['lessons', 2, 'Einheiten abschließen'],
    ['neu', 10, 'neue Wörter anfangen'], ['games', 1, 'Spiel spielen'], ['perfect', 1, 'Lektion mit drei Sternen'], ['talk', 1, 'Gespräch oder Geschichte']
  ];
  function quests() { // jeden Tag drei andere, aus dem Datum berechnet
    const k = E.dayKey(); let h = [...k].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7); const pool = [...QUEST], out = [];
    if (E.mistakes(st(), L()).length < 3 && !(E.day(st()).fixed)) pool.splice(3, 1);
    while (out.length < 3) { h = (h * 1103515245 + 12345) >>> 0; out.push(pool.splice((h >>> 8) % pool.length, 1)[0]); }
    return out.map(([key, n, t]) => ({ key, n, t, have: Math.min(n, E.day(st())[key] || 0) }));
  }
  function settle() { // Belohnungen prüfen. Liefert neue Tagesaufgaben und Abzeichen
    const d = E.day(st()), out = [];
    for (const q of quests()) if (q.have >= q.n && !d['q_' + q.key]) { d['q_' + q.key] = 1; gainXp(50); out.push({ icon: '✅', t: `Tagesaufgabe geschafft: ${q.n} ${q.t}`, s: '+50 Punkte' }); }
    for (const b of BADGES) if (!GM().badges[b.id] && b.have() >= b.n) { GM().badges[b.id] = Date.now(); gainXp(b.xp || 100); out.push({ icon: b.icon, t: `Neues Abzeichen: ${b.t}`, s: b.s }); }
    return out;
  }
  const both = f => Object.keys(E.LANGS).reduce((s, l) => s + f(l), 0), learnedAll = () => both(l => Object.values(st().c[l].words).filter(w => w.s >= E.LEARNED && !w.skip).length), sentAll = () => both(l => Object.values(st().c[l].pat).reduce((s, x) => s + (x.ok || 0), 0));
  const talksAll = p => both(l => Object.keys(st().c[l].talks).filter(k => k.startsWith(p)).length);
  const B = (id, icon, t, s, n, have, xp) => ({ id, icon, t, s, n, have, xp }), BADGES = [
    B('start', '🌱', 'Los geht’s', 'Erste Lektion geschafft', 1, () => GM().lessons || 0, 50),
    ...[[10, '🧩', 'Erste Bausteine'], [50, '🎒', 'Wortsammler'], [100, '💯', 'Hundert Wörter'], [250, '📗', 'Wortschatz'], [500, '📚', 'Halbes Tausend'], [1000, '🏛️', 'Tausend Wörter'], [1500, '👑', 'Wörterbuch auf Beinen']].map(([n, i, t]) => B('w' + n, i, t, `${n} Wörter gelernt`, n, learnedAll, 50 + n)),
    ...[[3, '🔥', 'Warmgelaufen'], [7, '📆', 'Eine ganze Woche'], [30, '🗓️', 'Ein Monat dabei'], [100, '🏔️', 'Hundert Tage']].map(([n, i, t]) => B('d' + n, i, t, `${n} Tage in Folge gelernt`, n, () => Math.max(E.streak(st()), GM().streak || 0), n * 15)),
    ...[[10, '⚡', 'Im Fluss'], [25, '🌪️', 'Nicht zu stoppen'], [50, '☄️', 'Fünfzig am Stück']].map(([n, i, t]) => B('c' + n, i, t, `${n} richtige Antworten in Folge`, n, () => GM().best || 0, n * 10)),
    ...[[50, '🧱', 'Satzbauer'], [250, '🏗️', 'Polier der Sätze'], [1000, '🌉', 'Brückenbauer']].map(([n, i, t]) => B('s' + n, i, t, `${n} Sätze gebildet`, n, sentAll, 50 + n)),
    ...[[10, '🩹', 'Aus Fehlern gelernt'], [50, '🛠️', 'Fehlersucher'], [200, '🧙', 'Fehlerbezwinger']].map(([n, i, t]) => B('f' + n, i, t, `${n} Fehler besiegt`, n, () => GM().fixed || 0, 50 + n * 2)),
    ...[[1, '⭐', 'Drei Sterne'], [20, '🌟', 'Sternensammler']].map(([n, i, t]) => B('p' + n, i, t, `${n} ${n === 1 ? 'Lektion' : 'Lektionen'} mit drei Sternen`, n, () => GM().perfect || 0, 40 + n * 10)),
    ...[[1, '💬', 'Erstes Gespräch'], [10, '🎤', 'Gesprächig']].map(([n, i, t]) => B('t' + n, i, t, `${n} ${n === 1 ? 'Gespräch' : 'Gespräche'} geführt`, n, () => talksAll('d-'), 40 + n * 10)),
    B('g5', '📖', 'Leseratte', '5 Geschichten gelesen', 5, () => talksAll('g'), 150),
    ...E.LEVELS.map((l, i) => B('l' + l, ['🥉', '🥈', '🥇', '🏅', '🏆', '💎'][i], `Stufe ${l}`, `Boss-Runde ${l} bestanden`, 1, () => both(x => st().c[x].passed[l] ? 1 : 0), 200 + i * 150))
  ];
  const party = () => matchMedia('(prefers-reduced-motion:reduce)').matches ? '' : `<div class="party" aria-hidden="true">${[...Array(28)].map((_, i) => `<i style="--x:${Math.random() * 100}%;--d:${(Math.random() * 0.5).toFixed(2)}s;--r:${Math.random() * 720 | 0}deg;--c:var(${['--flow', '--pri', '--good', '--bad'][i % 4]})"></i>`).join('')}</div>`;
  const starRow = n => `<div class="stars" role="img" aria-label="${n} von 3 Sternen">${[0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < n ? 'on' : ''}" style="--i:${i}"><path d="M12 2.500l2.900 6.100 6.600.9-4.800 4.600 1.200 6.600L12 17.500l-5.900 3.200 1.200-6.600L2.500 9.500l6.600-.9z"/></svg>`).join('')}</div>`;
  const rewardList = r => r.length ? `<ul class="rew">${r.map(x => `<li><span>${x.icon}</span><div><b>${x.t}</b><small>${x.s}</small></div></li>`).join('')}</ul>` : '';
  const xpBar = () => { const n = levelOf(GM().xp); return `<div class="xp"><span><b>Level ${n}</b> ${rank(n)}</span>${bar(lvlPct(GM().xp), 'Fortschritt zum nächsten Level')}<small>Noch ${num(need(n + 1) - GM().xp)} Punkte bis Level ${n + 1}</small></div>`; };
  function trophies() {
    const got = BADGES.filter(b => GM().badges[b.id]), open = BADGES.filter(b => !GM().badges[b.id]).sort((a, b) => b.have() / b.n - a.have() / a.n);
    full(`<div class="ses"><header><button class="x" data-a="b" aria-label="Zurück">${ic('back')}</button></header><section class="task"><h1>Erfolge</h1>${xpBar()}
      <dl class="facts"><div><dt>Punkte</dt><dd>${num(GM().xp)}</dd></div><div><dt>Beste Serie</dt><dd>${GM().best || 0}</dd></div><div><dt>Fehler besiegt</dt><dd>${GM().fixed || 0}</dd></div></dl>
      <h2>Heute</h2>${questList()}<h2>Abzeichen (${got.length} von ${BADGES.length})</h2>${got.length ? `<ul class="badges">${got.map(b => `<li><span>${b.icon}</span><b>${b.t}</b><small>${b.s}</small></li>`).join('')}</ul>` : '<p class="muted">Nach deiner ersten Lektion bekommst du das erste.</p>'}
      <h2>Als Nächstes erreichbar</h2><ul class="bars">${open.slice(0, 6).map(b => `<li><span>${b.t}</span>${bar(b.have() / b.n)}<small>${num(Math.floor(b.have()))}/${num(b.n)}</small></li>`).join('')}</ul></section></div>`, { b: () => go() }); window.scrollTo(0, 0);
  }
  const questList = () => `<ul class="quests">${quests().map(q => `<li class="${q.have >= q.n ? 'ok' : ''}"><span>${q.n} ${q.t}</span><small>${q.have >= q.n ? 'Geschafft' : `${q.have}/${q.n}`}</small></li>`).join('')}</ul>`;

  /* ---------- Geschichten ---------- */
  function story(g) {
    const l = L(); let stop = false;
    full(`<div class="ses"><header><button class="x" data-a="b" aria-label="Zurück">${ic('back')}</button><span class="muted">Geschichte ${g.level}</span></header><section class="task"><h1>${g.icon} ${g.title}</h1>${glossBox(g.lines.map(x => x[l]))}<h2>Geschichte</h2><p class="muted">Tippe auf einen Satz, um ihn zu hören und die Übersetzung zu sehen.</p>${canSay() ? '<button class="btn ghost" data-a="ear" aria-pressed="false">Nur hören: Text verdecken</button>' : ''}
      <div class="story" lang="${l}">${g.lines.map((x, i) => `<button data-a="l" data-i="${i}" aria-expanded="false">${esc(x[l])}<small lang="de" hidden>${esc(x.de)}</small></button>`).join('')}</div></section><footer>${canSay() ? '<button class="btn ghost" data-a="play">Alles vorlesen</button>' : ''}<button class="btn" data-a="q">Zu den Fragen</button></footer></div>`, {
      ear: b => { const on = $('.story').classList.toggle('hid'); b.textContent = on ? 'Text wieder zeigen' : 'Nur hören: Text verdecken'; b.setAttribute('aria-pressed', on); },
      b: () => go(), l: b => { stop = true; if ($('.story').classList.contains('hid')) return say(g.lines[+b.dataset.i][l]); const s = b.querySelector('small'); s.hidden = !s.hidden; b.setAttribute('aria-expanded', !s.hidden); if (canSay()) say(g.lines[+b.dataset.i][l]); },
      play: () => { stop = false; const B = document.querySelectorAll('.story button'), n = i => { B.forEach(b => b.classList.remove('now')); if (stop || i >= B.length || !B[0].isConnected) return; B[i].classList.add('now'); B[i].scrollIntoView({ block: 'center', behavior: 'smooth' }); say(g.lines[i][l], 0.9, l, () => n(i + 1)); }; n(0); },
      q: () => { stop = true; run({ title: g.title, Q: [...g.qs.map((x, i) => ({ k: 'quiz', id: g.id, i2: i })), ...shuffle(g.lines.map((_, i) => i)).slice(0, 3).map(i => ({ k: 'line', id: g.id, i2: i }))], onEnd: r => { const t = C().talks; t[g.id] = Math.max(t[g.id] || 0, Math.round(r.ok / r.n * 100)); const d = E.day(st()); d.talk = (d.talk || 0) + 1; } }); }
    });
    cleanup = () => { stop = true; 'speechSynthesis' in window && speechSynthesis.cancel(); }; window.scrollTo(0, 0);
  }
  const ST = id => STORIES.find(s => s.id === id);
  function vQuiz(it) {
    const g = ST(it.id), [t, ...o] = g.qs[it.i2], opts = shuffle(o), d = E.day(st());
    frame(`<p class="do">${g.title}</p><p class="sent">${esc(t)}</p><div class="opts">${opts.map((x, i) => `<button class="opt" data-a="pick" data-i="${i}">${esc(x)}</button>`).join('')}</div>`);
    const pick = b => { const ok = opts[+b.dataset.i] === o[0]; b.classList.add(ok ? 'yes' : 'no'); ok ? d.ok++ : d.bad++; result(ok, { it, sol: o[0] }); };
    act = { quit, pick }; keyFn = e => { const b = document.querySelectorAll('.opt')[+e.key - 1]; if (b) pick(b); };
  }
  function vLine(it) {
    const x = ST(it.id).lines[it.i2], d = E.day(st()), sol = x[L()].replace(/[«»"]/g, ''), done = r => { r.ok ? d.ok++ : d.bad++; result(r.ok, { it, sol, fix: r.fix, speak: sol, show: r.show, note: r.note }); };
    (sol.split(' ').length > 10 ? writeLess : buildTask)({ head: `<p class="do">Bilde den Satz</p><p class="sent">${esc(x.de)}</p>`, sol, extra: '' }, done);
  }
  function writeLess({ head, sol }, cb) { // lange Sätze: nur drei Lücken
    const tokens = E.norm(sol).split(' '), holes = new Set(shuffle(tokens.map((t, i) => [t, i]).filter(([t]) => t.length > 3).map(x => x[1])).slice(0, 3));
    gapTask({ head: head.replace('Bilde den Satz', 'Was fehlt?'), tokens, flags: tokens.map((_, i) => !holes.has(i)), eq: (a, b) => E.bare(a) === E.bare(b), sol }, cb);
  }

  /* ---------- Satzaufgaben: Richtiges bleibt stehen, nur Fehler werden neu ausgefüllt ---------- */
  const ownNames = () => { // Eigennamen aus allen Sätzen: großgeschrieben, obwohl sie nicht am Satzanfang stehen
    const s = new Set(), add = t => t && t.replace(/\*/g, '').split(/(?<=[.!?:«"“…])\s+|[¿¡«"“]/).forEach(p => p.split(/[\s,;]+/).slice(1).forEach(w => { w = w.replace(/[^\p{L}\p{N}/'-]/gu, ''); if (/^\p{Lu}/u.test(w) && !/^I('|$)/.test(w)) s.add(w.replace(/'s$/, '')); }));
    Object.values(words).forEach(w => { if (w.s) { add(w.s.en); add(w.s.es); add(w.s.it); } for (const l of ['en', 'es', 'it']) if (/^\p{Lu}[\p{L}]+$/u.test(E.show(w, l))) s.add(E.show(w, l)); });
    STORIES.forEach(g => g.lines.forEach(x => { add(x.en); add(x.es); add(x.it); })); DIALOGE.forEach(d => d.lines.forEach(x => [...x.en, ...x.es, ...x.it].forEach(add))); return s;
  };
  let NAMES, PROPER; // entstehen, sobald Geschichten und Gespräche geladen sind
  const names = () => { NAMES = new Set([...ownNames(), 'Ana', 'Pablo', 'Marta', 'Leo', 'Carla', 'Pedro', 'Madrid', 'Berlin', 'Berlín', 'Max', 'PLC', 'DIN']); PROPER = Object.fromEntries([...NAMES].map(x => [x.toLowerCase(), x])); };
  const capI = t => t === 'i' ? 'I' : PROPER[t] || t;
  const lc = s => { const w = s.split(' ')[0].replace(/[^\p{L}/]/gu, ''); return NAMES.has(w) || /^I\b/.test(s) || /^\p{Lu}{2}/u.test(s) ? s : s[0].toLowerCase() + s.slice(1); };
  /* Wörter in einer Zeile, Lücken als Eingabefelder. cb({ok, fix}) */
  function gapTask({ head, tokens, flags, eq, msg, sol, given, retry }, cb) {
    const l = L(); let tries = 0, first = true;
    frame(`${head}<p class="tipline" id="msg" role="status">${msg || ''}</p><form class="fixf"><div class="fix" lang="${l}">${tokens.map((t, i) => flags[i] ? `<span>${esc(i ? capI(t) : capI(t)[0].toUpperCase() + capI(t).slice(1))}</span>` : `<input data-i="${i}" aria-label="Lücke" style="width:${Math.max(3, t.length + 1.5)}ch" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next">`).join('')}</div><button class="btn">Prüfen</button></form><button class="link" data-a="show">Lösung zeigen</button>${retry ? '<button class="link" data-a="mine">Meine Antwort war auch richtig</button>' : ''}`);
    const ins = () => [...document.querySelectorAll('.fix input')]; ins()[0].focus();
    act = { quit, show: () => cb({ ok: false, sol, given }), mine: () => cb({ ok: true, sol, note: 'Zählt als richtig.' }), submit: () => {
      const f = ins(), open = f.find(x => !x.value.trim()); if (open && document.activeElement !== open && f.some(x => x.value.trim())) return open.focus(); if (open) return open.focus();
      const vals = f.map(x => x.value.trim()), wrong = f.filter((x, k) => !eq(E.norm(vals[k]), tokens[+x.dataset.i]));
      if (first && wrong.length && !given) given = tokens.map((t, i) => { const k = f.findIndex(x => +x.dataset.i === i); return k < 0 ? t : vals[k]; }).join(' ');
      if (!wrong.length) return cb({ ok: true, fix: !!given, sol, given });
      if (++tries >= 2 || ses.test) return cb({ ok: false, sol, given });
      first = false;
      f.forEach((x, k) => { if (!wrong.includes(x)) { const s = document.createElement('span'); s.textContent = capI(tokens[+x.dataset.i]); s.className = 'neu'; x.replaceWith(s); } else { x.value = ''; x.placeholder = tokens[+x.dataset.i][0] + '…'; x.classList.add('bad'); } });
      $('#msg').textContent = wrong.length === 1 ? 'Noch eine Lücke.' : `Noch ${wrong.length} Lücken.`; ins()[0].focus();
    } };
  }
  /* Ganzen Satz schreiben. alts: alle richtigen Fassungen */
  function writeTask({ head, alts, help }, cb) {
    const l = L(), sol = E.plain(alts[0]);
    frame(`${head}${help || ''}<form><textarea id="in" rows="2" lang="${l}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${LN()}" aria-label="Dein Satz"></textarea><button class="btn">Prüfen</button></form><button class="link" data-a="dunno">Weiß ich nicht</button>`);
    const inp = $('#in'); inp.focus(); inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); act.submit(); } });
    act = { quit, dunno: () => cb({ ok: false, sol }), submit: () => {
      const v = inp.value.trim(); if (!v) return inp.focus(); const r = E.grade(v, alts);
      if (r.ok) return cb({ ok: true, sol: r.sol, show: r.show, note: r.exact ? null : 'Kleiner Tippfehler.' });
      if (ses.test || !r.hits) return cb({ ok: false, sol: r.sol, given: v });
      if (r.flags.every(Boolean)) return cb({ ok: true, fix: true, sol: r.sol, given: v, note: `Zu viel: „${r.extra.join(' ')}“` });
      gapTask({ head, tokens: r.tokens, flags: r.flags, eq: r.eq, sol: r.sol, given: v, retry: true, msg: `Das Richtige steht schon da. Fülle nur die Lücken aus.${r.extra.length ? ` Nicht gepasst: „${esc(r.extra.join(' '))}“` : ''}` }, cb);
    } };
  }
  /* Satz aus Bausteinen legen */
  /* Andere richtige Wortstellungen aus genau denselben Wörtern */
  const wordsOf = s => s.replace(/[.,!?;:¿¡]/g, '').split(/\s+/).filter(Boolean);
  const orders = (sol, alts) => { const k = a => [...a].sort().join(' '), L1 = wordsOf(sol).map(x => x.toLowerCase()), K = k(L1); return [L1, ...alts.map(a => wordsOf(E.plain(a)).map(x => x.toLowerCase())).filter(a => k(a) === K)]; };
  /* Wörter ordnen: alle Wörter stehen da, ziehen oder antippen bringt sie in die richtige Reihenfolge */
  function sortTask({ head, sol, alts = [] }, cb) {
    const l = L(), tk = wordsOf(sol).map((x, i) => i || /^I('|$)/.test(x) || NAMES.has(x) ? x : x[0].toLowerCase() + x.slice(1)), A = orders(sol, alts), low = i => tk[i].toLowerCase();
    if (tk.length < 3) return buildTask({ head, sol, extra: '', alts }, cb);
    const fits = o => A.map(a => a.map((x, i) => x === low(o[i]))).sort((x, y) => y.filter(Boolean).length - x.filter(Boolean).length)[0];
    let order = tk.map((_, i) => i), lock = tk.map(() => false), given = null, sel = null; for (let i = 0; i < 20 && (!i || fits(order).every(Boolean)); i++) order = shuffle(order);
    frame(`${head}<p class="tipline" id="msg" role="status">Ziehe die Wörter in die richtige Reihenfolge.</p><div id="sort" class="tiles sort" lang="${l}">${tk.map((x, i) => `<button class="tile" data-w="${i}">${esc(x)}</button>`).join('')}</div>`, '<button class="btn" id="chk" data-a="chk">Prüfen</button>');
    const box = $('#sort'), el = [...box.children], lay = () => order.forEach(i => box.append(el[i])), at = i => order.indexOf(i);
    const mark = () => el.forEach((e, i) => e.setAttribute('aria-pressed', i === sel));
    const move = (i, to) => { // verschiebt nur zwischen den Plätzen, die noch offen sind
      const F = order.map((_, k) => k).filter(k => !lock[k]), a = F.indexOf(at(i)), b = F.indexOf(to); if (a < 0 || b < 0 || a === b) return false;
      const q = F.map(k => order[k]); q.splice(b, 0, q.splice(a, 1)[0]); F.forEach((k, n) => order[k] = q[n]); lay(); return true;
    };
    lay();
    let d = null;
    box.addEventListener('pointerdown', e => { const b = e.target.closest('.tile'); if (!b || b.disabled || d) return; const i = +b.dataset.w; if (lock[at(i)]) return; const c = b.getBoundingClientRect(); d = { i, b, id: e.pointerId, x: e.clientX, y: e.clientY, gx: e.clientX - c.left, gy: e.clientY - c.top, on: false }; try { box.setPointerCapture(e.pointerId); } catch (x) { } });
    const place = e => { d.b.style.transform = ''; const c = d.b.getBoundingClientRect(); d.b.style.transform = `translate(${e.clientX - d.gx - c.left}px,${e.clientY - d.gy - c.top}px) scale(1.05)`; };
    box.addEventListener('pointermove', e => {
      if (!d || e.pointerId !== d.id) return; if (!d.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 7) return;
      if (!d.on) { d.on = true; sel = null; mark(); d.b.classList.add('drag'); }
// Zielplatz: wie viele freie Wörter stehen in Leserichtung vor dem Finger?
      const R = el.map(o => { if (o !== d.b) return o.getBoundingClientRect(); const t = o.style.transform; o.style.transform = ''; const c = o.getBoundingClientRect(); o.style.transform = t; return c; }), tops = [...new Set(R.map(c => Math.round(c.top)))].sort((a, b) => a - b), row = tops.reduce((b, t) => Math.abs(t + R[0].height / 2 - e.clientY) < Math.abs(b + R[0].height / 2 - e.clientY) ? t : b);
      const F = order.map((_, k) => k).filter(k => !lock[k]), n = F.map(k => order[k]).filter(i => i !== d.i && (Math.round(R[i].top) < row || (Math.round(R[i].top) === row && R[i].left + R[i].width / 2 < e.clientX))).length;
      move(d.i, F[n]); place(e);
    });
    const drop = e => {
      if (!d || e.pointerId !== d.id) return; const { i, on, b } = d; d = null; b.style.transform = ''; b.classList.remove('drag'); if (on || e.type === 'pointercancel') return;
      if (sel === null) sel = i; else { if (sel !== i) move(sel, at(i)); sel = null; } mark(); // antippen statt ziehen
    };
    box.addEventListener('pointerup', drop); box.addEventListener('pointercancel', drop);
    const chk = () => {
      const f = fits(order), ok = f.every(Boolean); sel = null; mark(); if (ok) { el.forEach(x => x.classList.add('ok')); return cb({ ok: true, fix: !!given, sol: given ? undefined : null, given }); }
      if (given || ses.test) return cb({ ok: false, sol, given: given || order.map(i => tk[i]).join(' ') });
      given = order.map(i => tk[i]).join(' '); lock = f; order.forEach((i, k) => el[i].classList.toggle('ok', f[k])); $('#msg').textContent = f.some(Boolean) ? 'Das Grüne steht richtig. Ordne nur noch den Rest.' : 'Noch nicht. Versuch es noch einmal.';
    };
    act = { quit, chk };
    keyFn = e => {
      if (e.key === 'Enter') { e.preventDefault(); return chk(); }
      const i = document.activeElement && box.contains(document.activeElement) ? +document.activeElement.dataset.w : null, s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (i === null || !s) return;
      e.preventDefault(); const F = order.map((_, k) => k).filter(k => !lock[k]), n = F[F.indexOf(at(i)) + s]; if (n !== undefined && move(i, n)) el[i].focus();
    };
  }
  function buildTask({ head, sol, extra, alts = [] }, cb) {
    const A = orders(sol, alts);
    const l = L(), clean = s => s.replace(/[.,!?;:¿¡]/g, '').split(/\s+/).filter(Boolean);
    const tk = clean(sol).map((x, i) => i || /^I('|$)/.test(x) || NAMES.has(x) ? x : x[0].toLowerCase() + x.slice(1)), base = tk.map(x => x.toLowerCase()); let low = base;
    const more = [...new Set(clean(extra).map(x => NAMES.has(x) ? x : x.toLowerCase()))].filter(x => !low.includes(x.toLowerCase()));
    const tiles = shuffle([...tk, ...shuffle(more).slice(0, 3)]); let slots = [], fixed = null, given;
    const draw = () => {
      const n = fixed ? fixed.length : slots.length;
      $('#sel').innerHTML = [...Array(n)].map((_, i) => fixed && fixed[i] ? `<span class="tile ok">${esc(tiles[slots[i]])}</span>` : slots[i] == null ? '<span class="tile gapt"></span>' : `<button class="tile" data-a="rem" data-i="${i}">${esc(tiles[slots[i]])}</button>`).join('');
      document.querySelectorAll('#bank .tile').forEach((b, i) => b.disabled = slots.includes(i)); $('#chk').disabled = fixed ? slots.includes(null) : !slots.length;
    };
    frame(`${head}<p class="tipline" id="msg" role="status"></p><div id="sel" class="tiles line" lang="${l}"></div><div id="bank" class="tiles" lang="${l}">${tiles.map((x, i) => `<button class="tile" data-a="add" data-i="${i}">${esc(x)}</button>`).join('')}</div>`, `<button class="btn" id="chk" data-a="chk" disabled>Prüfen</button>`);
    const chk = () => {
      const words = slots.map(i => tiles[i].toLowerCase()); if (!fixed) low = A.map(a => [a, a.filter((x, i) => x === words[i]).length]).sort((x, y) => y[1] - x[1])[0][0]; if (words.join(' ') === low.join(' ')) return cb({ ok: true, fix: !!fixed, sol, given });
      given = given || slots.map(i => tiles[i]).join(' ');
      if (fixed || ses.test) return cb({ ok: false, sol, given });
      const m = words.length, n = low.length, d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)), ns = new Array(n).fill(null);
      for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = words[i] === low[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
      for (let i = 0, j = 0; i < m && j < n;) if (words[i] === low[j]) ns[j++] = slots[i++]; else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++;
      slots = ns; fixed = ns.map(x => x != null); $('#msg').textContent = 'Das Grüne stimmt. Fülle nur noch die Lücken.'; draw();
    };
    act = { quit, add: b => { const i = +b.dataset.i; if (fixed) { const k = slots.indexOf(null); if (k < 0) return; slots[k] = i; } else slots.push(i); draw(); }, rem: b => { const i = +b.dataset.i; fixed ? slots[i] = null : slots.splice(i, 1); draw(); }, chk };
    keyFn = e => { if (e.key === 'Enter' && !$('#chk').disabled) { e.preventDefault(); chk(); } };
  }

  /* ---------- Satzbaukasten: immer neue Sätze ---------- */
  const X = SAETZE, recent = []; let lastMode;
  const lvI = () => E.LEVELS.indexOf(curLevel());
  const pats = (time, plus = 0) => X.PAT.filter(p => E.LEVELS.indexOf(p.level) <= lvI() + plus && (!time || p.time === time));
  const pickPat = ps => wpick(ps, p => { const r = C().pat[p.id]; return r ? 1.25 - r.p : 0.5; }).id;
  const maxL = () => E.LEVELS[Math.max(0, lvI())];
  function newSid(pat, vps, ns) { if (X.NPAT.some(p => p.id === pat)) return X.pickN(pat, ns || knownNouns(), knownAdjs()); const s = X.pick(L(), pat, maxL(), new Set(recent), vps); recent.push(s); if (recent.length > 150) recent.shift(); return s; }
  const gen = (pat, want, vps) => ({ k: 'gen', pat, want, vps });
  /* ---------- Erst die Vokabeln, dann die Übung ---------- */
  const knownVps = () => Object.keys(C().vp).filter(i => X.vp(i) && !i.startsWith('v:'));
  function chooseVps(n, neu) { // bekannte Wendungen mit einigen neuen mischen
    const k = shuffle(knownVps()), open = shuffle(X.VP.filter(v => v.level <= maxL() && !C().vp[v.id]).map(v => v.id)), want = Math.max(neu, n - k.length);
    const a = open.slice(0, want); return [...a, ...k.slice(0, n - a.length)];
  }
  const VL = () => VERBEN.L[L()], vInf = v => L() === 'it' ? v.i.inf.split(' ')[0] : L() === 'es' ? v.es.inf : v.e.b; // VL: Spanisch und Italienisch haben sechs Personen, Englisch nicht
  const vpRow = i => { const v = X.vp(i), l = L(); return { t: l === 'it' ? `${v.i.inf} ${v.i.r}` : l === 'es' ? `${v.es.inf} ${v.sr}` : `to ${v.e.b} ${v.e.r}`, de: `${v.d.r} ${v.d.pre}${v.d.inf}`.trim() }; };
  function prelude(vps, tense) { // Liste + Formen aller noch unbekannten Verben
    const l = L(), out = [{ k: 'vocab', vps }], done = new Set();
    for (const i of vps) { const v = X.vp(i), inf = vInf(v); if (C().vp['v:' + inf] || done.has(inf)) continue; done.add(inf); out.push({ k: 'conj', inf, de: `${v.d.pre}${v.d.inf}`, tense }); }
    return out;
  }
  function vVocab(it) {
    const l = L(), rows = it.rows || [...(it.ids || []).map(W).map(w => ({ t: E.show(w, l), de: w.de })), ...(it.vps || []).map(vpRow)]; let stop = false;
    frame(`<p class="do">${it.title || 'Diese Wörter brauchst du gleich'}</p><ul class="wl big">${rows.map(r => `<li><span><b lang="${l}">${esc(r.t)}</b><span>${de(r.de)}</span></span>${spk(r.t)}</li>`).join('')}</ul>`, `${canSay() ? '<button class="btn ghost" data-a="hear">Alle anhören</button>' : ''}<button class="btn" data-a="go">Weiter</button>`);
    if (it.rows) it.rows.filter(r => !r.key).forEach(r => tokensOf(r.t).forEach(x => { if (x && !C().aux[x]) C().aux[x] = { t: x, n: 4, last: Date.now() }; }));
    if (it.vps) { it.vps.forEach(i => C().vp[i] = (C().vp[i] || 0) + 1); S.touch(); }
    act = { quit, go: () => { stop = true; adv(); }, hear: () => { const li = document.querySelectorAll('.wl.big li'), n = i => { li.forEach(x => x.classList.remove('now')); if (stop || i >= rows.length || !li[0].isConnected) return; li[i].classList.add('now'); say(rows[i].t, 0.85, l, () => setTimeout(() => n(i + 1), 350)); }; n(0); } };
    keyFn = e => { if (e.key === 'Enter') { e.preventDefault(); act.go(); } }; cleanup = () => { stop = true; };
  }
  /* Grundform, wenn das Wort ein Verb ist, das man sinnvoll beugen kann */
  function verbOf(w) {
    if (!w || !/^to /.test(w.en || '') || !w.es) return null;
    if (L() === 'es') { const m = E.show(w, 'es').match(/^(\S+[aeií]r(?:se)?)(?: (?:a|de|en|con|por))?$/); return m && !/^(llover|costar|doler)$/.test(m[1]) ? m[1] : null; }
    if (L() === 'it') { const m = E.show(w, 'it').match(/^(\S+(?:are|ere|ire|rre|rsi))(?: (?:a|di|con|su|da))?$/); return m && !/^(piovere|costare|valere|piacere|trapelare|farsi|darsi)$/.test(m[1]) ? m[1] : null; }
    const m = E.show(w, 'en').match(/^to ([a-z]+)((?: (?:up|down|off|out|on|in|for|to|after|with|about|back|over|into|through|at))*)$/); return m && m[1] !== 'be' ? m[1] + m[2] : null;
  }
  const verbDe = inf => { const w = Object.values(words).find(w => verbOf(w) === inf); return w ? w.de : ((L() === 'it' ? VL() : VERBEN).get(inf) || {}).de || ''; };
  const enF = inf => { const [b, ...r] = inf.split(' '), f = VERBEN.enForms(b), z = r.length ? ' ' + r.join(' ') : ''; return { p: [f.third + z], b: f.past.split('/').map(x => x + z), c: f.pp.split('/').map(x => x + z), f: ['will ' + b + z], base: b + z, ing: f.ing + z }; };
  const verbQ = inf => VL() ? { k: 'verb', v: inf, tense: pickOf(['presente', 'presente', 'indefinido', 'futuro']), p: Math.random() * 6 | 0 } : { k: 'verb', v: inf, tense: pickOf(['p', 'b', 'b', 'c', 'f']), p: 0 };
  function vConj(it) {
    const l = L(), V = VL() || VERBEN, inf = it.inf, T3 = it.tense && V.T[it.tense] && !['presente', 'indefinido', 'futuro'].includes(it.tense) ? ['presente', it.tense] : ['presente', 'indefinido', 'futuro'], H = { presente: 'jetzt', indefinido: 'gestern', futuro: 'morgen', imperfecto: 'früher', condicional: 'würde', subjuntivo: l === 'it' ? 'che …' : 'que …' };
    const tab = ts => `<table class="cj" lang="${l}"><tr><th></th>${ts.map(t => `<th>${H[t]}</th>`).join('')}</tr>${V.P.map((p, i) => `<tr><td>${p.replace('/', ', ')}</td>${ts.map(t => `<td><button data-a="say" data-t="${esc(V.form(inf, t, i))}">${esc(V.form(inf, t, i))}</button></td>`).join('')}</tr>`).join('')}</table>`;
    let body; if (VL()) body = tab(T3) + `<details class="muted"><summary>Weitere Zeiten</summary>${tab(['imperfecto', 'condicional', 'subjuntivo'])}</details>`;
    else { const f = enF(inf), R = [['jetzt, regelmäßig', `I ${f.base}, she ${f.p[0]}`], ['gerade jetzt', `I am ${f.ing}`], ['gestern', `I ${f.b[0]}`], ['schon einmal', `I have ${f.c[0]}`], ['morgen', `I ${f.f[0]}`]]; body = `<table class="cj">${R.map(([a, b]) => `<tr><td>${a}</td><td lang="en"><button data-a="say" data-t="${esc(b)}">${esc(b)}</button></td></tr>`).join('')}</table>`; }
    frame(`<p class="do">So beugst du das Verb</p><div class="word"><h1 lang="${l}">${esc(inf)}</h1>${spk(inf)}</div><p class="mean">${de(it.de || verbDe(inf))}</p>${body}`, '<button class="btn" data-a="go">Weiter</button>');
    C().vp['v:' + inf] = (C().vp['v:' + inf] || 0) + 1; S.touch();
    act = { quit, go: adv }; keyFn = e => { if (e.key === 'Enter') { e.preventDefault(); adv(); } };
  }
  /* ---------- Jedes Wort ist erklärt ---------- */
  const GL = () => GLOSSAR.build(L(), words);
  // Satz mit antippbaren Wörtern. *Sternchen* = hervorgehoben, ___ = Lücke
  const tw = s => s.split('*').map((p, i) => { const h = p.split(/(\s+)/).map(x => !x.trim() ? x : x.includes('___') ? esc(x).replace('___', '<i class="gap"></i>') : `<span class="tw" data-a="w">${esc(x)}</span>`).join(''); return i % 2 ? `<b>${h}</b>` : h; }).join('');
  function explain(tok) { const g = GL().look(tok); toast(g ? `${tok.replace(/^[¿¡«"“(]+|[.,!?;:»"”)…]+$/g, '')} = ${g.de}${!g.lex && E.bare(E.norm(g.t)) !== g.key ? ` (von: ${g.t})` : ''}` : 'Das ist ein Name.'); }
  const tokensOf = s => new Set(E.bare(E.norm(s)).split(' '));
  /* Wörter aus Texten, die du noch nicht kennst: weder Vokabel noch schon vorgestellt */
  function unknown(texts, extra = []) {
    const c = C(), l = L(), K = new Set(), out = new Map(), add = t => tokensOf(t).forEach(x => K.add(x));
    [...Object.keys(c.words), ...extra].forEach(id => { const w = W(id); if (w && w[l]) add(w[l].replace(/\//g, ' ')); });
    Object.keys(c.vp).forEach(i => add(i.startsWith('v:') ? i.slice(2) : X.vp(i) ? vpRow(i).t : ''));
    const listed = new Set(extra);
    for (const s of texts) for (const tok of E.plain(s).replace(/___/g, ' ').split(/\s+/)) {
      const clean = tok.replace(/^[¿¡«"“(]+|[.,!?;:»"”)…]+$/g, ''), g = clean && GL().look(clean); if (!g || out.has(g.key) || K.has(g.key) || c.aux[g.key]) continue;
      if ((g.ids || []).some(i => c.words[i] || listed.has(i))) continue;
      const b = g.lex ? null : E.noArt(E.norm(g.t), L()); if (b && K.has(E.bare(b))) continue;
      if (NAMES.has(clean) && !g.lex) continue;
      out.set(g.key, { key: g.key, t: g.lex || b === E.norm(clean) ? (/^I('|$)/.test(clean) ? clean : lc(clean)) : `${lc(clean)} (${g.t})`, de: g.de });
    }
    return [...out.values()];
  }
  const textsOf = it => { // welche Sätze zeigt diese Aufgabe?
    const l = L(), w = it.id && ['q', 'intro'].includes(it.k) && W(it.id);
    if (w) return w.s && (it.k === 'intro' || (it.want || 3) >= 2) ? [w.s[l]] : [];
    if (it.k === 'gen') { const s = it.sid && X.make(it.sid); return s ? [s[l][0]] : []; }
    if (it.k === 'gram') { const p = G(it.id).qs.trim().split('\n')[it.i].split('|'); return [p[0].replace('___', p[1]).replace(/\(.*?\)|Förmlich:|Locker:/g, '')]; }
    if (it.k === 'rule' || it.k === 'merk') { const g = G(it.id); return g ? g.ex.map(x => x[0]) : []; }
    if (it.k === 'reply') { const D = DIALOGE.find(d => d.id === it.id).lines; return [D[it.n][l][0], D[it.n + 1][l][0]]; }
    if (it.k === 'kollo') return [KOLLO[l][it.n][0].replace('___', '')]; if (it.k === 'klang') return [KLANG[l][it.n][it.side].s]; return [];
  };
  /* Vor der Aufgabe: fehlen Wörter, kommt erst eine kurze Liste. Sie nimmt gleich mit, was danach gebraucht wird. */
  function helpCard() {
    const it = ses.Q[ses.i]; if (ses.test || !it || it.k === 'plan') return false;
    for (const x of ses.Q.slice(ses.i, ses.i + 7)) { if (x.k === 'gen' && !x.sid) x.sid = newSid(x.pat, x.vps, x.ns); if (x.k === 'gram') x.i = x.i ?? Math.random() * G(x.id).qs.trim().split('\n').length | 0; }
    const listed = ses.Q.filter(x => x.k === 'vocab').flatMap(x => x.ids || []), need = unknown(textsOf(it), listed); if (!need.length) return false;
    const rows = [...need]; for (const x of ses.Q.slice(ses.i + 1, ses.i + 7)) { const m = unknown(textsOf(x), listed).filter(r => !rows.some(z => z.key === r.key)); if (rows.length + m.length > 7) break; rows.push(...m); }
    rows.forEach(r => C().aux[r.key] = { t: r.t, n: 1, last: Date.now() });
    ses.Q.splice(ses.i, 0, { k: 'vocab', rows, title: 'Diese Wörter kommen gleich im Satz vor', part: it.part });
    const pairs = pairable(rows); if (pairs.length >= 3) ses.Q.splice(Math.min(ses.Q.length, ses.i + 7), 0, { k: 'match', pairs: pairs.slice(0, 5), part: it.part });
    return true;
  }
  const bareDe = s => s.replace(/\s*\(.*?\)/g, '').trim(), pairable = rows => rows.filter((r, i) => bareDe(r.de) && rows.findIndex(x => bareDe(x.de) === bareDe(r.de)) === i);
  const auxWarm = () => pairable(Object.entries(C().aux).filter(([, a]) => a.n < 4).sort((a, b) => a[1].last - b[1].last).slice(0, 12).map(([key, a]) => { const g = GL().look(key); return g && { key, t: a.t, de: g.de }; }).filter(Boolean)).slice(0, 5);
  const glossBox = (texts, n = 24) => { const g = unknown(texts).slice(0, n); return !g.length ? '' : `<h2>Neue Wörter darin</h2><ul class="wl">${g.map(r => `<li><span><b lang="${L()}">${esc(r.t)}</b><span>${de(r.de)}</span></span>${spk(r.t.replace(/ \(.*/, ''))}</li>`).join('')}</ul>`; };
  function extras(n, neu = 1) {
    if (Object.keys(C().words).length < 10) return [];
    const vps = chooseVps(4, neu), K = new Set(knownVps()), pre = vps.some(i => !K.has(i)) ? prelude(vps) : [];
    return [...pre, ...[...Array(n)].map((_, i) => i % 5 === 3 ? { k: 'multi', vps } : i % 5 === 4 ? (lvI() > 0 && Math.random() < 0.5 ? kolloItem() : klangItem()) : gen(pickPat(pats()), undefined, vps))];
  }
  function patLesson(p) {
    const ok = (C().pat[p.id] || {}).ok || 0, vps = chooseVps(5, 3), Q = [...Array(10)].map((_, i) => gen(p.id, 1 + i * 0.3 + Math.min(2, ok / 8), vps));
    Q.unshift(...prelude(vps, { used: 'imperfecto', would: 'condicional', cond: 'condicional', subj: 'subjuntivo', doubt: 'subjuntivo', insist: 'subjuntivo' }[p.id]));
    if (ok < 3) Q.unshift({ k: 'patrule', pat: p.id }); run({ title: p.name, Q });
  }
  function mix(time) {
    const ps = pats(time, time ? 1 : 0).length ? pats(time, time ? 1 : 0) : X.PAT.filter(p => p.time === time).slice(0, 1), seen = new Set(), vps = chooseVps(5, 2), Q = prelude(vps);
    for (let i = 0; i < 14; i++) { const p = pickPat(ps); if (!seen.has(p) && !(C().pat[p] || {}).n) Q.push({ k: 'patrule', pat: p }); seen.add(p); Q.push(i % 6 === 5 ? { k: 'multi', vps } : gen(p, undefined, vps)); }
    run({ title: 'Sätze', Q });
  }
  function sorting() { // Üben: Wörter ordnen, aus neuen Sätzen und den Sätzen gelernter Wörter
    const ps = pats(), vps = chooseVps(5, 2), K = shuffle(Object.keys(C().words).filter(id => W(id) && W(id).s && wordsOf(E.plain(W(id).s[L()])).length > 3)).slice(0, 4), Q = [];
    for (let i = 0; i < 12 - K.length; i++) Q.push({ ...gen(pickPat(ps), undefined, vps), keep: 'sort' }); K.forEach((id, i) => Q.splice(2 + i * 3, 0, { k: 'q', id, type: 'build', keep: 'sort' }));
    run({ title: 'Wörter ordnen', Q: [...prelude(vps), ...Q] });
  }
  /* Übungsarten gezielt üben */
  function kindRun(k) {
    if (['hear', 'dict', 'ear'].includes(k) && !canSay()) return toast('Schalte in den Einstellungen „Ton und Hörübungen“ ein.');
    if (k === 'sort') return sorting();
    if (k === 'reply') { const Q = [], seen = new Set(); for (let i = 0; i < 80 && Q.length < 10; i++) { const x = replyItem(true), id = x.id + x.n; if (!seen.has(id)) { seen.add(id); Q.push(x); } } return run({ title: 'Antwort wählen', Q }); }
    if (k === 'ear') { const P = shuffle(ctx.pool()), Q = []; for (let i = 0; i < 4 && P.length >= 4; i++) Q.push({ k: 'match', ids: P.splice(0, 5).map(w => w.id), ear: true }); return run({ title: 'Paare hören', Q }); }
    if (k === 'pic') { // bekannte Wörter und bis zu fünf neue, die erst gezeigt werden
      const P = langIds().filter(id => PIC(W(id))), old = shuffle(P.filter(id => C().words[id])).slice(0, 8), neu = P.filter(id => !C().words[id]).slice(0, old.length > 5 ? 3 : 5), p = id => ({ k: 'q', id, type: 'pic' });
      return run({ title: 'Bilder', Q: [...neu.flatMap((id, i) => [intro(id), ...(i ? [p(neu[i - 1])] : [])]), ...shuffle([...neu, ...old]).map(p), ...shuffle(neu).map(id => q(id, 3.4))] });
    }
    const ps = pats(), vps = chooseVps(5, 2); run({ title: k === 'hear' ? 'Hören und bauen' : 'Diktat', Q: [...prelude(vps), ...[...Array(10)].map(() => ({ ...gen(pickPat(ps), undefined, vps), keep: k }))] });
  }
  function vPatRule(it) {
    const p = X.pat(it.pat), l = L(), ids = it.vps && it.vps.length ? [...new Set([1, 2, 3, 4, 5, 6].map(() => X.pick(l, it.pat, 'C2', null, it.vps)))] : shuffle([...X.ids(l, [p])].filter(i => X.VP.find(v => v.id === i.split('.')[0]).level === 'A1')), ex = ids.slice(0, 3).map(X.make);
    frame(`<p class="do">So geht’s</p><h1>${p.name}</h1><p>${p.x[l]}</p>${ex.map(s => `<div class="ex"><p lang="${l}">${tw(s[l][0])}</p><p class="muted">${esc(s.de)}</p></div>`).join('')}`, '<button class="btn" data-a="go">Verstanden</button>');
    act = { quit, go: adv }; keyFn = e => { if (e.key === 'Enter') { e.preventDefault(); adv(); } };
  }
  function vGen(it) {
    const l = L(); it.sid = it.sid || newSid(it.pat, it.vps, it.ns); if (!it.sid) return adv(); const s = X.make(it.sid); if (!s) return adv(); it.pat = s.pat;
    const r = C().pat[it.pat] || { n: 0, p: 0.7, ok: 0 }, sol = E.plain(s[l][0]), P = X.pat(it.pat);
    const tgt = Math.max(1, Math.min(4.4, (it.want || 1.2 + Math.min(3, (r.ok || 0) / 5)) + (r.n > 4 && r.p < 0.5 ? -0.8 : 0) + ses.adj));
    const M = [['mc', 1], ['verbMc', 1.6], ['build', 2.5], ['sort', 2.1], ...(canSay() ? [['hear', 2.8]] : []), ['verbType', 3.2], ['type', 4], ...(canSay() ? [['dict', 4.2]] : [])];
    const mode = it.keep || it.mode || wpick(M, ([k, d]) => Math.exp(-1.4 * Math.abs(d - tgt)) * (k === lastMode ? 0.3 : 1))[0]; lastMode = mode;
    const done = x => {
      E.recordPat(st(), l, it.pat, x.ok && !x.fix, x.fix); x.ok && !x.fix ? E.hit(st(), l, 's:' + it.sid) : E.miss(st(), l, 's:' + it.sid, x.given);
      result(x.ok, { it, show: x.show, sol: x.sol || sol, note: x.note, why: x.why || (!x.ok || x.fix ? `Muster: ${P.name}` : null), fix: x.fix, speak: sol, html: mode === 'dict' || mode === 'hear' ? `<span>${esc(s.de)}</span>` : '' });
    };
    const head = t => `<p class="do">${t}</p><p class="sent">${esc(s.de)}</p>`, help = `<details class="muted"><summary>Wörter zeigen</summary>${esc(s.words[l])}</details>`;
    const opts = (h, list, right, wrongInfo) => {
      const o = shuffle([right, ...list]);
      frame(`${h}<div class="opts">${o.map((x, i) => `<button class="opt" lang="${l}" data-a="pick" data-i="${i}">${esc(x)}</button>`).join('')}</div>`);
      const pick = b => { const v = o[+b.dataset.i], ok = v === right; b.classList.add(ok ? 'yes' : 'no'); if (!ok) document.querySelectorAll('.opt')[o.indexOf(right)].classList.add('yes'); done({ ok, given: ok ? null : v, why: ok ? null : wrongInfo && wrongInfo(v) }); };
      act = { quit, pick }; keyFn = e => { const b = document.querySelectorAll('.opt')[+e.key - 1]; if (b) pick(b); };
    };
    const mcAll = () => { const ns = X.near(it.sid, l).map(X.make); opts(head('Welcher Satz passt?'), ns.map(n => E.plain(n[l][0])), sol, v => { const n = ns.find(n => E.plain(n[l][0]) === v); return `„${v}“ heißt „${n.de}“`; }); };
    ({
      mc: mcAll,
      verbMc: () => {
        if (it.sid.startsWith('n~')) return mcAll();
        const c = E.cloze(s[l][0]), [v, p, , t] = it.sid.split('.'), k = s[l][0].split('*').length, cand = new Set();
        for (const id of shuffle([...[0, 1, 2, 3, 4, 5].map(i => [v, p, i, t].join('.')), ...['pres', 'past', 'fut', 'prog', 'used'].flatMap(q => [0, 2, 3].map(i => [v, q, i, 0].join('.')))])) { const z = X.make(id); if (z && z[l][0].split('*').length === k && !(l === 'en' && id.split('.')[2] === '4')) cand.add(E.cloze(z[l][0]).answer); }
        cand.delete(c.answer); const ds = [...cand].filter(x => x.toLowerCase() !== c.answer.toLowerCase()).slice(0, 3); if (ds.length < 2) return mcAll();
        opts(`${head('Welche Form passt?')}<p class="sent" lang="${l}">${tw(c.html)}</p>`, ds.map(lc), lc(c.answer));
      },
      hear: () => { buildTask({ head: `<p class="do">Tippe, was du hörst</p><div class="word">${spk(sol, 1)}<small>Zweites Mal tippen: langsam</small></div>`, sol, extra: X.near(it.sid, l, 2).map(i => E.plain(X.make(i)[l][0])).join(' ') }, done); say(sol); },
      sort: () => sortTask({ head: head('Ordne die Wörter'), sol, alts: s[l] }, done),
      build: () => buildTask({ head: head('Bilde den Satz'), sol, alts: s[l], extra: X.near(it.sid, l, 2).map(i => E.plain(X.make(i)[l][0])).join(' ') }, done),
      verbType: () => {
        const tokens = [], flags = []; s[l][0].split('*').forEach((x, i) => E.norm(x).split(' ').filter(Boolean).forEach(t => { tokens.push(t); flags.push(!(i % 2)); }));
        gapTask({ head: head('Setz die richtige Form ein'), tokens, flags, eq: (a, b) => E.bare(a) === E.bare(b), sol, msg: it.sid.startsWith('n~') ? '' : `<span class="muted">Verb: ${esc(s.words[l].split(' ')[0])}</span>` }, done);
      },
      type: () => writeTask({ head: head(`Schreib den Satz auf ${LN()}`), alts: s[l], help }, done),
      dict: () => { writeTask({ head: `<p class="do">Schreib, was du hörst</p><div class="word">${spk(sol, 1)}</div>`, alts: [s[l][0]] }, done); say(sol); }
    })[mode]();
  }

  /* ---------- Ankreuzen ---------- */
  function vMulti(it) {
    const l = L(), R = a => a[Math.random() * a.length | 0]; let q, list, key;
    const lv = E.LEVELS[Math.max(0, lvI())], A = { now: ['pres', 'presneg', 'must', 'want'], past: lvI() > 0 ? ['past', 'pastneg', ...(lvI() > 1 ? ['used', 'perf'] : [])] : ['past'], fut: ['fut'] };
    if (Math.random() < 0.55) {
      const t = R(['past', 'now', 'fut']); q = `Kreuze alle Sätze in der ${{ past: 'Vergangenheit', now: 'Gegenwart', fut: 'Zukunft' }[t]} an`;
      const n = 2 + (Math.random() * 2 | 0), o = ['past', 'now', 'fut'].filter(x => x !== t), mk = tt => { let z, g = 0; do z = X.make(X.pick(l, R(A[tt]), lv, null, it.vps)); while (tt === 'now' && ++g < 30 && /mañana|esta noche|tomorrow|evening/.test(z[l][0])); return z; };
      list = [...Array(5)].map((_, i) => { const z = mk(i < n ? t : o[i % 2]); return { t: E.plain(z[l][0]), de: z.de, ok: i < n, pat: z.pat }; }); key = list[0].pat;
    } else {
      const p = R(['pres', 'fut', 'past', 'must'].slice(0, lvI() ? 4 : 1)), s = X.make(newSid(p, it.vps)), good = shuffle(s[l].map(E.plain)).slice(0, 2 + (Math.random() * 2 | 0)); key = p;
      q = `Kreuze alle richtigen Übersetzungen an</p><p class="sent">${esc(s.de)}</p><p>`;
      list = [...good.map(t => ({ t, de: s.de, ok: true })), ...X.near(s.id, l, 5 - good.length).map(X.make).map(n => ({ t: E.plain(n[l][0]), de: n.de, ok: false }))];
    }
    list = shuffle(list); let tries = 0, given;
    frame(`<p class="do">${q}</p><p class="tipline" id="msg" role="status"></p><div class="opts">${list.map((x, i) => `<label class="opt ck"><input type="checkbox" data-i="${i}"><span lang="${l}">${esc(x.t)}</span></label>`).join('')}</div>`, '<button class="btn" data-a="chk">Prüfen</button>');
    const chk = () => {
      const b = [...document.querySelectorAll('.ck input')], bad = b.filter((x, i) => x.checked !== list[i].ok);
      if (bad.length && !tries++ && !ses.test) {
        given = 1; b.forEach(x => { if (!bad.includes(x)) { x.disabled = true; x.parentNode.classList.add(x.checked ? 'yes' : 'off'); } else x.checked = false; });
        $('#msg').textContent = bad.length === 1 ? 'Eine Stelle stimmt noch nicht. Der Rest ist richtig.' : `${bad.length} Stellen stimmen noch nicht. Der Rest ist richtig.`; return;
      }
      b.forEach((x, i) => x.parentNode.classList.add(list[i].ok ? 'yes' : x.checked ? 'no' : 'off')); const ok = !bad.length; E.recordPat(st(), l, key, ok && !given, ok);
      result(ok, { it, fix: ok && !!given, sol: list.filter(x => x.ok).map(x => x.t).join(' · '), html: bad.map(x => { const z = list[+x.dataset.i]; return `<span>${esc(z.t)} = ${esc(z.de)}</span>`; }).join('') });
    };
    act = { quit, chk }; keyFn = e => { if (e.key === 'Enter') { e.preventDefault(); chk(); } else if (document.querySelectorAll('.ck input')[+e.key - 1]) document.querySelectorAll('.ck input')[+e.key - 1].click(); };
  }

  /* ---------- Wörter, die ähnlich klingen ---------- */
  function klangItem() { const n = KLANG[L()].length, w = i => { const m = C().mist; return 1 + 3 * [0, 1].filter(s => m[`k:${i}:${s}`] && !m[`k:${i}:${s}`].done).length; }; return { k: 'klang', n: wpick([...Array(n).keys()], w), side: Math.random() * 2 | 0 }; }
  const compare = p => `<div class="cmp">${p.map(x => `<span><b lang="${L()}">${esc(x.w)}</b>${spk(x.w)}<small>${esc(x.de)}</small></span>`).join('')}</div>`;
  function vKlang(it) {
    const l = L(), p = KLANG[l][it.n], w = p[it.side], o = shuffle(p), hear = canSay() && Math.random() < 0.5;
    const head = hear ? `<p class="do">Welches Wort hörst du?</p><div class="word">${spk(w.w, 1)}</div>` : `<p class="do">Klingt ähnlich. Was passt?</p><p class="sent" lang="${l}">${tw(w.s)}</p><p class="muted">${esc(w.sde)}</p>`;
    frame(`${head}<div class="opts">${o.map((x, i) => `<button class="opt" data-a="pick" data-i="${i}"><b lang="${l}">${esc(x.w)}</b>${hear ? ` <small>${esc(x.de)}</small>` : ''}</button>`).join('')}</div>`); if (hear) say(w.w);
    const pick = b => { const x = o[+b.dataset.i], ok = x === w, k = `k:${it.n}:${it.side}`, d = E.day(st()); b.classList.add(ok ? 'yes' : 'no'); ok ? (E.hit(st(), l, k), d.ok++) : (E.miss(st(), l, k, x.w), d.bad++); result(ok, { it, sol: w.s.replace('___', w.w), speak: ok ? w.s.replace('___', w.w) : null, html: compare(p) }); };
    act = { quit, pick }; keyFn = e => { const b = document.querySelectorAll('.opt')[+e.key - 1]; if (b) pick(b); };
  }
  const klang = () => { const seen = new Set(), Q = []; for (let i = 0; i < 200 && Q.length < 12; i++) { const x = klangItem(); if (seen.has(x.n + '-' + x.side)) continue; seen.add(x.n + '-' + x.side); Q.push(x); } const Q8 = Q.slice(0, 8), rows = [...new Set(Q8.map(x => x.n))].flatMap(n => KLANG[L()][n].map(x => ({ t: x.w, de: x.de }))); run({ title: 'Ähnliche Wörter', Q: [{ k: 'vocab', rows, title: 'Hör dir die Paare genau an' }, ...Q8] }); };

  /* ---------- Hauptkurs: Einheiten von etwa 10 Minuten ---------- */
  const stp = key => KURS.steps(L(), key, units), isMain = key => E.LEVELS.includes(key);
  const stepDone = s => !!C().steps[s.id] || (isMain(s.key) && !!C().passed[s.key]) || (s.words.every(id => C().words[id]) && stage(U(s.unit)) >= 2);
  const stepPct = s => stepDone(s) ? 1 : s.words.filter(id => C().words[id]).length / s.words.length * 0.6;
  const stepName = s => s.title + (s.parts > 1 ? ' ' + s.part : ''), focusName = f => { const g = G(f); return g ? g.title : X.pat(f).name; };
  const allSteps = () => E.LEVELS.flatMap(stp);
  const GROUP = { FLIRT: 'Flirten', PROG: 'Software', ELEK: 'Elektrotechnik', ROHR: 'Rohrleitungsbau' };
  function coursePath(key) { // Einheiten, dazwischen Gespräche und Geschichten
    const ss = stp(key).map(s => ({ k: 'step', s })), main = isMain(key);
    const ex = main ? [...(ready ? DIALOGE : []).filter(d => d.level === key && !['Software', 'Elektrotechnik', 'Rohrleitungsbau'].includes(d.group)).map(d => ({ k: 'talk', d })), ...(ready ? STORIES : []).filter(g => g.level === key).map(g => ({ k: 'story', g }))].sort((a, b) => (a.d || a.g).id.slice(-1) < (b.d || b.g).id.slice(-1) ? -1 : 1) : (ready ? DIALOGE : []).filter(d => d.group === GROUP[key]).map(d => ({ k: 'talk', d }));
    const out = [...ss]; ex.forEach((x, i) => out.splice(Math.round((i + 1) * ss.length / (ex.length + (main ? 0.5 : 0))) + i, 0, x));
    if (main) out.push({ k: 'test', level: key }); return out;
  }
  const knownNouns = () => Object.keys(C().words).filter(i => X.NOUN[i]);
  const knownAdjs = () => new Set(Object.keys(C().words).map(W).filter(Boolean).map(w => w.de.replace(/ \(.*/, '').split('/')[0]));
  function learned(s) { // Grammatik und Muster, die schon erklärt wurden
    const f = new Set(), add = x => x.focus && f.add(x.focus.f); if (isMain(s.key)) KURS.before(L(), s.key, s.n - 1, units).steps.forEach(add); else allSteps().filter(stepDone).forEach(add); return f;
  }
  const SEC = { plan: 6, intro: 9, conj: 16, q: 9, match: 18, rule: 50, merk: 15, gram: 10, patrule: 30, gen: 17, multi: 28, klang: 10, reply: 12, kollo: 11, verb: 10 };
  const secs = it => it.k === 'vocab' ? 5 + 5 * ((it.ids || []).length + (it.vps || []).length + (it.rows || []).length) : SEC[it.k] || 10;
  const pace = () => Math.max(0.6, Math.min(2, st().pace || 1));

  function runStep(s) {
    const l = L(), c = C(), F = learned(s), main = isMain(s.key), prev = KURS.before(l, s.key, s.n - 1, units), fresh2 = s.words.filter(id => !c.words[id]), budget = (set().minutes || 10) * 60 / pace();
    const tag = (part, a, opt) => a.map(x => ({ ...x, part, ...(opt ? { opt: 1 } : {}) }));
    // 1. Aufwärmen: die letzten zwei Einheiten und was fällig ist
    const last = prev.steps.slice(-2).flatMap(x => x.words).filter(id => c.words[id]), dueW = E.due(st(), l, langIds()).filter(id => !s.words.includes(id) && !last.includes(id));
    const warm = [...shuffle(last).sort((a, b) => c.words[a].s - c.words[b].s).slice(0, 3), ...dueW.slice(0, 3)]; if (warm.length < 5) shuffle(last).forEach(id => warm.length < 5 && !warm.includes(id) && warm.push(id));
    const aw = auxWarm(), A = tag('Aufwärmen', [...(aw.length >= 3 ? [{ k: 'match', pairs: aw }] : []), ...warm.map(id => q(id, 3))]);
    // 2. Neue Wörter
    const vp = s.vp && !c.vp[s.vp] ? [s.vp] : [], Bq = [{ k: 'vocab', ids: s.words, vps: vp }], vl = fresh2.length ? fresh2 : [];
    vl.forEach((id, i) => { Bq.push(intro(id)); const inf = verbOf(W(id)); if (inf) Bq.push({ k: 'conj', inf, de: W(id).de }); if (i) Bq.push(q(vl[i - 1], 1.2)); if (i === vl.length - 1) Bq.push(q(id, 1.2)); });
    vp.forEach(i => { const v = X.vp(i), inf = vInf(v); if (!c.vp['v:' + inf] && !Bq.some(b => b.inf === inf)) Bq.push({ k: 'conj', inf, de: v.d.pre + v.d.inf }); });
    Bq.push({ k: 'match', ids: shuffle(s.words).slice(0, 5) });
    // 3. Grammatik-Happen
    let f = s.focus && s.focus.f, stage2 = s.focus ? s.focus.stage === 2 : true;
    if (!f) { const p = x => ((c.gram[x] || c.pat[x] || {}).p ?? 0.5); f = [...F].sort((a, b) => p(a) - p(b))[0]; }
    const isG = f && G(f), Gq = [];
    if (isG) { const n = isG.qs.trim().split('\n').length, ix = [...Array(n).keys()]; Gq.push({ k: stage2 ? 'merk' : 'rule', id: f }, ...(stage2 ? (s.focus ? ix.slice(3).concat(shuffle(ix.slice(0, 3))).slice(0, 3) : shuffle(ix).slice(0, 3)) : ix.slice(0, 3)).map(i => gq(f, i))); }
    const K = new Set([...F, ...(f ? [f] : [])]), patsK = X.PAT.filter(p => K.has(p.id)).map(p => p.id), has = (...a) => a.some(x => K.has(x));
    // 4. Sätze nur aus Wörtern, die schon dran waren. Neue Wörter zuerst.
    const nn = s.words.filter(i => X.NOUN[i]), kn = [...new Set([...knownNouns(), ...nn])], adj = knownAdjs(); s.words.map(W).forEach(w => adj.add(w.de.replace(/ \(.*/, '')));
    const NP = ['wo', ...(has('es-artikel', 'en-artikel') ? ['habe'] : []), ...(has('es-serestar', 'en-be') ? ['adj', 'adjn', 'gehw'] : []), ...(has('es-posesivos', 'en-possess') ? ['mein'] : []), ...(has('es-comparar', 'en-vergleich') ? ['komp', 'komp'] : [])];
    const vps = [...new Set([...prev.vps, ...(s.vp ? [s.vp] : []), ...knownVps()])], recentV = vps.slice(-8), used = new Set();
    const nounV = () => { const bases = Object.keys(X.VN).filter(b => vps.includes(b)), n = nn.length && Math.random() < 0.65 ? pickOf(nn) : kn.length ? pickOf(kn) : null; if (!n) return null; const ok = bases.filter(b => X.VN[b].includes(X.NOUN[n].c)); return ok.length ? `${pickOf(ok)}@${n}` : null; };
    const cnt = {};
    function sentence(i, want) {
      const cur = !isG && f && patsK.includes(f) ? f : null;
      for (let t = 0; t < 25; t++) {
        const r = Math.random(); let sid;
        if (!patsK.length || r < 0.35) sid = X.pickN(pickOf(NP), nn.length && Math.random() < 0.7 ? nn : kn, adj);
        else {
          const p = cur && Math.random() < 0.5 ? cur : Math.random() < 0.5 ? pickOf(patsK.slice(-3)) : pickPat(patsK.map(X.pat)), nv = Math.random() < 0.5 && nounV(), odd = nv && X.vp(nv).noun.c === 'O' && ['pres', 'presq', 'used'].includes(p);
          const v = nv && !odd ? nv : s.vp && Math.random() < 0.4 ? s.vp : pickOf(Math.random() < 0.6 && recentV.length ? recentV : vps.length ? vps : [null]); if (v) sid = X.pick(l, p, 'C2', used, [v]);
        }
        if (sid && !used.has(sid)) { used.add(sid); return { k: 'gen', sid, pat: X.make(sid).pat, want, vps: vps.slice(-12), ns: kn.slice(-40) }; }
      }
      const w = pickOf([...s.words, ...last].filter(id => W(id).s && (cnt[id] || 0) < 2)); if (!w) return null; cnt[w] = (cnt[w] || 0) + 1; return q(w, 3); // ganz am Anfang: Beispielsätze der Wörter
    }
    if (f && !isG) { const prs = [1, 1.7, 2.6].map((w, i) => { const v = pickOf(recentV.length ? recentV : [s.vp].filter(Boolean)); return v ? { k: 'gen', sid: X.pick(l, f, 'C2', used, [v]), pat: f, want: stage2 ? w + 1 : w, vps: recentV } : null; }).filter(Boolean); prs.forEach(x => used.add(x.sid)); Gq.push(stage2 ? { k: 'merk', id: f } : { k: 'patrule', pat: f, vps: recentV }, ...(!stage2 && X.pat(f).t.length > 1 ? [{ k: 'vocab', title: 'Diese Zeitangaben gehören dazu', rows: X.pat(f).t.map(x => ({ t: l === 'it' ? SATZ_IT.TIME[x[0]][0] : l === 'es' ? x[2] : x[1], de: x[0] })) }] : []), ...prs); }
    const withS = shuffle(s.words.filter(id => W(id).s)).slice(0, 2).map(id => ({ ...q(id, 2.8), min: 2 }));
    const D = [...withS, ...[0, 1, 2, 3].map(i => sentence(i, 1.5 + i * 0.5))].filter(Boolean);
    // 5. Zum Schluss jedes neue Wort einmal selbst schreiben
    const Z = shuffle(s.words).map(id => q(id, 3.5)), verbsN = s.words.map(W).map(verbOf).filter(Boolean).slice(0, 2).map(verbQ);
    let Q = [{ k: 'plan', s, f, stage2, warm: A.length, part: '' }, ...A, ...tag('Neue Wörter', Bq), ...tag('Grammatik', Gq), ...tag('Sätze', D)], end = tag('Festigen', [...verbsN, ...Z]);
    // Mit Wiederholungen auf die gewünschte Dauer auffüllen
    let t = [...Q, ...end].reduce((n, x) => n + secs(x), 0) * 1.12; const fill = [], more = shuffle([...dueW.slice(3, 12), ...last]).filter(id => !warm.includes(id));
    for (let i = 0; i < 40 && t < budget - 10 && (s.n > 4 || !main || s.key !== 'A1' || fill.length < 8); i++) {
      const x = i % 8 === 6 && s.n > 2 ? replyItem() : i % 4 === 3 && more.length ? q(more.pop(), 3.4) : i % 7 === 5 && kn.length > 4 && patsK.length > 1 ? { k: 'multi', vps: vps.slice(-10) } : i % 9 === 8 && s.n > 4 ? (main && s.key !== 'A1' ? kolloItem() : klangItem()) : sentence(i, 2 + Math.min(2.4, i * 0.3));
      if (!x) continue; fill.push(x); t += secs(x) * 1.12;
    }
    Q = [...Q, ...tag('Sätze', fill, 1), ...end];
    const nx = main ? stp(s.key)[s.n] || (E.LEVELS[E.LEVELS.indexOf(s.key) + 1] ? null : null) : stp(s.key)[s.n];
    run({ Q, ...courseInfo(s, nx, main) });
  }
  /* Unterbrochene Einheit: Zwischenstand bleibt drei Tage auf diesem Gerät, damit es genau dort weitergeht */
  const K_RUN = 'wl.lektion', KEEP = ['i', 'ok', 'n', 'adj', 'rowBad', 'fam', 'missed', 'xp', 'clean', 'active', 'lv0', 'fx', 'start', 'last', 'Q'];
  let parkT;
  const parkAll = () => S.ls.get(K_RUN) || {};
  function park(now) { clearTimeout(parkT); if (!ses || !ses.course || ses.i < 2) return; const s = ses, l = L(), f = () => { if (s.ended) return; const o = { at: Date.now(), id: s.course.id, key: s.course.key, wrong: [...s.wrong] }; KEEP.forEach(k => o[k] = s[k]); S.ls.set(K_RUN, { ...parkAll(), [l]: o }); }; now ? f() : parkT = setTimeout(f, 500); }
  function unpark() { clearTimeout(parkT); const a = parkAll(); if (a[L()]) { delete a[L()]; Object.keys(a).length ? S.ls.set(K_RUN, a) : S.ls.del(K_RUN); } }
  function parked() { const o = parkAll()[L()]; if (!o || Date.now() - o.at > 3 * E.DAY || !(o.i < o.Q.length)) return null; if (isMain(o.key) ? track !== 'MAIN' : track !== o.key) return null; const s = stp(o.key).find(x => x.id === o.id); return s && !C().steps[s.id] ? { s, o } : null; }
  function resume({ s, o }) { const { at, id, key, wrong, ...r } = o, ss = stp(key); run({ ...r, wrong: new Set(wrong), ...courseInfo(s, ss[ss.indexOf(s) + 1], isMain(key)) }); }
  function courseInfo(s, nx, main) {
    return { title: stepName(s), course: s, next: nx ? `Als Nächstes: Einheit ${nx.no || nx.n}, ${stepName(nx)}` : main ? `Als Nächstes: Boss-Runde ${s.key}` : '', onEnd: r => { if (r.ok / r.n >= 0.6) C().steps[s.id] = 1; else r.again = true; } };
  }
  function vPlan(it) {
    const s = it.s, min = Math.max(1, Math.round(ses.Q.reduce((n, x) => n + secs(x), 0) * pace() / 60)), row = (a, b) => `<li><b>${a}</b><span>${b}</span></li>`;
    frame(`<p class="do">Einheit ${s.no || s.n}, etwa ${min} Minuten</p><h1>${s.icon} ${esc(stepName(s))}</h1><ol class="plan">${it.warm ? row('Aufwärmen', 'Wörter aus den letzten Einheiten') : ''}${row('Neue Wörter', s.words.map(W).map(w => esc(w.de.replace(/ \(.*/, ''))).join(', '))}${it.f ? row(it.stage2 ? 'Grammatik auffrischen' : 'Neue Grammatik', esc(focusName(it.f))) : ''}${row('Sätze', it.warm ? 'Neues und Bekanntes gemischt' : 'Die neuen Wörter im Satz')}${row('Festigen', 'Alles noch einmal selbst schreiben')}</ol>`, '<button class="btn" data-a="go">Los geht’s</button>');
    act = { quit, go: adv }; keyFn = e => { if (e.key === 'Enter') { e.preventDefault(); adv(); } };
  }
  function vMerk(it) { // kurze Auffrischung
    const g = G(it.id), l = L(); let t, b, ex;
    if (g) { t = g.title; b = g.when; ex = pickOf(g.ex); } else { const p = X.pat(it.id), x = X.make(X.pick(l, it.id, 'A1')); t = p.name; b = p.x[l]; ex = [E.plain(x[l][0]), x.de]; }
    frame(`<p class="do">Kurz erinnert</p><h1>${t}</h1><p class="when">${b}</p><div class="ex"><p lang="${l}"><b>${tw(ex[0])}</b></p><p class="muted">${esc(ex[1])}</p></div>${g ? `<details class="muted"><summary>Ganze Regel ansehen</summary><div class="rule">${g.body}</div></details>` : ''}`, '<button class="btn" data-a="go">Weiter</button>');
    act = { quit, go: adv }; keyFn = e => { if (e.key === 'Enter') { e.preventDefault(); adv(); } };
  }

  /* ---------- Feste Wortverbindungen ---------- */
  function kolloItem(all) { const K = KOLLO[L()], m = C().mist, ok = K.map((x, i) => i).filter(i => all || E.LEVELS.indexOf(K[i][5]) <= lvI() + 1); return { k: 'kollo', n: wpick(ok, i => m['c:' + i] && !m['c:' + i].done ? 4 : 1) }; }
  function vKollo(it) {
    const l = L(), [s, a, b, c, d] = KOLLO[l][it.n], o = shuffle([a, b, c]);
    frame(`<p class="do">Welches Wort passt?</p><p class="sent" lang="${l}">${tw(s)}</p><p class="muted">${esc(d)}</p><div class="opts">${o.map((x, i) => `<button class="opt" lang="${l}" data-a="pick" data-i="${i}">${esc(x)}</button>`).join('')}</div>`);
    const pick = b => { const x = o[+b.dataset.i], ok = x === a, y = E.day(st()), f = s.replace('___', a); b.classList.add(ok ? 'yes' : 'no'); ok ? (E.hit(st(), l, 'c:' + it.n), y.ok++) : (E.miss(st(), l, 'c:' + it.n, x), y.bad++); result(ok, { it, sol: f, speak: f }); };
    act = { quit, pick }; keyFn = e => { const b = document.querySelectorAll('.opt')[+e.key - 1]; if (b) pick(b); };
  }
  const kollo = () => { const seen = new Set(), Q = []; for (let i = 0; i < 200 && Q.length < 12; i++) { const x = kolloItem(lvI() < 1); if (!seen.has(x.n)) { seen.add(x.n); Q.push(x); } } const Q8 = Q.slice(0, 8), rows = Q8.map(x => { const k = KOLLO[L()][x.n]; return { t: k[0].replace('___', k[1]), de: k[4] }; }); run({ title: 'Feste Verbindungen', Q: [{ k: 'vocab', rows, title: 'Präge dir diese Wendungen ein' }, ...shuffle(Q8)] }); };

  /* ---------- Meine Fehler ---------- */
  function describe(key) {
    const l = L(), k = key[0], a = key.slice(2);
    if (k === 'w') { const w = W(a); return w && w[l] && { t: E.show(w, l), de: w.de, item: q(a, 2.6) }; }
    if (k === 's') { const s = X.make(a); return s && { t: E.plain(s[l][0]), de: s.de, item: { k: 'gen', sid: a, pat: s.pat, want: 3 } }; }
    if (k === 'g') { const i = a.lastIndexOf(':'), g = G(a.slice(0, i)), z = g && g.qs.trim().split('\n')[+a.slice(i + 1)]; if (!z) return; const p = z.split('|'); return { t: p[0].replace('___', p[1] === '–' ? '' : p[1]).replace(/\s+/g, ' '), de: g.title, item: gq(g.id, +a.slice(i + 1)) }; }
    if (k === 'c') { const x = KOLLO[l][+a]; return x && { t: x[0].replace('___', x[1]), de: x[4], item: { k: 'kollo', n: +a } }; }
    if (k === 'k') { const [n, s] = a.split(':').map(Number), p = KLANG[l][n]; return p && { t: p[s].w, de: `${p[s].de}, nicht „${p[1 - s].w}“ (${p[1 - s].de})`, item: { k: 'klang', n, side: s } }; }
    if (k === 'v') { const [v, t, p] = a.split(':'), x = verbAns({ v, tense: t, p: +p }); return x && { t: x.ans[0], de: x.label, item: { k: 'verb', v, tense: t, p: +p } }; }
  }
  let ff = 'all';
  function fehler() {
    const l = L(), K = { all: 'Alle', w: 'Wörter', s: 'Sätze', v: 'Verben', g: 'Grammatik', c: 'Verbindungen', k: 'Ähnliche' }, M = E.mistakes(st(), l).map(([k, e]) => ({ k, e, d: describe(k) })).filter(x => x.d), f = M.filter(x => ff === 'all' || x.k[0] === ff);
    full(`<div class="ses"><header><button class="x" data-a="b" aria-label="Zurück">${ic('back')}</button></header><section class="task"><h1>Meine Fehler</h1>
      <p class="muted">Die häufigsten stehen oben. Nach zwei richtigen Antworten in Folge verschwindet ein Eintrag.</p>
      <div class="chips">${Object.entries(K).filter(([k]) => k === 'all' || M.some(x => x.k[0] === k)).map(([k, v]) => `<button data-a="f" data-k="${k}" aria-pressed="${k === ff}">${v}</button>`).join('')}</div>
      ${f.length ? `<ul class="wl">${f.slice(0, 80).map((x, i) => `<li><button class="mis" data-a="one" data-i="${i}"><b lang="${l}">${esc(x.d.t)}</b><span>${esc(x.d.de)}</span>${x.e.g ? `<small>Deine Antwort: ${esc(x.e.g)}</small>` : ''}</button><small class="z">${x.e.n}-mal</small>${spk(x.d.t)}</li>`).join('')}</ul>` : '<p>Hier ist gerade nichts. Neue Fehler landen automatisch in dieser Liste.</p>'}</section>
      ${f.length ? `<footer class="stick"><button class="btn" data-a="all">${f.length > 12 ? 'Die 12 häufigsten üben' : 'Alle üben'}</button></footer>` : ''}</div>`, {
      b: () => go(), f: b => { ff = b.dataset.k; fehler(); }, one: b => run({ title: 'Meine Fehler', Q: [f[+b.dataset.i].d.item, { ...f[+b.dataset.i].d.item }] }),
      all: () => { const Q = f.slice(0, 12).map(x => x.d.item); run({ title: 'Meine Fehler', Q: [...Q, ...shuffle(Q.map(x => ({ ...x })))] }); }
    });
    window.scrollTo(0, 0);
  }

  /* ---------- Verben beugen ---------- */
  const ENT = { p: 'Gegenwart mit he/she', b: 'Vergangenheit (Simple Past)', c: '3. Form (have …)', f: 'Zukunft (will …)' };
  const tenses = () => VL() ? VL().T : ENT;
  function verbAns({ v, tense, p }) {
    const V = VERBEN;
    const Z = VL(); if (Z) { if (!Z.ok(v)) return; const g = Z.get(v), x = { de: verbDe(v) || g.de }; return Z.T[tense] && { x, inf: v, ans: Z.alts(v, tense, p), label: `${x.de}, ${Z.P[p]}, ${Z.T[tense]}`, cue: Z.P[p] }; }
    const f = enF(v), k = V.EN.find(y => y.a === v), x = { de: k ? k.de : verbDe(v) }; return ENT[tense] && { x, inf: v, ans: f[tense], label: `${x.de}, ${ENT[tense]}`, cue: { p: 'she', b: 'yesterday she', c: 'she has', f: 'tomorrow she' }[tense] };
  }
  function verbItem(only) {
    const V = VERBEN, i = lvI(), key = t => 1.25 - ((C().verbs['t:' + t] || {}).p || 0.45), vk = v => 1.25 - ((C().verbs['v:' + v] || {}).p || 0.5);
    const Z = VL(); if (Z) { const v = wpick(Z.LIST.filter(v => E.LEVELS.indexOf(v.level) <= Math.max(1, i)), v => vk(v.inf)); return { v: v.inf, tense: only || wpick(Object.keys(Z.T).slice(0, [4, 4, 5, 6, 6, 6][i]), key), p: Math.random() * 6 | 0 }; }
    return { v: wpick(V.EN.slice(0, 20 + i * 8), v => vk(v.a)).a, tense: only || wpick(Object.keys(ENT), key), p: 0 };
  }
  function verbSet(n, only) { const s = new Map(); for (let i = 0; i < 60 && s.size < n; i++) { const x = verbItem(only); s.set(x.v, x); } return [...s.values()]; }
  const cards = (vs, only) => vs.map(x => ({ k: 'conj', inf: x.v, tense: only })); // erst die Formen ansehen
  const verbs = only => { const vs = verbSet(4, only); run({ title: 'Verben', Q: [...cards(vs, only), ...shuffle([...Array(12)].map((_, i) => ({ k: 'verb', ...verbItem(only), v: vs[i % 4].v })))] }); };
  const tables = only => { const vs = verbSet(3, only); run({ title: 'Verbtabellen', Q: vs.flatMap((x, i) => [cards([x], only)[0], { k: 'table', ...x }]) }); };
  function verbMenu() {
    const T = tenses(), pc = k => C().verbs['t:' + k] ? Math.round(C().verbs['t:' + k].p * 100) + ' % sicher' : 'Noch nicht geübt';
    full(`<div class="ses"><header><button class="x" data-a="b" aria-label="Zurück">${ic('back')}</button></header><section class="task"><h1>Verben beugen</h1><div class="rows"><button class="row" data-a="v"><b>Alle Zeiten gemischt</b><small>Schwache Zeiten kommen öfter</small></button>${Object.entries(T).map(([k, v]) => `<button class="row" data-a="v" data-k="${k}"><b>${v}</b><small>${pc(k)}</small></button>`).join('')}</div>
      <h2>Tabelle ausfüllen</h2><p class="muted">Alle Formen auf einen Blick. Richtige bleiben stehen, nur Fehler füllst du neu aus.</p><div class="rows">${VL() ? Object.entries(T).map(([k, v]) => `<button class="row" data-a="t" data-k="${k}"><b>${v}</b></button>`).join('') : '<button class="row" data-a="t" data-k="p"><b>Gegenwart, Vergangenheit, 3. Form, Zukunft</b></button>'}</div></section></div>`,
      { b: () => go(), v: b => verbs(b.dataset.k), t: b => tables(b.dataset.k) }); window.scrollTo(0, 0);
  }
  function verbDone(it, ok, given) {
    const l = L(), k = `v:${it.v}:${it.tense}:${it.p}`, c = C().verbs, v = c['v:' + it.v] = c['v:' + it.v] || { n: 0, p: 0.7 };
    E.recordVerb(st(), l, 't:' + it.tense, ok); v.n++; v.p = +(v.p * 0.7 + (ok ? 0.3 : 0)).toFixed(3); v.last = Date.now(); ok ? E.hit(st(), l, k) : E.miss(st(), l, k, given);
  }
  const rowsOf = it => VL() ? VL().P.map((_, p) => ({ ...it, p })) : Object.keys(ENT).map(t => ({ ...it, tense: t, p: 0 }));
  function vVerb(it) {
    const l = L(), a = verbAns(it); let bad = null;
    frame(`<p class="do">${tenses()[it.tense]}</p><div class="word"><h1>${a.cue} <i class="gap"></i></h1></div><p class="muted">${esc(a.inf)} (${esc(a.x.de)})</p><p id="mask" class="mask" lang="${l}" aria-live="polite"></p><form><input id="in" lang="${l}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Verbform"><button class="btn">Prüfen</button></form><button class="link" data-a="dunno">Weiß ich nicht</button>`);
    const inp = $('#in'); inp.focus();
    const end = (r, fix, given) => { verbDone(it, r.ok && !fix, given); result(r.ok, { it, fix, show: r.show, sol: a.ans[0], note: r.note, why: r.ok && !fix ? null : rowsOf(it).map(x => verbAns(x).ans[0]).join(', '), speak: a.ans[0] }); };
    act = { quit, dunno: () => end({ ok: false }, false, bad), submit: () => {
      let v = inp.value.trim().toLowerCase(); if (!v) return inp.focus(); if (l === 'en' && it.tense === 'f' && !/^will /.test(v) && !/^'ll /.test(v)) v = 'will ' + v; v = v.replace(/^'ll /, 'will ');
      const r = E.check(v, a.ans, l, { strict: true });
      if (!r.ok && !bad && !ses.test) { bad = v; $('#mask').innerHTML = `<b>${esc(E.mask(v, a.ans[0]))}</b><small>${r.note || 'Versuch es noch einmal.'}</small>`; inp.value = ''; return inp.focus(); }
      end(r, r.ok && !!bad, bad || v);
    } };
  }
  function vTable(it) {
    const l = L(), R = rowsOf(it).map(r => ({ r, a: verbAns(r), miss: null })), x = R[0].a; let tries = 0;
    frame(`<p class="do">${VL() ? tenses()[it.tense] : 'Alle Zeiten'}</p><div class="word"><h1 lang="${l}">${esc(x.inf)}</h1></div><p class="muted">${esc(x.x.de)}</p><p class="tipline" id="msg" role="status"></p><form class="tab" lang="${l}">${R.map((z, i) => `<label><span>${z.a.cue}</span><input data-i="${i}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next"></label>`).join('')}<button class="btn">Prüfen</button></form>`);
    $('.tab input').focus();
    act = { quit, submit: f => {
      const cells = [...f.querySelectorAll('input:enabled')], empty = cells.find(c => !c.value.trim()); if (empty && document.activeElement !== empty && cells.some(c => c.value.trim()) && !f.dataset.force) { f.dataset.force = 1; return empty.focus(); } f.dataset.force = '';
      const bad = []; for (const c of cells) { const z = R[+c.dataset.i], v = c.value.trim().toLowerCase().replace(/^i?'ll /, 'will '), w = z.r.tense === 'f' && l === 'en' && v && !/^will/.test(v) ? 'will ' + v : v; const hit = z.a.ans.find(y => E.bare(y) === E.bare(w)); if (hit) { c.disabled = true; c.value = hit; c.className = 'good'; } else { if (z.miss === null) z.miss = v; bad.push([c, z]); } }
      if (bad.length && !tries++) { bad.forEach(([c, z]) => { c.className = 'bad'; c.placeholder = v0(c.value, z.a.ans[0]); c.value = ''; }); $('#msg').textContent = `${R.length - bad.length} von ${R.length} stimmen. Fülle nur die roten Felder neu aus.`; return bad[0][0].focus(); }
      bad.forEach(([c, z]) => { c.value = z.a.ans[0]; c.className = 'bad'; }); R.forEach(z => verbDone(z.r, z.miss === null, z.miss));
      result(!bad.length, { it, fix: !bad.length && R.some(z => z.miss !== null), sol: R.map(z => z.a.ans[0]).join(', ') });
    } };
  }
  const v0 = (v, s) => v.trim() ? E.mask(v, s) : s[0] + '…';
  function wpick(a, f) { const w = a.map(x => Math.max(0.05, f(x))); let r = Math.random() * w.reduce((s, x) => s + x, 0); for (let i = 0; i < a.length; i++) if ((r -= w[i]) <= 0) return a[i]; return a[a.length - 1]; }

  /* ---------- Üben ---------- */
  function train() {
    const h = E.hard(st(), L(), langIds()).length, d = E.due(st(), L(), langIds()).length, m = E.mistakes(st(), L()).length;
    const row = (a, t, s, k) => `<button class="row" data-a="${a}"${k ? ` data-k="${k}"` : ''}><b>${t}</b><small>${s}</small></button>`;
    page(`<h1>Üben</h1>
      <div class="rows">${row('err', 'Meine Fehler', m ? `${m} in deiner Liste` : 'Noch keine')}${row('rev', 'Wiederholen', d ? `${d} Wörter sind dran` : 'Gerade ist nichts fällig')}${row('weak', 'Schwächen üben', h ? `${h} ${h === 1 ? 'schwieriges Wort' : 'schwierige Wörter'} und wacklige Grammatik` : 'Füllt sich, sobald Fehler auftauchen')}</div>
      <h2>Sätze bilden</h2><p class="muted">Jedes Mal neue Sätze. Was stimmt, bleibt stehen.</p>
      <div class="rows two">${row('mix', 'Gemischt', 'Alle Zeiten deiner Stufe')}${row('mix', 'Gegenwart', 'jetzt, jeden Tag', 'now')}${row('mix', 'Vergangenheit', 'gestern, letzte Woche, früher', 'past')}${row('mix', 'Zukunft', 'morgen, nächste Woche', 'fut')}</div>
      <h2>Übungsarten</h2><div class="rows two">${[['sort', 'Wörter ordnen', 'In die richtige Reihenfolge ziehen'], ['hear', 'Hören und bauen', 'Den gehörten Satz legen'], ['dict', 'Diktat', 'Schreiben, was du hörst'], ['reply', 'Antwort wählen', 'Was passt im Gespräch?'], ['pic', 'Bilder', 'Wort und Bild verbinden'], ['ear', 'Paare hören', 'Nur nach Gehör']].map(([k, t, s]) => row('kind', t, s, k)).join('')}${row('multi', 'Ankreuzen', 'Mehrere Antworten können richtig sein')}</div>
      <h2>Formen und Klang</h2><div class="rows two">${row('verb', 'Verben beugen', L() === 'it' ? 'parlo, ho parlato, parlerò, auch als Tabelle' : L() === 'es' ? 'hablo, hablé, hablaré, auch als Tabelle' : 'goes, went, gone, will go, auch als Tabelle')}${row('klang', 'Ähnliche Wörter', L() === 'it' ? 'nono oder nonno?' : L() === 'es' ? 'pero oder perro?' : 'ship oder sheep?')}${row('kollo', 'Feste Verbindungen', L() === 'it' ? 'prendere oder fare una decisione?' : L() === 'es' ? 'tomar oder hacer una decisión?' : 'make oder do a decision?')}</div>
      <h2>Spiele</h2><div class="rows two">${row('blitz', 'Blitzrunde', `60 Sekunden. Rekord: ${C().talks.blitz || 0}`)}${row('race', 'Paare-Rennen', `60 Sekunden. Rekord: ${C().talks.race || 0}`)}${row('rain', 'Wortregen', `Tippe die Wörter, bevor sie unten ankommen. Rekord: ${C().talks.rain || 0}`)}${row('memo', 'Memory', 'Finde die passenden Paare')}</div>
      <h2>Grammatik</h2><p class="muted">Wann benutzt man was? Jede Regel mit Übungen.</p>
      ${E.LEVELS.map(lv => `<details class="grp" ${lv === curLevel() ? 'open' : ''}><summary><b>${lv}</b> ${gramOf(lv).length} Themen</summary><div class="rows">${gramOf(lv).map(g => `<button class="row" data-a="gr" data-id="${g.id}"><b>${g.title}</b><small>${C().gram[g.id] ? Math.round(C().gram[g.id].p * 100) + ' % sicher' : g.when.split(/[.:]/)[0] + '.'}</small></button>`).join('')}</div></details>`).join('')}`, {
      err: () => fehler(), rev: () => { const x = E.due(st(), L(), langIds()); x.length ? review(x) : toast('Gerade ist nichts fällig. Lerne neue Wörter.'); }, weak: () => weak(),
      mix: b => mix(b.dataset.k), kind: b => kindRun(b.dataset.k), multi: () => run({ title: 'Ankreuzen', Q: (vps => [...prelude(vps), ...[...Array(8)].map(() => ({ k: 'multi', vps }))])(chooseVps(5, 2)) }), verb: () => verbMenu(), klang: () => klang(), kollo: () => kollo(),
      blitz: () => GAMES.blitz(ctx), rain: () => GAMES.rain(ctx), race: () => GAMES.race(ctx), memo: () => GAMES.memo(ctx), gr: b => gramPage(G(b.dataset.id))
    });
  }
  const ctx = {
    played(score) { const d = E.day(st()); d.games = (d.games || 0) + 1; gainXp(score); const r = settle(); sfx('win'); return `<p class="gain">+${score} Punkte</p>${xpBar()}${rewardList(r)}`; },
    E, S, st, L, C, W, $, esc, de, shuffle, full, go, say, canSay, ic, setKey: f => keyFn = f, setAct: a => act = a, onLeave: f => cleanup = f,
    pool() { const s = Object.keys(C().words).map(W).filter(w => w && w[L()]); const ok = s.length >= 12 ? s : units.filter(u => u.level === 'A1').slice(0, 3).flatMap(u => u.words).map(W); return ok; },
    pickWord(p) { return wpick(p, w => { const r = C().words[w.id]; return r ? 0.4 + r.bad / (r.ok + r.bad + 1) * 2 : 0.5; }); }
  };

  /* ---------- Sprechen ---------- */
  let tg = 'Alltag';
  function talk() {
    const gs = [...new Set(DIALOGE.map(d => d.group)), 'Geschichten'], T = C().talks, lv = x => E.LEVELS.indexOf(x.level), list = (tg === 'Geschichten' ? STORIES : DIALOGE.filter(d => d.group === tg)).slice().sort((a, b) => lv(a) - lv(b));
    page(`<h1>Sprechen</h1>
      ${picker('Thema', tg, 'tg')}
      <p class="muted">${tg === 'Geschichten' ? 'Lesen, anhören, Fragen beantworten.' : 'Antworte mit Tippen oder mit dem Mikrofon.'} ${list.filter(x => T[x.id] != null).length} von ${list.length} geschafft.</p>
      <div class="rows">${list.map(x => `<button class="row side" data-a="${tg === 'Geschichten' ? 'g' : 'd'}" data-id="${x.id}"><b>${x.icon} ${x.title}</b><small>${x.level}${T[x.id] != null ? `, bestes Ergebnis ${T[x.id]} %` : ''}</small></button>`).join('')}</div>
      <h2>Frei reden</h2><div class="rows"><button class="row hi" data-a="ai"><b>Freies Gespräch mit KI</b><small>Rede über alles. Braucht einen eigenen Claude-API-Schlüssel.</small></button></div>`,
      { tg: () => choose('Worüber möchtest du reden?', gs.map(g => { const A = g === 'Geschichten' ? STORIES : DIALOGE.filter(d => d.group === g); return [g, g, `${A.filter(x => T[x.id] != null).length} von ${A.length} geschafft`]; }), tg, k => { tg = k; talk(); }), d: b => dialogPre(DIALOGE.find(d => d.id === b.dataset.id)), ai: () => AICHAT.open(ctx), g: b => story(ST(b.dataset.id)) });
  }
  function dialogPre(D) { // erst die eigenen Sätze lernen, dann reden
    const l = L();
    full(`<div class="ses"><header><button class="x" data-a="b" aria-label="Zurück">${ic('back')}</button><span class="muted">Gespräch ${D.level}</span></header><section class="task"><h1>${D.icon} ${D.title}</h1><p class="muted">Diese Sätze brauchst du gleich.</p><ul class="wl big">${D.lines.filter(z => z.r === 'U').map(z => `<li><span><b lang="${l}">${esc(z[l][0])}</b><span>${esc(z.de)}</span></span>${spk(z[l][0])}</li>`).join('')}</ul>${glossBox(D.lines.map(z => z[l][0]))}</section><footer class="stick"><button class="btn" data-a="go">Gespräch starten</button></footer></div>`, { b: () => go('talk'), go: () => dialog(D) }); window.scrollTo(0, 0);
  }
  function dialog(D) {
    const l = L(); let i = 0, pts = 0, n = 0, rec = null;
    full(`<div class="ses chat"><header><button class="x" data-a="b" aria-label="Beenden">${ic('x')}</button><b>${D.title}</b></header><section class="task" id="log" aria-live="polite"></section><footer id="foot"></footer></div>`, {});
    const log = $('#log'), b = () => { S.push(); go('talk'); };
    cleanup = () => { try { rec && rec.abort(); } catch (e) { } };
    const add = (cls, html) => { const d = document.createElement('div'); d.className = 'msg ' + cls; d.innerHTML = html; log.append(d); d.scrollIntoView({ block: 'end', behavior: 'smooth' }); return d; };
    const nextLine = () => {
      if (i >= D.lines.length) {
        const p = Math.round(pts / n * 100); C().talks[D.id] = Math.max(C().talks[D.id] || 0, p); { const d = E.day(st()); d.talk = (d.talk || 0) + 1; } gainXp(20 + (p >> 1)); const rew = settle(); sfx(p >= 60 ? 'win' : 'fix'); S.touch(); S.push();
        $('#foot').innerHTML = `<div class="fb"><b>Gespräch beendet</b><span>${p >= 90 ? 'Sehr flüssig.' : p >= 60 ? 'Gut verständlich.' : 'Noch einmal üben hilft.'} Trefferquote ${p} %. +${20 + (p >> 1)} Punkte.</span></div>${rewardList(rew)}<button class="btn" data-a="again">Noch einmal</button><button class="btn ghost" data-a="b">Fertig</button>`;
        act = { b, again: () => dialog(D) }; return;
      }
      const z = D.lines[i++];
      if (z.r === 'P') { add('them', `<small>${D.who}</small><p lang="${l}">${tw(z[l][0])}</p><details><summary>Übersetzung</summary>${esc(z.de)}</details>${spk(z[l][0])}`); if (canSay()) say(z[l][0]); return nextLine(); }
      let help = 0;
      $('#foot').innerHTML = `<p class="cue">Sag: <b>${esc(z.de)}</b></p><form class="say"><input id="in" lang="${l}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="Auf ${LN()} antworten" aria-label="Antwort">${SR ? `<button type="button" class="x" data-a="mic" aria-label="Sprechen">${ic('mic')}</button>` : ''}<button class="btn">Senden</button></form><button class="link" data-a="hint">Hilfe</button>`;
      const inp = $('#in'); if (i > 2) inp.focus();
      const send = v => {
        v = v.trim(); if (!v) return inp.focus();
        const sc = z[l].map(a => [E.similar(v, a), a]).sort((a, b) => b[0] - a[0])[0], p = sc[0];
        add('me', `<p lang="${l}">${esc(v)}</p>`); n++; const d = E.day(st());
        if (help < 2) pts += p >= 0.9 ? 1 : p >= 0.55 ? Math.max(0.6, p) : p * 0.5;
        p >= 0.55 && help < 2 ? d.ok++ : d.bad++;
        if (p < 0.97) add('tip', `${p >= 0.55 ? 'Verstanden. Besser:' : 'So sagt man es:'} <b lang="${l}">${esc(sc[1])}</b>${spk(sc[1])}`);
        S.touch(); setTimeout(() => $('#log') === log && nextLine(), p < 0.97 ? 1100 : 500);
        $('#foot').innerHTML = '';
      };
      act = { b, submit: () => send(inp.value), hint: () => { help++; const a = z[l][0].split(' '); inp.placeholder = help > 1 ? z[l][0] : a.slice(0, Math.ceil(a.length / 2)).join(' ') + ' …'; inp.value = ''; inp.focus(); },
        mic: bt => { bt.classList.add('on'); speechSynthesis && speechSynthesis.cancel(); rec = listen(a => send(a[0]), m => { bt.classList.remove('on'); toast(m); }); } };
      log.lastElementChild && log.lastElementChild.scrollIntoView({ block: 'end' });
    };
    act = { b }; nextLine();
  }

  /* ---------- Wörter ---------- */
  let wf = 'all', wq = '';
  function wordsTab() {
    page(`<h1>Wörter</h1>
      <input id="wq" type="search" placeholder="Wort suchen" aria-label="Wort suchen" value="${esc(wq)}">
      <div class="chips">${[['all', 'Alle'], ['learned', 'Gelernt'], ['open', 'Angefangen'], ['hard', 'Schwierig'], ['new', 'Neu'], ['me', 'Meine']].map(([k, v]) => `<button data-a="wf" data-k="${k}" aria-pressed="${k === wf}">${v}</button>`).join('')}</div>
      <details class="more"><summary>Eigene Wörter hinzufügen</summary><form class="own"><label for="own">Deutsch = Übersetzung</label><textarea id="own" rows="3" placeholder="Hund = ${{ es: 'el perro', en: 'the dog', it: 'il cane' }[L()]}&#10;eine Zeile pro Wort"></textarea><button class="btn">Hinzufügen</button></form></details><div id="wl"></div>`, {
      submit: f => {
        const tx = f.querySelector('textarea'); let n = 0, bad = [];
        for (const line of tx.value.split('\n')) {
          if (!line.trim()) continue;
          const m = line.split(/\s*(?:=|;|\t|\||\s[-–]\s)\s*/).map(x => x.trim()).filter(Boolean);
          if (m.length < 2) { bad.push(line); continue; }
          const id = `me:${L()}:${m[0].toLowerCase()}:${m[1].toLowerCase()}`, old = st().custom.find(w => w.id === id);
          if (old && !old.del) continue;
          if (old) st().custom = st().custom.filter(w => w !== old);
          st().custom.push({ id: old ? id + ':' + Date.now() : id, lang: L(), de: m[0], t: m[1] }); n++;
        }
        tx.value = bad.join('\n'); if (n) { C().units.me = 0; S.touch(); S.push(); }
        toast(bad.length ? `${n} hinzugefügt. Im Feld fehlt noch das „=“ zwischen den Wörtern.` : n ? `${n} ${n === 1 ? 'Wort' : 'Wörter'} hinzugefügt.` : 'Die Wörter sind schon da.'); list();
      },
      wf: b => { wf = b.dataset.k; document.querySelectorAll('[data-a=wf]').forEach(x => x.setAttribute('aria-pressed', x === b)); list(); },
      del: b => { const w = st().custom.find(x => x.id === b.dataset.id); w.del = true; S.touch(); S.push(); list(); }, learn: () => lesson(myUnit()), more: () => { lim += 100; list(); }
    });
    let lim = 60;
    const list = () => {
      const l = L(), hs = new Set(E.hard(st(), l, langIds())), r = id => C().words[id], s = E.bare(wq.toLowerCase());
      const f = all().filter(w => w[l] && (!s || E.bare((w.de + ' ' + w[l]).toLowerCase()).includes(s)) && (wf === 'all' || (wf === 'me' && w.custom) || (wf === 'new' && !r(w.id)) || (wf === 'learned' && r(w.id) && r(w.id).s >= E.LEARNED) || (wf === 'open' && r(w.id) && r(w.id).s < E.LEARNED) || (wf === 'hard' && hs.has(w.id))));
      $('#wl').innerHTML = `<p class="muted">${num(f.length)} Wörter</p>${wf === 'me' && f.length ? '<button class="btn" data-a="learn">Meine Wörter lernen</button>' : ''}<ul class="wl">${f.slice(0, lim).map(w => { const x = r(w.id), z = !x ? 'neu' : x.s >= E.SAFE ? 'sicher' : x.s >= E.LEARNED ? 'gelernt' : 'angefangen'; return `<li><span><b lang="${l}">${esc(w[l].replace(/\//g, ' / '))}</b><span>${de(w.de)}</span></span><small class="z ${z}">${z}</small>${spk(E.show(w, l))}${w.custom ? `<button class="x" data-a="del" data-id="${esc(w.id)}" aria-label="${esc(w.de)} löschen">${ic('x')}</button>` : ''}</li>`; }).join('')}</ul>${f.length > lim ? '<button class="btn ghost" data-a="more">Mehr anzeigen</button>' : ''}`;
    };
    $('#wq').addEventListener('input', e => { wq = e.target.value; clearTimeout(wt); wt = setTimeout(list, 120); }); let wt; list();
  }

  /* ---------- Lernstand ---------- */
  function stats() {
    const ids = langIds(), c = E.count(st(), L(), ids), now = Date.now(), days = [...Array(14)].map((_, i) => { const t = now - (13 - i) * E.DAY; return { t, ...(st().days[E.dayKey(t)] || { ok: 0, learned: 0, neu: 0 }) }; });
    const mx = Math.max(10, ...days.map(d => d.ok)), ins = E.insights(st(), L(), words, GRAMMAR), d = E.day(st());
    const times = Object.entries({ now: 'Gegenwart', past: 'Vergangenheit', fut: 'Zukunft', cond: 'würde / hätte' }).map(([k, v]) => { const r = SAETZE.PAT.filter(p => p.time === k && C().pat[p.id]).map(p => C().pat[p.id]); return r.length && [v, r.reduce((s, x) => s + x.p * x.n, 0) / r.reduce((s, x) => s + x.n, 0)]; }).filter(Boolean);
    const wp = SAETZE.PAT.filter(p => (C().pat[p.id] || {}).n >= 5 && C().pat[p.id].p < 0.65).sort((a, b) => C().pat[a.id].p - C().pat[b.id].p)[0];
    if (wp) ins.push({ kind: 'pat', key: wp.id, text: `Das Satzmuster „${wp.name}“ ist noch wacklig.`, sub: 'Mit neuen Sätzen üben.' });
    const ml = E.mistakes(st(), L()); if (ml.length) ins.unshift({ kind: 'mist', text: `${ml.length} Fehler in deiner Liste`, sub: 'Ansehen und gezielt üben.' });
    const seen7 = days.slice(-7).reduce((s, d) => s + d.neu, 0), rest = c.total - c.seen, wks = seen7 ? Math.ceil(rest / seen7) : 0;
    const line = (name, us) => { const x = E.count(st(), L(), us); return `<li><span>${name}</span>${bar(x.learned / (x.total || 1), `${x.learned} von ${x.total}`)}<small>${x.learned}/${x.total}</small></li>`; };
    const tr = (k, l) => KURS.unitsOf(l || k).flatMap(i => U(i).words), AS = allSteps(), sd = AS.filter(stepDone).length;
    page(`<div class="hd"><h1>Lernstand ${LN()}</h1><button class="x" data-a="set" aria-label="Einstellungen">${ic('gear')}</button></div>
      <button class="row card" data-a="tro"><b>Level ${levelOf(GM().xp)}, ${rank(levelOf(GM().xp))}</b><small>${num(GM().xp)} Punkte, ${Object.keys(GM().badges).length} von ${BADGES.length} Abzeichen</small></button>
      <p class="huge"><b>${num(c.learned)}</b> Wörter gelernt</p>
      ${bar(c.learned / c.total)}
      <p><b>Einheit ${sd}</b> von ${AS.length} im Hauptkurs geschafft</p>${bar(sd / AS.length)}
      <dl class="facts"><div><dt>Geschafft</dt><dd>${(c.learned / c.total * 100).toLocaleString('de-DE', { maximumFractionDigits: 1 })} %</dd></div><div><dt>Angefangen</dt><dd>${num(c.seen - c.learned)}</dd></div><div><dt>Davon sicher</dt><dd>${num(c.safe)}</dd></div><div><dt>Noch neu</dt><dd>${num(rest)}</dd></div><div><dt>Stufe</dt><dd>${curLevel()}</dd></div><div><dt>Sätze gebildet</dt><dd>${num(Math.floor(Object.values(C().pat).reduce((s, x) => s + (x.ok || 0), 0)))}</dd></div></dl>
      <p class="muted">„Gelernt“ heißt: Du wusstest das Wort auch nach mindestens einem Tag noch. Am ersten Tag steht hier deshalb noch 0.${wks > 0 ? ` In deinem Tempo kennst du in etwa ${wks} ${wks === 1 ? 'Woche' : 'Wochen'} alle Wörter.` : ''}</p>
      <h2>Das passt die App gerade an</h2>${ins.length ? `<div class="rows">${ins.map((x, i) => `<button class="row" data-a="ins" data-i="${i}"><b>${esc(x.text)}</b><small>${esc(x.sub)}</small></button>`).join('')}</div>` : '<p class="muted">Nach ein paar Lektionen steht hier, was dir schwerfällt.</p>'}
      ${Object.keys(C().skills).length ? `<h2>Fähigkeiten</h2><ul class="bars">${Object.entries(E.SKILLS).filter(([k]) => C().skills[k]).map(([k, v]) => `<li><span>${v}</span>${bar(C().skills[k].p)}<small>${Math.round(C().skills[k].p * 100)} %</small></li>`).join('')}</ul>` : ''}
      ${times.length ? `<h2>Zeiten</h2><ul class="bars">${times.map(([v, p]) => `<li><span>${v}</span>${bar(p)}<small>${Math.round(p * 100)} %</small></li>`).join('')}</ul>` : ''}
      <h2>Stufen</h2><ul class="bars">${E.LEVELS.map(l => line(l, tr('MAIN', l))).join('')}</ul>
      <h2>Themen</h2><ul class="bars">${Object.entries(E.TRACKS).filter(([k]) => KURS.FACH[k]).map(([k, v]) => line(v, tr(k))).join('')}${mine().length ? line('Meine Wörter', mine().map(w => w.id)) : ''}</ul>
      <h2>Letzte 14 Tage</h2><div class="days" role="img" aria-label="Richtige Antworten pro Tag: ${days.map(d => d.ok).join(', ')}">${days.map(d => `<span title="${new Date(d.t).toLocaleDateString('de-DE')}: ${d.ok} richtig"><i style="height:${d.ok / mx * 100}%"></i><small>${new Date(d.t).getDate()}</small></span>`).join('')}</div>`, {
      set: () => settings(), tro: () => trophies(),
      ins: b => { const x = ins[+b.dataset.i]; if (x.kind === 'mist') return fehler(); if (x.kind === 'pat') return patLesson(SAETZE.pat(x.key)); if (x.kind === 'gram') return gramPage(G(x.key)); if (x.kind === 'conf') return weak(x.key.split('~')); if (x.kind === 'err' && x.key === 'article') return gramPage(G(L() + '-artikel')); weak(); }
    });
  }

  /* ---------- Einstellungen ---------- */
  const textSize = () => { document.documentElement.style.fontSize = (set().size || 100) + '%'; };
  function settings() {
    full(`<div class="ses"><header><button class="x" data-a="b" aria-label="Zurück">${ic('back')}</button></header><section class="task"><h1>Einstellungen</h1><h2>Lernen</h2><div class="sets">
        <label>Dauer einer Einheit (Minuten)<select data-k="minutes">${[7, 10, 15].map(n => `<option ${(set().minutes || 10) === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label>Tagesziel (richtige Antworten)<select data-k="goal">${[20, 40, 80, 150].map(n => `<option ${set().goal === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        </div><h2>Ton und Anzeige</h2><div class="sets"><label>Schriftgröße<select data-k="size">${[[100, 'Normal'], [112, 'Groß'], [125, 'Sehr groß']].map(([v, t]) => `<option value="${v}" ${(set().size || 100) === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        <label>Ton und Hörübungen<input type="checkbox" data-k="audio" ${set().audio ? 'checked' : ''}></label>
        <label>Spielgeräusche<input type="checkbox" data-k="sfx" ${set().sfx !== false ? 'checked' : ''}></label>
        <label>Sprechübungen mit Mikrofon<input type="checkbox" data-k="mic" ${set().mic ? 'checked' : ''} ${SR ? '' : 'disabled'}></label>
        <label>Bei richtiger Antwort automatisch weiter<input type="checkbox" data-k="auto" ${set().auto ? 'checked' : ''}></label></div><p class="muted">Akzente, umgedrehte Frage- und Ausrufezeichen und Apostrophe musst du nie eintippen.</p>
      <h2>Speicherort</h2><p id="sync">${syncLine()}</p>${S.cfg ? `<p class="muted">${esc(S.cfg.owner)}/${esc(S.cfg.repo)}, Datei lernstand.json</p>` : ''}<button class="btn ghost" data-a="gh">${S.cfg ? 'Verbindung ändern' : 'Mit GitHub verbinden'}</button>
      ${S.cfg ? '<button class="link" data-a="off">Dieses Gerät trennen</button>' : ''}<button class="link" data-a="exp">Lernstand als Datei sichern</button></section></div>`, {
      b: () => go(),
      ...syncActs, off: () => ask('Gerät trennen?', 'Der Zugangsschlüssel wird hier gelöscht. Dein Lernstand auf GitHub bleibt erhalten.', 'Trennen', async () => { await S.push(); S.disconnect(); set().ready ? settings() : welcome(); }),
      exp: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(st())], { type: 'application/json' })); a.download = 'lernstand.json'; a.click(); }
    });
    document.querySelectorAll('.sets [data-k]').forEach(e => e.addEventListener('change', () => { set()[e.dataset.k] = e.type === 'checkbox' ? e.checked : +e.value; textSize(); S.touch(); S.push(); }));
  }

  /* ---------- GitHub verbinden & Start ---------- */
  function ghScreen(after) {
    if (!after && $('.sets')) after = settings;
    const c = S.cfg || { owner: location.hostname.endsWith('.github.io') ? location.hostname.split('.')[0] : '', repo: 'wortleitung-daten' };
    full(`<div class="ses"><header><button class="x" data-a="b" aria-label="Zurück">${ic('back')}</button></header><section class="task"><h1>Lernstand auf GitHub speichern</h1>
      <p>Die App legt deinen Lernstand als Datei in einem eigenen Repository ab. Du brauchst das nur einmal pro Gerät einzurichten.</p>
      <ol class="how"><li>Lege ein <a href="https://github.com/new" target="_blank" rel="noopener">neues Repository</a> an. Name: <b>wortleitung-daten</b>, Sichtbarkeit: <b>Private</b>.</li>
      <li>Erstelle einen <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">Zugangsschlüssel</a>. Wähle „Only select repositories“ und nur dieses Repository. Bei „Contents“ stellst du „Read and write“ ein.</li><li>Füge den Schlüssel hier ein.</li></ol>
      <form class="gh"><label>GitHub-Benutzername<input name="owner" required autocomplete="off" autocapitalize="off" value="${esc(c.owner)}"></label><label>Repository<input name="repo" required autocomplete="off" autocapitalize="off" value="${esc(c.repo)}"></label><label>Zugangsschlüssel<input name="token" type="password" required autocomplete="off" placeholder="github_pat_…"></label>
      <p class="err" id="err" role="alert"></p><button class="btn">Verbinden</button></form><p class="muted">Der Schlüssel bleibt nur in diesem Browser und geht nur an GitHub.</p></section></div>`, {
      b: () => after ? after() : go(),
      submit: async f => {
        const b = f.querySelector('.btn'); b.disabled = true; b.textContent = 'Verbinde …'; $('#err').textContent = '';
        try { const r = await S.connect(Object.fromEntries(new FormData(f))); if (r.isPublic) sheet('<h2>Repository ist öffentlich</h2><p>Die Verbindung steht. Jeder kann deinen Lernstand dort aber lesen. Stelle das Repository auf GitHub auf „Private“, wenn du das nicht möchtest.</p><button class="btn" data-s="ok">Verstanden</button>', {}); toast('Verbunden. Dein Lernstand liegt jetzt auf GitHub.'); set().ready ? go() : welcome(); }
        catch (e) { $('#err').textContent = e.message; b.disabled = false; b.textContent = 'Verbinden'; }
      }
    });
    window.scrollTo(0, 0);
  }
  function welcome() {
    full(`<div class="ses"><section class="task"><img src="icons/icon.svg" width="88" height="88" alt=""><h1>Wortleitung</h1><p>Was möchtest du lernen?</p>
      <div class="opts">${Object.entries(E.LANGS).map(([k, v]) => `<button class="opt big" data-a="l" data-l="${k}" aria-pressed="${k === L()}">${v}</button>`).join('')}</div><p class="muted">Du kannst jederzeit wechseln und alle drei lernen. Akzente und Zeichen wie ¿ musst du nie eintippen.</p>
      ${S.cfg ? '' : '<button class="btn ghost" data-a="gh">Lernstand von GitHub laden oder verbinden</button>'}</section><footer><button class="btn" data-a="zero">Bei null anfangen</button><button class="btn ghost" data-a="place">Einstufungstest machen</button></footer></div>`, {
      l: b => { set().course = b.dataset.l; document.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', x === b)); }, gh: () => ghScreen(welcome),
      zero: () => { set().ready = true; S.touch(); go('home'); }, place: () => { set().ready = true; S.touch(); test('A1', true); }
    });
  }
  let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3500); }
  ctx.toast = toast; ctx.listen = SR && listen; ctx.LN = LN; ctx.curLevel = curLevel; ctx.sheet = sheet;

  async function boot() {
    full('<div class="ses"><section class="task"><p class="muted">Lade deinen Lernstand …</p></section></div>');
    try { await S.load(); } catch (e) {
      full(`<div class="ses"><section class="task"><h1>Lernstand nicht geladen</h1><p>${esc(e.message)}</p><p class="muted">Damit nichts überschrieben wird, geht es erst weiter, wenn GitHub erreichbar ist.</p></section><footer><button class="btn" data-a="r">Erneut versuchen</button><button class="btn ghost" data-a="g">Verbindung ändern</button></footer></div>`,
        { r: boot, g: () => { S.state = S.state || E.merge(E.newState(), S.ls.get('wl.offen')); ghScreen(boot); } }); return;
    }
    if (E.TRACKS[set().track] && !(set().track === 'ME' && !mine().length)) track = set().track; textSize(); set().ready ? go('home') : welcome(); warm();
  }
  const warm = () => ready ? GLOSSAR.warm(L(), words, idle) : loadRest(); // Worterklärungen vorbereiten, solange nichts zu tun ist
  document.addEventListener('visibilitychange', () => { if (document.hidden && S.state) { park(true); S.push(true); } });
  window.addEventListener('pagehide', () => park(true));
  window.addEventListener('online', () => S.state && S.push());
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) { fresher = true; toast('Neue Version ist da. Sie startet beim nächsten Seitenwechsel.'); } });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { });
  }
  boot();
})();
