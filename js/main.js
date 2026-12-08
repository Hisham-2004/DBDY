/* =========================================================
   Happy Birthday Baba — main script
   Plain JavaScript. GSAP + ScrollTrigger are used when they load
   (internet needed); without them the page falls back to simple
   CSS animations, so it still works fully offline.
   ========================================================= */
(() => {
'use strict';

/* =========================================================
   ✏️  EDIT HERE — everything you may want to change lives in CONFIG
   ========================================================= */
const CONFIG = {
  music: {
    startAt: 37,     // seconds — the song starts here, and loops back here
    volume: 0.45     // 0 to 1 (about 40–50% as requested)
  },

  // Photos, in the order they appear. Change a caption or the file name.
  photos: [
    { file: 'photo-01.jpg', caption: 'Where it all began' },
    { file: 'photo-02.jpg', caption: 'Our first little family' },
    { file: 'photo-03.jpg', caption: 'Side by side, always' },
    { file: 'photo-04.jpg', caption: 'Every journey, together' },
    { file: 'photo-05.jpg', caption: 'Standing tall, as always' },
    { file: 'photo-06.jpg', caption: 'Faith that guides us' },
    { file: 'photo-07.jpg', caption: 'No mountain too big' },
    { file: 'photo-08.jpg', caption: 'Adventures with the crew' },
    { file: 'photo-09.jpg', caption: 'Above the clouds' },
    { file: 'photo-10.jpg', caption: 'The whole gang' },
    { file: 'photo-11.jpg', caption: 'Matching shirts, matching hearts' },
    { file: 'photo-12.jpg', caption: 'Some moments never fade 🤍' },
    { file: 'photo-13.jpg', caption: 'Proud moments' },
    { file: 'photo-14.jpg', caption: 'My hero, my best friend' },
    { file: 'photo-15.jpg', caption: 'Our whole world' }
  ],

  /* Letters. To add a letter later, paste it into `text`.
     Use a blank line between paragraphs. Leave text '' to show the placeholder. */
  letters: [
    {
      id: 'mom', sender: 'Mom', title: 'Letter from Mom', sub: 'with all her love', seal: 'M',
      colors: ['#f4cdd3', '#e4aab6'],
      dear: '', text: '', sign: '',
      placeholder: "Mom's letter will be added here soon ❤️",
      editable: true
    },
    {
      id: 'himel', sender: 'Himel', title: 'Letter from Himel', sub: 'your little one', seal: 'H',
      colors: ['#d3e2f3', '#b3cae5'],
      dear: 'Dear Baba,', text: '', sign: '— Himel',
      placeholder: "Himel's letter will be added here soon ❤️",
      editable: true
    },
    {
      id: 'hisham', sender: 'Hisham', title: 'Letter from Hisham', sub: 'two videos and a little note', seal: 'H',
      colors: ['#f3dcb2', '#e6c48b'],
      dear: 'Dear Baba,',
      videos: [
        { src: 'assets/video/video1.mp4', poster: 'assets/video/poster1.jpg', label: '▶ Play Video 1' },
        { src: 'assets/video/video2.mp4', poster: 'assets/video/poster2.jpg', label: '▶ Play Video 2' }
      ],
      // This message stays hidden until BOTH videos have played to the end.
      finale: 'When I was a child, I thought it would be fun to become an adult like you, but after reaching a fourth of your age, I am exhausted and so tired.',
      sign: '— Hisham'
    },
    {
      id: 'baba', sender: 'Baba', title: 'From Baba to the Family', sub: 'a message for all of us', seal: 'B',
      colors: ['#dccbec', '#c4abdc'],
      dear: 'To my family,',
      videos: [
        { src: 'assets/video/video3.mp4', poster: 'assets/video/poster3.jpg', label: '▶ Play Video 3' }
      ],
      text: '',   // optional written message under the video (add later)
      sign: ''
    }
  ],

  // Final thank-you message (one paragraph per line in the list)
  thanks: [
    'Thank you, Baba, for every sacrifice you never spoke about.',
    'For every early morning and every late night you worked for us. For your patience when we tested it, your calm when things got hard, and the quiet strength that makes us feel safe, no matter what. You never once let us feel the weight you carry.',
    'You are the hero of our family, and we love you more than words can say. Happy Birthday, Baba. ❤️'
  ],
  signoff: 'With all our love, Mom, Hisham & Himel',

  reasons: [
    ['Your patience', 'The calmest heart in every storm.', 'M17 3a14 14 0 1 0 0 28 14 14 0 0 0 0-28zm-6 16c2 3 10 3 12 0M12 13h.01M22 13h.01'],
    ['Your hard work', 'Every single day, without one complaint.', 'M5 29h24M9 29V15l8-7 8 7v14M14 29v-7h6v7'],
    ['Your love', 'Shown in a thousand small ways.', 'M17 29S4 21 4 12a6.5 6.5 0 0 1 13-1 6.5 6.5 0 0 1 13 1c0 9-13 17-13 17z'],
    ['Your example', 'Everything we hope to become.', 'M17 3l4.2 8.6 9.3 1.3-6.8 6.5 1.7 9.3L17 24.3l-8.4 4.4 1.7-9.3-6.8-6.5 9.3-1.3z']
  ],

  wishMessage: 'Your wish will come true, Baba ✨'
};
/* ===================== end of EDIT HERE ===================== */


/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = (a, b) => a + Math.random() * (b - a);
const paras = t => String(t || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasGsap = !!(window.gsap && window.ScrollTrigger);
if (hasGsap) gsap.registerPlugin(ScrollTrigger); else document.documentElement.classList.add('no-gsap');
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
// Reveal helper: GSAP when available, IntersectionObserver otherwise
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); e.target.style.opacity = 1; e.target.style.transform = ''; io.unobserve(e.target); } }), { threshold: .15 });
function reveal(els, from, opts = {}) {
  els = [].concat(els).filter(Boolean);
  if (!els.length) return;
  if (reduce) { els.forEach(e => { e.style.opacity = 1; }); return; }
  if (hasGsap) {
    els.forEach((el, i) => gsap.from(el, Object.assign({ duration: 1, ease: 'power3.out', delay: (opts.stagger || 0) * i,
      scrollTrigger: { trigger: opts.trigger || el, start: 'top 88%', once: true } }, from)));
  } else {
    els.forEach((el, i) => { el.style.opacity = 0; el.style.transform = 'translateY(40px)'; el.style.transition = `opacity .9s ${i * (opts.stagger || 0)}s, transform .9s ${i * (opts.stagger || 0)}s`; io.observe(el); });
  }
}


