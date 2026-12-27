/* The activities. STEP[type](card, step, ctx) draws one activity and calls ctx.finish(stars) at the end. */
const clipId = k => QURAN.names[k.v + '|' + k.f];
/* rule name -> label, and the chapter where it is taught (colours only appear once you have learned them) */
const RULE = {
  laam_shamsiyah: ['Hiding laam', 2], qalaqah: ['Qalqalah: bounce', 4], ghunnah: ['Ghunnah: hum for 2', 6], ikhafa_shafawi: ['Meem hides + hum', 7], idgham_shafawi: ['Meem joins + hum', 7],
  idgham_ghunnah: ['Join + hum for 2', 8], idgham_wo_ghunnah: ['Join, no hum', 8], iqlab: ['Flip into meem + hum', 9], ikhafa: ['Hide + hum for 2', 9],
  madda_normal: ['Natural madd: 2', 11], madda_obligatory: ['Muttasil: 4 or 5', 12], madda_munfasil: ['Munfasil: 4 or 5', 12], madda_permissible: ['Stopping madd: 2, 4 or 6', 12], leen_stop: ['Leen at a stop: 2, 4 or 6', 12], madda_necessary: ['Laazim: 6', 12],
};
/* which letters of a clip should glow. h: "class letter letter2" (letter2 = the 2nd one) */
function glowSet(words, h) {
  const out = new Set(), all = words.flatMap((w, wi) => w.map((x, ci) => [wi, ci, x]));
  (h || '').split(' ').filter(Boolean).forEach(t => {
    if (/^[a-z_]+$/.test(t)) all.forEach(([wi, ci, x]) => { if (x[1] === t || (t === 'madda_obligatory' && x[1] === 'madda_munfasil')) out.add(wi + '.' + ci); });
    else { const n = +t.slice(1) || 0, m = all.filter(([, , x]) => x[2] === t[0] || (t[0] === 'ى' && x[2] === 'ا' && x[0][0] === 'ى')); (n ? m.slice(n - 1, n) : m).forEach(([wi, ci]) => out.add(wi + '.' + ci)); }
  });
  return out;
}
function words(ws, glow, o = {}) {
  return ws.map((w, wi) => `<span class="w" data-w="${wi}">${w.map((x, ci) => {
    const g = glow && glow.has(wi + '.' + ci), r = o.learn !== undefined && RULE[x[1]] && RULE[x[1]][1] <= o.learn ? 'r-' + x[1] : '';
    return `<span class="${g ? 'glow-l ' + (RULE[x[1]] && !o.plain ? 'r-' + x[1] : '') : r}" ${o.tap && x[2] ? `data-l="${wi}.${ci}"` : ''}>${x[0]}</span>`;
  }).join('')}</span>`).join(' ');
}
function clipBox(id, glow, o = {}) {
  const cl = QURAN.clips[id];
  return `<div class="clip"><button class="pl" data-clip="${id}" aria-label="Hear it">${icon('sound', 26)}</button><div><span class="q cl ${cl.w.length > 2 ? 'long' : ''}" lang="ar" dir="rtl">${words(cl.w, glow, o)}</span>
  ${o.stop ? '<span class="chip">Stopping here</span>' : ''}${o.bare ? '' : `<small>${mix(tidy(cl.e))} <span class="ref">${cl.v}</span></small>`}</div></div>`;
}
const tidy = s => s.replace(/\s*\[[^\]]*\]/g, '').replace(/[()]/g, '').replace(/\s+/g, ' ').trim();

