/* Pictures and animations. Everything is drawn with SVG and CSS, so there are no image files. */
const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const isAr = s => /[\u0600-\u06ff]/.test(s);
/* wraps Arabic parts of an English sentence so they get the right font and direction */
const mix = s => esc(s).replace(/[\u0600-\u06ff\u0750-\u077f][\u0600-\u06ff\s…]*[\u0600-\u06ff…]|[\u0600-\u06ff]/g, m => m === 'ﷺ' ? m : `<bdi class="ar" lang="ar">${m}</bdi>`);
const ar = (s, cls = '') => `<span class="q ${cls}" lang="ar" dir="rtl">${esc(s)}</span>`;
const any = (s, cls = '') => isAr(s) && !/[a-z]/i.test(s) ? ar(s, cls) : `<span class="${cls}">${mix(s)}</span>`;

const ICON = {
  play: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
  pause: '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>',
  back: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  next: '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15 9a4.5 4.5 0 010 6M17.5 6.5a8 8 0 010 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  mute: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 018 0v2.5" fill="none" stroke="currentColor" stroke-width="2.2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  cross: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
  star: '<path d="M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z" fill="currentColor"/>',
  help: '<path d="M9 9.2a3 3 0 115 2.3c-1.2.9-2 1.5-2 3" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><circle cx="12" cy="18" r="1.4" fill="currentColor"/>',
  gear: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h10M18 17h2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="15" cy="7" r="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="12" r="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="17" r="2" fill="none" stroke="currentColor" stroke-width="2"/>',
  bag: '<path d="M7 9a5 5 0 0110 0v11H7z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 6V4h4v2M7 14h10M4.5 12v6M19.5 12v6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/>',
  mic: '<rect x="9" y="3.5" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11.5a6 6 0 0012 0M12 17.5V21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',
  again: '<path d="M5 12a7 7 0 107-7c-2.5 0-4.5 1.2-5.8 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M5.5 3.5v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  film: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 9.2v5.6l5-2.8z" fill="currentColor"/>',
  quiz: '<path d="M4 6h10M4 12h7M4 18h5" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><path d="M13.5 16l2.7 2.7L21 13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
  lens: '<circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
  book: '<path d="M12 7c-2-1.6-5-2-8-1.5v12c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-12C17 5 14 5.4 12 7zM12 7v12" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  pairs: '<rect x="3.5" y="5" width="7.5" height="6" rx="1.5" fill="currentColor"/><rect x="13" y="13" width="7.5" height="6" rx="1.5" fill="currentColor"/><path d="M11 8h5v5" fill="none" stroke="currentColor" stroke-width="2"/>',
  hand: '<path d="M4 12h16M4 12l3.5-3.5M4 12l3.5 3.5M20 12l-3.5-3.5M20 12l-3.5 3.5" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  cog: '<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9L18 18M6 18l2.1-2.1M15.9 8.1L18 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  mouth: '<path d="M3 12c3-4 6-5 9-3.5C15 7 18 8 21 12c-3 4.5-6 6-9 6s-6-1.5-9-6z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M4 12h16" stroke="currentColor" stroke-width="2"/>',
  lamp: '<path d="M8 9h8l1.5 9h-11zM9 9c0-3 6-3 6 0M12 6.5V4M8 20.5h8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>',
};
const icon = (n, s = 24) => `<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${ICON[n] || ''}</svg>`;

