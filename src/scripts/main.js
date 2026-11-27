// Animations du site. Tout est décoratif : sans ce script, le contenu reste lisible et utilisable.

const root = document.documentElement;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => t * t * (3 - 2 * t);
const absTop = (el) => el.getBoundingClientRect().top + scrollY;
const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

const BASE = '#4d9fff';
let vw = innerWidth;
let vh = innerHeight;

/* ---- La couleur d'accent suit le projet survolé ---- */
let targetRgb = hexToRgb(BASE);
const rgb = [...targetRgb];
const setAccent = (hex) => { root.style.setProperty('--accent', hex); targetRgb = hexToRgb(hex); };

/* ---- Accordéon des projets : un seul ouvert à la fois, au clic, au survol (souris) ou au clavier.
   La couleur suit le projet survolé, sinon celui qui a le focus, sinon celui qui est ouvert. ---- */
const rows = $$('.acc');
const syncAccent = () => {
  const row = rows.find((r) => r.classList.contains('hov')) ?? rows.find((r) => r.querySelector(':focus-visible')) ?? rows.find((r) => r.classList.contains('open'));
  setAccent(row ? row.dataset.c : BASE);
};
const closeOthers = (keep) => rows.forEach((r) => {
  if (r === keep || !r.classList.contains('open')) return;
  r.classList.remove('open');
  r.querySelector('.head').setAttribute('aria-expanded', 'false');
});
rows.forEach((row) => {
  const head = row.querySelector('.head');
  head.addEventListener('click', () => {
    closeOthers(row);
    head.setAttribute('aria-expanded', String(row.classList.toggle('open')));
    syncAccent();
  });
  // Le survol ne compte que pour la souris : au doigt, il resterait collé après le tap.
  row.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse') return; closeOthers(row); row.classList.add('hov'); syncAccent(); });
  row.addEventListener('pointerleave', () => { row.classList.remove('hov'); syncAccent(); });
  row.addEventListener('focusin', () => { closeOthers(row); syncAccent(); });
  row.addEventListener('focusout', () => setTimeout(syncAccent));
});

/* ---- Nom : la graisse des lettres réagit au curseur. Chaque lettre garde une largeur fixe. ---- */
const h1 = $('h1');
const letters = $$('.l');
function lockLetters() {
  const fontSize = parseFloat(getComputedStyle(h1).fontSize);
  letters.forEach((l) => { l.style.width = ''; l.style.setProperty('--p', 0); });
  const widths = letters.map((l) => l.getBoundingClientRect().width);
  letters.forEach((l, i) => { l.style.width = `${(widths[i] / fontSize).toFixed(4)}em`; });
}
document.fonts.ready.then(lockLetters);

/* ---- Fond du hero : des traits qui s'orientent vers le curseur ---- */
const canvas = $('#field');
const ctx = canvas.getContext('2d');
let W = 0, H = 0, mx = 0, my = 0, px = 0, py = 0, moved = false, heroVisible = true, drawing = false;
function sizeField() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = canvas.clientWidth; H = canvas.clientHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function drawField(t) {
  drawing = false;
  if (!moved) { mx = W / 2 + Math.cos(t * 0.0004) * W * 0.32; my = H / 2 + Math.sin(t * 0.0006) * H * 0.3; }
  px += (mx - px) * 0.12; py += (my - py) * 0.12;
  for (let i = 0; i < 3; i++) rgb[i] += (targetRgb[i] - rgb[i]) * 0.1;
  const color = rgb.map(Math.round).join(',');
  const gap = W < 760 ? 30 : 36;
  const radius = Math.max(240, W * 0.2);
  ctx.clearRect(0, 0, W, H);
  ctx.lineCap = 'round';
  for (let y = gap / 2; y < H; y += gap) {
    for (let x = gap / 2; x < W; x += gap) {
      const dx = px - x, dy = py - y;
      const k = clamp(1 - Math.hypot(dx, dy) / radius);
      const idle = Math.sin(x * 0.004 + t * 0.0004) + Math.cos(y * 0.005 - t * 0.0003);
      const angle = idle * (1 - k) + Math.atan2(dy, dx) * k;
      const len = 3 + k * k * 11;
      ctx.strokeStyle = k > 0.02 ? `rgba(${color},${0.1 + k * 0.85})` : 'rgba(242,238,229,.09)';
      ctx.lineWidth = 1 + k * 1.2;
      ctx.beginPath();
      ctx.moveTo(x - Math.cos(angle) * len, y - Math.sin(angle) * len);
      ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
      ctx.stroke();
    }
  }
  loopField();
}
function loopField() {
  if (drawing || !heroVisible || reduce) return;
  drawing = true;
  requestAnimationFrame(drawField);
}
new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; loopField(); }).observe(canvas);
addEventListener('pointermove', (e) => {
  const rect = canvas.getBoundingClientRect();
  moved = true; mx = e.clientX - rect.left; my = e.clientY - rect.top;
  if (reduce || !heroVisible) return;
  const radius = vw * 0.22;
  for (const l of letters) {
    const b = l.getBoundingClientRect();
    const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
    l.style.setProperty('--p', clamp(1 - d / radius).toFixed(3));
  }
}, { passive: true });

