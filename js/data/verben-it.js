/* Italienische Verben: Regeln + Ausnahmen. Die Zeiten heißen intern wie im Spanischen, damit alle Übungen gleich funktionieren. */
(function (root) {
  const V = root.VERBEN, s = x => x.split(' ');
  const P = ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'];
  const T = { presente: 'Gegenwart', indefinido: 'Vergangenheit (passato prossimo)', imperfecto: 'Imperfetto (früher immer)', futuro: 'Futur', condicional: 'Konditional (würde)', subjuntivo: 'Congiuntivo (che …)' };
  const ISC = new Set(s('finire capire preferire pulire spedire costruire unire reagire agire punire proibire fornire favorire gestire inserire definire tradire guarire suggerire distribuire contribuire sostituire influire stabilire garantire impedire ferire riferire trasferire fallire condire colpire chiarire esaurire acquisire approfondire sminuire smentire arrossire restituire attribuire istruire subire impazzire ammutolire intuire esibire digerire diminuire inasprire lenire ordire rabbonire sparire riunire arricchire svanire fiorire esaudire'));
  // pr Gegenwart, su Congiuntivo, fs Futurstamm, im Stamm des Imperfetto (io-Form ohne -vo)
  const X = {
    essere: { pr: s('sono sei è siamo siete sono'), su: s('sia sia sia siamo siate siano'), fs: 'sar', imp: s('ero eri era eravamo eravate erano'), is: 'fo', pp: 'stato' },
    avere: { pr: s('ho hai ha abbiamo avete hanno'), su: s('abbia abbia abbia abbiamo abbiate abbiano'), fs: 'avr' },
    andare: { pr: s('vado vai va andiamo andate vanno'), su: s('vada vada vada andiamo andiate vadano'), fs: 'andr' },
    fare: { pr: s('faccio fai fa facciamo fate fanno'), su: s('faccia faccia faccia facciamo facciate facciano'), fs: 'far', im: 'face', pp: 'fatto' },
    stare: { pr: s('sto stai sta stiamo state stanno'), su: s('stia stia stia stiamo stiate stiano'), fs: 'star', is: 'ste' },
    dare: { pr: s('do dai dà diamo date danno'), su: s('dia dia dia diamo diate diano'), fs: 'dar', is: 'de' },
    dire: { pr: s('dico dici dice diciamo dite dicono'), su: s('dica dica dica diciamo diciate dicano'), fs: 'dir', im: 'dice', pp: 'detto' },
    venire: { pr: s('vengo vieni viene veniamo venite vengono'), su: s('venga venga venga veniamo veniate vengano'), fs: 'verr', pp: 'venuto' },
    tenere: { pr: s('tengo tieni tiene teniamo tenete tengono'), su: s('tenga tenga tenga teniamo teniate tengano'), fs: 'terr' },
    volere: { pr: s('voglio vuoi vuole vogliamo volete vogliono'), su: s('voglia voglia voglia vogliamo vogliate vogliano'), fs: 'vorr' },
    potere: { pr: s('posso puoi può possiamo potete possono'), su: s('possa possa possa possiamo possiate possano'), fs: 'potr' },
    dovere: { pr: s('devo devi deve dobbiamo dovete devono'), su: s('debba debba debba dobbiamo dobbiate debbano'), fs: 'dovr' },
    sapere: { pr: s('so sai sa sappiamo sapete sanno'), su: s('sappia sappia sappia sappiamo sappiate sappiano'), fs: 'sapr' },
    uscire: { pr: s('esco esci esce usciamo uscite escono'), su: s('esca esca esca usciamo usciate escano') },
    bere: { pr: s('bevo bevi beve beviamo bevete bevono'), su: s('beva beva beva beviamo beviate bevano'), fs: 'berr', im: 'beve', pp: 'bevuto' },
    rimanere: { pr: s('rimango rimani rimane rimaniamo rimanete rimangono'), su: s('rimanga rimanga rimanga rimaniamo rimaniate rimangano'), fs: 'rimarr', pp: 'rimasto' },
    valere: { pr: s('valgo vali vale valiamo valete valgono'), su: s('valga valga valga valiamo valiate valgano'), fs: 'varr', pp: 'valso' },
    salire: { pr: s('salgo sali sale saliamo salite salgono'), su: s('salga salga salga saliamo saliate salgano') },
    scegliere: { pr: s('scelgo scegli sceglie scegliamo scegliete scelgono'), su: s('scelga scelga scelga scegliamo scegliate scelgano'), pp: 'scelto' },
    cogliere: { pr: s('colgo cogli coglie cogliamo cogliete colgono'), su: s('colga colga colga cogliamo cogliate colgano'), pp: 'colto' },
    spegnere: { pr: s('spengo spegni spegne spegniamo spegnete spengono'), su: s('spenga spenga spenga spegniamo spegniate spengano'), pp: 'spento' },
    porre: { pr: s('pongo poni pone poniamo ponete pongono'), su: s('ponga ponga ponga poniamo poniate pongano'), fs: 'porr', im: 'pone', pp: 'posto' },
    trarre: { pr: s('traggo trai trae traiamo traete traggono'), su: s('tragga tragga tragga traiamo traiate traggano'), fs: 'trarr', im: 'trae', pp: 'tratto' },
    durre: { pr: s('duco duci duce duciamo ducete ducono'), su: s('duca duca duca duciamo duciate ducano'), fs: 'durr', im: 'duce', pp: 'dotto' },
    piacere: { pr: s('piaccio piaci piace piacciamo piacete piacciono'), su: s('piaccia piaccia piaccia piacciamo piacciate piacciano'), pp: 'piaciuto' },
    sedere: { pr: s('siedo siedi siede sediamo sedete siedono'), su: s('sieda sieda sieda sediamo sediate siedano') },
    udire: { pr: s('odo odi ode udiamo udite odono'), su: s('oda oda oda udiamo udiate odano') },
    morire: { pr: s('muoio muori muore moriamo morite muoiono'), su: s('muoia muoia muoia moriamo moriate muoiano'), pp: 'morto' },
    parire: { pr: s('paio pari pare pariamo parite paiono'), su: s('paia paia paia pariamo pariate paiano'), pp: 'parso' }
  };
  X.scomparire = { pr: X.parire.pr.map(x => 'scom' + x), su: X.parire.su.map(x => 'scom' + x), pp: 'scomparso' };
  X.riempire = { pr: s('riempio riempi riempie riempiamo riempite riempiono'), su: s('riempia riempia riempia riempiamo riempiate riempiano') };
  X.apparire = { pr: X.parire.pr.map(x => 'ap' + x), su: X.parire.su.map(x => 'ap' + x), pp: 'apparso' };
  const FS = { vedere: 'vedr', vivere: 'vivr', cadere: 'cadr', prevedere: 'prevedr' };
  // Partizipien nach Wortende
  const PP = [['scrivere', 'scritto'], ['leggere', 'letto'], ['vedere', 'visto'], ['aprire', 'aperto'], ['coprire', 'coperto'], ['offrire', 'offerto'], ['soffrire', 'sofferto'], ['chiudere', 'chiuso'], ['cludere', 'cluso'], ['prendere', 'preso'], ['spendere', 'speso'], ['scendere', 'sceso'], ['accendere', 'acceso'], ['pretendere', 'preteso'], ['difendere', 'difeso'], ['mettere', 'messo'], ['perdere', 'perso'], ['correre', 'corso'], ['chiedere', 'chiesto'], ['rispondere', 'risposto'], ['nascondere', 'nascosto'], ['fondere', 'fuso'], ['vincere', 'vinto'], ['rompere', 'rotto'], ['piangere', 'pianto'], ['spingere', 'spinto'], ['fingere', 'finto'], ['dipingere', 'dipinto'], ['giungere', 'giunto'], ['stringere', 'stretto'], ['decidere', 'deciso'], ['dividere', 'diviso'], ['ridere', 'riso'], ['correggere', 'corretto'], ['proteggere', 'protetto'], ['reggere', 'retto'], ['dirigere', 'diretto'], ['esigere', 'esatto'], ['discutere', 'discusso'], ['primere', 'presso'], ['muovere', 'mosso'], ['vivere', 'vissuto'], ['nascere', 'nato'], ['crescere', 'cresciuto'], ['conoscere', 'conosciuto'], ['riconoscere', 'riconosciuto'], ['solvere', 'solto'], ['sumere', 'sunto'], ['rescindere', 'rescisso'], ['torcere', 'torto'], ['cuocere', 'cotto'], ['togliere', 'tolto'], ['struggere', 'strutto'], ['succedere', 'successo'], ['piovere', 'piovuto'], ['convincere', 'convinto'], ['invadere', 'invaso'], ['volgere', 'volto'], ['corgere', 'corto'], ['sorgere', 'sorto'], ['rendere', 'reso'], ['flettere', 'flettuto'], ['ludere', 'luso'], ['pandere', 'panso'], ['sistere', 'sistito'], ['scutere', 'scusso'], ['ergere', 'erso'], ['scindere', 'scisso'], ['rimanere', 'rimasto']];
  const ESS = new Set(s('andare venire tornare ritornare arrivare partire uscire entrare essere stare rimanere restare cadere nascere morire crescere salire scendere diventare succedere piacere riuscire fallire scappare costare dipendere apparire sparire scomparire ammutolire insorgere trapelare sfuggire prevalere'));
  const BASES = ['venire', 'tenere', 'porre', 'trarre', 'durre', 'cogliere', 'scegliere', 'uscire', 'fare', 'dire', 'valere'];
  function irr(inf) { // Zusammensetzungen: proporre, mantenere, tradurre …
    if (X[inf]) return X[inf];
    for (const b of BASES) if (inf.endsWith(b) && inf !== b && (b !== 'dire' || /^(contrad|dis|pre|bene|male|ri|inter)dire$/.test(inf)) && (b !== 'fare' || /^(ri|dis|soddis|sopraf|contraf)fare$/.test(inf))) {
      const pre = inf.slice(0, -b.length), o = X[b]; return { pr: o.pr && o.pr.map(f => pre + f), su: o.su && o.su.map(f => pre + f), fs: pre + (o.fs || b.slice(0, -1)), im: o.im && pre + o.im, pp: pre + (o.pp || b.replace(/ere$/, 'uto').replace(/ire$/, 'ito')) };
    }
    return {};
  }
  function info(inf0) {
    let inf = inf0, refl = false; if (/rsi$/.test(inf)) { refl = true; inf = inf.slice(0, -2); inf = /(por|trar|dur)$/.test(inf) ? inf + 're' : inf + 'e'; }
    const x = irr(inf), t = inf.slice(-3), st = inf.slice(0, -3); return { inf: inf0, base: inf, refl, x, t, st };
  }
  const C = {}, get = inf => C[inf] = C[inf] || info(inf);
  const gl = (st, e) => /^[ie]/.test(e) && /[cg]$/.test(st) ? st + 'h' + e : /^i/.test(e) && /i$/.test(st) ? st.slice(0, -1) + e : st + e; // cerco → cerchi, studio → studi
  const gf = st => /[cg]$/.test(st) ? st + 'her' : /[cg]i$/.test(st) ? st.slice(0, -1) + 'er' : st + 'er';
  const pres = v => v.x.pr || (v.t === 'are' ? ['o', 'i', 'a', 'iamo', 'ate', 'ano'].map(e => gl(v.st, e)) : ISC.has(v.base) ? ['isco', 'isci', 'isce', 'iamo', 'ite', 'iscono'].map(e => v.st + e) : ['o', 'i', 'e', 'iamo', v.t === 'ere' ? 'ete' : 'ite', 'ono'].map(e => v.st + e));
  const cong = v => v.x.su || (v.t === 'are' ? ['i', 'i', 'i', 'iamo', 'iate', 'ino'].map(e => gl(v.st, e)) : ISC.has(v.base) ? ['isca', 'isca', 'isca', 'iamo', 'iate', 'iscano'].map(e => v.st + e) : ['a', 'a', 'a', 'iamo', 'iate', 'ano'].map(e => v.st + e));
  const ims = v => v.x.im || v.st + { are: 'a', ere: 'e', ire: 'i' }[v.t] || v.base.slice(0, -2);
  const imperf = v => v.x.imp || ['vo', 'vi', 'va', 'vamo', 'vate', 'vano'].map(e => ims(v) + e);
  const fst = v => v.x.fs || FS[v.base] || (v.t === 'are' ? gf(v.st) : v.base.slice(0, -1));
  const FU = ['ò', 'ai', 'à', 'emo', 'ete', 'anno'], CO = ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'];
  function part(inf) {
    const v = get(inf); if (v.x.pp) return v.x.pp; const h = PP.filter(([a]) => v.base.endsWith(a)).sort((a, b) => b[0].length - a[0].length)[0];
    if (h) return v.base.slice(0, -h[0].length) + h[1]; return v.st + { are: 'ato', ere: /[cg]$/.test(v.st) && !/gg$/.test(v.st) ? 'iuto' : 'uto', ire: 'ito' }[v.t];
  }
  const ger = inf => { const v = get(inf); if (v.base === 'essere') return 'essendo'; return v.t === 'are' && !v.x.im ? v.st + 'ando' : (v.x.im ? v.x.im.slice(0, -1) : v.st) + 'endo'; };
  const AV = X.avere.pr, ES_ = X.essere.pr, RP = ['mi', 'ti', 'si', 'ci', 'vi', 'si'];
  const ess = inf => { const v = get(inf); return v.refl || ESS.has(v.base); };
  const agr = (pp, p, f) => pp.replace(/o$/, p > 2 ? (f ? 'e' : 'i') : f ? 'a' : 'o');
  /* Hilfsverb + Partizip. aux: Formen von [avere, essere] */
  const comp = (inf, p, f, a = AV, e = ES_) => ess(inf) ? `${e[p]} ${agr(part(inf), p, f)}` : `${a[p]} ${part(inf)}`;
  function form(inf, tense, p, f) {
    const v = get(inf), r = v.refl ? RP[p] + ' ' : '';
    return r + { presente: () => pres(v)[p], indefinido: () => comp(inf, p, f), imperfecto: () => imperf(v)[p], futuro: () => fst(v) + FU[p], condicional: () => fst(v) + CO[p], subjuntivo: () => cong(v)[p] }[tense]();
  }
  // auch „sono andata“, „siamo andate“
  const alts = (inf, tense, p) => tense === 'indefinido' && ess(inf) ? [form(inf, tense, p), form(inf, tense, p, true)] : [form(inf, tense, p)];
  // Congiuntivo imperfetto: comprassi, comprassi, comprasse …
  const impS = (inf, p) => { const v = get(inf); return (v.refl ? RP[p] + ' ' : '') + (v.x.is || ims(v)) + ['ssi', 'ssi', 'sse', 'ssimo', 'ste', 'ssero'][p]; };
  const LIST = 'parlare sprechen A1,lavorare arbeiten A1,comprare kaufen A1,mangiare essen A1,abitare wohnen A1,prendere nehmen A1,scrivere schreiben A1,leggere lesen A1,aprire öffnen A1,essere sein A1,avere haben A1,andare gehen A1,fare machen A1,stare sein/bleiben A1,volere wollen A2,potere können A2,dovere müssen A2,venire kommen A2,dire sagen A2,sapere wissen A2,dare geben A2,vedere sehen A2,bere trinken A2,uscire ausgehen A2,capire verstehen A2,finire beenden A2,cercare suchen A2,pagare bezahlen A2,giocare spielen A2,dormire schlafen A2,chiedere fragen B1,mettere legen B1,tenere halten B1,rimanere bleiben B1,preferire vorziehen B1,scegliere wählen B1,conoscere kennen B1,cominciare anfangen B1,vivere leben B1,proporre vorschlagen B2,tradurre übersetzen B2,spegnere ausschalten B2,saldare schweißen B2,misurare messen B2,salire hinaufgehen B2'.split(',').map(x => { const [inf, de, level] = x.split(' '); return { inf, de, level }; });
  V.L = {
    es: { P: V.P, T: V.T, LIST: V.ES, form: V.form, alts: (i, t, p) => { const f = V.form(i, t, p); return V.get(i).refl ? [f, f.split(' ').slice(1).join(' ')] : [f]; }, get: V.get, ok: i => /[aeií]r(se)?$/.test(i) },
    it: { P, T, LIST, form, alts, get: i => ({ ...get(i), de: (LIST.find(v => v.inf === i) || {}).de || '' }), ok: i => /(are|ere|ire|rre|rsi)$/.test(i) }
  };
  V.IT = { part, ger, comp, ess, agr, impS, form, X, RP, get };
})(typeof window !== 'undefined' ? window : globalThis);