/* ---------- lanterns ---------- */
let uid = 0;
function lantern(color, lit, cls = '') {
  const id = 'g' + (++uid);
  const glass = lit ? `url(#${id})` : '#2c5553';
  return `<svg class="lantern ${lit ? 'lit' : ''} ${cls}" viewBox="0 0 100 150" aria-hidden="true">
  <defs><radialGradient id="${id}" cx="50%" cy="62%" r="70%"><stop offset="0" stop-color="#fff6d6"/><stop offset=".35" stop-color="${color}" stop-opacity=".75"/><stop offset="1" stop-color="${color}"/></radialGradient></defs>
  ${lit ? `<ellipse class="halo" cx="50" cy="86" rx="49" ry="52" fill="${color}" opacity=".28"/>` : ''}
  <circle cx="50" cy="11" r="7" fill="none" stroke="#c9a25a" stroke-width="3.5"/>
  <path d="M27 49C28 34 41 31 47 18h6c6 13 19 16 20 31z" fill="${lit ? '#d8b062' : '#8d8255'}"/>
  <path d="M38 47c1-10 7-13 12-22 5 9 11 12 12 22z" fill="${lit ? '#f4d796' : '#a39768'}" opacity=".55"/>
  <rect x="22" y="48" width="56" height="7" rx="3" fill="${lit ? '#c99a42' : '#7c7349'}"/>
  <path d="M25 55h50l9 57H16z" fill="${glass}"/>
  <path d="M41 55l-5 57M59 55l5 57M21 83h58" stroke="${lit ? '#fff8e2' : '#1d3f3e'}" stroke-width="2" opacity="${lit ? .65 : .9}" fill="none"/>
  <path d="M50 62l6 8-6 8-6-8zM29 64l4 6-5 6-3-5zM71 64l-4 6 5 6 3-5z" fill="${lit ? '#fff' : '#1d3f3e'}" opacity="${lit ? .5 : .6}"/>
  ${lit ? '<g class="flame"><path d="M50 80c8 8 10 13 10 18a10 10 0 01-20 0c0-5 2-10 10-18z" fill="#ffb52e"/><path d="M50 90c4 4 5 7 5 10a5 5 0 01-10 0c0-3 1-6 5-10z" fill="#fffbe8"/></g>' : '<path d="M50 104v-7" stroke="#122e2e" stroke-width="2.5"/>'}
  <rect x="13" y="111" width="74" height="9" rx="3.5" fill="${lit ? '#c99a42' : '#7c7349'}"/>
  <path d="M25 120h50l-7 14H32z" fill="${lit ? '#d8b062' : '#8d8255'}"/></svg>`;
}
const noori = (cls = '') => `<div class="noori ${cls}">${lantern('#f2a03d', true)}</div>`;

/* ---------- the mouth map ---------- */
function mouthMap(on = [], tappable) {
  const R = (id, d, label) => `<g class="rg ${on.includes(id) || (on.includes('tongue') && id[0] === 't' && id[1] !== 'h') || (on.includes('throat') && id.startsWith('th')) ? 'on' : ''}" data-r="${id}" ${tappable ? `tabindex="0" role="button" aria-label="${label}"` : ''}>${d}</g>`;
  const cp = 'cp' + (++uid);
  return `<svg class="mouthmap" viewBox="28 0 340 372" role="${tappable ? 'group' : 'img'}" aria-label="Side view of the mouth, nose and throat">
  <defs><clipPath id="${cp}"><path d="M98 206c0-22 26-36 62-36 42 0 80 14 90 44 6 24-2 48-12 66l-78-16c-34-10-62-32-62-58z"/></clipPath></defs>
  <path class="skin" d="M124 18C96 38 92 70 86 92L50 134c-5 11 14 16 27 17-13 9-21 20-13 31l22 5-21 7c-9 12 3 21 14 24-8 20-1 44 32 50 50 8 82 24 87 106h132c-4-72 20-112 22-182C356 90 302 14 202 10c-42-2-62 0-78 8z"/>
  ${R('nose', '<path d="M88 132c34-36 104-42 150-16 14 9 10 26-6 28L104 148c-14 0-20-10-16-16z"/>', 'The nose')}
  ${R('jawf', '<path d="M100 178c10-16 34-22 60-22 44 0 78 10 92 34 14 40 10 100 4 182h26c6-90 8-156-10-196-20-30-60-34-104-34-34 0-62 8-70 20z"/>', 'The empty space')}
  <path class="roof" d="M90 160c14-10 38-11 66-11 40 0 78 6 92 30 4 8 2 15-3 18"/>
  <path class="tongue" d="M98 206c0-22 26-36 62-36 42 0 80 14 90 44 6 24-2 48-12 66l-78-16c-34-10-62-32-62-58z"/>
  <g clip-path="url(#${cp})">
  ${R('ts', '<path d="M112 226c30 14 78 14 130-4l4 26c-50 18-104 14-140-4z"/>', 'Sides of the tongue')}
  ${R('tb', '<path d="M206 160h60v64c-24 2-46-2-60-10z"/>', 'Back of the tongue')}
  ${R('tm', '<path d="M142 160h62v52c-20-2-42-4-62 4z"/>', 'Middle of the tongue')}
  ${R('tt', '<path d="M90 160h50v56c-12 6-30 10-50 6z"/>', 'Tip of the tongue')}
  </g>
  <rect class="tooth" x="86" y="160" width="10" height="22" rx="4"/><rect class="tooth" x="88" y="202" width="10" height="20" rx="4"/>
  ${R('lips', '<path d="M78 158c-15 6-20 16-12 24l18 2c4-8 2-20-6-26zM66 194c-8 8-3 18 11 22 8-6 10-15 6-22z"/>', 'The lips')}
  ${R('th1', '<rect x="244" y="212" width="46" height="42" rx="18"/>', 'Top of the throat')}
  ${R('th2', '<rect x="242" y="262" width="46" height="42" rx="18"/>', 'Middle of the throat')}
  ${R('th3', '<rect x="240" y="312" width="46" height="46" rx="18"/>', 'Bottom of the throat')}
  </svg>`;
}