/* =========================================================
   AUDIO MANAGER — one place that controls the background music
   ========================================================= */
const AudioManager = (() => {
  const el = $('#bgm'), btn = $('#music');
  let started = false, muted = false, ducks = 0, fadeId = 0;
  el.volume = 0;

  // loop from CONFIG.music.startAt instead of 0
  el.addEventListener('ended', () => { el.currentTime = CONFIG.music.startAt; if (canPlay()) el.play().catch(() => {}); });
  const canPlay = () => started && !muted && ducks === 0 && !document.hidden;

  function fade(to, ms, done) {
    const id = ++fadeId, from = el.volume, t0 = performance.now();
    const step = now => {
      if (id !== fadeId) return;                     // a newer fade took over
      const k = Math.min(1, (now - t0) / ms);
      try { el.volume = from + (to - from) * k; } catch (e) {}
      if (k < 1) requestAnimationFrame(step); else if (done) done();
    };
    requestAnimationFrame(step);
  }
  function up() {
    if (!canPlay()) return;
    const p = el.play(); if (p) p.catch(() => {});
    fade(CONFIG.music.volume, 800); ui();
  }
  function down(ms = 800) { fade(0, ms, () => { if (!canPlay()) el.pause(); ui(); }); }

  function start() {
    if (started) return; started = true;
    const seek = () => { if (el.currentTime < CONFIG.music.startAt - 1) { try { el.currentTime = CONFIG.music.startAt; } catch (e) {} } };
    seek(); el.addEventListener('loadedmetadata', seek, { once: true });
    up();
  }
  function duckMusic() { ducks++; down(); }                       // a video (or the mic) needs silence
  function restoreMusic() { ducks = Math.max(0, ducks - 1); up(); } // never resumes if the user muted
  function resetDucks() { ducks = 0; up(); }
  function toggleMute() { muted = !muted; muted ? down(300) : up(); ui(); }
  function ui() {
    const on = !el.paused && !muted;
    btn.classList.toggle('playing', on); btn.classList.toggle('muted', muted);
    btn.setAttribute('aria-pressed', String(muted)); btn.setAttribute('aria-label', muted ? 'Unmute music' : 'Mute music');
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { fadeId++; el.pause(); ui(); } else up(); });
  el.addEventListener('play', ui); el.addEventListener('pause', ui);
  btn.addEventListener('click', toggleMute);
  return { start, duckMusic, restoreMusic, resetDucks, show: () => btn.classList.add('show') };
})();


/* =========================================================
   VIDEO MANAGER — only one video at a time, music ducks around it
   ========================================================= */
const VideoManager = (() => {
  const vids = new Set(); let ducked = false, t;
  const anyPlaying = () => [...vids].some(v => !v.paused && !v.ended);
  function sync() {
    clearTimeout(t);
    t = setTimeout(() => {
      const playing = anyPlaying();
      if (playing && !ducked) { ducked = true; AudioManager.duckMusic(); }
      if (!playing && ducked) { ducked = false; AudioManager.restoreMusic(); }
    }, 60);
  }
  function register(v) {
    if (vids.has(v)) return; vids.add(v);
    v.addEventListener('play', () => { vids.forEach(o => { if (o !== v && !o.paused) o.pause(); }); if (!ducked) { ducked = true; AudioManager.duckMusic(); } });
    v.addEventListener('pause', sync); v.addEventListener('ended', sync); v.addEventListener('emptied', sync);
  }
  return { register, sync };
})();


