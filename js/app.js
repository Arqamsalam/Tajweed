/* State, map, chapter rooms, settings. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const COLORS = ['#0d7a70', '#b4452f', '#946400', '#3c7a2c', '#1c6cae', '#a64a1c', '#7c6a00', '#b03a63', '#0a7187', '#7f3f86', '#5d6d18', '#b0342f', '#3f57ab', '#137a50', '#c04410'];
const GLASS = ['#2bb5a5', '#ec6b4e', '#efb02e', '#74c04f', '#4aa3ea', '#f08a4b', '#dcc22c', '#ee6f9b', '#35b4cf', '#c07fd0', '#a9bf3a', '#ee5f55', '#7d93ec', '#37bd84', '#ff9a3d'];

/* ---------- saved progress ---------- */
const KEY = 'noori.v1';
const State = Object.assign({ done: {}, open: false, mute: false, rate: 1, name: '', seen: {} }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(State)); } catch (e) { /* private window: progress lasts until the page closes */ } };
const got = (ci, si) => { const d = State.done[COURSE[ci].id]; return d && d[si] !== undefined ? d[si] : null; };
const chDone = ci => got(ci, COURSE[ci].steps.length - 1) !== null;
const chOpen = ci => State.open || ci === 0 || chDone(ci - 1);
const stOpen = (ci, si) => chOpen(ci) && (State.open || si === 0 || got(ci, si - 1) !== null);
const nextStep = ci => { const i = COURSE[ci].steps.findIndex((_, si) => got(ci, si) === null); return i < 0 ? null : i; };
const starred = t => ['quiz', 'detective', 'boss', 'match', 'stretch'].includes(t);
const starsOf = ci => COURSE[ci].steps.reduce((n, s, si) => n + (starred(s.t) ? got(ci, si) || 0 : 0), 0);
const maxStars = ci => COURSE[ci].steps.filter(s => starred(s.t)).length * 3;

const KIND = {
  watch: ['film', 'Watch and listen'], quiz: ['quiz', 'Quiz'], detective: ['lens', 'Practise with Qur’an words'], machine: ['cog', 'Letter machine'],
  mouth: ['mouth', 'Explore'], stretch: ['hand', 'Hold and count'], surah: ['book', 'Listen and recite'], match: ['pairs', 'Word game'], boss: ['lamp', 'Lantern challenge'],
};
const stepName = s => s.n || 'Light the lantern';

/* ---------- moving around ---------- */
const app = $('#app');
let leave = null;
const go = h => { if (location.hash === '#' + h) route(); else try { location.hash = h; } catch (e) { route(h); } };
function route(h) {
  h = typeof h === 'string' ? h : location.hash.slice(1);
  Snd.stop(); if (leave) { leave(); leave = null; }
  $$('.sheet').forEach(x => x.remove());
  const m = /^c(\d+)(?:-(\d+))?$/.exec(h);
  if (m && COURSE[m[1] - 1]) {
    const ci = m[1] - 1;
    if (!chOpen(ci)) map(); else if (m[2] === undefined || !COURSE[ci].steps[m[2]] || !stOpen(ci, +m[2])) room(ci); else lesson(ci, +m[2]);
  } else if (h === 'practice') practice(); else if (h === 'certificate' && (chDone(COURSE.length - 1) || State.open)) certificate(); else map();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => route());
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); go(b.dataset.go); return; }
  const c = e.target.closest('[data-clip]'); if (c) { playClip(c); return; }
  if (e.target.closest('[data-settings]')) settings();
});
async function playClip(b) { $$('.playing').forEach(x => x.classList.remove('playing')); b.classList.add('playing'); await Snd.clip(b.dataset.clip); b.classList.remove('playing'); }

