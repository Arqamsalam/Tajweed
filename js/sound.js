/* One audio player for everything, plus small chimes and the recorder. */
const Snd = (() => {
  const A = new Audio(); let fin = null, ac = null;
  A.preload = 'auto';
  const done = r => { const f = fin; fin = null; if (f) f(r); };
  A.addEventListener('ended', () => done('end'));
  A.addEventListener('error', () => { if (A.getAttribute('src')) done('error'); });
  // A preview made by tools/preview.py joins the small files into a few big ones and lists them in PACK.
  const packs = {}, urls = {};
  function unpack(src) {
    const [file, at, size] = PACK[src];
    packs[file] = packs[file] || fetch(file).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).catch(e => { delete packs[file]; throw e; });
    return packs[file].then(b => urls[src] = urls[src] || URL.createObjectURL(new Blob([b.slice(at, at + size)], { type: 'audio/mpeg' })));
  }
  function play(src, rate) {
    stop();
    return new Promise(res => {
      fin = res;
      if (window.PACK && PACK[src] && !urls[src]) return unpack(src).then(() => { if (fin === res) start(urls[src]); }, () => { if (fin === res) done('error'); });
      start(window.PACK && urls[src] || src);
    });
    function start(from) {
      const res = fin; A.src = from; A.muted = !!State.mute; A.playbackRate = rate || State.rate || 1;
      const p = A.play(); if (p) p.catch(e => { if (e && e.name !== 'AbortError' && fin === res) done('blocked'); });
    }
  }
  function stop() { if (!A.paused) A.pause(); done('stop'); }
  function tones(list, type = 'sine') {
    if (State.mute) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      list.forEach(([f, t, d, v = .14]) => {
        const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .015); g.gain.exponentialRampToValueAtTime(.0008, s + d);
        o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d + .02);
      });
    } catch (e) { /* no chimes, no problem */ }
  }
  return {
    el: A, play, stop,
    pause: () => A.pause(), resume: () => A.play().catch(() => {}),
    clip: id => play('audio/q/' + id + '.mp3'),
    ayah: k => play('audio/s/' + k.replace(':', '-') + '.mp3'),
    yes: () => tones([[660, 0, .25], [880, .09, .35], [1320, .18, .45]]),
    no: () => tones([[260, 0, .22, .1], [220, .12, .3, .1]], 'triangle'),
    tick: n => tones([[520 + 70 * (n || 0), 0, .12, .1]]),
    win: () => tones([[523, 0, .3], [659, .13, .3], [784, .26, .3], [1047, .39, .8], [1319, .55, .9, .08]]),
  };
})();

/* Record yourself: only where the browser lets us use the microphone */
const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder && window.self === window.top);