/* =========================================================
   CONFETTI · FIREWORKS · GENTLE RAIN (one canvas)
   ========================================================= */
const FX = (() => {
  const cv = $('#confetti'), cx = cv.getContext('2d');
  const COLORS = ['#d4af37', '#f1d98a', '#f2a7b5', '#ff7a63', '#fbf3e4', '#c9a7ff', '#8fd3c7'];
  const pick = () => COLORS[(Math.random() * COLORS.length) | 0];
  let P = [], raf = 0, dpr = 1;
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
  size(); addEventListener('resize', size);
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };

  function burst(n = 150, x = .5, y = .4, power = 1) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const a = rnd(0, Math.PI * 2), s = rnd(3, 11) * power;
      P.push({ k: 'c', x: x * innerWidth, y: y * innerHeight, vx: Math.cos(a) * s, vy: Math.sin(a) * s - rnd(3, 7), w: rnd(6, 11), h: rnd(3, 6), rot: rnd(0, 6), vr: rnd(-.25, .25), c: pick(), life: 0, max: rnd(170, 260), g: .25, drag: .985 });
    }
    go();
  }
  function rain(ms = 4500) {
    if (reduce) return;
    const end = performance.now() + ms;
    (function spawn() {
      for (let i = 0; i < 3; i++) P.push({ k: 'c', x: rnd(0, innerWidth), y: -12, vx: rnd(-.6, .6), vy: rnd(1, 2.2), w: rnd(6, 10), h: rnd(3, 5), rot: rnd(0, 6), vr: rnd(-.08, .08), c: pick(), life: 0, max: 900, g: .015, drag: .998, sway: rnd(0, 6) });
      go(); if (performance.now() < end) setTimeout(spawn, 70);
    })();
  }
  function fireworks(n = 6) {
    if (reduce) return;
    for (let i = 0; i < n; i++) setTimeout(() => {
      P.push({ k: 'r', x: rnd(.15, .85) * innerWidth, y: innerHeight + 10, vx: rnd(-1, 1), vy: -rnd(10, 14) * Math.sqrt(innerHeight / 800), ty: rnd(.12, .38) * innerHeight, c: pick(), life: 0, max: 400 });
      go();
    }, i * 380);
  }
  function explode(r) {
    for (let i = 0; i < 70; i++) { const a = rnd(0, Math.PI * 2), s = rnd(1.2, 6.5); P.push({ k: 's', x: r.x, y: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, c: Math.random() < .3 ? '#fff' : r.c, life: 0, max: rnd(55, 85), g: .06, drag: .965, r: rnd(1.4, 2.8) }); }
  }
  function tick() {
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of P) {
      p.life++;
      if (p.k === 'r') {
        p.x += p.vx; p.y += p.vy; p.vy += .12;
        cx.globalAlpha = 1; cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 2.6, 0, 7); cx.fill();
        cx.globalAlpha = .35; cx.beginPath(); cx.arc(p.x - p.vx, p.y - p.vy * 1.5, 1.8, 0, 7); cx.fill();
        if (p.vy > -1.2 || p.y <= p.ty) { explode(p); p.life = p.max + 1; }
        continue;
      }
      p.vy += p.g; p.vx *= p.drag; if (p.k === 's') p.vy *= p.drag;
      p.x += p.vx + (p.sway ? Math.sin(p.life / 22 + p.sway) * .7 : 0); p.y += p.vy;
      const fadeK = p.k === 's' ? 1 - p.life / p.max : Math.min(1, (p.max - p.life) / 30);
      cx.globalAlpha = Math.max(0, fadeK); cx.fillStyle = p.c;
      if (p.k === 's') { cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); }
      else { p.rot += p.vr; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.life / 9))); cx.restore(); }
    }
    cx.globalAlpha = 1;
    P = P.filter(p => p.life <= p.max && p.y < innerHeight + 40);
    raf = P.length ? requestAnimationFrame(tick) : 0;
    if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
  }
  return { burst, rain, fireworks };
})();


/* ---------- floating golden sparkles + tiny hearts (background) ---------- */
(() => {
  if (reduce) return;
  const cv = $('#fx'), cx = cv.getContext('2d'); let W, H, dpr, S = [];
  function size() {
    dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr;
    const n = W < 600 ? 26 : 48;
    S = Array.from({ length: n }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(.6, 2.2), vy: rnd(.12, .4), vx: rnd(-.1, .1), tw: rnd(0, 6.3), sp: rnd(.01, .035), heart: Math.random() < .14 }));
  }
  size(); addEventListener('resize', size);
  function heart(x, y, s) { cx.beginPath(); cx.moveTo(x, y + s * .3); cx.bezierCurveTo(x, y, x - s * .5, y, x - s * .5, y + s * .3); cx.bezierCurveTo(x - s * .5, y + s * .6, x, y + s * .8, x, y + s); cx.bezierCurveTo(x, y + s * .8, x + s * .5, y + s * .6, x + s * .5, y + s * .3); cx.bezierCurveTo(x + s * .5, y, x, y, x, y + s * .3); cx.fill(); }
  (function loop() {
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
    for (const s of S) {
      s.y -= s.vy; s.x += s.vx; s.tw += s.sp;
      if (s.y < -10) { s.y = H + 10; s.x = rnd(0, W); }
      cx.globalAlpha = .18 + .5 * (Math.sin(s.tw) + 1) / 2;
      if (s.heart) { cx.fillStyle = '#f2a7b5'; heart(s.x, s.y, s.r * 4.5); }
      else { cx.fillStyle = '#f1d98a'; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill(); }
    }
    requestAnimationFrame(loop);
  })();
})();


