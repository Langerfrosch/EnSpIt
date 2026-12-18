/* Freies Gespräch mit KI (optional). Der API-Schlüssel bleibt nur in diesem Browser und wird nie auf GitHub gespeichert. */
window.AICHAT = (function () {
  const KEY = 'wl.ki', TOPICS = ['Alltag und Smalltalk', 'Flirten bei einem ersten Date', 'Programmierung und Software', 'Software-Pipelines und DevOps', 'Schaltschrankbau, SPS und Elektrotechnik', 'Angebote und Verträge mit Kunden', 'Arbeit auf einer Rohrleitungs-Baustelle', 'Reisen'];
  function open(x) { const c = x.S.ls.get(KEY); c && c.key ? start(x, c) : setup(x); }
  function setup(x, err = '') {
    const c = x.S.ls.get(KEY) || { model: 'claude-haiku-5-5' };
    x.full(`<div class="ses"><header><button class="x" data-a="b" aria-label="Zurück">${x.ic('back')}</button></header><section class="task"><h1>Freies Gespräch mit KI</h1>
      <p>Claude redet mit dir in deiner Lernsprache, passt sich deiner Stufe an und verbessert deine Fehler.</p>
      <p>Dafür brauchst du einen eigenen API-Schlüssel aus der <a href="https://platform.claude.com" target="_blank" rel="noopener">Claude Console</a>. Die Nutzung kostet dort extra. Setze am besten ein Ausgabenlimit.</p>
      <form class="gh"><label>API-Schlüssel<input name="key" type="password" required autocomplete="off" placeholder="sk-ant-…"></label><label>Modell<input name="model" required value="${x.esc(c.model)}" autocomplete="off" autocapitalize="off"></label><p class="err" role="alert">${x.esc(err)}</p><button class="btn">Weiter</button></form>
      <p class="muted">Der Schlüssel bleibt nur in diesem Browser und geht nur an Anthropic. Nutze das nicht an fremden Geräten.</p></section></div>`,
      { b: () => x.go('talk'), submit: f => { const d = Object.fromEntries(new FormData(f)); const n = { key: d.key.trim(), model: d.model.trim() }; x.S.ls.set(KEY, n); start(x, n); } });
  }
  function start(x, c) {
    x.full(`<div class="ses"><header><button class="x" data-a="b" aria-label="Zurück">${x.ic('back')}</button></header><section class="task"><h1>Worüber reden wir?</h1><div class="opts">${TOPICS.map((t, i) => `<button class="opt" data-a="t" data-i="${i}">${t}</button>`).join('')}</div>
      <form class="gh"><label>Oder eigenes Thema<input name="t" required autocomplete="off"></label><button class="btn">Los</button></form><button class="link" data-a="k">Schlüssel ändern oder löschen</button></section></div>`,
      { b: () => x.go('talk'), t: b => chat(x, c, TOPICS[+b.dataset.i]), submit: f => chat(x, c, f.t.value), k: () => { x.S.ls.del(KEY); setup(x); } });
  }
  function chat(x, c, topic) {
    const l = x.L(), sys = `Du bist ein freundlicher Gesprächspartner und Sprachtrainer. Sprache des Gesprächs: ${x.LN()}. Stufe des Lernenden: ${x.curLevel()}. Muttersprache: Deutsch. Thema: ${topic}.
Antworte in höchstens 3 kurzen Sätzen auf ${x.LN()}, passend zur Stufe, und ende mit einer Frage. Bleib respektvoll und jugendfrei.
Schreibe danach in eine neue Zeile genau "KORREKTUR:" und dann auf Deutsch die wichtigste Verbesserung zur letzten Nachricht des Lernenden (richtiger Satz und kurzer Grund) oder "-", wenn alles stimmt. Keine Markdown-Formatierung.`;
    const hist = [{ role: 'user', content: 'Beginne bitte das Gespräch.' }]; let rec, gone = false;
    x.full(`<div class="ses chat"><header><button class="x" data-a="b" aria-label="Beenden">${x.ic('x')}</button><b>${x.esc(topic)}</b></header><section class="task" id="log" aria-live="polite"></section><footer id="foot"><form class="say"><input id="in" lang="${l}" autocomplete="off" enterkeyhint="send" placeholder="Auf ${x.LN()} schreiben" aria-label="Nachricht">${x.listen ? `<button type="button" class="x" data-a="mic" aria-label="Sprechen">${x.ic('mic')}</button>` : ''}<button class="btn">Senden</button></form></footer></div>`);
    x.onLeave(() => { gone = true; try { rec && rec.abort(); } catch (e) { } });
    const log = x.$('#log'), inp = x.$('#in'), btn = x.$('.say .btn');
    const add = (cls, h) => { const d = document.createElement('div'); d.className = 'msg ' + cls; d.innerHTML = h; log.append(d); d.scrollIntoView({ block: 'end', behavior: 'smooth' }); return d; };
    async function ask() {
      btn.disabled = true; const w = add('them', '<p>…</p>');
      try {
        const r = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': c.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
          body: JSON.stringify({ model: c.model, max_tokens: 1000, system: sys, messages: hist })
        });
        const j = await r.json(); if (gone) return;
        if (!r.ok) throw new Error(r.status === 401 ? 'Der API-Schlüssel ist ungültig.' : (j.error && j.error.message) || 'Fehler ' + r.status);
        const raw = j.content.filter(b => b.type === 'text').map(b => b.text).join(''), [t, k] = raw.split(/\n?\s*KORREKTUR:\s*/);
        if (!t.trim()) throw new Error('Leere Antwort. Sende deine Nachricht noch einmal.');
        w.remove(); hist.push({ role: 'assistant', content: raw });
        if (k && !/^[-–.]*$/.test(k.trim()) && hist.length > 2) add('tip', x.esc(k.trim()));
        add('them', `<p lang="${l}">${x.esc(t.trim())}</p>${x.canSay() ? `<button class="spk" data-a="say" data-t="${x.esc(t.trim())}" aria-label="Anhören">${x.ic('vol')}</button>` : ''}`); if (x.canSay()) x.say(t.trim());
      } catch (e) {
        if (gone) return; w.remove(); add('tip', x.esc(e instanceof TypeError ? 'Keine Verbindung.' : e.message));
        if (hist.length > 1) inp.value = hist.pop().content; else if (/Schlüssel/.test(e.message)) return setup(x, e.message);
      }
      btn.disabled = false;
    }
    const send = v => { v = v.trim(); if (!v || btn.disabled) return; if (hist[hist.length - 1].role === 'user') return ask(); inp.value = ''; add('me', `<p lang="${l}">${x.esc(v)}</p>`); hist.push({ role: 'user', content: v }); x.E.day(x.st()).ok++; x.S.touch(); ask(); };
    x.setAct({ b: () => { x.S.push(); x.go('talk'); }, submit: () => send(inp.value), mic: b => { b.classList.add('on'); rec = x.listen(a => { b.classList.remove('on'); send(a[0]); }, m => { b.classList.remove('on'); x.toast(m); }); } });
    ask();
  }
  return { open };
})();
