/* Wörterbuch für jedes einzelne Wort, das in Sätzen vorkommt: aus dem Wortschatz, allen Verbformen und js/data/hilfswoerter.js */
(function (root) {
  const E = root.ENGINE, V = root.VERBEN, X = root.SAETZE, memo = {};
  const RANK = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const slow = s => E.bare(E.norm(s).replace(/ñ/g, '\u0001')).replace(/\u0001/g, 'ñ'); // ñ ist ein eigener Buchstabe
  const jobs = {}, PLAIN = {};
  /* Das Wörterbuch entsteht in kleinen Schritten im Hintergrund (warm). Wird es früher gebraucht, rechnet build den Rest sofort. */
  const job = (l, words) => jobs[l] = jobs[l] || work(l, words);
  function build(l, words) { if (!memo[l]) { const j = job(l, words); while (!j.next().done); } return memo[l]; }
  function warm(l, words, idle) { const j = job(l, words), go = () => { const t = performance.now(); while (performance.now() - t < 8) if (memo[l] || j.next().done) return; idle(go); }; idle(go); }
  function* work(l, words) {
    const key = l === 'en' ? slow : s => /^[a-z]+$/.test(s) ? s : /^[a-zà-öø-ÿ]+$/.test(s) ? s.replace(/[à-ÿ]/g, c => c === 'ñ' ? c : PLAIN[c] = PLAIN[c] || E.bare(c)) : slow(s); // einfache Wörter ohne Umweg
    const M = new Map(), LEX = (root.HILFSWOERTER || {})[l] || {};
    // k: 0 = Grundform, 1 = Mehrzahl/Endung, 2 = gebeugtes Verb. Die direkteste Deutung gewinnt.
    const put = (f, e, k = 2) => { f = key(f); if (!f || f.includes(' ')) return; const o = M.get(f); if (!o || k < o[0].k) return void M.set(f, [{ ...e, k }]); if (k === o[0].k && o.length < 2 && !o.some(x => x.t === e.t || x.de === e.de)) o.push({ ...e, k }); };
    const I = V.IT, itV = (n, e) => { // alle Formen eines italienischen Verbs
      if (!/(are|ere|ire|rre|rsi)$/.test(n)) return; const last = x => x.split(' ').pop(); put(n, e); if (/rsi$/.test(n)) ['mi', 'ti', 'ci', 'vi'].forEach(z => put(n.slice(0, -2) + z, e));
      for (const q in V.L.it.T) for (let p = 0; p < 6; p++) put(last(I.form(n, q, p)), e); for (let p = 0; p < 6; p++) put(last(I.impS(n, p)), e);
      const pp = I.part(n); ['o', 'a', 'i', 'e'].forEach(z => put(pp.slice(0, -1) + z, e)); put(I.ger(n), e); if (/are$/.test(I.get(n).base)) put(I.get(n).st + 'a', e);
    };
    const itN = (n, e) => { // Mehrzahl und weibliche Form
      const a = z => put(z, e, 1); if (/(co|go)$/.test(n)) { const b = n.slice(0, -1); [b + 'a', b + 'hi', b + 'i', b + 'he'].forEach(a); } else if (/io$/.test(n)) { const b = n.slice(0, -2); [b + 'i', b + 'ia', b + 'ie', b + 'e'].forEach(a); } else if (/o$/.test(n)) ['a', 'i', 'e'].forEach(z => a(n.slice(0, -1) + z));
      else if (/(ca|ga)$/.test(n)) a(n.slice(0, -1) + 'he'); else if (/a$/.test(n)) { a(n.slice(0, -1) + 'e'); a(n.slice(0, -1) + 'i'); } else if (/e$/.test(n)) a(n.slice(0, -1) + 'i');
    };
    const rk = w => (w.level ? RANK.indexOf(w.level) : 8) + (/\(/.test(w.de) ? 0.5 : 0);
    for (const w of Object.values(words).sort((a, b) => rk(a) - rk(b))) { yield; w[l].split('/').forEach(x => {
      const t = x.trim(), n = E.noArt(E.norm(t), l).replace(/ (a|de|en|con|por|di|su|da)$/, ''), e = { t, de: w.de, id: w.id }; if (!n || n.includes(' ')) return;
      put(n, e, 0);
      if (/^to /.test(w.en)) {
        if (l === 'en') Object.values(V.enForms(n)).forEach(f => f.split('/').forEach(z => put(z, e)));
        else if (l === 'it') itV(n, e);
        else if (/[aeií]r(se)?$/.test(n)) { const b = n.replace(/se$/, ''); for (const q in V.T) for (let p = 0; p < 6; p++) put(V.form(b, q, p), e); put(X.part(b), e); put(X.part(b).replace(/o$/, 'a'), e); put(X.ger(b), e); put(b, e); }
        return;
      }
      if (l === 'it') itN(n, e);
      else if (l === 'es') { put(/[aeiouáéíóú]$/.test(n) ? n + 's' : n.replace(/z$/, 'c') + 'es', e, 1); if (/o$/.test(n)) ['a', 'os', 'as'].forEach(z => put(n.slice(0, -1) + z, e, 1)); if (/or$/.test(n)) ['a', 'as'].forEach(z => put(n + z, e, 1)); }
      else if (/^the /.test(t)) put(/[^aeiou]y$/.test(n) ? n.slice(0, -1) + 'ies' : /(s|sh|ch|x)$/.test(n) ? n + 'es' : n + 's', e, 1);
    }); }
    for (const v of X.VP) { yield; // Verben des Satzbaukastens
      if (l === 'it') { itV(v.i.inf.split(' ')[0], { t: v.i.inf, de: v.d.pre + v.d.inf }); continue; }
      const de = v.d.pre + v.d.inf, n = l === 'es' ? v.es.inf : v.e.b, e = { t: l === 'es' ? n : 'to ' + n, de }; put(n, e);
      if (l === 'es') { for (const q in V.T) for (let p = 0; p < 6; p++) put(V.form(n, q, p), e); for (let p = 0; p < 6; p++) put(X.impS(v.es, p), e); put(X.part(n), e); put(X.ger(n), e); } else [...Object.values(V.enForms(n)), v.e.past, v.e.pp, v.e.ing].forEach(f => f.split('/').forEach(z => put(z, e)));
    }
    if (l === 'it') for (const [t, de] of Object.entries(root.HILFSVERBEN_IT)) { yield; itV(t, { t, de }); }
    const look = tok => {
      const f = E.bare(E.norm(tok)), kf = key(tok); if (!f) return null;
      let m = M.get(kf); if (LEX[f]) return { t: tok, de: LEX[f], lex: 1, key: f, ids: m ? m.map(x => x.id) : [] };
      if (!m && l === 'es') { const z = kf.match(/^(.+(?:[aei]r|ndo))(?:me|te|se|nos|os|lo|la|le|los|las|les)(?:lo|la|los|las)?$/); if (z) m = M.get(z[1]); }
      if (!m && l === 'it') { const z = kf.match(/^(.+?)(?:me|te|se|ce|ve|glie)?(?:mi|ti|si|ci|vi|lo|la|li|le|gli|ne)$/); if (z) m = M.get(z[1]) || M.get(z[1] + 'e') || M.get(z[1].replace(/r$/, 'rre')); }
      if (!m) return null;
      return { t: m[0].t, de: m.length > 1 && m[0].de !== m[1].de ? `${m[0].de} / ${m[1].de}` : m[0].de, id: m[0].id, ids: m.map(x => x.id), key: f };
    };
    memo[l] = { look, words: s => E.norm(E.plain(s)).split(' ').filter(Boolean) };
  }
  root.GLOSSAR = { build, warm };
})(typeof window !== 'undefined' ? window : globalThis);
