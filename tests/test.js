// Aufruf: node tests/test.js – prüft Daten und Lernlogik.
const assert = require('assert');
for (const f of ['data/vocab-basis', 'data/vocab-profi', 'data/vocab-fach', 'data/vocab-extra', 'data/vocab-elektro', 'data/vocab-pakete2', 'data/vocab-c2', 'data/vocab-it', 'data/bilder', 'data/geschichten', 'data/klang', 'data/hilfswoerter', 'data/hilfswoerter-it', 'data/grammatik-es', 'data/grammatik-en', 'data/grammatik-c2', 'data/grammatik-basis', 'data/grammatik-mehr', 'data/grammatik-it', 'data/dialoge', 'data/verben', 'data/verben-it', 'data/satz-it', 'data/texte-it', 'data/dialoge-alltag', 'saetze', 'kurs', 'engine', 'glossar']) require('../js/' + f + '.js');
const E = globalThis.ENGINE, errs = [];
let lines = 0;
for (const u of VOCAB.units) for (const l of u.lines.trim().split('\n')) {
  lines++; const p = l.split('|');
  if (![3, 6].includes(p.length) || p.some(x => !x.trim())) errs.push(u.id + ' Felder: ' + l);
  if (p.length === 6) for (const i of [4, 5]) { const n = p[i].split('*').length; if (n < 3 || n % 2 === 0) errs.push(u.id + ' Sternchen: ' + p[i]); }
}
for (const u of VOCAB.units) { const I = VOCAB_IT[u.id] || [], Z = u.lines.trim().split('\n'); if (I.length !== Z.length) errs.push('Italienisch Anzahl ' + u.id); I.forEach((x, i) => { const p = x.split('|'); if (!p[0] || (Z[i].split('|').length === 6) !== (p.length === 2) || (p[1] && p[1].split('*').length % 2 === 0) || (p[1] && !p[1].includes('*'))) errs.push('Italienisch ' + x); }); }
const { words, units } = E.parseVocab(VOCAB);
if (Object.keys(words).length !== lines) errs.push('Doppelte Wort-Kennung in einer Einheit');
for (const g of GRAMMAR) for (const q of g.qs.trim().split('\n')) { const p = q.split('|'); if (p.length !== 5 || !p[0].includes('___') || new Set(p.slice(1, 4)).size !== 3) errs.push(g.id + ': ' + q); }
for (const d of DIALOGE) for (const l of d.lines) if (!/^[PU]$/.test(l.r) || !l.de || !l.en[0] || !l.es[0] || !l.it[0]) errs.push(d.id);
assert.deepStrictEqual(errs, []);

const ok = (i, a, l, o) => E.check(i, a, l, o);
assert(ok('agua', ['el agua'], 'es').ok); assert.strictEqual(ok('la agua', ['el agua'], 'es').err, 'article');
{ const r = ok('cafe', ['el café'], 'es'); assert(r.ok && !r.note && !r.err, 'Akzente sind freiwillig'); } assert(ok('que tal', ['¿qué tal?'], 'es').ok); assert(ok('dont', ["don't"], 'en').ok); assert(ok('drink', ['to drink'], 'en').ok);
assert(ok("I'm tired", ['I am tired'], 'en').ok); assert(!ok('hablo', ['habla'], 'es', { strict: true }).ok);
assert(!ok('gato', ['el perro'], 'es').ok); assert(ok('famila', ['la familia'], 'es').ok); assert(!ok('', ['x'], 'es').ok);
assert(E.similar('un cafe con leche por favor', 'Un café con leche, por favor.') > 0.99); assert(E.similar('hola', 'La cuenta, por favor.') < 0.3);