/* ---------- one animated picture for each lecture scene ---------- */
const hum = '<span class="hum" aria-hidden="true"><i></i><i></i><i></i></span>';
const delay = i => `style="--d:${(i * .45 + .15).toFixed(2)}s"`;
const DRAW = {
  big: k => `<div class="v-big"><div class="glow"></div>${ar(k.ar, 'xl')}${k.en ? `<p>${mix(k.en)}</p>` : ''}</div>`,
  cards: k => `<div class="v-cards ${k.i.length > 4 ? 'many' : ''}">${k.i.map((x, i) => `<div class="vc pop" ${delay(i)}>${any(x[0], 'lg')}<small>${mix(x[1])}</small></div>`).join('')}</div>`,
  steps: k => `<ul class="v-steps">${k.i.map((x, i) => `<li class="slide" ${delay(i)}><span class="dot"></span><span>${mix(x)}</span></li>`).join('')}</ul>`,
  chain: k => `<div class="v-chain">${k.i.map((x, i) => `<div class="lk" style="--d:${i * .7}s"><svg viewBox="0 0 40 70" aria-hidden="true"><path class="fl" d="M20 4c8 9 10 13 10 18a10 10 0 01-20 0c0-5 2-9 10-18z"/><rect x="13" y="34" width="14" height="34" rx="3" fill="#f3e9d2"/><path d="M20 34v-5" stroke="#4a3a20" stroke-width="2"/></svg><b>${mix(x)}</b></div>`).join('')}</div>`,
  speeds: () => `<div class="v-speeds">${[['Tahqeeq', 'slow and careful', 7], ['Tadweer', 'in between', 4.4], ['Hadr', 'quick, but correct', 2.6]].map(x => `<div class="lane"><b>${x[0]}</b><small>${x[1]}</small><div class="tr"><i style="animation-duration:${x[2]}s"></i></div></div>`).join('')}</div>`,
  mouth: k => `<div class="v-mouth">${mouthMap(k.on)}<div class="v-cards side">${k.i.map((x, i) => `<div class="vc pop" ${delay(i)}>${any(x[0], 'lg')}<small>${mix(x[1])}</small></div>`).join('')}</div></div>`,
  vs: k => `<div class="v-vs">${[k.a, k.b].map((s, j) => `<div class="side s${j} pop" ${delay(j * 1.6)}>${any(s[0], 'xl2')}${s.slice(1).map(t => `<p>${mix(t)}</p>`).join('')}</div>`).join('')}</div>`,
  sky: k => {
    const sun = k.m === 'sun', L = sun ? 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن' : 'ء ب غ ح ج ك و خ ف ع ق ي م ه';
    return `<div class="v-sky ${k.m}"><div class="orb"></div><div class="word">${sun ? '<span class="q xl2" lang="ar" dir="rtl"><span>ٱ</span><span class="melt">ل</span><span>شَّمْس</span></span>' : ar('ٱلْقَمَر', 'xl2')}</div><div class="lets">${L.split(' ').map((l, i) => `<span class="q pop" lang="ar" style="--d:${i * .12}s">${l}</span>`).join('')}</div></div>`;
  },
  candle: k => `<div class="v-candle ${k.on ? 'windy' : ''}"><div class="mouthy">${ar(k.ar, 'xl2')}</div><div class="wind">${k.on ? '<i></i><i></i><i></i>' : '<b></b>'}</div><svg viewBox="0 0 80 150" aria-hidden="true"><g class="fl2"><path d="M40 12c15 17 19 26 19 36a19 19 0 01-38 0c0-10 4-19 19-36z" fill="#ffb52e"/><path d="M40 34c7 8 9 13 9 18a9 9 0 01-18 0c0-5 2-10 9-18z" fill="#fffbe8"/></g><rect x="24" y="74" width="32" height="70" rx="5" fill="#f3e9d2"/><path d="M40 74v-9" stroke="#4a3a20" stroke-width="3"/></svg></div>`,
  door: k => `<div class="v-door m${k.m}"><div class="frame"><div class="leaf"></div><div class="waves"><i></i><i></i><i></i></div></div><div class="cap">${ar(k.ar, 'lg')}<small>${any(k.en)}</small></div></div>`,
  weigh: k => `<div class="v-weigh"><svg viewBox="0 0 300 170" aria-hidden="true"><path d="M150 40v110M110 152h80" stroke="#6b5a3a" stroke-width="8" stroke-linecap="round"/><g class="beam"><path d="M50 40h200" stroke="#a8834a" stroke-width="8" stroke-linecap="round"/><path d="M50 40l-28 50h56zM250 40l-28 50h56z" fill="none" stroke="#a8834a" stroke-width="3"/><path d="M14 90h72a36 22 0 01-72 0zM214 90h72a36 22 0 01-72 0z" fill="#d8b062"/><rect x="30" y="56" width="40" height="34" rx="6" fill="#44535a"/><path d="M42 56c0-12 16-12 16 0" fill="none" stroke="#44535a" stroke-width="5"/><path d="M236 86c6-22 20-28 34-30-2 16-12 28-30 30zM236 88l26-24" fill="#fff" stroke="#9fb7b5" stroke-width="2"/></g></svg><div class="two"><div>${ar(k.h, 'lg')}<small>heavy</small></div><div>${any(k.l, 'lt')}<small>light</small></div></div></div>`,
  bounce: k => `<div class="v-bounce"><div class="ball">${ar(k.ar, 'lg')}</div><div class="floor"></div><div class="ech"><i></i><i></i></div></div>`,
  levels: k => `<div class="v-levels">${k.i.map((x, i) => `<div class="lv" style="--h:${(.3 + .7 * (i + 1) / k.i.length).toFixed(2)};--d:${(i * .4).toFixed(1)}s"><div class="bar">${any(x[0], isAr(x[0]) ? 'lg' : 'lt')}</div><small>${mix(x[1])}</small></div>`).join('')}</div>`,
  merge: k => `<div class="v-merge"><div class="mv"><span class="q b" lang="ar">${k.b}</span><span class="q a" lang="ar">${k.a}</span><span class="q o" lang="ar">${k.o}</span></div>${/no hum/.test(k.en) ? '' : hum}<p>${mix(k.en)}</p></div>`,
  hide: k => `<div class="v-merge hide"><div class="mv"><span class="q b" lang="ar">${k.b}</span><span class="q a" lang="ar">${k.a}</span></div>${hum}<p>${mix(k.en)}</p></div>`,
  clear: k => `<div class="v-merge clear"><div class="mv"><span class="q b" lang="ar">${k.b}</span><span class="gap" aria-hidden="true"></span><span class="q a" lang="ar">${k.a}</span></div><p>${mix(k.en)}</p></div>`,
  flip: k => `<div class="v-flip"><div class="fc"><div class="in"><div class="f">${ar(k.a, 'xl2')}</div><div class="b">${ar(k.o, 'xl2')}</div></div></div>${k.b ? `<div class="q lg nb" lang="ar">${k.b}</div>` : ''}<p>${mix(k.en)}</p></div>`,
  stretch: k => `<div class="v-stretch"><div class="dough">${ar(k.ar, 'xl2')}<span class="band"></span></div><div class="cnt">${Array.from({ length: k.n }, (_, i) => `<i style="--d:${i * .6 + .6}s">${i + 1}</i>`).join('')}</div><p>${k.n} counts</p></div>`,
  tree: k => `<div class="v-tree"><div class="root">${any(k.r, 'xl2')}</div><div class="brs">${k.i.map((x, i) => `<div class="br pop" ${delay(i + 1)}>${any(x[0], isAr(x[0]) ? 'lg' : 'lt')}<b>${mix(x[1])}</b>${x[2] ? `<small>${mix(x[2])}</small>` : ''}</div>`).join('')}</div></div>`,
};
const draw = k => (DRAW[k.k] || DRAW.big)(k);