/* =========================================================
   SECTION 0 — loading screen + gift
   ========================================================= */
(() => {
  const list = ['assets/images/' + CONFIG.photos[0].file, 'assets/images/' + CONFIG.photos[1].file, 'assets/images/' + CONFIG.photos[2].file,
    'assets/video/poster1.jpg', 'assets/video/poster2.jpg', 'assets/video/poster3.jpg'];
  const total = list.length + 1; let done = 0, ready = false;
  const bar = $('#loadBar'), txt = $('#loadTxt');
  function tickLoad() {
    done++; const pct = Math.min(100, Math.round(done / total * 100));
    bar.style.width = pct + '%'; txt.textContent = `Preparing your surprise… ${pct}%`;
    if (done >= total) finish();
  }
  function finish() {
    if (ready) return; ready = true;
    bar.style.width = '100%'; txt.textContent = 'Ready';
    setTimeout(() => { $('#load').classList.add('ready'); $('#gift').disabled = false; $('#openBtn').disabled = false; }, 300);
  }
  list.forEach(src => { const i = new Image(); i.onload = i.onerror = tickLoad; i.src = src; });
  const a = $('#bgm'); let counted = false;
  const audioOk = () => { if (!counted) { counted = true; tickLoad(); } };
  a.addEventListener('canplaythrough', audioOk, { once: true }); a.addEventListener('error', audioOk, { once: true });
  if (a.readyState >= 3) audioOk();
  setTimeout(finish, 7000);   // never keep Baba waiting (some phones won't preload audio)

  let opened = false;
  function open() {
    if (opened || !ready) return; opened = true;
    AudioManager.start();                       // started inside the tap: allowed by browsers
    $('#gift').classList.add('opening');
    setTimeout(() => $('#gate').classList.add('open'), 550);
    setTimeout(() => { FX.burst(200, .5, .45); }, 900);
    setTimeout(() => { FX.burst(110, .2, .35, .8); FX.burst(110, .8, .35, .8); }, 1500);
    setTimeout(() => {
      $('#gate').classList.add('done'); document.body.classList.remove('locked');
      AudioManager.show(); if (hasGsap) ScrollTrigger.refresh();
    }, 1900);
    setTimeout(heroIn, 800);
  }
  $('#gift').addEventListener('click', open); $('#openBtn').addEventListener('click', open);
})();


/* =========================================================
   SECTION 1 — hero
   ========================================================= */
$$('[data-split]').forEach(el => { el.innerHTML = [...el.textContent].map(c => `<span class="ch">${esc(c)}</span>`).join(''); });
function heroIn() {
  const chars = $$('.hero-title .ch'), fades = $$('#hero .fade');
  if (reduce) { [...chars, ...fades].forEach(e => e.style.opacity = 1); return; }
  if (hasGsap) {
    const tl = gsap.timeline();
    tl.fromTo(chars, { opacity: 0, y: 50, rotateX: -80, scale: .7 }, { opacity: 1, y: 0, rotateX: 0, scale: 1, duration: .8, ease: 'back.out(2)', stagger: .055 })
      .fromTo(fades, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .18 }, '-=.3');
  } else {
    chars.forEach((c, i) => { c.style.transition = `opacity .6s ${i * .055}s, transform .6s ${i * .055}s`; c.style.transform = 'translateY(40px)'; });
    fades.forEach((f, i) => { f.style.transition = `opacity .9s ${1 + i * .2}s, transform .9s ${1 + i * .2}s`; f.style.transform = 'translateY(20px)'; });
    requestAnimationFrame(() => requestAnimationFrame(() => [...chars, ...fades].forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; })));
  }
}
// balloons
const BC = ['#c2234f', '#d4af37', '#f2a7b5', '#c9a7ff', '#ff7a63', '#f1d98a'];
$('#balloons').innerHTML = Array.from({ length: 12 }, (_, i) =>
  `<span class="bl" style="left:${(i * 8.3 + 3) % 96}%;background:${BC[i % 6]};animation-duration:${12 + (i * 3) % 9}s;animation-delay:-${(i * 1.9) % 12}s;--dx:${(i % 2 ? 1 : -1) * (20 + i * 4)}px;scale:${.6 + (i % 4) * .14}"></span>`).join('');