const starRow = n => `<span class="stars" aria-label="${n} of 3 stars">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}">${icon('star', 18)}</i>`).join('')}</span>`;

/* ---------- the path ---------- */
function map() {
  document.body.className = 'on-map'; document.body.style.removeProperty('--c');
  const lit = COURSE.filter((_, i) => chDone(i)).length, total = COURSE.reduce((n, _, i) => n + starsOf(i), 0);
  let cur = COURSE.findIndex((_, i) => !chDone(i)); if (cur < 0) cur = COURSE.length - 1;
  const ns = nextStep(cur), fresh = !Object.keys(State.done).length;
  app.innerHTML = `<div class="sky-bg" aria-hidden="true">${Array.from({ length: 46 }, (_, i) => `<i style="left:${(i * 37.7) % 100}%;top:${(i * i * 3.1) % 62}%;--s:${1 + i % 3}px;--d:${(i % 7) * .6}s"></i>`).join('')}<div class="sunrise"></div></div>
  <header class="top"><span class="brand">Noori’s tajweed path</span><span class="grow"></span>
    <span class="count" title="Stars you have won">${icon('star', 20)} ${total}</span><button class="rnd" data-settings aria-label="Settings">${icon('gear')}</button></header>
  <section class="hero">${noori('big')}<div><h1>${fresh ? 'Light the lanterns. Wake up the sun.' : lit === COURSE.length ? 'The sun is up. You did it!' : `${lit} ${lit === 1 ? 'lantern' : 'lanterns'} lit. Keep going!`}</h1>
    <p>${fresh ? 'Learn to read the Qur’an beautifully, one lantern at a time. Watch, listen, play, and finish each lantern to open the next one.' : lit === COURSE.length ? 'Every lantern on the path is shining. Visit any one again whenever you like.' : `Next: ${esc(COURSE[cur].title)}.`}</p>
    <div class="row"><button class="btn sun" data-go="c${cur + 1}${ns === null ? '' : '-' + ns}">${fresh ? 'Start the path' : lit === COURSE.length ? 'Visit the last lantern' : 'Carry on'}</button>
    ${lit ? `<button class="btn ghost" data-go="practice">Practice room</button>` : ''}${chDone(COURSE.length - 1) ? `<button class="btn ghost" data-go="certificate">My certificate</button>` : ''}</div></div></section>
  <ol class="path">${COURSE.map((ch, i) => {
    const open = chOpen(i), done = chDone(i), n = ch.steps.filter((_, si) => got(i, si) !== null).length;
    return `<li class="${done ? 'done' : open ? 'open' : 'locked'} ${i === cur ? 'cur' : ''}"><button ${open ? `data-go="c${i + 1}"` : `data-locked="${i}"`}>
      <span class="hang">${lantern(GLASS[i], done)}${open ? '' : `<span class="lk">${icon('lock', 20)}</span>`}</span>
      <span class="plate"><small>Lantern ${i + 1}</small><b>${esc(ch.title)}</b><span class="q sm" lang="ar" dir="rtl">${esc(ch.ar)}</span><span class="sub">${mix(ch.sub)}</span>
      <span class="st">${done ? `${icon('star', 16)} ${starsOf(i)} of ${maxStars(i)}` : open ? (n ? `${n} of ${ch.steps.length} parts done` : `${ch.steps.length} parts`) : `Finish lantern ${i} to open`}</span></span></button></li>`;
  }).join('')}</ol>
  <footer class="foot"><p>Recitation by Sheikh Mahmoud Khalil al-Husary.</p><button class="link" data-settings>Settings, sources and grown-ups</button></footer>`;
  $$('[data-locked]').forEach(b => b.onclick = () => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); Snd.no(); toast(`Finish lantern ${+b.dataset.locked} first: ${COURSE[b.dataset.locked - 1].title}.`); });
}
let toastT;
function toast(t) { let x = $('#toast'); if (!x) { x = el('<div id="toast" role="status"></div>'); document.body.append(x); } x.textContent = t; x.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => x.classList.remove('on'), 3200); }

/* ---------- a chapter ---------- */
const tint = ci => { document.body.className = 'on-room'; document.body.style.setProperty('--c', COLORS[ci]); document.body.style.setProperty('--g', GLASS[ci]); };
function room(ci) {
  tint(ci); const ch = COURSE[ci], ns = nextStep(ci);
  app.innerHTML = `<header class="top"><button class="rnd" data-go="map" aria-label="Back to the path">${icon('back')}</button><span class="brand">Lantern ${ci + 1}</span><span class="grow"></span><button class="rnd" data-settings aria-label="Settings">${icon('gear')}</button></header>
  <main class="chapter"><section class="intro">${lantern(GLASS[ci], chDone(ci), 'hero-l')}<div><h1>${esc(ch.title)}</h1><p class="q md" lang="ar" dir="rtl">${esc(ch.ar)}</p><p>${mix(ch.sub)}</p>
    <blockquote>“${mix(ch.quote[0])}”<cite>${mix(ch.quote[1])}</cite></blockquote>
    <button class="btn sun" data-go="c${ci + 1}-${ns === null ? 0 : ns}">${ns === null ? 'Go through it again' : ns ? 'Carry on: ' + esc(stepName(ch.steps[ns])) : 'Start'}</button></div></section>
  <section class="card list"><h2>What is inside</h2><ol>${ch.steps.map((s, si) => {
    const open = stOpen(ci, si), g = got(ci, si);
    return `<li class="${g !== null ? 'done' : open ? 'open' : 'locked'}"><button ${open ? `data-go="c${ci + 1}-${si}"` : 'disabled'}><span class="ki">${icon(KIND[s.t][0])}</span><span class="nm"><b>${mix(stepName(s))}</b><small>${KIND[s.t][1]}</small></span>
      <span class="end">${g !== null ? (starred(s.t) ? starRow(g) : icon('check')) : open ? icon('next') : icon('lock', 20)}</span></button></li>`;
  }).join('')}</ol></section>
  ${ch.bag && ch.bag.length ? `<section class="card bag"><h2>${icon('bag')} Explorer’s backpack</h2><p class="muted">Extra treasures from your books: Arabic grammar, word-building and stories. Open them any time. They are not in the quiz.</p>${ch.bag.map(b => `<details><summary>${mix(b.t)}</summary>${b.p ? `<p>${mix(b.p)}</p>` : ''}${b.x ? `<dl>${b.x.map(x => `<div><dt class="${isAr(x[0]) ? 'q sm' : ''}" ${isAr(x[0]) ? 'lang="ar" dir="rtl"' : ''}>${esc(x[0])}</dt><dd>${mix(x[1])}</dd></div>`).join('')}</dl>` : ''}${b.d ? `<div class="talk">${b.d.map(x => `<div><b class="ar" lang="ar">${esc(x[0])}</b><p class="ar" lang="ar" dir="rtl">${esc(x[1])}</p><small>${mix(x[2])}</small></div>`).join('')}</div>` : ''}</details>`).join('')}</section>` : ''}
  <p class="src">Taken from: ${esc(ch.src)}</p></main>`;
}

/* ---------- one part of a chapter ---------- */
function lesson(ci, si) {
  tint(ci); const ch = COURSE[ci], s = ch.steps[si];
  app.innerHTML = `<header class="top"><button class="rnd" data-go="c${ci + 1}" aria-label="Back to lantern ${ci + 1}">${icon('back')}</button>
    <span class="brand">${mix(stepName(s))}</span><span class="grow"></span>
    <nav class="beads" aria-label="Parts of this lantern">${ch.steps.map((x, i) => { const o = stOpen(ci, i); return `<button class="${i === si ? 'now' : ''} ${got(ci, i) !== null ? 'done' : ''}" ${o ? `data-go="c${ci + 1}-${i}"` : 'disabled'} aria-label="${esc(stepName(x))}${o ? '' : ' (locked)'}"></button>`; }).join('')}</nav>
    <button class="rnd" data-settings aria-label="Settings">${icon('gear')}</button></header><main class="stage"><section class="card" id="card"></section></main>`;
  const card = $('#card');
  const finish = (stars, msg) => {
    const d = State.done[ch.id] = State.done[ch.id] || {}; const first = d[si] === undefined; d[si] = Math.max(d[si] || 0, stars || 0); save();
    if (s.t === 'boss') return lanternLit(ci, stars, first);
    const nx = ch.steps[si + 1]; Snd.stop(); if (leave) { leave(); leave = null; }
    card.innerHTML = `<div class="finish">${noori('cheer')}<h2>${msg || pick(['MashaAllah!', 'Beautiful work!', 'You did it!', 'Well done, explorer!'])}</h2>${starred(s.t) ? `<div class="bigstars">${starRow(stars)}</div>` : ''}
      <p>${nx ? (first ? `You unlocked the next part: <b>${mix(stepName(nx))}</b>.` : `Next: <b>${mix(stepName(nx))}</b>.`) : ''}</p>
      <div class="row center"><button class="btn sun" data-go="c${ci + 1}-${si + 1}">Next part</button><button class="btn line" id="again">${s.t === 'detective' ? 'Again, with new words' : 'Do it again'}</button></div></div>`;
    $('#again').onclick = () => lesson(ci, si);
    const bead = $$('.beads button')[si + 1]; if (bead) { bead.disabled = false; bead.dataset.go = `c${ci + 1}-${si + 1}`; } $$('.beads button')[si].classList.add('done');
    $('.finish .btn').focus({ preventScroll: true }); window.scrollTo(0, 0); Snd.yes();
  };
  STEP[s.t](card, s, { ci, si, ch, finish, onLeave: f => { leave = f; } });
}
const pick = a => a[Math.floor(Math.random() * a.length)];
function lanternLit(ci, stars, first) {
  const last = ci === COURSE.length - 1, card = $('#card'); Snd.win();
  card.innerHTML = `<div class="finish lit-now"><div class="spark" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--a:${i * 20}deg;--k:${i % 3}"></i>`).join('')}</div>${lantern(GLASS[ci], true, 'huge')}
    <h2>${last ? 'The sun is rising!' : `Lantern ${ci + 1} is lit!`}</h2><div class="bigstars">${starRow(stars)}</div>
    <p>${last ? 'You finished the whole path. MashaAllah! Your certificate is ready.' : `The path ahead is a little brighter. You opened <b>${esc(COURSE[ci + 1].title)}</b>.`}</p>
    <div class="row center">${last ? '<button class="btn sun" data-go="certificate">Get my certificate</button>' : `<button class="btn sun" data-go="c${ci + 2}">Next lantern</button>`}<button class="btn line" data-go="map">See the path</button></div></div>`;
  $('.finish .btn').focus({ preventScroll: true }); window.scrollTo(0, 0);
}

/* ---------- practice room ---------- */
const poolHome = p => COURSE.findIndex(ch => ch.steps.some(s => s.pool === p));
function practice() {
  tint(4);
  const ps = Object.keys(POOLS).filter(p => { const ci = poolHome(p); return State.open || got(ci, COURSE[ci].steps.findIndex(s => s.pool === p)) !== null; });
  const surahs = []; COURSE.forEach((ch, ci) => ch.steps.forEach((s, si) => { if (s.t === 'surah' && (State.open || got(ci, si) !== null) && ci < 14) surahs.push([ci, si, s]); }));
  app.innerHTML = `<header class="top"><button class="rnd" data-go="map" aria-label="Back to the path">${icon('back')}</button><span class="brand">Practice room</span><span class="grow"></span><button class="rnd" data-settings aria-label="Settings">${icon('gear')}</button></header>
  <main class="stage"><section class="card" id="card"><h2>Pick a game</h2>${ps.length ? '' : '<p>Finish your first “Qur’an detective” game, and it will appear here.</p>'}<div class="tiles">${ps.map(p => `<button data-pool="${p}">${icon('lens')}<b>${esc(COURSE[poolHome(p)].steps.find(s => s.pool === p).n.replace('Qur’an detective: ', ''))}</b><small>${QURAN.pools[p].length} Qur’an examples</small></button>`).join('')}${ps.length > 1 ? `<button data-pool="*">${icon('star')}<b>Mix everything</b><small>All the games you know</small></button>` : ''}</div>
  ${surahs.length ? `<h2>Surah shelf</h2><div class="tiles">${surahs.map(([ci, si, s]) => `<button data-go="c${ci + 1}-${si}">${icon('book')}<b>${esc(s.n.replace('Recite ', ''))}</b></button>`).join('')}</div>` : ''}</section></main>`;
  $$('[data-pool]').forEach(b => b.onclick = () => {
    const list = b.dataset.pool === '*' ? ps : [b.dataset.pool];
    runQuiz($('#card'), fromPools(list, 12), { onEnd: (st, r, n) => { $('#card').innerHTML = `<div class="finish">${noori('cheer')}<h2>${r} of ${n} right the first time</h2><div class="bigstars">${starRow(st)}</div><div class="row center"><button class="btn sun" id="more">Play again</button><button class="btn line" id="other">Other games</button></div></div>`; Snd.yes(); $('#more').onclick = () => b.onclick(); $('#other').onclick = practice; } });
  });
}

/* ---------- certificate ---------- */
function certificate() {
  tint(14); const total = COURSE.reduce((n, _, i) => n + starsOf(i), 0), max = COURSE.reduce((n, _, i) => n + maxStars(i), 0);
  app.innerHTML = `<header class="top noprint"><button class="rnd" data-go="map" aria-label="Back to the path">${icon('back')}</button><span class="brand">My certificate</span></header>
  <main class="stage"><section class="card cert"><div class="lamps">${GLASS.slice(0, 5).map(g => lantern(g, true)).join('')}</div><p class="q md" lang="ar" dir="rtl">ما شاء الله</p><h1>Certificate of tajweed</h1><p>This is to say that</p>
  <p class="nm" id="cname">${esc(State.name || 'Your name')}</p><p>lit all ${COURSE.length} lanterns on Noori’s tajweed path, and won ${total} of ${max} stars, by learning how to give every letter of the Qur’an its right.</p>
  <p class="muted">${new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p></section>
  <section class="card noprint"><label for="nm">Write your name</label><input id="nm" maxlength="40" value="${esc(State.name)}" autocomplete="off">${window.self === window.top ? '<button class="btn sun" id="pr">Print it</button>' : ''}</section></main>`;
  $('#nm').oninput = e => { State.name = e.target.value; save(); $('#cname').textContent = State.name || 'Your name'; };
  if ($('#pr')) $('#pr').onclick = () => window.print();
}

/* ---------- settings ---------- */
function settings() {
  Snd.stop(); $$('.sheet').forEach(x => x.remove());
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4), back = document.activeElement;
  const d = el(`<div class="sheet" role="dialog" aria-modal="true" aria-label="Settings"><div class="box"><button class="rnd x" aria-label="Close">${icon('cross')}</button><h2>Settings</h2>
  <label class="sw"><input type="checkbox" id="sm" ${State.mute ? '' : 'checked'}><span></span>Sound</label>
  <div class="seg" role="group" aria-label="Speed"><span>Speed of reading</span>${[[.8, 'Slow'], [1, 'Normal']].map(x => `<button data-r="${x[0]}" class="${State.rate === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>
  <h3>For grown-ups</h3><div id="gate"><p>To open this part, answer: ${a} × ${b} = <input id="ga" inputmode="numeric" size="4" aria-label="${a} times ${b}"> <button class="btn line sm" id="gb">Open</button></p></div>
  <h3>Where this comes from</h3><p>The lessons are retold for children from the uploaded course books: 1C Tajweed Lessons 1 to 12, The Science of Tajweed, and the Tajweed Review Guide. Extra practice words come straight from the Qur’an.</p>
  <p>The recitation is by Sheikh Mahmoud Khalil al-Husary (everyayah.com). The Qur’an text, word meanings and timings come from quran.com. The English narrator is a computer voice (Kokoro). It never reads the Qur’an.</p>
  <p>This path helps you learn. It cannot hear your mistakes, so please also read to a teacher.</p></div></div>`);
  document.body.append(d); const close = () => { d.remove(); if (back && back.focus) back.focus(); };
  $('.x', d).onclick = close; d.onclick = e => { if (e.target === d) close(); }; d.onkeydown = e => { if (e.key === 'Escape') close(); }; $('.x', d).focus();
  $('#sm', d).onchange = e => { State.mute = !e.target.checked; save(); };
  $$('[data-r]', d).forEach(x => x.onclick = () => { State.rate = +x.dataset.r; save(); $$('[data-r]', d).forEach(y => y.classList.toggle('on', y === x)); });
  const tryGate = () => {
    if (+$('#ga', d).value !== a * b) { $('#ga', d).value = ''; $('#ga', d).placeholder = '?'; return; }
    $('#gate', d).innerHTML = `<label class="sw"><input type="checkbox" id="op" ${State.open ? 'checked' : ''}><span></span>Unlock every lantern</label><p class="muted">Useful for teachers, and for looking around. Turn it off to bring the locks back. Progress is kept.</p><button class="btn line sm" id="rs">Start again from zero</button>`;
    $('#op', d).onchange = e => { State.open = e.target.checked; save(); route(); settings(); };
    let sure = false; $('#rs', d).onclick = e => { if (!sure) { sure = true; e.target.textContent = 'Really erase all stars? Tap again'; return; } State.done = {}; State.seen = {}; save(); close(); go('map'); route('map'); };
  };
  $('#gb', d).onclick = tryGate; $('#ga', d).onkeydown = e => { if (e.key === 'Enter') tryGate(); };
}
window.addEventListener('DOMContentLoaded', () => route());
