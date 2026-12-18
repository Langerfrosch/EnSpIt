/* Spiele: Blitzrunde, Wortregen, Memory. Ergebnisse fließen in den Lernstand ein. */
window.GAMES = (function () {
  const shell = (x, top, body) => x.full(`<div class="ses game"><header><button class="x" data-a="b" aria-label="Beenden">${x.ic('x')}</button><span class="hud">${top}</span></header><section class="task">${body}</section><footer id="foot"></footer></div>`);
  function over(x, title, text, key, score, again) {
    const gain = x.played(key ? score * 3 + 10 : 40), old = x.C().talks[key] || 0; if (key && score > old) x.C().talks[key] = score;
    x.S.touch(); x.S.push();
    x.full(`<div class="ses end"><section class="task"><h1>${title}</h1><p>${text}</p>${key ? `<p class="muted">${score > old ? 'Neuer Rekord.' : `Dein Rekord: ${old}`}</p>` : ''}${gain}</section><footer><button class="btn" data-a="a">Noch einmal</button><button class="btn ghost" data-a="b">Fertig</button></footer></div>`, { a: () => again(x), b: () => x.go('train') });
  }
  function blitz(x) {
    const l = x.L(), pool = x.pool(), end = Date.now() + 60e3; let score = 0, lock = false, cur;
    shell(x, '<b id="t">60</b> Sekunden, <b id="s">0</b> Punkte', '<div id="q"></div>');
    const ask = () => {
      lock = false; cur = x.pickWord(pool); const rev = Math.random() < 0.5, ds = x.E.distractors(pool, cur, l, 3, x.C().conf, rev ? 't' : 'de'), o = x.shuffle([cur, ...ds]);
      x.$('#q').innerHTML = `<div class="word"><h1>${rev ? x.de(cur.de) : x.esc(x.E.show(cur, l))}</h1></div><div class="opts">${o.map(w => `<button class="opt" data-a="p" data-id="${x.esc(w.id)}">${rev ? x.esc(x.E.show(w, l)) : x.de(w.de)}</button>`).join('')}</div>`;
    };
    const pick = b => {
      if (lock) return; lock = true; const ok = b.dataset.id === cur.id; b.classList.add(ok ? 'yes' : 'no');
      if (!ok) x.$(`.opt[data-id="${CSS.escape(cur.id)}"]`).classList.add('yes');
      x.E.record(x.st(), l, cur.id, ok, { type: 'mcT', mixId: ok ? null : b.dataset.id }); if (ok) x.$('#s').textContent = ++score;
      setTimeout(() => x.$('#q') && ask(), ok ? 180 : 900);
    };
    x.setAct({ b: () => { x.S.touch(); x.S.push(); x.go('train'); }, p: pick });
    x.setKey(e => { const b = document.querySelectorAll('.opt')[+e.key - 1]; if (b) pick(b); });
    const iv = setInterval(() => { const r = Math.ceil((end - Date.now()) / 1000); if (r <= 0) over(x, 'Zeit um', `${score} richtige Antworten.`, 'blitz', score, blitz); else x.$('#t').textContent = r; }, 200);
    x.onLeave(() => clearInterval(iv)); ask();
  }
  /* Paare gegen die Uhr: Gefundene Paare werden sofort ersetzt */
  function race(x) {
    const l = x.L(), pool = x.shuffle(x.pool().filter(w => x.E.show(w, l).length < 20)), end = Date.now() + 60e3; let score = 0, sel = null, nx = 0;
    shell(x, '<b id="t">60</b> Sekunden, <b id="s">0</b> Paare', '<div class="match"><div id="ma"></div><div id="mb" lang="' + l + '"></div></div>');
    const on = new Map(), next = () => { for (let i = 0; i < pool.length; i++) { const w = pool[nx++ % pool.length]; if (![...on.values()].some(o => o.id === w.id || o.de === w.de || x.E.show(o, l) === x.E.show(w, l))) return w; } return null; };
    const btn = (w, s) => { const b = document.createElement('button'); b.className = 'opt'; b.dataset.a = 'm'; fill(b, w, s); return b; }, fill = (b, w, s) => { b.dataset.s = s; b.dataset.id = w.id; b.disabled = false; b.classList.remove('yes', 'sel'); b.innerHTML = s === 'a' ? x.de(w.de) : x.esc(x.E.show(w, l)); };
    const first = []; for (let i = 0; i < 5; i++) { const w = next(); if (w) { on.set(w.id, w); first.push(w); } } first.forEach(w => x.$('#ma').append(btn(w, 'a'))); x.shuffle(first).forEach(w => x.$('#mb').append(btn(w, 'b')));
    let free = { a: [], b: [] };
    const refill = () => { if (!x.$('#ma') || free.a.length < 2 && on.size > 1) return; const ws = []; free.a.forEach(() => { const w = next(); if (w) { on.set(w.id, w); ws.push(w); } }); const B = x.shuffle(ws); ws.forEach((w, i) => { fill(free.a[i], w, 'a'); fill(free.b[i], B[i], 'b'); }); free = { a: free.a.slice(ws.length), b: free.b.slice(ws.length) }; };
    x.setAct({ b: () => { x.S.touch(); x.S.push(); x.go('train'); }, m: b => {
      if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
      const s = sel; sel = null; s.classList.remove('sel'); const ok = s.dataset.id === b.dataset.id, id = b.dataset.id;
      x.E.record(x.st(), l, id, ok, { type: 'mcT', mixId: ok ? null : s.dataset.id });
      if (ok) { x.$('#s').textContent = ++score; [s, b].forEach(y => { y.classList.add('yes'); y.disabled = true; free[y.dataset.s].push(y); }); on.delete(id); setTimeout(refill, 250); }
      else [s, b].forEach(y => { y.classList.add('no'); setTimeout(() => y.classList.remove('no'), 350); });
    } });
    const iv = setInterval(() => { const r = Math.ceil((end - Date.now()) / 1000); if (r <= 0) over(x, 'Zeit um', `${score} Paare gefunden.`, 'race', score, race); else if (x.$('#t')) x.$('#t').textContent = r; }, 200);
    x.onLeave(() => clearInterval(iv));
  }
  function rain(x) {
    const l = x.L(), pool = x.pool().filter(w => x.E.show(w, l).length < 22); let score = 0, lives = 3, drops = [], last = 0, spawn = 0, raf;
    shell(x, '<b id="s">0</b> Punkte, <b id="v">3</b> Leben', `<div id="sky"></div><form><input id="in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Übersetzung tippen" placeholder="Übersetzung tippen"></form>`);
    const sky = x.$('#sky'), inp = x.$('#in'); inp.focus();
    const finish = () => over(x, 'Vorbei', `${score} Wörter aufgefangen.`, 'rain', score, rain);
    const hit = () => {
      const i = drops.findIndex(d => { const r = x.E.check(inp.value, d.w[l].split('/'), l, { strict: true }); return r.ok; });
      if (i < 0) return false; const d = drops.splice(i, 1)[0]; d.el.remove(); inp.value = ''; x.$('#s').textContent = ++score; x.E.record(x.st(), l, d.w.id, true, { type: 'type' }); return true;
    };
    inp.addEventListener('input', hit);
    x.setAct({ b: () => { x.S.touch(); x.S.push(); x.go('train'); }, submit: () => { if (!hit()) { inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 300); } } });
    const tick = t => {
      const dt = Math.min(60, t - (last || t)); last = t; spawn -= dt;
      if (spawn <= 0 && drops.length < 4) {
        const w = x.pickWord(pool.filter(w => !drops.some(d => d.w === w))), el = document.createElement('span'); el.className = 'drop'; el.innerHTML = x.de(w.de); sky.append(el);
        el.style.left = Math.random() * Math.max(0, sky.clientWidth - el.offsetWidth) + 'px'; drops.push({ w, el, y: -30 }); spawn = Math.max(1800, 4200 - score * 110);
      }
      for (const d of [...drops]) {
        d.y += dt * (0.02 + score * 0.0009) * sky.clientHeight / 320; d.el.style.transform = `translateY(${d.y}px)`;
        if (d.y > sky.clientHeight - 30) {
          drops.splice(drops.indexOf(d), 1); x.E.record(x.st(), l, d.w.id, false, { type: 'type', err: 'meaning' });
          d.el.classList.add('miss'); d.el.style.transform = `translateY(${sky.clientHeight - 34}px)`; d.el.textContent = x.E.show(d.w, l); setTimeout(() => d.el.remove(), 1600);
          x.$('#v').textContent = --lives; if (!lives) return finish();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick); x.onLeave(() => cancelAnimationFrame(raf));
  }
  function memo(x) {
    const l = x.L(), used = new Set(), ws = []; for (const w of x.shuffle(x.pool())) { if (used.has(w.de) || used.has(x.E.show(w, l))) continue; used.add(w.de).add(x.E.show(w, l)); ws.push(w); if (ws.length === 6) break; }
    const cards = x.shuffle(ws.flatMap(w => [{ w, t: x.de(w.de) }, { w, t: x.esc(x.E.show(w, l)), f: 1 }])); let open = [], left = ws.length, moves = 0;
    shell(x, '<b id="s">0</b> Züge', `<div class="memo">${cards.map((c, i) => `<button data-a="c" data-i="${i}" aria-label="Karte ${i + 1}"><span>${c.t}</span></button>`).join('')}</div>`);
    x.setAct({ b: () => { x.S.touch(); x.S.push(); x.go('train'); }, c: b => {
      const c = cards[+b.dataset.i]; if (open.length === 2 || b.classList.contains('up')) return;
      b.classList.add('up'); open.push([c, b]); if (c.f && x.canSay()) x.say(x.E.show(c.w, l));
      if (open.length < 2) return; x.$('#s').textContent = ++moves;
      const [[a, ea], [d, ed]] = open;
      if (a.w === d.w) { open = []; [ea, ed].forEach(e => e.classList.add('ok')); x.E.record(x.st(), l, a.w.id, true, { type: 'mcT' }); if (!--left) setTimeout(() => over(x, 'Alle Paare gefunden', `${moves} Züge für 6 Paare.`, null, 0, memo), 700); }
      else setTimeout(() => { [ea, ed].forEach(e => e.classList.remove('up')); open = []; }, 900);
    } });
  }
  return { blitz, rain, race, memo };
})();