// countdown
(() => {
  const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((new Date(now.getFullYear(), 11, 25) - today) / 864e5);
  $('#count').textContent = days === 0 ? 'Today is your day, Baba!' : days > 0 && days <= 60 ? `${days} day${days > 1 ? 's' : ''} to go` : '';
})();


/* =========================================================
   SECTION 2 — photo memories
   ========================================================= */
const PH = CONFIG.photos;
$('#album').innerHTML = PH.map((p, i) =>
  `<figure class="pol" role="button" tabindex="0" data-i="${i}" aria-label="Open photo: ${esc(p.caption)}" style="--r:${((i * 37) % 7) - 3}deg">
     <span class="tape" aria-hidden="true"></span>
     <div class="ph"><img src="assets/images/${esc(p.file)}" alt="${esc(p.caption)}" loading="lazy" decoding="async"></div>
     <figcaption>${esc(p.caption)}</figcaption>
   </figure>`).join('');

(() => {
  const cards = $$('.pol');
  if (reduce) { cards.forEach(c => c.style.opacity = 1); return; }
  if (!hasGsap) { cards.forEach(c => io.observe(c)); return; }
  // A different entrance for each photo, so it never feels repetitive
  const EFFECTS = [
    { y: 90, opacity: 0 },                                                   // fade-up
    { x: -140, rotation: -10, opacity: 0 },                                  // slide from left
    { x: 140, rotation: 10, opacity: 0 },                                    // slide from right
    { scale: .55, opacity: 0 },                                              // zoom-in
    { rotationY: 70, rotationX: 10, transformPerspective: 900, opacity: 0 }, // 3D tilt
    { y: -160, rotation: () => rnd(-16, 16), opacity: 0, ease: 'bounce.out', duration: 1.3 } // polaroid drop
  ];
  cards.forEach((el, i) => {
    const from = Object.assign({ duration: 1.1, ease: 'power3.out' }, EFFECTS[i % EFFECTS.length]);
    const endRot = ((i * 37) % 7) - 3;
    gsap.fromTo(el, from, { x: 0, y: 0, scale: 1, rotationY: 0, rotationX: 0, rotation: endRot, opacity: 1, duration: from.duration, ease: from.ease,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    // soft parallax inside the frame
    gsap.fromTo($('img', el), { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    // gentle lift on hover
    el.addEventListener('mouseenter', () => gsap.to(el, { y: -8, rotation: 0, scale: 1.02, duration: .35 }));
    el.addEventListener('mouseleave', () => gsap.to(el, { y: 0, rotation: endRot, scale: 1, duration: .45 }));
  });
  let rt; $$('.pol img').forEach(img => img.addEventListener('load', () => { clearTimeout(rt); rt = setTimeout(() => ScrollTrigger.refresh(), 200); }));
})();

/* lightbox */
const lb = $('#lb'); let li = 0, lbFocus;
function lbShow(i) {
  li = (i + PH.length) % PH.length;
  const img = $('#lbImg'); img.style.animation = 'none'; img.offsetHeight; img.style.animation = '';
  img.src = 'assets/images/' + PH[li].file; img.alt = PH[li].caption;
  $('#lbCap').textContent = PH[li].caption; $('#lbCount').textContent = `${li + 1} / ${PH.length}`;
}
function lbOpen(i) { lbFocus = document.activeElement; lbShow(i); lb.hidden = false; document.body.classList.add('modal'); $('#lbX').focus(); }
function lbClose() { lb.hidden = true; if (lm.hidden && vm.hidden) document.body.classList.remove('modal'); lbFocus && lbFocus.focus(); }
$('#album').addEventListener('click', e => { const c = e.target.closest('.pol'); if (c) lbOpen(+c.dataset.i); });
$('#album').addEventListener('keydown', e => { const c = e.target.closest('.pol'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); lbOpen(+c.dataset.i); } });
$('#lbX').onclick = lbClose; $('#lbP').onclick = () => lbShow(li - 1); $('#lbN').onclick = () => lbShow(li + 1);
lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'FIGURE') lbClose(); });
let tx = 0; lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 45) lbShow(li + (d < 0 ? 1 : -1)); });


/* =========================================================
   VIDEO MODAL (cinematic player)
   ========================================================= */
const vm = $('#vm'), vv = $('#vmVideo'); let vmEnd = null, vmFocus;
VideoManager.register(vv);
function openVideo(v, onEnd) {
  vmFocus = document.activeElement; vmEnd = onEnd;
  vv.poster = v.poster; vv.src = v.src; $('#vmTitle').textContent = v.label.replace('▶', '').trim();
  vm.hidden = false; document.body.classList.add('modal'); $('#vmX').focus();
  const p = vv.play(); if (p) p.catch(() => {});
}
function closeVideo() {
  if (vm.hidden) return;
  vv.pause(); vv.removeAttribute('src'); vv.load();
  vm.hidden = true; VideoManager.sync();
  if (lm.hidden && lb.hidden) document.body.classList.remove('modal');
  vmFocus && vmFocus.focus();
}
vv.addEventListener('ended', () => { const f = vmEnd; vmEnd = null; if (f) f(); setTimeout(closeVideo, 700); });
$('#vmX').onclick = closeVideo;
vm.addEventListener('click', e => { if (e.target === vm) closeVideo(); });


