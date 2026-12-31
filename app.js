const $ = s => document.querySelector(s), body = document.body;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, ms));
let busy = false;

function pick() {
  const total = RESULTS.reduce((s, r) => s + r.weight, 0);
  let n = crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32 * total;
  return RESULTS.find(r => (n -= r.weight) < 0) || RESULTS[0];
}
function show(r) {
  $('#result').className = 'result ' + r.id;
  $('.rank').textContent = r.rank;
  $('.items').replaceChildren(...r.lines.map((t, i) => {
    const p = document.createElement('p'), b = document.createElement('b'), v = document.createElement('span');
    b.textContent = LABELS[i]; v.textContent = t; p.append(b, v); return p;
  }));
  const text = `2027年のおみくじ、${r.rank}でした！\n\n` + r.lines.map((t, i) => `${LABELS[i]}　${t}`).join('\n') + '\n\n';
  $('#post').href = 'https://x.com/intent/post?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(`${BASE}${r.id}/`);
}
async function draw() {
  if (busy || body.classList.contains('open')) return;
  busy = true;
  const r = window.nextResult ? window.nextResult() : pick();
  show(r);
  if (!calm) {
    body.classList.add('shaking'); await wait(1000); body.classList.remove('shaking');
    body.classList.add('rising'); await wait(620);
  }
  body.classList.remove('rising'); body.classList.add('open');
  if (r.id === 'daikichi' && !calm) burst();
  busy = false;
}
$('#draw').onclick = draw;
$('#again').onclick = () => { body.classList.remove('open'); $('#draw').focus({preventScroll: true}); };

// 雪と、大吉の金色の紙吹雪
const cv = $('#fx'), cx = cv.getContext('2d');
let W, H, bits = [];
const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); };
addEventListener('resize', size); size();
const rnd = (a, b) => a + Math.random() * (b - a);
const snow = Array.from({length: calm ? 0 : 46}, () => ({x: rnd(0, 1), y: rnd(0, 1), r: rnd(.8, 2.6), v: rnd(.03, .08), p: rnd(0, 6)}));
function burst() {
  for (let i = 0; i < 110; i++) bits.push({x: W / 2, y: H * .4, vx: rnd(-1, 1) * W * .9, vy: rnd(-1.3, -.2) * H * .8, w: rnd(4, 10), a: rnd(0, 6), s: rnd(-9, 9), c: ['#ffd76a', '#f3b63a', '#fff1c2', '#e2402f'][i % 4], t: 0});
}
let last = performance.now();
(function tick(now) {
  const dt = Math.min((now - last) / 1000 || 0, .05); last = now;
  cx.clearRect(0, 0, W, H); cx.fillStyle = '#ffffffb0';
  for (const s of snow) { s.y += s.v * dt; if (s.y > 1.02) { s.y = -.02; s.x = Math.random(); } cx.beginPath(); cx.arc((s.x + Math.sin(now / 1400 + s.p) * .012) * W, s.y * H, s.r, 0, 7); cx.fill(); }
  bits = bits.filter(b => b.t < 2.6);
  for (const b of bits) { b.t += dt; b.vy += H * 1.5 * dt; b.vx *= 1 - 1.6 * dt; b.x += b.vx * dt; b.y += Math.min(b.vy, H * .45) * dt; b.a += b.s * dt;
    cx.save(); cx.translate(b.x, b.y); cx.rotate(b.a); cx.scale(1, Math.cos(b.a * 1.7)); cx.globalAlpha = Math.min(1, (2.6 - b.t) * 2); cx.fillStyle = b.c; cx.fillRect(-b.w / 2, -b.w / 3, b.w, b.w * .66); cx.restore(); }
  if (!calm) requestAnimationFrame(tick);
})(last);
