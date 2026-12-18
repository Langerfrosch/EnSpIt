/* Speichert den Lernstand als Datei in einem GitHub-Repository.
   Auf dem Gerät liegen nur der Zugangsschlüssel und – bis zum Hochladen – noch nicht gesendete Antworten. */
(function (root) {
  const E = root.ENGINE, K_CFG = 'wl.github', K_PEND = 'wl.offen', FILE = 'lernstand.json';
  const ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { } }
  };
  const b64 = s => { const b = new TextEncoder().encode(s); let r = ''; for (let i = 0; i < b.length; i += 8192) r += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(r); };
  const unb64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0)));

  const S = {
    state: null, cfg: ls.get(K_CFG), status: 'local', error: '', onstatus: () => { },
    sha: null, dirty: false, busy: false, rev: 0,
    set(status, error = '') { S.status = status; S.error = error; S.onstatus(); }
  };
  async function api(path, opt = {}, cfg = S.cfg) {
    let r;
    try {
      r = await fetch('https://api.github.com/repos/' + encodeURIComponent(cfg.owner) + '/' + encodeURIComponent(cfg.repo) + path, {
        cache: 'no-store', ...opt,
        headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + cfg.token, 'X-GitHub-Api-Version': '2022-11-28', ...(opt.body ? { 'Content-Type': 'application/json' } : {}) }
      });
    } catch (e) { const x = new Error('Keine Verbindung zu GitHub.'); x.net = true; throw x; }
    if (r.ok) return r.json();
    const x = new Error({ 401: 'Der Zugangsschlüssel ist ungültig oder abgelaufen.', 403: 'Der Schlüssel darf hier nicht schreiben. Er braucht „Contents: Read and write“.', 404: 'Repository nicht gefunden. Prüfe Name und Freigabe des Schlüssels.' }[r.status] || 'GitHub meldet Fehler ' + r.status + '.');
    x.status = r.status; throw x;
  }
  async function pull(cfg = S.cfg) {
    try {
      const f = await api('/contents/' + FILE, {}, cfg);
      S.sha = f.sha;
      let text = f.content ? unb64(f.content) : '';
      if (!text && f.size) text = unb64((await api('/git/blobs/' + f.sha, {}, cfg)).content); // Dateien über 1 MB
      try { return JSON.parse(text); } catch (e) { throw new Error('lernstand.json auf GitHub ist beschädigt. Stelle dort eine ältere Version wieder her.'); }
    } catch (e) {
      if (e.status !== 404) throw e;
      await api('', {}, cfg); // Repository vorhanden? Dann fehlt nur die Datei.
      S.sha = null; return null;
    }
  }
  /* Beim Start. Wirft einen Fehler, wenn der Lernstand nicht geladen werden kann. */
  S.load = async () => {
    const pend = ls.get(K_PEND);
    if (!S.cfg) { S.state = E.merge(E.newState(), pend); S.set('local'); return; }
    S.set('sync');
    const remote = await pull();
    S.state = E.merge(E.merge(E.newState(), remote), pend);
    if (pend || !remote) { S.dirty = true; await S.push(); } else S.set('ok');
  };
  S.connect = async cfg => {
    cfg = { owner: cfg.owner.trim(), repo: cfg.repo.trim(), token: cfg.token.trim() };
    const info = await api('', {}, cfg);
    const remote = await pull(cfg);
    S.cfg = cfg; ls.set(K_CFG, cfg);
    S.state = E.merge(S.state, remote);
    S.dirty = true; await S.push();
    if (S.status === 'error') { const m = S.error; S.cfg = null; ls.del(K_CFG); S.set('local'); throw new Error(m); }
    return { isPublic: !info.private };
  };
  /* Gesendete Daten verschwinden vom Gerät, nicht gesendete bleiben im Puffer. */
  S.disconnect = () => { S.cfg = null; S.sha = null; ls.del(K_CFG); if (!S.dirty) S.state = E.newState(); S.set('local'); };
  /* Nach jeder Antwort: Zwischenpuffer. */
  S.touch = () => { S.state.updated = Date.now(); S.rev++; S.dirty = true; clearTimeout(S.tm); S.tm = setTimeout(S.flush, 350); };
  /* Schreibt gebündelt, damit das Antworten nicht ruckelt. Beim Verlassen der App sofort. */
  S.flush = () => { clearTimeout(S.tm); if (S.dirty && S.state) ls.set(K_PEND, S.state); };
  root.addEventListener('pagehide', S.flush); root.document.addEventListener('visibilitychange', () => { if (root.document.hidden) S.flush(); });
  /* Nach jeder Lektion: hochladen. */
  S.push = async (keepalive = false) => {
    if (!S.cfg || !S.dirty) return;
    if (S.busy) { S.again = true; return; }
    S.busy = true; S.set('sync'); S.flush();
    try {
      for (let tries = 0; ; tries++) {
        const rev = S.rev;
        const body = JSON.stringify({ message: 'Lernstand ' + new Date().toLocaleString('de-DE'), content: b64(JSON.stringify(S.state)), ...(S.sha ? { sha: S.sha } : {}) });
        try {
          const r = await api('/contents/' + FILE, { method: 'PUT', body, keepalive: keepalive && body.length < 6e4 });
          S.sha = r.content.sha;
          if (rev === S.rev) { S.dirty = false; ls.del(K_PEND); }
          break;
        } catch (e) {
          if (![409, 422].includes(e.status) || tries > 2) throw e;
          S.state = E.merge(S.state, await pull()); S.rev++; // ein anderes Gerät war schneller
        }
      }
      S.set('ok');
    } catch (e) { S.set('error', e.message); }
    S.busy = false;
    if (S.again) { S.again = false; if (S.dirty) return S.push(); }
  };
  S.ls = ls;
  root.STORE = S;
})(window);