/* =========================================================
   SECTION 3 — letter box
   ========================================================= */
const LETTERS = CONFIG.letters;
const opened = store.get('bday-opened', {});
const watched = store.get('bday-watched', {});
const lm = $('#lm'), paper = $('#paper'); let lmFocus, curLetter = -1;
const hasContent = L => !!(L.text || L.videos);

function renderMailbox() {
  $('#mailbox').innerHTML = LETTERS.map((L, i) => {
    const tag = opened[L.id] ? '<span class="tag opened">Opened ✓</span>' : `<span class="tag">${L.text || L.videos ? 'Tap to open' : 'Coming soon'}</span>`;
    return `<button class="env" data-i="${i}" style="--c:${L.colors[0]};--c2:${L.colors[1]}" aria-label="${esc(L.title)}">
      <div class="body"><div class="flap"></div><div class="seal" aria-hidden="true">${esc(L.seal)}</div></div>
      <h3>${esc(L.title)}</h3><span class="sub2">${esc(L.sub)}</span><br>${tag}</button>`;
  }).join('');
}
renderMailbox();
reveal($$('.env'), { y: 70, opacity: 0, rotation: () => rnd(-6, 6) }, { stagger: .12, trigger: '#mailbox' });

function textHTML(L) {
  return `<div class="ltext">${paras(L.text).map(p => `<p class="pfade">${esc(p)}</p>`).join('')}</div>`;
}
function openLetter(i) {
  const L = LETTERS[i]; curLetter = i; lmFocus = document.activeElement;
  watched[L.id] = watched[L.id] || [];
  let h = `<button class="close" aria-label="Close letter">✕</button><h3>${esc(L.title)}</h3>`;
  if (L.dear && hasContent(L)) h += `<p class="dear pfade">${esc(L.dear)}</p>`;

  if (L.videos) {
    if (L.finale && L.videos.length > 1) h += `<div class="progress"><span id="pTxt"></span><span class="pbar"><i id="pBar"></i></span></div>`;
    h += `<div class="vcards">${L.videos.map((v, k) => `<button class="vcard${watched[L.id][k] ? ' done' : ''}" data-k="${k}">
        <img src="${esc(v.poster)}" alt=""><span class="pl" aria-hidden="true"></span>
        <span class="lab">${esc(v.label)}<small>${watched[L.id][k] ? 'Watched ✓ · tap to watch again' : 'Tap to play'}</small></span></button>`).join('')}</div>`;
  }
  if (L.text) h += textHTML(L);
  if (L.finale) h += `<div id="finaleSlot"></div>`;
  if (!hasContent(L)) h += `<p class="ph-note">${esc(L.placeholder || 'This letter will be added here soon ❤️')}</p>`;
  if (L.sign && L.text && !L.finale) h += `<p class="sign pfade">${esc(L.sign)}</p>`;
  if (L.editable && isOwner) h += `<div class="owner"><button class="btn" id="editL">${L.text ? 'Edit this letter' : 'Write this letter'}</button><small>Only you see this button.</small></div>`;

  paper.innerHTML = h;
  lm.hidden = false; document.body.classList.add('modal');
  $('.close', paper).onclick = closeLetter; $('.close', paper).focus();
  $$('.vcard', paper).forEach(b => b.onclick = () => openVideo(L.videos[+b.dataset.k], () => markWatched(L, +b.dataset.k)));
  const eb = $('#editL'); if (eb) eb.onclick = () => editLetter(i);
  if (L.finale) renderFinale(L, false);
  updateProgress(L);
  softFade($$('.pfade', paper));

  if (!opened[L.id]) { opened[L.id] = 1; store.set('bday-opened', opened); renderMailbox(); $$('.env').forEach(e => { e.style.opacity = 1; e.style.transform = ''; }); }
}
function softFade(els) {
  els.forEach((el, k) => {
    if (reduce) return;
    if (hasGsap) gsap.from(el, { opacity: 0, y: 14, duration: .9, delay: .25 + k * .18, ease: 'power2.out' });
    else { el.style.opacity = 0; el.style.transition = `opacity .9s ${.25 + k * .18}s`; requestAnimationFrame(() => requestAnimationFrame(() => { el.style.opacity = 1; })); }
  });
}
function updateProgress(L) {
  const t = $('#pTxt'); if (!t) return;
  const n = L.videos.filter((_, k) => watched[L.id][k]).length;
  t.textContent = `${n} of ${L.videos.length} watched`;
  $('#pBar').style.width = (n / L.videos.length * 100) + '%';
}
function markWatched(L, k) {
  const first = !watched[L.id][k];
  watched[L.id][k] = 1; store.set('bday-watched', watched);
  if (curLetter < 0 || LETTERS[curLetter] !== L) return;
  const card = $(`.vcard[data-k="${k}"]`, paper);
  if (card) { card.classList.add('done'); $('small', card).textContent = 'Watched ✓ · tap to watch again'; }
  updateProgress(L);
  if (first) renderFinale(L, true);
}
function renderFinale(L, justNow) {
  const slot = $('#finaleSlot'); if (!slot) return;
  const all = (L.videos || []).every((_, k) => watched[L.id][k]);
  if (!all) {
    slot.innerHTML = `<div class="locked"><span class="lockic" aria-hidden="true"></span><span>A little message is hidden here. It opens after you watch ${L.videos.length > 1 ? 'both videos' : 'the video'} to the end.</span></div>`;
    return;
  }
  slot.innerHTML = `<div class="finale"><blockquote id="fq"></blockquote></div><p class="sign" id="fsign" style="opacity:0">${esc(L.sign || '')}</p>`;
  const q = $('#fq'), sign = $('#fsign');
  if (!justNow || reduce) { q.textContent = L.finale; sign.style.opacity = 1; return; }
  // typewriter finale, then the signature fades in
  setTimeout(() => { FX.burst(140, .5, .3, .9); }, 900);
  let n = 0; const caret = document.createElement('span'); caret.className = 'caret';
  q.append(caret);
  const type = () => {
    if (!q.isConnected) return;
    n++; q.textContent = L.finale.slice(0, n); q.append(caret);
    if (n < L.finale.length) setTimeout(type, /[,.]/.test(L.finale[n - 1]) ? 260 : 42);
    else { caret.remove(); sign.style.transition = 'opacity 1.2s'; sign.style.opacity = 1; }
  };
  setTimeout(type, 1000);
  slot.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function closeLetter() {
  if (lm.hidden) return;
  closeVideo();
  lm.hidden = true; paper.innerHTML = ''; curLetter = -1;
  if (lb.hidden && vm.hidden) document.body.classList.remove('modal');
  $$('.env').forEach(e => e.classList.remove('opening'));
  lmFocus && lmFocus.focus();
}
$('#mailbox').addEventListener('click', e => {
  const b = e.target.closest('.env'); if (!b) return;
  b.classList.add('opening'); setTimeout(() => openLetter(+b.dataset.i), reduce ? 0 : 380);
});
lm.addEventListener('click', e => { if (e.target === lm) closeLetter(); });

/* Optional: when this page is hosted on claude.ai, the owner can write Mom's and
   Himel's letters right on the page (saved online). Opened as a plain file or on
   Netlify this does nothing — just paste the letters into CONFIG above. */
let db = null, isOwner = false;
function editLetter(i) {
  const L = LETTERS[i];
  paper.innerHTML = `<button class="close" aria-label="Close letter">✕</button><h3>${esc(L.title)}</h3>
    <form id="lf" class="lform">
      <label>Greeting<input name="dear" value="${esc(L.dear || '')}" placeholder="Dear Baba,"></label>
      <label>Letter (blank line between paragraphs)<textarea name="text" rows="12" placeholder="Write or paste the letter here…">${esc(L.text || '')}</textarea></label>
      <label>Signature<input name="sign" value="${esc(L.sign || '')}" placeholder="— ${esc(L.sender)}"></label>
      <div class="frow"><button class="btn" type="submit">Save letter</button><button class="btn ghost" type="button" id="cancelE">Cancel</button><span id="saveMsg" aria-live="polite"></span></div>
    </form>`;
  $('.close', paper).onclick = closeLetter; $('#cancelE').onclick = () => openLetter(i);
  $('#lf').onsubmit = async e => {
    e.preventDefault();
    const f = new FormData(e.target), v = { dear: f.get('dear').trim(), text: f.get('text').trim(), sign: f.get('sign').trim() };
    const m = $('#saveMsg'); m.textContent = 'Saving…';
    try { await db.doc('letters/' + L.id).set(v); Object.assign(L, v); renderMailbox(); $$('.env').forEach(x => { x.style.opacity = 1; }); m.textContent = 'Saved'; setTimeout(() => openLetter(i), 500); }
    catch (err) { m.textContent = 'Could not save. Please try again.'; }
  };
}
(async () => {
  if (typeof window.claude === 'undefined' || !window.claude.use) return;
  try { const u = await window.claude.use('user'); isOwner = (await (u && u.isOwner())) || false; } catch (e) {}
  try {
    db = await window.claude.use('db'); if (!db) return;
    for (const L of LETTERS.filter(x => x.editable)) {
      const snap = await db.doc('letters/' + L.id).get();
      const v = snap && typeof snap.data === 'function' ? snap.data() : snap;
      if (v && typeof v === 'object' && v.text) ['dear', 'text', 'sign'].forEach(k => { if (typeof v[k] === 'string') L[k] = v[k]; });
    }
    renderMailbox(); $$('.env').forEach(x => { x.style.opacity = 1; });
  } catch (e) {}
})();


/* =========================================================
   SECTION 4 — birthday cake
   ========================================================= */
const CANDLE_COLORS = ['#8fd3c7', '#d4af37', '#ff7a63', '#c9a7ff', '#f2a7b5'];
const stage = $('#stage'), wishEl = $('#wish'), hint = $('#cakeHint');
let celebrated = false;
function light() {
  $('#candles').innerHTML = CANDLE_COLORS.map(c => `<button class="cd" style="--c:${c}" aria-label="Blow out this candle"><span class="fl"></span><span class="smoke"></span><span class="smoke"></span></button>`).join('');
  wishEl.textContent = ''; stage.classList.remove('out'); celebrated = false;
}
light();
function blow(c) { if (!c.classList.contains('out')) { c.classList.add('out'); check(); } }
function blowAll() { $$('.cd:not(.out)').forEach((c, i) => setTimeout(() => blow(c), i * 130)); }
function check() {
  if ($$('.cd:not(.out)').length || celebrated) return;
  celebrated = true; stage.classList.add('out'); stopMic();
  setTimeout(() => {
    wishEl.textContent = CONFIG.wishMessage;
    if (hasGsap && !reduce) gsap.from(wishEl, { opacity: 0, scale: .7, duration: 1, ease: 'back.out(2)' });
    const r = stage.getBoundingClientRect();
    FX.burst(220, .5, Math.max(.15, Math.min(.8, (r.top + 120) / innerHeight)));
    FX.fireworks(6);
  }, 500);
}
$('#candles').addEventListener('click', e => { const c = e.target.closest('.cd'); if (c) blow(c); });
$('#relight').onclick = () => { stopMic(); light(); hint.textContent = 'Press the button and blow into your phone, or tap each candle.'; };

// Mic blow detection, with tap fallback
let mic = null;
function stopMic() {
  if (!mic) return;
  mic.stream.getTracks().forEach(t => t.stop()); try { mic.ctx.close(); } catch (e) {}
  clearTimeout(mic.timer); mic = null;
  $('#blowBtn').classList.remove('listening');
  AudioManager.restoreMusic();
}
$('#blowBtn').onclick = async () => {
  if (mic) return;
  if (!$$('.cd:not(.out)').length) light();
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('no mic');
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const an = ctx.createAnalyser(); an.fftSize = 1024; ctx.createMediaStreamSource(stream).connect(an);
    mic = { stream, ctx, timer: setTimeout(() => { stopMic(); hint.textContent = 'No worries — tap the candles to blow them out.'; }, 15000) };
    AudioManager.duckMusic();
    $('#blowBtn').classList.add('listening');
    hint.textContent = 'Close your eyes, make a wish… now blow! 🌬️';
    const buf = new Float32Array(an.fftSize); let loud = 0;
    (function listen() {
      if (!mic) return;
      an.getFloatTimeDomainData(buf);
      let sum = 0; for (const x of buf) sum += x * x;
      const rms = Math.sqrt(sum / buf.length);
      loud = rms > 0.14 ? loud + 1 : Math.max(0, loud - 1);
      if (loud > 5) { blowAll(); hint.textContent = 'Wooosh! 🎉'; return stopMic(); }
      requestAnimationFrame(listen);
    })();
  } catch (e) {
    // microphone not available or not allowed: blow them out with the tap
    blowAll();
  }
};


