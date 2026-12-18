/* Verbtrainer: spanische Konjugation nach Regeln + Ausnahmen, englische unregelmäßige Verben. */
(function (root) {
  const P = ['yo', 'tú', 'él/ella', 'nosotros', 'vosotros', 'ellos'];
  const T = {
    presente: 'Gegenwart', indefinido: 'Indefinido (gestern)', imperfecto: 'Imperfecto (früher immer)',
    futuro: 'Futur', condicional: 'Konditional (würde)', subjuntivo: 'Subjuntivo (que …)'
  };
  const END = {
    presente: { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] },
    indefinido: { ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'], er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'], ir: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'] },
    imperfecto: { ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'], er: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'], ir: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'] },
    subjuntivo: { ar: ['e', 'es', 'e', 'emos', 'éis', 'en'], er: ['a', 'as', 'a', 'amos', 'áis', 'an'], ir: ['a', 'as', 'a', 'amos', 'áis', 'an'] }
  };
  const FUT = ['é', 'ás', 'á', 'emos', 'éis', 'án'], CON = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];
  const s = x => x.split(' ');
  // Ausnahmen: pr, in, im, su = sechs Formen; fs = Stamm für Futur/Konditional
  const ES = [
    ['hablar', 'sprechen', 'A1'], ['trabajar', 'arbeiten', 'A1'], ['comprar', 'kaufen', 'A1'], ['comer', 'essen', 'A1'], ['beber', 'trinken', 'A1'], ['vivir', 'leben', 'A1'],
    ['escribir', 'schreiben', 'A1'], ['aprender', 'lernen', 'A1'],
    ['ser', 'sein (Wesen)', 'A1', { pr: s('soy eres es somos sois son'), in: s('fui fuiste fue fuimos fuisteis fueron'), im: s('era eras era éramos erais eran'), su: s('sea seas sea seamos seáis sean') }],
    ['estar', 'sein (Zustand/Ort)', 'A1', { pr: s('estoy estás está estamos estáis están'), in: s('estuve estuviste estuvo estuvimos estuvisteis estuvieron'), su: s('esté estés esté estemos estéis estén') }],
    ['tener', 'haben', 'A1', { pr: s('tengo tienes tiene tenemos tenéis tienen'), in: s('tuve tuviste tuvo tuvimos tuvisteis tuvieron'), su: s('tenga tengas tenga tengamos tengáis tengan'), fs: 'tendr' }],
    ['ir', 'gehen', 'A1', { pr: s('voy vas va vamos vais van'), in: s('fui fuiste fue fuimos fuisteis fueron'), im: s('iba ibas iba íbamos ibais iban'), su: s('vaya vayas vaya vayamos vayáis vayan') }],
    ['hacer', 'machen', 'A1', { pr: s('hago haces hace hacemos hacéis hacen'), in: s('hice hiciste hizo hicimos hicisteis hicieron'), su: s('haga hagas haga hagamos hagáis hagan'), fs: 'har' }],
    ['querer', 'wollen', 'A2', { pr: s('quiero quieres quiere queremos queréis quieren'), in: s('quise quisiste quiso quisimos quisisteis quisieron'), su: s('quiera quieras quiera queramos queráis quieran'), fs: 'querr' }],
    ['poder', 'können', 'A2', { pr: s('puedo puedes puede podemos podéis pueden'), in: s('pude pudiste pudo pudimos pudisteis pudieron'), su: s('pueda puedas pueda podamos podáis puedan'), fs: 'podr' }],
    ['decir', 'sagen', 'A2', { pr: s('digo dices dice decimos decís dicen'), in: s('dije dijiste dijo dijimos dijisteis dijeron'), su: s('diga digas diga digamos digáis digan'), fs: 'dir' }],
    ['venir', 'kommen', 'A2', { pr: s('vengo vienes viene venimos venís vienen'), in: s('vine viniste vino vinimos vinisteis vinieron'), su: s('venga vengas venga vengamos vengáis vengan'), fs: 'vendr' }],
    ['saber', 'wissen', 'A2', { pr: s('sé sabes sabe sabemos sabéis saben'), in: s('supe supiste supo supimos supisteis supieron'), su: s('sepa sepas sepa sepamos sepáis sepan'), fs: 'sabr' }],
    ['dar', 'geben', 'A2', { pr: s('doy das da damos dais dan'), in: s('di diste dio dimos disteis dieron'), su: s('dé des dé demos deis den') }],
    ['ver', 'sehen', 'A2', { pr: s('veo ves ve vemos veis ven'), in: s('vi viste vio vimos visteis vieron'), im: s('veía veías veía veíamos veíais veían'), su: s('vea veas vea veamos veáis vean') }],
    ['poner', 'legen/stellen', 'B1', { pr: s('pongo pones pone ponemos ponéis ponen'), in: s('puse pusiste puso pusimos pusisteis pusieron'), su: s('ponga pongas ponga pongamos pongáis pongan'), fs: 'pondr' }],
    ['salir', 'ausgehen', 'B1', { pr: s('salgo sales sale salimos salís salen'), su: s('salga salgas salga salgamos salgáis salgan'), fs: 'saldr' }],
    ['pedir', 'bitten/bestellen', 'B1', { pr: s('pido pides pide pedimos pedís piden'), in: s('pedí pediste pidió pedimos pedisteis pidieron'), su: s('pida pidas pida pidamos pidáis pidan') }],
    ['dormir', 'schlafen', 'B1', { pr: s('duermo duermes duerme dormimos dormís duermen'), in: s('dormí dormiste durmió dormimos dormisteis durmieron'), su: s('duerma duermas duerma durmamos durmáis duerman') }],
    ['pensar', 'denken', 'B1', { pr: s('pienso piensas piensa pensamos pensáis piensan'), su: s('piense pienses piense pensemos penséis piensen') }],
    ['volver', 'zurückkommen', 'B1', { pr: s('vuelvo vuelves vuelve volvemos volvéis vuelven'), su: s('vuelva vuelvas vuelva volvamos volváis vuelvan') }],
    ['conocer', 'kennen', 'B1', { pr: s('conozco conoces conoce conocemos conocéis conocen'), su: s('conozca conozcas conozca conozcamos conozcáis conozcan') }],
    ['leer', 'lesen', 'A1', { in: s('leí leíste leyó leímos leísteis leyeron') }], ['escuchar', 'hören', 'A1'], ['abrir', 'öffnen', 'A1'], ['llevar', 'tragen/mitnehmen', 'A2'], ['buscar', 'suchen', 'A2'], ['pagar', 'bezahlen', 'A2'],
    ['jugar', 'spielen', 'A2', { pr: s('juego juegas juega jugamos jugáis juegan'), su: s('juegue juegues juegue juguemos juguéis jueguen') }],
    ['cerrar', 'schließen', 'A2', { pr: s('cierro cierras cierra cerramos cerráis cierran'), su: s('cierre cierres cierre cerremos cerréis cierren') }],
    ['tender', 'verlegen/spannen', 'B2', { pr: s('tiendo tiendes tiende tendemos tendéis tienden'), su: s('tienda tiendas tienda tendamos tendáis tiendan') }], ['comprobar', 'prüfen', 'B2', { pr: s('compruebo compruebas comprueba comprobamos comprobáis comprueban'), su: s('compruebe compruebes compruebe comprobemos comprobéis comprueben') }], ['recoger', 'abholen', 'B1'],
    ['empezar', 'anfangen', 'A2', { pr: s('empiezo empiezas empieza empezamos empezáis empiezan'), su: s('empiece empieces empiece empecemos empecéis empiecen') }],
    ['probar', 'probieren/testen', 'B1', { pr: s('pruebo pruebas prueba probamos probáis prueban'), su: s('pruebe pruebes pruebe probemos probéis prueben') }],
    ['soldar', 'schweißen', 'B2', { pr: s('sueldo sueldas suelda soldamos soldáis sueldan'), su: s('suelde sueldes suelde soldemos soldéis suelden') }],
    ['medir', 'messen', 'B2', { pr: s('mido mides mide medimos medís miden'), in: s('medí mediste midió medimos medisteis midieron'), su: s('mida midas mida midamos midáis midan') }],
    ['traer', 'bringen', 'B2', { pr: s('traigo traes trae traemos traéis traen'), in: s('traje trajiste trajo trajimos trajisteis trajeron'), su: s('traiga traigas traiga traigamos traigáis traigan') }]
  ].map(([inf, de, level, x]) => ({ inf, de, level, x: x || {} }));
  function conj(v, tense, p) {
    const key = { presente: 'pr', indefinido: 'in', imperfecto: 'im', subjuntivo: 'su' }[tense];
    if (key && v.x[key]) return v.x[key][p];
    if (tense === 'futuro') return (v.x.fs || v.inf) + FUT[p];
    if (tense === 'condicional') return (v.x.fs || v.inf) + CON[p];
    if (v.inf === 'traer' && tense === 'imperfecto') return 'tra' + END.imperfecto.er[p];
    let st = v.inf.slice(0, -2); const end = END[tense][v.inf.slice(-2)][p];
    // buscar → busqué, pagar → pagué, organizar → organicé
    if (v.inf.endsWith('ar') && /^[eé]/.test(end)) st = st.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c');
    if (/g[ei]r$/.test(v.inf) && /^[oaá]/.test(end) && tense !== 'indefinido' && tense !== 'imperfecto') st = st.replace(/g$/, 'j'); // recoger → recojo
    return st + end;
  }
  const EN = `be|was/were|been|sein
have|had|had|haben
do|did|done|tun
go|went|gone|gehen
come|came|come|kommen
see|saw|seen|sehen
take|took|taken|nehmen
give|gave|given|geben
get|got|got/gotten|bekommen
make|made|made|machen
say|said|said|sagen
tell|told|told|erzählen
know|knew|known|wissen
think|thought|thought|denken
find|found|found|finden
buy|bought|bought|kaufen
bring|brought|brought|bringen
write|wrote|written|schreiben
read|read|read|lesen
speak|spoke|spoken|sprechen
eat|ate|eaten|essen
drink|drank|drunk|trinken
sleep|slept|slept|schlafen
drive|drove|driven|fahren
fly|flew|flown|fliegen
run|ran|run|rennen
swim|swam|swum|schwimmen
begin|began|begun|beginnen
break|broke|broken|brechen
choose|chose|chosen|wählen
forget|forgot|forgotten|vergessen
leave|left|left|verlassen
lose|lost|lost|verlieren
meet|met|met|treffen
pay|paid|paid|bezahlen
send|sent|sent|senden
sit|sat|sat|sitzen
stand|stood|stood|stehen
teach|taught|taught|lehren
understand|understood|understood|verstehen
wear|wore|worn|tragen (Kleidung)
win|won|won|gewinnen
build|built|built|bauen
catch|caught|caught|fangen
feel|felt|felt|fühlen
grow|grew|grown|wachsen
hide|hid|hidden|verstecken
keep|kept|kept|behalten
sing|sang|sung|singen
throw|threw|thrown|werfen`.split('\n').map(l => { const [a, b, c, de] = l.split('|'); return { a, b, c, de }; });
  /* ---------- Jedes Verb beugen: Klassen für Verben außerhalb der Liste oben ---------- */
  const KL = {
    ie: 'despertar negar sentar perder entender recomendar precalentar desplegar calentar defender cerrar pensar empezar encender atender gobernar apretar',
    ue: 'acostar aprobar colgar contar costar demostrar devolver encontrar mostrar recordar soñar volar retorcer resolver doler llover mover renovar rodar',
    ei: 'corregir despedir elegir impedir rendir repetir seguir vestir conseguir servir perseguir',
    iei: 'advertir arrepentir mentir referir sentir transferir preferir divertir convertir sugerir invertir',
    zc: 'aparecer crecer desaparecer enmudecer prevalecer relucir conducir deducir reducir traducir producir parecer ofrecer agradecer merecer nacer reconocer',
    uy: 'contribuir distribuir influir sustituir construir destruir incluir disminuir huir',
    ac: 'ampliar confiar enviar reenviar fluctuar insinuar continuar evaluar situar actuar graduar vaciar guiar prohibir reunir'
  };
  const klass = i => Object.keys(KL).find(k => KL[k].split(' ').includes(i));
  const lastV = (st, a, b) => { const k = st.lastIndexOf(a); return st.slice(0, k) + b + st.slice(k + 1); }, BOOT = [0, 1, 2, 5];
  function auto(inf) {
    const t = inf.slice(-2), st = inf.slice(0, -2), k = klass(inf), e = (tn, kind = t) => END[tn][kind], x = {};
    for (const b of ['poner', 'tener', 'venir', 'decir', 'hacer', 'traer']) if (inf !== b && inf.endsWith(b)) {
      const pre = inf.slice(0, -b.length), o = ES.find(v => v.inf === b).x; for (const q of ['pr', 'in', 'im', 'su']) if (o[q]) x[q] = o[q].map(f => pre + f); if (o.fs) x.fs = pre + o.fs; return x;
    }
    const sp = s => t === 'ar' ? s.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c') : s.replace(/([^aeiou])c$/, '$1z').replace(/g$/, 'j').replace(/gu$/, 'g');
    if (k === 'ie' || k === 'ue') {
      const c = lastV(st, k[1] === 'e' && k === 'ie' ? 'e' : 'o', k), yo = t === 'er' ? sp(c) : c;
      x.pr = e('presente').map((z, i) => (i === 0 ? yo : BOOT.includes(i) ? c : st) + z); x.su = e('subjuntivo').map((z, i) => sp(BOOT.includes(i) ? c : st) + z);
    } else if (k === 'ei') {
      const c = lastV(st, 'e', 'i'); x.pr = e('presente').map((z, i) => (i === 0 ? sp(c) : BOOT.includes(i) ? c : st) + z); x.in = e('indefinido').map((z, i) => (i === 2 || i === 5 ? c : st) + z); x.su = e('subjuntivo').map(z => sp(c) + z);
    } else if (k === 'iei') {
      const c = lastV(st, 'e', 'ie'), d = lastV(st, 'e', 'i'); x.pr = e('presente').map((z, i) => (BOOT.includes(i) ? c : st) + z); x.in = e('indefinido').map((z, i) => (i === 2 || i === 5 ? d : st) + z); x.su = e('subjuntivo').map((z, i) => (BOOT.includes(i) ? c : d) + z);
    } else if (k === 'zc') {
      const c = st.slice(0, -1) + 'zc'; x.pr = e('presente').map((z, i) => (i ? st : c) + z); x.su = e('subjuntivo').map(z => c + z);
      if (inf.endsWith('ducir')) x.in = ['e', 'iste', 'o', 'imos', 'isteis', 'eron'].map(z => st.slice(0, -1) + 'j' + z);
    } else if (k === 'uy') {
      x.pr = e('presente').map((z, i) => st + (BOOT.includes(i) ? 'y' : '') + z); x.in = ['í', 'iste', 'yó', 'imos', 'isteis', 'yeron'].map(z => st + z); x.su = e('subjuntivo').map(z => st + 'y' + z);
    } else if (k === 'ac') {
      const v = /i[^aeiou]*$/.test(st) ? 'i' : 'u', c = inf === 'reunir' ? 'reún' : lastV(st, v, v === 'i' ? 'í' : 'ú'); x.pr = e('presente').map((z, i) => (BOOT.includes(i) ? c : st) + z); x.su = e('subjuntivo').map((z, i) => (BOOT.includes(i) ? c : st) + z);
    } else if (/guar$/.test(inf)) { x.in = e('indefinido').map((z, i) => (i ? st : st.slice(0, -1) + 'ü') + z); x.su = e('subjuntivo').map(z => st.slice(0, -1) + 'ü' + z); }
    else if (/[aeo]er$/.test(inf) && !/caer$/.test(inf)) x.in = ['í', 'íste', 'yó', 'ímos', 'ísteis', 'yeron'].map(z => st + z);
    else if (/caer$/.test(inf)) { x.in = ['í', 'íste', 'yó', 'ímos', 'ísteis', 'yeron'].map(z => st + z); x.pr = ['igo', 'es', 'e', 'emos', 'éis', 'en'].map(z => st + z); x.su = ['iga', 'igas', 'iga', 'igamos', 'igáis', 'igan'].map(z => st + z); }
    else if (inf.endsWith('reír')) { const a = inf.slice(0, -4); x.pr = s('río ríes ríe reímos reís ríen').map(z => a + z); x.in = [a + 'reí', a + 'reíste', a ? a + 'rió' : 'rio', a + 'reímos', a + 'reísteis', a + 'rieron']; x.im = s('reía reías reía reíamos reíais reían').map(z => a + z); x.su = s('ría rías ría riamos riáis rían').map(z => a + z); x.fs = a + 'reir'; }
    else if (inf === 'andar') x.in = s('anduve anduviste anduvo anduvimos anduvisteis anduvieron');
    else if (/[^aeiou]cer$/.test(inf)) { const c = st.slice(0, -1) + 'z'; x.pr = e('presente').map((z, i) => (i ? st : c) + z); x.su = e('subjuntivo').map(z => c + z); }
    return x;
  }
  const PRO = ['me', 'te', 'se', 'nos', 'os', 'se'], memo = {};
  /* get('levantarse') → Verb mit allen Formen, auch rückbezüglich */
  function get(inf) { return memo[inf] = memo[inf] || (() => { const refl = /[aeií]rse$/.test(inf), base = refl ? inf.slice(0, -2) : inf, l = ES.find(v => v.inf === base); return { inf, base, refl, de: refl ? '' : l ? l.de : '', x: l && Object.keys(l.x).length ? l.x : auto(base) }; })(); }
  const form = (inf, tense, p) => { const v = get(inf); return (v.refl ? PRO[p] + ' ' : '') + conj({ inf: v.base, x: v.x }, tense, p); };

  /* Englisch: Formen nach Regeln, Ausnahmen aus Listen */
  const MORE = 'beat beat beaten|bleed bled bled|cost cost cost|cut cut cut|deal dealt dealt|dig dug dug|draw drew drawn|fall fell fallen|forbid forbade forbidden|forgive forgave forgiven|grind ground ground|hang hung hung|hit hit hit|lay laid laid|lend lent lent|let let let|overcome overcame overcome|overtake overtook overtaken|put put put|shoot shot shot|show showed shown|spend spent spent|split split split|spread spread spread|steal stole stolen|undo undid undone|wake woke woken|withdraw withdrew withdrawn|sell sold sold|set set set|bite bit bitten'.split('|').map(x => x.split(' '));
  const DBL = new Set('stop plan drop refer transfer strip hug prefer admit spur regret chat control commit occur grab cut get hit let put run set sit split swim win begin forget forbid dig log rebel'.split(' '));
  function enForms(b) {
    const l = EN.find(v => v.a === b), m = MORE.find(v => v[0] === b), d = DBL.has(b) ? b + b.slice(-1) : b, reg = /e$/.test(b) ? b + 'd' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ied' : d + 'ed';
    const third = ({ have: 'has', be: 'is', do: 'does', go: 'goes' })[b] || (/(s|sh|ch|x|z|o)$/.test(b) ? b + 'es' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ies' : b + 's');
    return { base: b, third, past: l ? l.b : m ? m[1] : reg, pp: l ? l.c : m ? m[2] : reg, ing: b === 'be' ? 'being' : /ie$/.test(b) ? b.slice(0, -2) + 'ying' : /[^eoy]e$/.test(b) ? b.slice(0, -1) + 'ing' : d + 'ing' };
  }
  root.VERBEN = { P, T, ES, EN, conj, get, form, enForms };
})(typeof window !== 'undefined' ? window : globalThis);