/* ---- Avion : il arrive avec le gros CTA, tourne autour, puis se plante dans le footer ----
   Le crash se déclenche quand le nez touche réellement le bord du footer. */
const sky = $('#sky'), flight = $('#flight'), tail = $('#tail'), plane = $('#plane'), footer = $('#footer');
let flightLen = 1, flightStart = 0, flightEnd = 1, progress = 0, hit = null;
function buildFlight() {
  vw = innerWidth; vh = innerHeight;
  sky.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
  const P = (x, y) => `${(x * vw).toFixed(1)},${(y * vh).toFixed(1)}`;
  // Il arrive par le haut et descend en une seule courbe jusque sous l'écran.
  // Le footer monte à sa rencontre : le crash a lieu là où ils se croisent.
  const d = `M${P(0.7, -0.14)}C${P(0.92, 0.08)} ${P(0.5, 0.26)} ${P(0.6, 0.48)}C${P(0.68, 0.66)} ${P(0.8, 0.82)} ${P(0.76, 1.12)}`;
  flight.setAttribute('d', d);
  tail.setAttribute('d', d);
  flightLen = flight.getTotalLength();
  const maxScroll = root.scrollHeight - vh;
  flightEnd = Math.max(1, Math.min(maxScroll, absTop(footer) - vh * 0.35));
  flightStart = Math.min(flightEnd - 300, absTop($('.cta-big')) - vh * 0.62);
}
for (let i = 0; i < 14; i++) {
  const shard = document.createElement('i');
  shard.className = 'shard';
  const angle = Math.PI * (0.08 + Math.random() * 0.84);
  const dist = 80 + Math.random() * 190;
  shard.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
  shard.style.setProperty('--dy', `${20 + Math.sin(angle) * dist * 0.7}px`);
  shard.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
  shard.style.animationDelay = `${Math.random() * 0.06}s`;
  footer.append(shard);
}
function flyPlane() {
  const target = clamp((scrollY - flightStart) / (flightEnd - flightStart));
  progress += (target - progress) * 0.16;
  const visible = progress > 0.001;
  plane.style.opacity = visible ? 1 : 0;
  tail.style.opacity = visible ? '' : 0;
  if (!visible) {
    hit = null;
    footer.classList.remove('crashed');
    sky.classList.remove('stuck');
    return Math.abs(target - progress) > 0.0005;
  }
  const l = progress * flightLen;
  const p = flight.getPointAtLength(l);
  const a = flight.getPointAtLength(Math.max(0, l - 2));
  const b = flight.getPointAtLength(Math.min(flightLen, l + 2));
  const rot = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  const scale = (vw < 760 ? 0.6 : 1) * (1.7 - progress * 0.7);
  const edge = footer.getBoundingClientRect().top + 16;
  if (progress > 0.3 && p.y >= edge) hit ??= { x: p.x, rot }; else hit = null;
  plane.setAttribute('transform', hit
    ? `translate(${hit.x},${edge}) rotate(${hit.rot}) scale(${scale})`
    : `translate(${p.x},${p.y}) rotate(${rot}) scale(${scale})`);
  const tailLen = Math.min(360, flightLen * 0.3);
  tail.style.strokeDasharray = `${tailLen} ${flightLen + tailLen}`;
  tail.style.strokeDashoffset = tailLen - l;
  sky.classList.toggle('front', progress > 0.3);
  if (hit && !footer.classList.contains('crashed')) footer.style.setProperty('--ix', `${hit.x}px`);
  footer.classList.toggle('crashed', Boolean(hit));
  sky.classList.toggle('stuck', Boolean(hit));
  return Math.abs(target - progress) > 0.0005;
}