/* =========================================================
   SECTION 5 — thank you
   ========================================================= */
$('#thanksText').innerHTML = CONFIG.thanks.map(p => `<p>${esc(p)}</p>`).join('');
$('#signoff').textContent = CONFIG.signoff;
$('#reasons').innerHTML = CONFIG.reasons.map(([t, s, d]) =>
  `<div class="rs glass"><svg viewBox="0 0 34 34" fill="none" stroke="#f1d98a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg><b>${esc(t)}</b><span>${esc(s)}</span></div>`).join('');
reveal($$('#thanksText p'), { y: 30, opacity: 0 }, { stagger: .2, trigger: '#thanksText' });
reveal($$('.rs'), { y: 40, opacity: 0, scale: .94 }, { stagger: .12, trigger: '#reasons' });
reveal($$('.head'), { y: 36, opacity: 0 });
// final slow confetti + sparkles, once
(() => {
  const so = $('#signoff'); let done = false;
  new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting && !done) { done = true; ob.disconnect(); FX.rain(5000); setTimeout(() => FX.fireworks(3), 800); } }), { threshold: .6 }).observe(so);
})();


/* ---------- keyboard: Esc closes the top-most layer ---------- */
addEventListener('keydown', e => {
  if (!lb.hidden) { if (e.key === 'ArrowLeft') lbShow(li - 1); if (e.key === 'ArrowRight') lbShow(li + 1); }
  if (e.key !== 'Escape') return;
  if (!vm.hidden) closeVideo(); else if (!lb.hidden) lbClose(); else if (!lm.hidden) closeLetter();
});

})();