/* ---------- quiz engine ---------- */
const STOPS = ['raa', 'qalqalah', 'madd2', 'madd3'];
function fromPools(pools, n) {
  const per = {}; const out = [];
  pools.forEach(p => {
    const by = {}; shuffle(QURAN.pools[p]).forEach(x => (by[x[1]] = by[x[1]] || []).push(x));
    const seen = new Set(State.seen[p] || []);
    Object.values(by).forEach(l => l.sort((a, b) => seen.has(a[0]) - seen.has(b[0])));
    const keys = shuffle(Object.keys(by)); per[p] = []; for (let i = 0; per[p].length < n && keys.some(k => by[k][i]); i++) keys.forEach(k => by[k][i] && per[p].push(by[k][i]));
  });
  for (let i = 0; out.length < n && i < 60; i++) pools.forEach(p => { if (out.length < n && per[p][i]) out.push(poolItem(p, per[p][i])); });
  pools.forEach(p => { State.seen[p] = [...out.filter(x => x.pool === p).map(x => x.id), ...(State.seen[p] || [])].slice(0, Math.floor(QURAN.pools[p].length * .6)); }); save();
  return shuffle(out);
}
function poolItem(p, x) {
  const P = POOLS[p], [id, ans, wi, ci, why, lx] = x, cl = QURAN.clips[id];
  const stop = STOPS.includes(p) && cl.end && wi === cl.w.length - 1;
  return { y: 'mcq', pool: p, id, q: P.q, o: Object.values(P.o), a: Object.keys(P.o).indexOf(ans), keep: 1, hint: P.hint, why: (P.why[why] || P.why[ans]).replace(/\{x\}/g, lx), clip: id, glow: new Set([wi + '.' + ci]), stop };
}
const ownItem = q => ({ ...q, clip: q.c ? clipId(q.c) : null });
function runQuiz(card, items, o) {
  let i = 0, right = 0, first = 0; const n = items.length, queue = items.map(q => ({ q, t: 1 }));
  const step = () => {
    if (i >= queue.length || (o.exam && i >= n)) { const p = first / n; return o.onEnd(p >= .9 ? 3 : p >= .65 ? 2 : 1, first, n); }
    const { q, t } = queue[i]; Snd.stop();
    card.innerHTML = `<div class="qz"><div class="pg" role="progressbar" aria-valuemin="0" aria-valuemax="${queue.length}" aria-valuenow="${i}"><i style="width:${100 * i / queue.length}%"></i></div>
      <p class="qn">${t > 1 ? 'Let us try this one again' : `Question ${i + 1} of ${o.exam ? n : queue.length}`}</p><div class="ask"></div>
      <div class="help"><button class="btn line sm" id="hint">${icon('help', 20)} Give me a hint</button><p id="ht" hidden></p></div><div class="fb" role="status" aria-live="polite"></div></div>`;
    $('#hint').onclick = () => { $('#ht').hidden = false; $('#ht').innerHTML = mix(q.hint); $('#hint').hidden = true; };
    let over = false;
    const answer = (ok, extra) => {
      if (over) return; over = true;
      if (ok && t === 1) first++; if (ok) { right++; Snd.stop(); Snd.yes(); } else { Snd.stop(); Snd.no(); if (!o.exam && t < 3) queue.push({ q, t: t + 1 }); }
      $('.help', card).hidden = true;
      $('.fb', card).innerHTML = `<div class="panel ${ok ? 'good' : 'oops'}"><b>${ok ? pick(['Yes!', 'MashaAllah!', 'Exactly right!', 'Great thinking!', 'Spot on!']) : 'Not quite. Here is why:'}</b><p>${extra ? extra + ' ' : ''}${mix(q.why)}</p>${ok || o.exam ? '' : '<p class="muted">We will come back to this one, so you can get it.</p>'}<button class="btn sun" id="nx">${i === queue.length - 1 && (ok || o.exam || t >= 3) ? 'Finish' : 'Next'}</button></div>`;
      $('#nx').onclick = () => { i++; step(); }; $('#nx').focus({ preventScroll: true }); $('.fb', card).scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
    };
    ASK[q.y]($('.ask', card), q, answer);
  };
  step();
}
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const ASK = {
  mcq(box, q, answer) {
    const opts = q.o.map((t, k) => ({ t, ok: k === (q.a || 0) })), list = q.keep ? opts : shuffle(opts);
    const glow = q.glow || (q.c ? glowSet(QURAN.clips[q.clip].w, q.c.h) : null);
    box.innerHTML = `<h2>${mix(q.q)}</h2>${q.big ? `<div class="bigq">${ar(q.big, 'xl2')}</div>` : ''}${q.clip ? clipBox(q.clip, glow, { stop: q.stop, plain: 1 }) : ''}<div class="opts ${q.ar || list.every(x => isAr(x.t) && x.t.length < 14) ? 'aro' : ''} n${list.length}">${list.map(x => `<button class="opt">${any(x.t, 'lg')}</button>`).join('')}</div>`;
    if (q.clip) setTimeout(() => { const b = $('.pl', box); if (b && b.isConnected) playClip(b); }, 350);
    $$('.opt', box).forEach((b, k) => b.onclick = () => { $$('.opt', box).forEach((x, j) => { x.disabled = true; if (list[j].ok) x.classList.add('right'); }); if (!list[k].ok) b.classList.add('wrong'); answer(list[k].ok); });
  },
  tap(box, q, answer) {
    box.innerHTML = `<h2>${mix(q.q)}</h2>${clipBox(q.clip, null, { tap: 1 })}<p class="muted">Tap the letter itself.</p>`;
    setTimeout(() => { const b = $('.pl', box); if (b && b.isConnected) playClip(b); }, 350);
    const cl = QURAN.clips[q.clip], okSet = glowSet(cl.w, q.let), ls = $$('[data-l]', box); let end = false;
    ls.forEach(l => { l.tabIndex = 0; l.setAttribute('role', 'button'); });
    const choose = l => {
      if (end) return; end = true; const ok = okSet.has(l.dataset.l); l.classList.add(ok ? 'hit' : 'miss'); ls.forEach(x => okSet.has(x.dataset.l) && x.classList.add('hit')); $('.q.cl', box).classList.add('answered'); answer(ok);
    };
    const q0 = $('.q.cl', box); q0.classList.add('tapme');
    q0.onclick = e => { let best, bd = 1e9; ls.forEach(l => { const r = l.getBoundingClientRect(), dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom), d = dx + dy * 2 + (r.width < 1 ? 9 : 0); if (d < bd) { bd = d; best = l; } }); if (best) choose(best); };
    q0.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.l) { e.preventDefault(); choose(e.target); } };
  },
  sort(box, q, answer) {
    const bins = Object.entries(q.bins), tiles = shuffle(bins.flatMap(([b, l]) => l.split(' ').map(x => ({ x, b })))); let k = 0, miss = 0;
    box.innerHTML = `<h2>${mix(q.q)}</h2><div class="sort"><div class="tile" aria-live="polite"></div><p class="muted">Which basket does it go in?</p><div class="bins n${bins.length}">${bins.map(([b]) => `<button data-b="${esc(b)}"><b>${mix(b)}</b><span></span></button>`).join('')}</div></div>`;
    const show = () => { $('.tile', box).innerHTML = k < tiles.length ? `<span class="pop now">${ar(tiles[k].x, 'xl2')}</span><small>${tiles.length - k} left</small>` : icon('check', 48); };
    show();
    $$('.bins button', box).forEach(b => b.onclick = () => {
      if (k >= tiles.length) return; const t = tiles[k];
      if (b.dataset.b === t.b) { $('span', b).insertAdjacentHTML('beforeend', ar(t.x, 'md')); Snd.tick(k); k++; show(); if (k === tiles.length) { $$('.bins button', box).forEach(x => x.disabled = true); setTimeout(() => answer(miss === 0, miss ? `You found them all, with ${miss} ${miss === 1 ? 'slip' : 'slips'}.` : ''), 250); } }
      else { miss++; Snd.no(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); const h = $('#ht'); h.hidden = false; h.innerHTML = mix(q.hint); $('#hint').hidden = true; }
    });
  },
};