/* ---- Monogramme : les quatre pièces du logo dérivent, puis s'assemblent avant le contact ---- */
const mono = $('#mono');
const pieces = [...mono.querySelectorAll('polygon')];
const scatter = [[-38, -22, -50], [16, 30, 75], [42, -30, 40], [30, 26, -110]]; // dx, dy, rotation de départ
let assembled = 0;
function moveMonogram() {
  const target = clamp(scrollY / Math.max(1, flightStart - vh * 0.35));
  assembled += (target - assembled) * 0.17;
  const k = 1 - ease(assembled);
  pieces.forEach((piece, i) => {
    const [dx, dy, r] = scatter[i];
    piece.setAttribute('transform', `translate(${dx * k},${dy * k + Math.sin(scrollY * 0.004 + i) * 2 * k}) rotate(${r * k},32,32)`);
  });
  mono.style.setProperty('--fill', (clamp((assembled - 0.9) / 0.1) * 0.26 + 0.04).toFixed(3));
  mono.style.opacity = progress > 0.08 ? 0 : clamp(assembled * 4 + 0.25);
  return Math.abs(target - assembled) > 0.0005;
}

/* ---- Rail de sections + phrase d'« À propos » qui s'allume mot à mot ---- */
const sections = [$('.hero'), $('#about'), $('#work'), $('#contact')];
const ticks = $$('.rail a');
const statement = $('.statement');
const words = [...statement.querySelectorAll('span')];
let current = -1;
function updateReading() {
  let index = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * 0.5) index = i; });
  if (index !== current) { current = index; ticks.forEach((tick, i) => tick.classList.toggle('on', i === index)); }
  const rect = statement.getBoundingClientRect();
  const t = clamp((vh * 0.88 - rect.top) / (vh * 0.5 + rect.height));
  words.forEach((w, i) => { w.style.opacity = 0.15 + clamp(t * words.length * 1.15 - i) * 0.85; });
}

/* ---- Boucle : ne tourne que pendant le scroll, le temps que les mouvements se posent ---- */
let ticking = false;
function frame() {
  ticking = false;
  const flying = flyPlane();
  const assembling = moveMonogram();
  updateReading();
  if (flying || assembling) kick();
}
function kick() {
  if (ticking || reduce) return;
  ticking = true;
  requestAnimationFrame(frame);
}
addEventListener('scroll', kick, { passive: true });
addEventListener('resize', () => { sizeField(); buildFlight(); lockLetters(); kick(); });
new ResizeObserver(() => { buildFlight(); kick(); }).observe(document.body);

/* ---- Divers ---- */
const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.08 });
$$('.reveal').forEach((el) => io.observe(el));

const clock = $('#clock');
const tick = () => { clock.textContent = new Intl.DateTimeFormat('fr-CH', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Zurich' }).format(new Date()); };
tick();
setInterval(tick, 30000);

const copy = $('#copy');
const copyLabel = copy.textContent;
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(copy.dataset.email); copy.textContent = copy.dataset.done; } catch { copy.textContent = copy.dataset.email; }
  setTimeout(() => { copy.textContent = copyLabel; }, 2000);
});

sizeField();
buildFlight();
loopField();
kick();