const s = E.newState(), id = Object.keys(words)[0]; let t = Date.UTC(2026, 0, 1, 12);
E.record(s, 'es', id, true, { type: 'type' }, t); E.record(s, 'es', id, true, { type: 'type' }, t + 1e3);
for (let i = 0; i < 5; i++) E.record(s, 'es', id, true, { type: 'type' }, t + 2e3 + i);
assert.strictEqual(s.c.es.words[id].s, 2, 'am selben Tag höchstens Stufe 2');
E.record(s, 'es', id, true, { type: 'type' }, t + 2 * E.DAY); assert.strictEqual(E.count(s, 'es', [id]).learned, 1);
const a = JSON.parse(JSON.stringify(s)), b = JSON.parse(JSON.stringify(s)), id2 = Object.keys(words)[1];
a.updated = 1; b.updated = 2; E.record(a, 'es', id2, true, { type: 'mcT' }, t); E.record(b, 'es', id, false, { type: 'mcT' }, t + 3 * E.DAY);
const m = E.merge(a, b); assert(m.c.es.words[id2] && m.c.es.words[id].bad === 1, 'Zusammenführen');
const c = E.newCourse(); c.skills.hoeren = { n: 20, p: 0.2 }; let n = 0, n0 = 0;
for (let i = 0; i < 4000; i++) { if (/listen/.test(E.pickType(c, words[id], 2))) n++; if (/listen/.test(E.pickType(E.newCourse(), words[id], 2))) n0++; }
assert(n > n0 * 1.2, 'schwache Fähigkeit kommt öfter dran');
for (const l of ['es', 'en', 'it']) for (const w of Object.values(words)) assert.strictEqual(E.distractors(Object.values(words), w, l, 3).length, 3);
const f = (v, t, p) => VERBEN.conj(VERBEN.ES.find(x => x.inf === v), t, p);
assert.deepStrictEqual([f('hablar', 'indefinido', 2), f('tener', 'futuro', 0), f('ir', 'imperfecto', 3), f('traer', 'imperfecto', 0), f('vivir', 'subjuntivo', 5)], ['habló', 'tendré', 'íbamos', 'traía', 'vivan']);
// Satzbaukasten
const X = SAETZE, cnt = {};
for (const l of ['es', 'en', 'it']) {
  const uni = new Set(), base = new Set(), open = {};
  for (const sid of X.ids(l)) {
    const x = X.make(sid), p = x[l].map(E.plain); uni.add(p[0]); base.add(sid.split('.').slice(0, 3).join('.'));
    assert(!/undefined|NaN|\s\s|\s[.,?]|§/.test(x.de + JSON.stringify(x[l])), sid); assert(/\*.+\*/.test(x[l][0]), sid);
    if (!open[x.pat]) { open[x.pat] = 1; for (const a of p) assert(E.grade(a, x[l]).exact, sid + a); assert.strictEqual(X.near(sid, l).length, 3); }
  }
  assert(base.size >= 3000, l + ' nur ' + base.size); cnt[l] = [base.size, uni.size];
  assert.strictEqual(KLANG[l].length, 24); for (const q of KLANG[l]) for (const w of q) assert(w.w && w.de && w.s.includes('___') && w.sde, JSON.stringify(q));
}
let g = E.grade('Ayer compro pan', ['Ayer *compré* pan.']); assert.deepStrictEqual([g.ok, g.flags], [false, [true, false, true]]);
assert(E.grade('ayer ana compro pan', ['Ayer Ana *compró* pan.']).exact); assert(E.grade('compraste pan ayer', ['¿*Compraste* pan ayer?']).exact); assert(E.grade('I didnt buy bread yesterday', X.make('brot.pastneg.0.0').en).exact);
for (const l of ['es', 'en', 'it']) for (const k of KOLLO[l]) assert(k.length === 6 && k[0].split('___').length === 2 && new Set(k.slice(1, 4)).size === 3 && E.LEVELS.includes(k[5]), k.join('|'));
for (const s of STORIES) { assert(s.lines.every(x => x.de && x.en && x.es && x.it), s.id); assert(s.qs.every(q => q.length === 4), s.id); } assert(E.grade('I bought bread yesterday', X.make('brot.past.0.0').en).ok);
assert(E.grade("I'm going to buy bread tomorrow", X.make('brot.fut.0.0').en).ok); assert(E.grade('Compraré pan mañana', X.make('brot.fut.0.0').es).ok);
assert.strictEqual(E.mask('cosa', 'casa'), 'c_sa');
const z = E.newState(); E.miss(z, 'es', 'w:x', 'y'); E.miss(z, 'es', 'w:x', 'y'); assert.strictEqual(E.mistakes(z, 'es')[0][1].n, 2); E.hit(z, 'es', 'w:x'); E.hit(z, 'es', 'w:x'); assert.strictEqual(E.mistakes(z, 'es').length, 0);
const alt = JSON.parse(JSON.stringify(E.newState())); delete alt.c.es.pat; delete alt.c.es.mist; delete alt.c.it; alt.updated = 5; assert(E.merge(E.newState(), alt).c.it.words && E.merge(alt, E.newState()).c.it.words, 'alter Lernstand bekommt Italienisch'); assert(E.merge(E.newState(), alt).c.es.mist, 'alter Lernstand wird ergänzt');
const vf = (i, t) => [0, 1, 2, 3, 4, 5].map(p => VERBEN.form(i, t, p)).join(' ');
for (const [i, t, w] of [
  ['levantarse', 'presente', 'me levanto te levantas se levanta nos levantamos os levantáis se levantan'], ['acostarse', 'presente', 'me acuesto te acuestas se acuesta nos acostamos os acostáis se acuestan'],
  ['seguir', 'presente', 'sigo sigues sigue seguimos seguís siguen'], ['elegir', 'subjuntivo', 'elija elijas elija elijamos elijáis elijan'], ['sentir', 'indefinido', 'sentí sentiste sintió sentimos sentisteis sintieron'], ['mentir', 'subjuntivo', 'mienta mientas mienta mintamos mintáis mientan'],
  ['conducir', 'indefinido', 'conduje condujiste condujo condujimos condujisteis condujeron'], ['conducir', 'presente', 'conduzco conduces conduce conducimos conducís conducen'], ['distribuir', 'presente', 'distribuyo distribuyes distribuye distribuimos distribuís distribuyen'],
  ['proponer', 'indefinido', 'propuse propusiste propuso propusimos propusisteis propusieron'], ['mantener', 'futuro', 'mantendré mantendrás mantendrá mantendremos mantendréis mantendrán'], ['deshacer', 'presente', 'deshago deshaces deshace deshacemos deshacéis deshacen'],
  ['enviar', 'presente', 'envío envías envía enviamos enviáis envían'], ['fluctuar', 'presente', 'fluctúo fluctúas fluctúa fluctuamos fluctuáis fluctúan'], ['prohibir', 'presente', 'prohíbo prohíbes prohíbe prohibimos prohibís prohíben'], ['caer', 'indefinido', 'caí caíste cayó caímos caísteis cayeron'],
  ['creer', 'indefinido', 'creí creíste creyó creímos creísteis creyeron'], ['sonreír', 'presente', 'sonrío sonríes sonríe sonreímos sonreís sonríen'], ['reír', 'futuro', 'reiré reirás reirá reiremos reiréis reirán'], ['convencer', 'presente', 'convenzo convences convence convencemos convencéis convencen'],
  ['negar', 'subjuntivo', 'niegue niegues niegue neguemos neguéis nieguen'], ['devolver', 'presente', 'devuelvo devuelves devuelve devolvemos devolvéis devuelven'], ['retorcer', 'presente', 'retuerzo retuerces retuerce retorcemos retorcéis retuercen'], ['averiguar', 'subjuntivo', 'averigüe averigües averigüe averigüemos averigüéis averigüen'],
  ['proteger', 'presente', 'protejo proteges protege protegemos protegéis protegen'], ['crecer', 'presente', 'crezco creces crece crecemos crecéis crecen'], ['corregir', 'presente', 'corrijo corriges corrige corregimos corregís corrigen'], ['vestirse', 'indefinido', 'me vestí te vestiste se vistió nos vestimos os vestisteis se vistieron']
]) assert.strictEqual(vf(i, t), w);
const vi = (i, t) => [0, 1, 2, 3, 4, 5].map(p => VERBEN.IT.form(i, t, p)).join(' ');
for (const [i, t, w] of [
  ['cercare', 'presente', 'cerco cerchi cerca cerchiamo cercate cercano'], ['mangiare', 'futuro', 'mangerò mangerai mangerà mangeremo mangerete mangeranno'], ['capire', 'subjuntivo', 'capisca capisca capisca capiamo capiate capiscano'],
  ['studiare', 'presente', 'studio studi studia studiamo studiate studiano'], ['andare', 'indefinido', 'sono andato sei andato è andato siamo andati siete andati sono andati'], ['alzarsi', 'indefinido', 'mi sono alzato ti sei alzato si è alzato ci siamo alzati vi siete alzati si sono alzati'],
  ['proporre', 'presente', 'propongo proponi propone proponiamo proponete propongono'], ['tradurre', 'futuro', 'tradurrò tradurrai tradurrà tradurremo tradurrete tradurranno'], ['bere', 'imperfecto', 'bevevo bevevi beveva bevevamo bevevate bevevano'], ['volere', 'condicional', 'vorrei vorresti vorrebbe vorremmo vorreste vorrebbero'],
  ['scegliere', 'presente', 'scelgo scegli sceglie scegliamo scegliete scelgono'], ['essere', 'imperfecto', 'ero eri era eravamo eravate erano'], ['spegnere', 'indefinido', 'ho spento hai spento ha spento abbiamo spento avete spento hanno spento'], ['impedire', 'presente', 'impedisco impedisci impedisce impediamo impedite impediscono']
]) assert.strictEqual(vi(i, t), w);
assert(ok('acqua', ["l'acqua"], 'it').ok); assert(ok('l acqua', ["l'acqua"], 'it').ok); assert(ok('lacqua', ["l'acqua"], 'it').ok); assert.strictEqual(ok('la libro', ['il libro'], 'it').err, 'article'); assert(!ok('il nonno', ['nono'], 'it', { strict: true }).ok);
{ const L1 = ["Vado *all'ospedale* con l'amico."]; for (const a of ["vado all'ospedale con l'amico", 'vado all ospedale con l amico', 'vado allospedale con lamico', 'Vado all’ospedale con l’amico']) assert(E.grade(a, L1).exact, a); }
assert(E.grade('ieri sono andata al cinema', X.make('kino.past.0.0').it).ok); assert(E.grade('perche hai comprato il pane ieri', X.make('brot.whyq.1.0').it).ok);
const eF = b => Object.values(VERBEN.enForms(b)).join(' '); assert.strictEqual(eF('carry'), 'carry carries carried carried carrying'); assert.strictEqual(eF('stop'), 'stop stops stopped stopped stopping'); assert.strictEqual(eF('lie'), 'lie lies lied lied lying'); assert.strictEqual(eF('agree'), 'agree agrees agreed agreed agreeing'); assert.strictEqual(eF('wake'), 'wake wakes woke woken waking');
// Jedes Wort in jedem Satz muss erklärt sein (außer Eigennamen)
for (const l of ['es', 'en', 'it']) {
  const G0 = GLOSSAR.build(l, words), NAME = new Set('ana marta pablo leo carla pedro lucia laura tom keller alex max juan carmen marcos luna anna madrid berlin sevilla seville portugal valencia london peru lisbon formlich locker rossi dante firenze roma siviglia lisbona portogallo'.split(' ')), miss = new Set();
  const chk = s => E.norm(E.plain(s)).split(' ').forEach(x => { if (x && /[a-z]/.test(x) && !NAME.has(E.bare(x)) && !G0.look(x)) miss.add(x); });
  Object.values(words).forEach(w => w.s && chk(w.s[l])); GRAMMAR.filter(g => g.lang === l).forEach(g => { g.ex.forEach(x => chk(x[0])); g.qs.trim().split('\n').forEach(q => { const p = q.split('|'); chk(p[0].replace('___', p[1]).replace(/\(.*?\)/g, '')); }); });
  KLANG[l].flat().forEach(x => chk(x.s.replace('___', x.w))); KOLLO[l].forEach(k => chk(k[0].replace('___', k[1]))); STORIES.forEach(g => g.lines.forEach(x => chk(x[l]))); DIALOGE.forEach(d => d.lines.forEach(x => x[l].forEach(chk)));
  let i = 0; for (const sid of SAETZE.ids(l)) if (i++ % 7 === 0) chk(SAETZE.make(sid)[l][0]);
  if (miss.size) console.log(l, [...miss].join(' '));
  errs.push(...miss); // muss leer bleiben
}
assert.deepStrictEqual(errs, []);
// Apostroph, ¿ ¡, Satzzeichen, Akzente und Großschreibung sind beim Tippen nie nötig
{
  const V = [x => x.replace(/'/g, ''), x => x.replace(/'/g, ' '), x => x.replace(/'/g, '’'), x => x.replace(/[¿¡?!.,;:]/g, ''), x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''), x => x.toLowerCase()], bad = [];
  V.push(x => V.slice(0, 1).concat(V.slice(3, 6)).reduce((y, f) => f(y), x));
  for (const l of ['es', 'en', 'it']) for (const f of V) {
    for (const w of Object.values(words)) { const A = w[l].split('/').map(x => x.trim()); for (const x of A) if (!E.check(f(x), A, l, { strict: true }).ok) bad.push(x); if (w.s && !E.grade(f(E.plain(w.s[l])), [w.s[l]]).exact) bad.push(w.s[l]); }
    for (const d of DIALOGE) for (const x of d.lines) for (const y of x[l]) if (!E.grade(f(y), [y]).exact) bad.push(y);
  }
  assert.deepStrictEqual(bad, []);
  assert(!E.grade('I will not go', ["I'll go."]).ok); assert(!E.grade('its a dog', ['It was a dog.']).ok);
}
{ const D = new Set(Object.values(words).map(w => w.de.replace(/^(der|die|das) /, '').replace(/ ?\(.*/, '').trim())), f = Object.keys(BILDER).filter(k => !D.has(k)); assert.deepStrictEqual(f, [], 'Bild ohne Wort'); }
// Kurs
KURS.setup(units, words); SAETZE.nouns(words);
for (const l of ['es', 'en', 'it']) {
  const seen = new Set(), foc = new Set(); let n = 0;
  for (const lv of KURS.LV) for (const s of KURS.steps(l, lv, units)) {
    assert.strictEqual(s.no, ++n); assert(s.words.length >= 5 && s.words.length <= 7, s.id); for (const w of s.words) { assert(!seen.has(w), w); seen.add(w); }
    if (s.focus) { assert(GRAMMAR.some(g => g.id === s.focus.f) || SAETZE.pat(s.focus.f), s.focus.f); if (s.focus.stage === 1) foc.add(s.focus.f); else assert(foc.has(s.focus.f), 'Auffrischung vor Erklärung ' + s.focus.f); }
  }
  for (const g of GRAMMAR.filter(g => g.lang === l)) assert(foc.has(g.id), 'fehlt im Kurs: ' + g.id); for (const p of SAETZE.PAT) assert(foc.has(p.id), 'fehlt im Kurs: ' + p.id);
  for (const k in KURS.FACH) for (const s of KURS.steps(l, k, units)) s.words.forEach(w => seen.add(w)); 
  const fehlt = Object.keys(words).filter(w => !seen.has(w)); assert.deepStrictEqual(fehlt, []);
  console.log(l, 'Einheiten:', KURS.LV.map(x => x + ' ' + KURS.steps(l, x, units).length).join(', '), '| Fachkurse', Object.keys(KURS.FACH).map(x => x + ' ' + KURS.steps(l, x, units).length).join(', '));
}
{ const all = Object.keys(SAETZE.NOUN), adjs = new Set([...SAETZE.ADJ.map(a => a.de), 'nah', 'weit']); for (const p of SAETZE.NPAT) for (let i = 0; i < 300; i++) { const id = SAETZE.pickN(p.id, all, adjs), x = SAETZE.make(id); assert(x && !/undefined|\s\s|\s[.?]/.test(x.de + x.en + x.es + x.it), id); for (const l of ['es', 'en', 'it']) { assert(E.grade(E.plain(x[l][0]), x[l]).exact); assert.strictEqual(SAETZE.near(id, l).length, 3, id); } } }
console.log(`Sätze ohne Zeitangaben-Varianten: Spanisch ${cnt.es[0]}, Englisch ${cnt.en[0]}, Italienisch ${cnt.it[0]}. Mit Varianten: ${cnt.es[1]}, ${cnt.en[1]} und ${cnt.it[1]}.`);
console.log(`Alles in Ordnung: ${lines} Wörter je Sprache, ${GRAMMAR.length} Grammatikthemen, ${DIALOGE.length} Gespräche.`);