const STEP = {
  /* ---------- the narrated, animated lecture ---------- */
  watch(card, s, ctx) {
    let i = 0, token = 0, playing = false, raf = 0; const opened = new Set(), again = got(ctx.ci, ctx.si) !== null || State.open;
    card.classList.add('movie');
    card.innerHTML = `<div class="screen"><div class="pic"></div><button class="bigplay" aria-label="Play the lesson">${icon('play', 56)}</button>${noori('mini')}</div>
      <div class="cap"><h2></h2><p class="say"></p><div class="ex"></div></div>
      <div class="ctl"><button class="rnd" id="pv" aria-label="Scene before">${icon('back')}</button><button class="rnd big" id="pp" aria-label="Play">${icon('play', 30)}</button><button class="rnd" id="nx" aria-label="Next scene">${icon('next')}</button>
      <div class="dots">${s.s.map((x, k) => `<button data-k="${k}" aria-label="Scene ${k + 1}: ${esc(x.title)}"><i></i></button>`).join('')}</div><button class="btn sun" id="fin" hidden>I watched it</button></div>`;
    const N = $('.noori', card), setPlay = on => { playing = on; $('#pp').innerHTML = icon(on ? 'pause' : 'play', 30); $('#pp').setAttribute('aria-label', on ? 'Pause' : 'Play'); $('.bigplay', card).hidden = on || paused; };
    let paused = false;
    const say = () => $$('.say span', card);
    const show = k => {
      i = k; const sc = s.s[k]; $('.pic', card).innerHTML = draw(sc.k); $('.cap h2', card).innerHTML = mix(sc.title);
      $('.say', card).innerHTML = (sc.say.match(/[^.!?]+[.!?”’]*\s*/g) || [sc.say]).map(x => `<span>${mix(x)}</span>`).join('');
      $('.ex', card).innerHTML = (sc.c || []).map(x => { const id = clipId(x); return clipBox(id, glowSet(QURAN.clips[id].w, x.h)); }).join('');
      $$('.dots button', card).forEach((d, j) => { d.className = j === k ? 'now' : ''; $('i', d).style.width = opened.has(j) ? '100%' : '0'; });
      if (again) $('#fin').hidden = false;
    };
    const track = (name, t) => {
      const dur = QURAN.voice[name] || s.s[i].say.length / 14, sp = say(), L = sp.map(x => x.textContent.length), tot = L.reduce((a, b) => a + b, 0), bar = $$('.dots i', card)[i];
      const tick = () => {
        if (t !== token) return; const p = Math.min(1, Snd.el.currentTime / (Snd.el.duration || dur)); let c = 0, on = sp.length - 1;
        for (let j = 0; j < L.length; j++) { c += L[j]; if (p * tot <= c) { on = j; break; } }
        sp.forEach((x, j) => x.className = j === on ? 'on' : j < on ? 'was' : ''); bar.style.width = p * 100 + '%'; raf = requestAnimationFrame(tick);
      }; tick();
    };
    const wait = (ms, t) => new Promise(r => { const end = Date.now() + ms; (function f() { if (t !== token) return r(); if (!paused && Date.now() >= end) return r(); setTimeout(f, 80); })(); });
    const run = async k => {
      const t = ++token; cancelAnimationFrame(raf); paused = false; show(k); setPlay(true); N.classList.add('talk');
      const name = `${ctx.ch.id}-${ctx.si}-${k}`; track(name, t);
      const r = await Snd.play('audio/n/' + name + '.mp3'); if (t !== token) return; cancelAnimationFrame(raf); N.classList.remove('talk');
      if (r === 'error' || r === 'blocked') { say().forEach(x => x.className = 'on'); await wait(Math.min(26000, s.s[k].say.length * 62), t); if (t !== token) return; }
      opened.add(k); if (opened.size === s.s.length) $('#fin').hidden = false; // the lesson counts once every scene has been heard
      say().forEach(x => x.className = 'was'); $$('.dots i', card)[k].style.width = '100%';
      for (const b of $$('.ex .pl', card)) { await wait(350, t); if (t !== token) return; b.closest('.clip').classList.add('live'); await playClip(b); if (t !== token) return; b.closest('.clip').classList.remove('live'); }
      await wait(900, t); if (t !== token) return;
      const missed = s.s.findIndex((_, j) => !opened.has(j)); if (k + 1 < s.s.length) run(k + 1); else if (missed >= 0 && !again) run(missed); else { setPlay(false); $('.bigplay', card).hidden = true; $('#fin').classList.add('pulse'); }
    };
    const halt = () => { token++; cancelAnimationFrame(raf); Snd.stop(); setPlay(false); N.classList.remove('talk'); };
    show(0); $('.bigplay', card).onclick = () => run(i);
    $('#pp').onclick = () => { if (playing) { paused = true; Snd.pause(); setPlay(false); N.classList.remove('talk'); } else if (paused) { paused = false; if (Snd.el.currentTime && !Snd.el.ended) Snd.resume(); setPlay(true); } else run(i); };
    const jump = k => { halt(); paused = false; run(k); };
    $('#pv').onclick = () => jump(Math.max(0, i - 1)); $('#nx').onclick = () => jump(Math.min(s.s.length - 1, i + 1));
    $$('.dots button', card).forEach(d => d.onclick = () => jump(+d.dataset.k)); $('#fin').onclick = () => { halt(); card.classList.remove('movie'); ctx.finish(0, 'Good watching!'); };
    $('.ex', card).addEventListener('click', e => { if (e.target.closest('.pl')) { token++; cancelAnimationFrame(raf); setPlay(false); $('.bigplay', card).hidden = true; N.classList.remove('talk'); paused = false; } }, true);
    ctx.onLeave(halt);
  },
  quiz(card, s, ctx) { runQuiz(card, s.i.map(ownItem), { onEnd: ctx.finish }); },
  detective(card, s, ctx) {
    const P = POOLMIX[s.pool] || [s.pool], many = P.length > 1;
    card.innerHTML = `<div class="start">${icon('lens', 64)}<h2>${mix(s.n)}</h2><p>${many ? 'Real words from the Qur’an, and every rule could come up.' : `Real words from the Qur’an. ${POOLS[s.pool].q}`}</p><p>Look at the glowing letter, listen, and decide. ${s.q} words this time, and new ones each time you play.</p><button class="btn sun" id="st">Start</button></div>`;
    $('#st').onclick = () => runQuiz(card, fromPools(P, s.q), { onEnd: ctx.finish });
  },
  boss(card, s, ctx) {
    const n = s.q || 10, pass = s.pass || 7, own = ctx.ch.steps.filter(x => x.t === 'quiz').flatMap(x => x.i), pools = ctx.ch.steps.filter(x => x.t === 'detective').flatMap(x => POOLMIX[x.pool] || [x.pool]);
    const make = () => {
      const np = pools.length ? (ctx.ci === 14 ? 14 : 4) : 0, a = np ? fromPools(pools, np) : [], old = [];
      if (ctx.ci) { const prev = COURSE.slice(0, ctx.ci).flatMap(ch => ch.steps.filter(x => x.t === 'quiz').flatMap(x => x.i)); old.push(...shuffle(prev).slice(0, ctx.ci === 14 ? 6 : 2)); }
      const mine = shuffle(own).slice(0, n - a.length - old.length);
      return shuffle([...a, ...[...mine, ...old].map(ownItem)]);
    };
    const intro = () => {
      card.innerHTML = `<div class="start">${lantern(GLASS[ctx.ci], false, 'mid')}<h2>${mix(stepName(s))}</h2><p>${n} questions${ctx.ci ? ', with a few from earlier lanterns' : ''}. Get ${pass} right to light the lantern.</p><p class="muted">Hints are allowed. You can try as many times as you like, and the questions change each time.</p><button class="btn sun" id="st">I am ready</button></div>`;
      $('#st').onclick = () => runQuiz(card, make(), { exam: 1, onEnd: (st, r, m) => {
        if (r >= pass) return ctx.finish(r >= n * .95 ? 3 : r >= n * .85 ? 2 : 1);
        card.innerHTML = `<div class="finish">${lantern(GLASS[ctx.ci], false, 'mid')}<h2>${r} of ${m}. Almost there!</h2><p>You need ${pass}. The flame just needs a little more practice. Look at one part again, or have another go.</p><div class="row center"><button class="btn sun" id="re">Try again</button><button class="btn line" data-go="c${ctx.ci + 1}">Practise the parts</button></div></div>`; $('#re').onclick = intro;
      } });
    }; intro();
  },
  /* ---------- letter machine ---------- */
  machine(card, s, ctx) {
    const m = QURAN.machines[s.m], L = 'ءبتثجحخدذرزسشصضطظعغفقكلمنهوي'.split(''), SUN = 'تثدذرزسشصضطظلن', need = { al: 6, meem: 6, noon: 8 }[s.m], tried = new Set(), kinds = new Set();
    const first = { al: 'ٱلـ', meem: 'مْ', noon: 'نْ' }[s.m];
    const rule = l => s.m === 'al' ? (SUN.includes(l) ? ['sun', 'Sun letter: the laam hides', `${l} gets a shaddah.`] : ['moon', 'Moon letter: the laam is clear', 'Say “al” with a clear laam.'])
      : s.m === 'meem' ? (l === 'ب' ? ['hide', 'Ikhfaa shafawi: hide it', 'Lips touch softly, and hum.'] : l === 'م' ? ['join', 'Idghaam shafawi: join', 'One strong meem, hum for 2 counts.'] : ['clear', 'Izhaar shafawi: clear', 'وف'.includes(l) ? 'Careful! This is a trap letter. Keep the meem extra clear.' : 'Say the meem clearly, with no extra hum.'])
        : 'ءهعحغخ'.includes(l) ? ['clear', 'Izhaar: clear', 'A throat letter, far away. Say the noon clearly.'] : 'ينمو'.includes(l) ? ['join', 'Idghaam: join with a hum', 'Hum for 2 counts.'] : 'لر'.includes(l) ? ['nohum', 'Idghaam: join, no hum', 'The noon is swallowed completely.'] : l === 'ب' ? ['flip', 'Iqlaab: flip into meem', 'Soft lips, and hum for 2 counts.'] : ['hide', 'Ikhfaa: hide it', 'صضطظق'.includes(l) ? 'Hum for 2 counts. This hum is heavy.' : 'Hum for 2 counts. This hum is light.'];
    const total = { al: 2, meem: 3, noon: 5 }[s.m];
    card.innerHTML = `<div class="mach"><p>Put a letter in the machine, and see what happens to the ${s.m === 'al' ? 'laam' : s.m}. Try at least ${need} letters, and find ${total === 2 ? 'both' : 'all ' + total} results.</p><div class="out"><div class="slot">${ar(first, 'xl2')}<span class="plus">+</span><span class="q xl2 in" lang="ar">؟</span></div><div class="res" aria-live="polite"></div></div>
      <div class="keys" dir="rtl">${L.map(l => `<button lang="ar" class="q">${l}</button>`).join('')}</div><p class="muted cntr"></p><button class="btn sun" id="fin" hidden>I found them all</button></div>`;
    const upd = () => { $('.cntr', card).textContent = `${tried.size} ${tried.size === 1 ? 'letter' : 'letters'} tried · ${kinds.size} of ${total} results found`; if (tried.size >= need && kinds.size === total) $('#fin').hidden = false; }; upd();
    $$('.keys button', card).forEach(b => b.onclick = () => {
      const l = b.textContent, [k, name, tip] = rule(l), x = m[l]; tried.add(l); kinds.add(k); b.classList.add('k-' + k); $$('.keys .now', card).forEach(z => z.classList.remove('now')); b.classList.add('now');
      $('.in', card).textContent = l; const o = $('.out', card); o.className = 'out'; void o.offsetWidth; o.className = 'out go k-' + k;
      $('.res', card).innerHTML = `<b>${name}</b><p>${mix(tip)}</p>${x ? clipBox(x[0], new Set([x[1] + '.' + x[2]]), { plain: 1 }) : ''}`; upd(); const p = $('.res .pl', card); if (p) setTimeout(() => p.isConnected && playClip(p), 500);
    });
    $('#fin').onclick = () => ctx.finish(3);
  },
  /* ---------- mouth map ---------- */
  mouth(card, s, ctx) {
    const seen = new Set();
    card.innerHTML = `<div class="mm"><p>Tap every part of the picture, or its name. Then tap a letter to hear it in a Qur’an word.</p><div class="two"><div>${mouthMap([], true)}</div><div class="info" aria-live="polite"><p class="muted">Tap a part of the mouth to begin.</p></div></div><div class="chips">${REGIONS.map(r => `<button data-r="${r.id}">${r.n}</button>`).join('')}</div><button class="btn sun" id="fin" hidden>I found every place</button></div>`;
    const open = id => {
      const r = REGIONS.find(x => x.id === id); seen.add(id); Snd.tick(seen.size); $$('[data-r]', card).forEach(x => { x.classList.toggle('on', x.dataset.r === id); if (seen.has(x.dataset.r)) x.classList.add('seen'); });
      $('.info', card).innerHTML = `<h3>${r.n}</h3><p>${mix(r.d)}</p><div class="lt">${r.l ? r.l.split(' ').map(l => `<button lang="ar" class="q" data-l="${l}">${l}</button>`).join('') : ''}</div><div class="wd"></div>`;
      $$('.lt button', card).forEach(b => b.onclick = () => { const k = LETTERS[b.dataset.l], cid = clipId(k); $$('.lt .now', card).forEach(z => z.classList.remove('now')); b.classList.add('now'); $('.wd', card).innerHTML = clipBox(cid, glowSet(QURAN.clips[cid].w, k.h), { plain: 1 }); playClip($('.wd .pl', card)); });
      if (seen.size === REGIONS.length) $('#fin').hidden = false;
    };
    $$('[data-r]', card).forEach(x => { x.addEventListener('click', () => open(x.dataset.r)); x.addEventListener('keydown', e => { if (x.tagName !== 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(x.dataset.r); } }); });
    $('#fin').onclick = () => ctx.finish(3);
  },
  /* ---------- hold and count ---------- */
  stretch(card, s, ctx) {
    let k = 0, stars = 0; const BEAT = 550;
    const one = () => {
      if (k === s.i.length) return ctx.finish(Math.max(1, Math.round(stars / k)));
      const [c0, n, label] = s.i[k], id = clipId(c0); let t0 = 0, raf = 0, tries = 0;
      card.innerHTML = `<div class="hold"><p class="qn">${k + 1} of ${s.i.length}</p><h2>${mix(label)}: ${n} counts</h2>${clipBox(id, glowSet(QURAN.clips[id].w, c0.h))}<p>Listen first. Then press and hold the button while you say it. Let go after ${n} counts.</p>
        <div class="beads2">${Array.from({ length: n + 1 }, (_, j) => `<i class="${j === n ? 'over' : ''}">${j < n ? j + 1 : ''}</i>`).join('')}</div><button class="holdb" id="hb">Hold me</button><div class="fb" role="status"></div></div>`;
      const b = $('#hb'), B = $$('.beads2 i', card), cnt = () => (performance.now() - t0) / BEAT; let last = 0;
      const down = e => { e.preventDefault(); if (t0) return; Snd.stop(); t0 = performance.now(); last = 0; $('.fb', card).innerHTML = ''; b.classList.add('on'); const f = () => { const c = cnt(); B.forEach((x, j) => x.classList.toggle('lit', c >= j + (j === n ? .75 : .15))); if (Math.floor(c) > last && c < n + 1) { last = Math.floor(c); Snd.tick(last); } raf = requestAnimationFrame(f); }; f(); };
      const up = () => {
        if (!t0) return; const c = cnt(); t0 = 0; cancelAnimationFrame(raf); b.classList.remove('on'); tries++;
        const ok = Math.abs(c - n) <= .75, give = tries >= 4;
        $('.fb', card).innerHTML = `<div class="panel ${ok ? 'good' : 'oops'}"><b>${ok ? 'Perfect stretch!' : c < n ? 'A bit too short.' : 'A bit too long.'}</b><p>You held it for about ${Math.max(0, c).toFixed(1).replace('.0', '')} counts. ${ok ? '' : `Aim for ${n}. Watch the beads light up.`}</p>${ok || give ? '<button class="btn sun" id="nx">Next</button>' : ''}</div>`;
        if (ok) { Snd.yes(); b.disabled = true; } if (ok || give) $('#nx').onclick = () => { stars += ok ? (tries === 1 ? 3 : tries < 4 ? 2 : 1) : 1; k++; one(); };
      };
      b.onpointerdown = e => { try { b.setPointerCapture(e.pointerId); } catch (x) { } down(e); }; b.onpointerup = b.onpointercancel = up; b.oncontextmenu = e => e.preventDefault();
      b.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) down(e); else if (e.key === ' ') e.preventDefault(); }; b.onkeyup = e => { if (e.key === ' ' || e.key === 'Enter') up(); };
      ctx.onLeave(() => cancelAnimationFrame(raf)); setTimeout(() => { const p = $('.pl', card); if (p && k < s.i.length) playClip(p); }, 350);
    }; one();
  },
  /* ---------- match the words ---------- */
  match(card, s, ctx) {
    const all = shuffle(s.w), rounds = []; const size = all.length > 6 ? Math.ceil(all.length / 2) : all.length; for (let i = 0; i < all.length; i += size) rounds.push(all.slice(i, i + size));
    let r = 0, miss = 0;
    const play = () => {
      const w = rounds[r], L = shuffle(w), R = shuffle(w); let a = null, b = null, left = w.length;
      card.innerHTML = `<div class="match"><p class="qn">Round ${r + 1} of ${rounds.length}</p><h2>Tap a word, then its meaning</h2><div class="cols"><div>${R.map(x => `<button data-m="${all.indexOf(x)}" class="en">${mix(x[1])}</button>`).join('')}</div><div>${L.map(x => `<button data-a="${all.indexOf(x)}" class="q md" lang="ar" dir="rtl">${esc(x[0])}</button>`).join('')}</div></div><div class="fb" role="status"></div></div>`;
      const test = () => {
        if (!a || !b) return; const ok = a.dataset.a === b.dataset.m, x = a, y = b; a = b = null; x.classList.remove('sel'); y.classList.remove('sel');
        if (ok) { x.disabled = y.disabled = true; x.classList.add('ok'); y.classList.add('ok'); Snd.tick(w.length - left); left--; if (!left) { r++; if (r < rounds.length) setTimeout(play, 700); else setTimeout(() => ctx.finish(miss === 0 ? 3 : miss <= 3 ? 2 : 1), 700); } }
        else { miss++; Snd.no(); [x, y].forEach(z => { z.classList.add('bad'); setTimeout(() => z.classList.remove('bad'), 600); }); $('.fb', card).innerHTML = `<p class="muted">Not a pair yet. Try another meaning for <bdi class="ar" lang="ar">${esc(all[x.dataset.a][0])}</bdi>.</p>`; }
      };
      $$('[data-a]', card).forEach(z => z.onclick = () => { if (a) a.classList.remove('sel'); a = z; z.classList.add('sel'); test(); });
      $$('[data-m]', card).forEach(z => z.onclick = () => { if (b) b.classList.remove('sel'); b = z; z.classList.add('sel'); test(); });
    }; play();
  },
  /* ---------- read along with the reciter ---------- */
  surah(card, s, ctx) {
    const keys = []; for (let a = s.a[0]; a <= s.a[1]; a++) keys.push(s.s + ':' + a);
    const heard = new Set(), learn = got(ctx.ci, ctx.si) !== null ? Math.max(ctx.ci, COURSE.reduce((m, _, i) => chDone(i) ? i : m, 0)) : ctx.ci; let token = 0, raf = 0, rec = null, url = null;
    const present = new Set(keys.flatMap(k => QURAN.ayahs[k].w.flatMap(w => w.map(x => x[1])))), leg = Object.entries(RULE).filter(([k, v]) => v[1] <= learn && present.has(k));
    card.innerHTML = `<div class="sur"><h2>${mix(s.n)}</h2><p>First say <i>a’oodhu billaah</i> and <i>bismillah</i>. Listen to each ayah and read along. Then tap any word to see what it means.</p>
      <div class="row"><button class="btn sun" id="all">${icon('play')} Play all</button><button class="btn line" id="rp" aria-pressed="false">${icon('again')} My turn after each ayah</button></div>
      ${leg.length ? `<div class="legend" aria-label="Colours you have learned">${leg.map(([k, v]) => `<span class="r-${k}"><i></i>${v[0]}</span>`).join('')}</div>` : ''}
      <ol class="ay">${keys.map(k => `<li data-k="${k}"><button class="rnd pa" aria-label="Play ayah ${k.split(':')[1]}">${icon('play')}</button><p class="q ayt" lang="ar" dir="rtl">${words(QURAN.ayahs[k].w, null, { learn })} <span class="num">${Number(k.split(':')[1]).toLocaleString('ar-EG')}</span></p></li>`).join('')}</ol>
      <div class="mean" aria-live="polite"></div>${canRecord() ? `<div class="recd"><b>Hear yourself</b><p class="muted">Record, then compare with the Sheikh. The recording stays on this device and is gone when you leave.</p><div class="row"><button class="btn line" id="rc">${icon('mic')} Record</button><button class="btn line" id="me" hidden>${icon('play')} My voice</button></div></div>` : ''}
      <p class="muted" id="left"></p><button class="btn sun" id="fin" hidden>I listened and recited</button></div>`;
    const li = k => $(`[data-k="${k}"]`, card), upd = () => { const n = keys.length - heard.size; $('#left').textContent = n ? `${n} ${n === 1 ? 'ayah' : 'ayahs'} left to hear` : ''; if (!n) $('#fin').hidden = false; }; upd();
    const clear = () => { token++; cancelAnimationFrame(raf); $$('.ay .on, .ay .say-now', card).forEach(x => x.classList.remove('on', 'say-now')); $('#all').innerHTML = icon('play') + ' Play all'; };
    const one = async k => {
      clear(); const t = token, L = li(k), W = $$('.w', L), seg = QURAN.ayahs[k].s; L.classList.add('on'); L.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' });
      const tick = () => { if (t !== token) return; const ms = Snd.el.currentTime * 1000; W.forEach((w, i) => w.classList.toggle('say-now', ms >= seg[i][0] - 30 && ms < seg[i][1])); raf = requestAnimationFrame(tick); };
      const p = Snd.ayah(k); tick(); const r = await p; if (t !== token) return false; cancelAnimationFrame(raf); W.forEach(w => w.classList.remove('say-now'));
      if (r === 'end' || r === 'error') { heard.add(k); L.classList.add('heard'); upd(); } L.classList.remove('on'); return r === 'end' || r === 'error';
    };
    let turn = false; $('#rp').onclick = e => { turn = !turn; e.currentTarget.classList.toggle('on', turn); e.currentTarget.setAttribute('aria-pressed', turn); };
    $('#all').onclick = async () => {
      if ($('#all').dataset.on) { delete $('#all').dataset.on; Snd.stop(); clear(); return; }
      for (const k of keys.some(x => !heard.has(x)) ? keys.filter(x => !heard.has(x)) : keys) {
        const p = one(k); $('#all').dataset.on = 1; $('#all').innerHTML = icon('stop') + ' Stop'; if (!(await p)) { return; } const t = token;
        if (turn) { li(k).classList.add('yours'); const seg = QURAN.ayahs[k].s; await new Promise(r => setTimeout(r, Math.max(1800, seg[seg.length - 1][1] * 1.05))); li(k).classList.remove('yours'); if (t !== token || !card.isConnected || !$('#all')) return; }
      } if ($('#all')) { delete $('#all').dataset.on; clear(); }
    };
    $$('.pa', card).forEach(b => b.onclick = () => { delete $('#all').dataset.on; one(b.closest('li').dataset.k); });
    $('.ay', card).addEventListener('click', e => {
      const w = e.target.closest('.w'); if (!w) return; const k = w.closest('li').dataset.k, i = +w.dataset.w, A = QURAN.ayahs[k]; $$('.w.pick', card).forEach(x => x.classList.remove('pick')); w.classList.add('pick');
      const rs = [...new Set(A.w[i].map(x => x[1]))].filter(x => RULE[x] && RULE[x][1] <= learn);
      $('.mean', card).innerHTML = `<div class="box2"><button class="rnd" aria-label="Close">${icon('cross', 18)}</button><span class="q lg" lang="ar" dir="rtl">${words([A.w[i]], null, { learn })}</span><div><b>${mix(tidy(A.e[i]))}</b><small>${esc(A.r[i])}</small>${rs.map(r => `<span class="tag r-${r}"><i></i>${RULE[r][0]}</span>`).join('')}</div></div>`; $('.mean .rnd', card).onclick = () => { $('.mean', card).innerHTML = ''; w.classList.remove('pick'); };
    });
    if ($('#rc')) {
      const bar = $('#rc'); bar.onclick = async () => {
        if (rec) { rec.stop(); return; } Snd.stop(); clear(); delete $('#all').dataset.on;
        try {
          const st = await navigator.mediaDevices.getUserMedia({ audio: true }), parts = []; rec = new MediaRecorder(st); rec.ondataavailable = e => parts.push(e.data);
          rec.onstop = () => { st.getTracks().forEach(t => t.stop()); rec = null; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(parts, { type: parts[0] ? parts[0].type : 'audio/webm' })); if ($('#rc')) { bar.innerHTML = icon('mic') + ' Record again'; bar.classList.remove('on'); $('#me').hidden = false; } };
          rec.start(); bar.innerHTML = icon('stop') + ' Stop recording'; bar.classList.add('on');
        } catch (e) { toast('The microphone is not available. That is fine: just recite out loud.'); }
      }; $('#me').onclick = () => { clear(); Snd.play(url, 1); };
    }
    $('#fin').onclick = () => ctx.finish(0); ctx.onLeave(() => { token++; cancelAnimationFrame(raf); if (rec) rec.stop(); if (url) URL.revokeObjectURL(url); });
  },
};
