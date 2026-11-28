/* ================= Settings ================= */

const START_DATE = new Date(2024, 11, 20, 0, 0, 0);       // 20/12/2024
const ANNIVERSARY = new Date(2026, 11, 20, 0, 0, 0);      // 20/12/2026
const FUTURE_LETTER_DATE = new Date(2027, 11, 20, 0, 0, 0); // 20/12/2027

const PHOTOS = [
  { file: "photo-01.jpg", cap: "Joj b lbyad, 9alb wa7ed 🤍" },
  { file: "photo-04.jpg", cap: "Chems kat3ref smitek ☀️" },
  { file: "photo-05.jpg", cap: "Rose? La… Samia 🌸" },
  { file: "photo-06.jpg", cap: "Lwrd ghar menek" },
  { file: "photo-02.jpg", cap: "Ras l fo9 ✌️" },
  { file: "photo-07.jpg", cap: "Golden hour, golden girl" },
  { file: "photo-09.jpg", cap: "Amira bla taj 👑" },
  { file: "photo-08.jpg", cap: "Nour 3la nour" },
  { file: "photo-10.jpg", cap: "Bab l7ob mfto7" },
  { file: "photo-03.jpg", cap: "Hna… bla filtre" },
  { file: "photo-11.jpg", cap: "Style o 3lamn kiji" },
  { file: "photo-12.jpg", cap: "Lil zwin b sbabek 🌙" },
  { file: "photo-13.jpg", cap: "Klik… w ana dbt fk 📸" },
  { file: "photo-14.jpg", cap: "F kol tswira fiha nti mnawra" },
];

const LANGS = [
  ["I love you", 1.3], ["Je t'aime", 1.5], ["Te quiero", 1.1], ["Ti amo", 1.3], ["Ich liebe dich", 1],
  ["Eu te amo", 1.1], ["Seni seviyorum", 1], ["我爱你", 1.5], ["사랑해", 1.2], ["愛してる", 1.1],
  ["Я тебя люблю", 1], ["Σ' αγαπώ", 1.1], ["Ana ba7ebek", 1.2], ["Kocham cię", 1], ["Ik hou van jou", .95],
  ["Mahal kita", 1], ["Jeg elsker deg", .95],
];

const REASONS = [
  "Dhektek… katbeddel nhari kaml f tanya.",
  "3inik fihom ldar dyali.",
  "7it nti sadi9a dyali 9bel ma tkouni 7bibti.",
  "Sbrek 3liya, 7ta f l'ayam s3ab.",
  "Katfhmini bla ma ngoul walo.",
  "Katkhllini nwelli wa7ed a7ssen.",
  "9lbek kbiir o fih ana kndoor.",
  "Kat3tini lhedra li kont m7taj, f lw9t li kont m7tajha.",
  "Dik dhka dyalek f awel tswira dyalna 🤍",
  "Katfekri fina bjoj, machi ghir f rassek.",
  "7it m3ak, l7aja l3adiya katwelli dkra.",
  "7it nti… nti. W ma kaynach b7alek.",
];

const STARS = [
  { x: 18, y: 22, t: "Nti njma dyali f lyali lmdlmin." },
  { x: 46, y: 12, t: "Kol mra katdhki, kidawi 9albi." },
  { x: 80, y: 20, t: "M3ak, l'ayam kat douz dghya." },
  { x: 64, y: 40, t: "Kanfker fik 9bel man3es, w mli kanfi9." },
  { x: 28, y: 48, t: "Nti a7ssen « sba7 lkhir » f nhari." },
  { x: 86, y: 58, t: "Lhedra m3ak hiya ra7a dyali." },
  { x: 12, y: 70, t: "Nti lmalja2 dyali f had dnya." },
  { x: 50, y: 66, t: "Kol dkra m3ak kankhbbiha f 9albi." },
  { x: 72, y: 84, t: "Ila kan l7ob njma… nti sma kamla." },
  { x: 34, y: 88, t: "W ana m3ak, kolchi momkin." },
];

const DREAMS = [
  ["🤝", "Ntjm3o", "W ma tb9ach lmasafa binatna"],
  ["✈️", "Nsafro bjoj", "N3erfo blayes jdad m3a ba3d"],
  ["🏡", "Dar sghira dyalna", "3amra b dhk w b l7nan"],
  ["📸", "Album dyal dkriyat", "Kol 3am, tsawer jdad"],
  ["🎂", "Mnflto ta 3iid ga3 a3yad", "20/12 kol 3am, m3a ba3d"],
  ["🌙", "Nchoufo l9mar bjoj", "Mn nfs lblassa, machi mn b3id"],
];

const COUPONS = [
  ["🤗", "Bon pour 1 t3ni9a twila", "Valable f ay w9t"],
  ["🍦", "Bon pour 1 sortie", "Nti li katkhtari fin"],
  ["🕊️", "Bon pour sma7 f 1 dda3wa", "Bla ma nzid nhder fiha 😅"],
  ["📞", "Bon pour 1 appel 7ta l sba7", "Ila wa7chtini bzaf"],
  ["🎁", "Bon pour 1 cadeau sghir", "Surprise mni"],
  ["💬", "Bon pour 1 compliment kol nhar", "Pendant 1 mois kaml"],
];

/* ============================================ */

const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, "0");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const forceParty = location.hash === "#fete";
const fmt = (n) => Math.floor(n).toLocaleString("fr-FR");
const daysUntil = (d) => Math.max(0, Math.ceil((d - new Date()) / 86400000));
const buzz = (ms = 15) => { try { if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(ms); } catch (e) {} };

const gf = $("gfonts"); if (gf) gf.media = "all";

let toastTimer;
function toast(msg, ms = 2600) {
  const t = $("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), ms);
}

/* ---------- saved progress (stays on her phone) ---------- */
const STORE_KEY = "samia-2-ans:v1";
const store = (() => { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; } })();
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} }
const listOf = (k) => (Array.isArray(store[k]) ? store[k] : (store[k] = []));
function remember(k, v) { const l = listOf(k); if (!l.includes(v)) { l.push(v); save(); } }
function forget(k, v) { const l = listOf(k), i = l.indexOf(v); if (i > -1) { l.splice(i, 1); save(); } }

/* ---------- sticker album ---------- */
const STICKERS = [
  ["ticket", "🎟️", "Ticket m5errbech"],
  ["game", "🧩", "Rb7ti l3ba"],
  ["quiz", "🧠", "Quiz kaml"],
  ["jar", "🫙", "Ga3 sbab"],
  ["hug", "🤗", "T3ni9a wslat"],
  ["sky", "🌌", "9alb d njoum"],
  ["wheel", "🎡", "Dawwerti roue"],
  ["openwhen", "💌", "7elliti bra"],
  ["promises", "✍️", "Wa3dat msaniyin"],
  ["candles", "🎂", "Tfiti chm3at"],
  ["yes", "❤️", "Gouliti « ah »"],
  ["secret", "🤫", "L9iti sir"],
  ["puzzle", "🖼️", "Puzzle kaml"],
  ["catch", "🧺", "15 9alb f sla"],
  ["cookie", "🥠", "Ftira mhrrsa"],
  ["booth", "📷", "Selfie b cadre"],
];
function renderStickers() {
  const got = listOf("stickers"), box = $("stickers");
  if (!box) return;
  box.innerHTML = "";
  STICKERS.forEach(([id, e, label]) => {
    const s = document.createElement("div");
    const has = got.includes(id);
    s.className = "sticker" + (has ? " got" : "");
    s.innerHTML = `<span>${has ? e : "?"}</span><small>${has ? label : "…"}</small>`;
    box.appendChild(s);
  });
  const n = STICKERS.filter(([id]) => got.includes(id)).length;
  $("st-count").textContent = n; $("st-total").textContent = STICKERS.length;
  if (n === STICKERS.length) $("st-msg").textContent = "L9iti kolchi! Nti batala dyal l carnet 🏆 W l cadeau l kbir? Ana 😌";
  else if (n) $("st-msg").textContent = `Ba9i ${STICKERS.length - n} mkhbyin f l carnet… 9elbi 3lihom 👀`;
}
function earn(id) {
  if (listOf("stickers").includes(id)) return;
  remember("stickers", id);
  const s = STICKERS.find((x) => x[0] === id);
  setTimeout(() => toast(`Sticker jdid: ${s[1]} ${s[2]} (${listOf("stickers").length}/${STICKERS.length})`, 3200), 900);
  renderStickers();
}

/* ---------- confetti + fireworks ---------- */
const canvas = $("confetti"), ctx = canvas.getContext("2d");
let parts = [], raf = null;
function sizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
sizeCanvas(); addEventListener("resize", sizeCanvas);
const COLORS = ["#b3263a", "#d6455a", "#c9a26b", "#b98478", "#e7a1a8", "#fff8ef", "#ead2b0"];
function heart(s) {
  ctx.beginPath(); ctx.moveTo(0, s * .3);
  ctx.bezierCurveTo(0, 0, -s * .5, 0, -s * .5, s * .3);
  ctx.bezierCurveTo(-s * .5, s * .6, 0, s * .8, 0, s);
  ctx.bezierCurveTo(0, s * .8, s * .5, s * .6, s * .5, s * .3);
  ctx.bezierCurveTo(s * .5, 0, 0, 0, 0, s * .3); ctx.fill();
}
function burst(count = 120, oy = .4, ox = .5, power = 1) {
  if (reduceMotion) return;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2, sp = (3 + Math.random() * 8) * power;
    parts.push({ x: innerWidth * ox, y: innerHeight * oy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 4 * power,
      s: 6 + Math.random() * 8, rot: Math.random() * 6, vr: (Math.random() - .5) * .3,
      c: COLORS[(Math.random() * COLORS.length) | 0], h: Math.random() < .5, life: 0 });
  }
  if (!raf) loop();
}
function fireworks() {
  [[.25, .3], [.75, .25], [.5, .45], [.3, .6], [.7, .55]].forEach(([x, y], i) => setTimeout(() => burst(70, y, x, .8), i * 380));
}
function loop() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  parts.forEach((p) => {
    p.vy += .2; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, 1 - p.life / 200);
    if (p.h) { ctx.translate(0, -p.s / 2); heart(p.s * 1.3); } else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
    ctx.restore();
  });
  parts = parts.filter((p) => p.y < innerHeight + 40 && p.life < 200);
  raf = parts.length ? requestAnimationFrame(loop) : (ctx.clearRect(0, 0, innerWidth, innerHeight), null);
}

/* ---------- gate: typewriter + scratch ticket ---------- */
const gate = $("gate");
function openBook() {
  gate.classList.add("gone");
  document.body.classList.remove("locked");
  buzz(30); burst(140, .4);
  setTimeout(layoutMap, 300);
}
(function typewriter() {
  const el = $("typed"), text = el.getAttribute("aria-label");
  let i = 0;
  const step = () => { el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(step, 70); else el.classList.add("done"); };
  setTimeout(step, 400);
})();

const sc = $("scratch"), sctx = sc.getContext("2d", { willReadFrequently: true });
let scratched = false, moves = 0, lastPt = null;
function paintScratch() {
  const r = sc.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
  sc.width = r.width * dpr; sc.height = r.height * dpr; sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const g = sctx.createLinearGradient(0, 0, r.width, r.height);
  g.addColorStop(0, "#d9b77a"); g.addColorStop(.5, "#f2d7a0"); g.addColorStop(1, "#c99a55");
  sctx.fillStyle = g; sctx.fillRect(0, 0, r.width, r.height);
  sctx.fillStyle = "rgba(255,255,255,.35)";
  for (let i = 0; i < 40; i++) { sctx.font = `${10 + Math.random() * 10}px serif`; sctx.fillText("♥", Math.random() * r.width, Math.random() * r.height); }
  sctx.fillStyle = "#6f4a2a"; sctx.textAlign = "center";
  sctx.font = "700 26px Caveat, 'Segoe Print', cursive";
  sctx.fillText("Kherbchi hna ✨", r.width / 2, r.height / 2 + 8);
}
function scratchAt(x, y) {
  sctx.globalCompositeOperation = "destination-out";
  sctx.lineWidth = 44; sctx.lineCap = "round";
  if (lastPt) { sctx.beginPath(); sctx.moveTo(lastPt.x, lastPt.y); sctx.lineTo(x, y); sctx.stroke(); }
  sctx.beginPath(); sctx.arc(x, y, 22, 0, Math.PI * 2); sctx.fill();
  sctx.globalCompositeOperation = "source-over";
  lastPt = { x, y };
  if (++moves % 10 === 0) checkScratch();
}
function checkScratch() {
  if (scratched) return;
  const d = sctx.getImageData(0, 0, sc.width, sc.height).data;
  let clear = 0, total = 0;
  for (let i = 3; i < d.length; i += 4 * 24) { total++; if (d[i] < 40) clear++; }
  if (clear / total > .45) revealTicket();
}
function revealTicket() {
  if (scratched) return;
  scratched = true;
  sc.classList.add("cleared"); buzz(40); burst(90, .45);
  $("gate-hint").hidden = true; $("skip-scratch").hidden = true; $("open-book").hidden = false;
  earn("ticket");
}
const pt = (e) => { const r = sc.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
let scratching = false;
sc.addEventListener("pointerdown", (e) => { scratching = true; try { sc.setPointerCapture(e.pointerId); } catch (_) {} lastPt = null; const p = pt(e); scratchAt(p.x, p.y); });
sc.addEventListener("pointermove", (e) => { if (scratching) { const p = pt(e); scratchAt(p.x, p.y); } });
["pointerup", "pointercancel", "pointerleave"].forEach((t) => sc.addEventListener(t, () => { scratching = false; lastPt = null; checkScratch(); }));
$("open-book").addEventListener("click", openBook);
$("skip-scratch").addEventListener("click", revealTicket);
setTimeout(() => { if (!scratched) $("skip-scratch").hidden = false; }, 7000);
requestAnimationFrame(paintScratch);
if (document.fonts) document.fonts.ready.then(() => { if (!scratched && moves === 0) paintScratch(); });
if (location.hash) { gate.classList.add("gone"); document.body.classList.remove("locked"); }

/* ---------- scroll progress + reveal ---------- */
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("hp").style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  drawMap();
}
addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
document.querySelectorAll(".page > :not(.map):not(.sky)").forEach((el) => el.classList.add("fx"));
document.querySelectorAll(".stop").forEach((el) => el.classList.add("fx"));
const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .1 });
document.querySelectorAll(".fx").forEach((el) => io.observe(el));

/* ---------- counters ---------- */
function diffParts(from, to) {
  let y = to.getFullYear() - from.getFullYear(), m = to.getMonth() - from.getMonth(), d = to.getDate() - from.getDate();
  let h = to.getHours() - from.getHours(), min = to.getMinutes() - from.getMinutes(), s = to.getSeconds() - from.getSeconds();
  if (s < 0) { s += 60; min--; } if (min < 0) { min += 60; h--; } if (h < 0) { h += 24; d--; }
  if (d < 0) { d += new Date(to.getFullYear(), to.getMonth(), 0).getDate(); m--; } if (m < 0) { m += 12; y--; }
  return { y, m, d, h, min, s };
}
const partyTime = () => forceParty || new Date() >= ANNIVERSARY;
function tick() {
  const now = new Date(), ms = now - START_DATE, p = diffParts(START_DATE, now);
  $("c-years").textContent = p.y; $("l-years").textContent = p.y > 1 ? "ans" : "3am";
  $("c-months").textContent = p.m; $("c-days").textContent = p.d;
  $("c-hours").textContent = pad(p.h); $("c-mins").textContent = pad(p.min); $("c-secs").textContent = pad(p.s);
  const days = ms / 86400000;
  $("c-total").textContent = fmt(days);
  $("n-beats").textContent = fmt(ms / 60000 * 72);
  $("n-weeks").textContent = fmt(days / 7);
  $("n-nights").textContent = fmt(days);
  $("n-hours").textContent = fmt(ms / 3600000);

  if (partyTime()) { $("cd-wait").hidden = true; $("cd-now").hidden = false; }
  else {
    const secs = Math.floor((ANNIVERSARY - now) / 1000);
    $("cd-days").textContent = Math.floor(secs / 86400);
    $("cd-hours").textContent = pad(Math.floor(secs / 3600) % 24);
    $("cd-mins").textContent = pad(Math.floor(secs / 60) % 60);
    $("cd-secs").textContent = pad(secs % 60);
  }
  $("bottle-days").textContent = fmt(daysUntil(FUTURE_LETTER_DATE));
}
tick(); setInterval(tick, 1000);

/* ---------- easter egg: tap "&" five times ---------- */
let ampTaps = 0, ampTimer;
$("secret-amp").addEventListener("click", (e) => {
  const el = e.currentTarget; el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); buzz(10);
  ampTaps++; clearTimeout(ampTimer); ampTimer = setTimeout(() => (ampTaps = 0), 1500);
  if (ampTaps >= 5) { ampTaps = 0; $("secret-modal").classList.add("show"); burst(100, .4); buzz([30, 40, 30]); earn("secret"); }
});
document.querySelectorAll(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m || e.target.classList.contains("close")) m.classList.remove("show"); }));
addEventListener("keydown", (e) => {
  if (e.key === "Escape") { document.querySelectorAll(".modal.show").forEach((m) => m.classList.remove("show")); closeLightbox(); closeNav(); }
  if (lb.classList.contains("open") && e.key === "ArrowRight") lbStep(1);
  if (lb.classList.contains("open") && e.key === "ArrowLeft") lbStep(-1);
});

/* ---------- languages ---------- */
const cloud = $("lang-cloud");
LANGS.forEach(([word, size, hl], i) => {
  const s = document.createElement("span");
  s.textContent = word;
  s.style.fontSize = size + "rem";
  s.style.animationDelay = (-(i * .7)) + "s";
  if (hl) s.classList.add("hl", "hand");
  cloud.appendChild(s);
});

/* ---------- love map path ---------- */
const mapWrap = $("map-wrap"), mapSvg = $("map-svg"), dashPath = $("dash-path"), maskPath = $("mask-path");
let mapLen = 0;
function layoutMap() {
  const box = mapWrap.getBoundingClientRect();
  if (!box.width) return;
  const pins = [...mapWrap.querySelectorAll(".pin")].map((p) => { const r = p.getBoundingClientRect(); return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }; });
  const end = mapWrap.querySelector(".map-end").getBoundingClientRect();
  pins.push({ x: end.left - box.left + end.width / 2, y: end.top - box.top });
  let d = `M ${pins[0].x} ${pins[0].y}`;
  for (let i = 1; i < pins.length; i++) {
    const a = pins[i - 1], b = pins[i], my = (a.y + b.y) / 2;
    d += ` C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`;
  }
  mapSvg.setAttribute("width", box.width); mapSvg.setAttribute("height", box.height);
  mapSvg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
  dashPath.setAttribute("d", d); maskPath.setAttribute("d", d);
  mapLen = maskPath.getTotalLength();
  maskPath.style.strokeDasharray = mapLen;
  drawMap();
}
function drawMap() {
  if (!mapLen) return;
  const r = mapWrap.getBoundingClientRect();
  const prog = Math.min(1, Math.max(0, (innerHeight * .75 - r.top) / r.height));
  maskPath.style.strokeDashoffset = mapLen * (1 - prog);
}
addEventListener("resize", layoutMap);
addEventListener("load", layoutMap);
mapWrap.querySelectorAll("img").forEach((img) => img.addEventListener("load", layoutMap));
setTimeout(layoutMap, 500);

/* ---------- swipe deck ---------- */
const deck = $("deck");
const cards = PHOTOS.map((ph, i) => {
  const c = document.createElement("div");
  c.className = "card"; c.dataset.i = i;
  c.innerHTML = `<img src="images/thumbs/${ph.file}" alt="${ph.cap}" draggable="false"><span class="hand">${ph.cap}</span>`;
  deck.appendChild(c);
  return c;
});
let order = cards.map((_, i) => i);
function renderDeck() {
  order.forEach((ci, pos) => {
    const c = cards[ci];
    c.classList.toggle("top", pos === 0);
    c.style.zIndex = 100 - pos;
    c.style.opacity = pos < 4 ? 1 : 0;
    const rot = pos === 0 ? 0 : (ci % 2 ? 1 : -1) * (2 + pos);
    c.style.transform = `translateY(${pos * 8}px) scale(${1 - pos * .04}) rotate(${rot}deg)`;
  });
  $("deck-count").textContent = `${order[0] + 1} / ${PHOTOS.length}`;
}
function nextCard(dir = 1) {
  const top = cards[order[0]];
  top.style.transform = `translateX(${dir * 520}px) rotate(${dir * 30}deg)`;
  top.style.opacity = 0;
  buzz(12);
  setTimeout(() => { order.push(order.shift()); renderDeck(); }, 260);
}
function prevCard() { order.unshift(order.pop()); renderDeck(); buzz(12); }
renderDeck();
let drag = null;
deck.addEventListener("pointerdown", (e) => {
  const top = cards[order[0]];
  if (!top.contains(e.target)) return;
  drag = { x: e.clientX, y: e.clientY, dx: 0, el: top };
  try { top.setPointerCapture(e.pointerId); } catch (_) {}
  top.classList.add("dragging");
});
deck.addEventListener("pointermove", (e) => {
  if (!drag) return;
  drag.dx = e.clientX - drag.x;
  drag.el.style.transform = `translateX(${drag.dx}px) rotate(${drag.dx / 14}deg)`;
});
function endDrag() {
  if (!drag) return;
  const { el, dx } = drag; drag = null; el.classList.remove("dragging");
  if (Math.abs(dx) > 80) nextCard(dx > 0 ? 1 : -1);
  else if (Math.abs(dx) < 6) { renderDeck(); openLightbox(+el.dataset.i); }
  else renderDeck();
}
deck.addEventListener("pointerup", endDrag);
deck.addEventListener("pointercancel", () => { if (drag) { drag.el.classList.remove("dragging"); drag = null; renderDeck(); } });
$("deck-next").addEventListener("click", () => nextCard(1));
$("deck-prev").addEventListener("click", prevCard);

const lb = $("lightbox");
let lbIndex = 0;
function showLb(i) {
  lbIndex = (i + PHOTOS.length) % PHOTOS.length;
  $("lb-img").src = `images/${PHOTOS[lbIndex].file}`; $("lb-cap").textContent = PHOTOS[lbIndex].cap;
}
function openLightbox(i) { showLb(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); }
function closeLightbox() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); }
function lbStep(d) { showLb(lbIndex + d); buzz(8); }
lb.addEventListener("click", closeLightbox);
$("lb-prev").addEventListener("click", (e) => { e.stopPropagation(); lbStep(-1); });
$("lb-next").addEventListener("click", (e) => { e.stopPropagation(); lbStep(1); });
let lbTouch = null;
lb.addEventListener("touchstart", (e) => { lbTouch = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", (e) => {
  if (lbTouch === null) return;
  const dx = e.changedTouches[0].clientX - lbTouch; lbTouch = null;
  if (Math.abs(dx) > 50) { e.preventDefault(); lbStep(dx < 0 ? 1 : -1); }
});

/* ---------- jar of reasons ---------- */
const glass = $("jar-glass");
const jarIcons = ["♥", "💌", "✿", "♥", "❤"];
for (let i = 0; i < 26; i++) {
  const it = document.createElement("i");
  it.textContent = jarIcons[i % jarIcons.length];
  it.style.left = (8 + Math.random() * 78) + "%";
  it.style.bottom = (4 + Math.random() * 62) + "%";
  it.style.color = COLORS[i % 5];
  it.style.transform = `rotate(${Math.random() * 60 - 30}deg)`;
  glass.appendChild(it);
}
let pool = [];
function refillPool() { pool = REASONS.map((_, i) => i).sort(() => Math.random() - .5); }
refillPool();
function pickReason() {
  const jar = $("jar");
  jar.classList.remove("shake"); void jar.offsetWidth; jar.classList.add("shake"); buzz(20);
  if (!pool.length) { refillPool(); toast("Kamlin 💯… walakin 3ndi ktar mn had chi ❤️"); }
  const idx = pool.shift();
  if (!pool.length) earn("jar");
  const note = $("jar-note");
  note.hidden = true; void note.offsetWidth;
  $("jar-text").textContent = REASONS[idx];
  $("jar-num").textContent = `— sbab ${REASONS.length - pool.length}/${REASONS.length}`;
  note.hidden = false;
  $("jar-left").textContent = pool.length;
  const items = glass.querySelectorAll("i:not(.gone)");
  if (items.length > 4) { const it = items[items.length - 1]; it.classList.add("gone"); it.style.opacity = 0; it.style.transform = "translateY(-120px) scale(1.6)"; }
}
$("jar-btn").addEventListener("click", pickReason);
$("jar").addEventListener("click", pickReason);

/* ---------- night sky ---------- */
const sky = $("sky"), lines = $("sky-lines");
let lastStar = null, readCount = 0;
const heartPos = STARS.map((_, i) => {
  const t = (i / STARS.length) * Math.PI * 2;
  const x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x: 50 + x * 2.5, y: 46 - y * 2.6 };
});
STARS.forEach((s, i) => {
  const b = document.createElement("button");
  b.className = "star"; b.textContent = "★";
  b.style.left = s.x + "%"; b.style.top = s.y + "%";
  b.style.animationDelay = (-i * .3) + "s";
  b.setAttribute("aria-label", "Njma " + (i + 1));
  b.addEventListener("click", () => {
    buzz(10);
    $("star-text").textContent = s.t;
    if (b.classList.contains("read") || sky.classList.contains("heart")) return;
    b.classList.add("read"); readCount++;
    if (lastStar) {
      const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
      l.setAttribute("x1", lastStar.x); l.setAttribute("y1", lastStar.y); l.setAttribute("x2", s.x); l.setAttribute("y2", s.y);
      lines.appendChild(l);
    }
    lastStar = s;
    if (readCount === STARS.length) setTimeout(formHeart, 900);
  });
  sky.appendChild(b);
});
function formHeart() {
  lines.innerHTML = "";
  sky.querySelectorAll(".star").forEach((b, i) => { b.style.left = heartPos[i].x + "%"; b.style.top = heartPos[i].y + "%"; });
  sky.classList.add("heart");
  for (let k = 0; k < 30; k++) {
    const t = ((k + .5) / 30) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    const m = document.createElement("span");
    m.className = "mini"; m.textContent = "✦";
    m.style.left = (50 + x * 2.5) + "%"; m.style.top = (46 - y * 2.6) + "%";
    m.style.animationDelay = (1 + k * .04) + "s";
    sky.appendChild(m);
  }
  $("star-text").textContent = "Chofi… ga3 njoum dyali katrsem 9alb wa7ed ❤️";
  setTimeout(() => burst(90, .5), 1200); buzz([20, 60, 20]);
  earn("sky");
}

/* ---------- dreams ---------- */
const dreamList = $("dream-list");
DREAMS.forEach(([e, t, s], i) => {
  const b = document.createElement("button");
  b.className = "dream" + (listOf("dreams").includes(i) ? " on" : "");
  b.innerHTML = `<span class="e">${e}</span><b>${t}</b><small>${s}</small>`;
  b.addEventListener("click", () => {
    const on = b.classList.toggle("on"); buzz(12);
    on ? remember("dreams", i) : forget("dreams", i);
    $("dream-line").classList.toggle("show", !!dreamList.querySelector(".on"));
  });
  dreamList.appendChild(b);
});
$("dream-line").classList.toggle("show", !!dreamList.querySelector(".on"));

/* ---------- coupons ---------- */
const couponList = $("coupon-list");
COUPONS.forEach(([e, t, s], i) => {
  const b = document.createElement("button");
  b.className = "coupon" + (listOf("coupons").includes(i) ? " claimed" : "");
  b.innerHTML = `<span class="left">${e}</span><span class="right"><small>Bon dyal l7ob · Amine</small><b>${t}</b><span>${s}</span></span><span class="used hand">M9tou3 ✓</span>`;
  b.addEventListener("click", () => {
    if (b.classList.contains("claimed")) { toast("Had l bon deja m9tou3 😌"); return; }
    b.classList.add("claimed"); buzz(25); remember("coupons", i);
    toast("Sifti liya screenshot dyal l bon bach nkhlles 😉");
  });
  couponList.appendChild(b);
});

/* ---------- envelope ---------- */
$("env-btn").addEventListener("click", () => { $("envelope").classList.add("open"); buzz(20); burst(60, .5); setTimeout(layoutMap, 100); });

/* ---------- promises ---------- */
const promises = [...document.querySelectorAll(".promise")];
promises.forEach((p, i) => {
  if (listOf("promises").includes(i)) p.classList.add("signed");
  p.addEventListener("click", () => {
    if (p.classList.contains("signed")) return;
    p.classList.add("signed"); buzz(18); remember("promises", i);
    if (promises.every((x) => x.classList.contains("signed"))) { $("promise-done").hidden = false; burst(90, .5); earn("promises"); }
  });
});
if (promises.every((x) => x.classList.contains("signed"))) $("promise-done").hidden = false;

/* ---------- bottle (letter for 2027) ---------- */
$("bottle").addEventListener("click", (e) => {
  const b = e.currentTarget;
  if (new Date() >= FUTURE_LETTER_DATE) { $("future-letter").hidden = false; $("bottle-msg").hidden = true; burst(80, .5); return; }
  b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); buzz(30);
  toast(`Mazal 🔒 ba9i ${fmt(daysUntil(FUTURE_LETTER_DATE))} nhar… sbri 😉`);
});

/* ---------- candles (20/12/2026) ---------- */
const candles = [...document.querySelectorAll(".candle")];
candles.forEach((c) => c.addEventListener("click", () => {
  if (!partyTime()) { buzz(20); toast(`Sbri chwiya 😉 ba9i ${daysUntil(ANNIVERSARY)} nhar l 20/12`); return; }
  if (c.classList.contains("lit")) return;
  c.classList.add("lit"); c.classList.remove("out"); buzz(15);
  if (candles.every((x) => x.classList.contains("lit"))) $("blow-row").hidden = false;
}));
let micStream = null, micRaf = null;
function stopMic() {
  if (micRaf) cancelAnimationFrame(micRaf); micRaf = null;
  if (micStream) micStream.getTracks().forEach((t) => t.stop()); micStream = null;
}
function blowOut() {
  stopMic();
  if (!candles.some((c) => c.classList.contains("lit"))) return;
  candles.forEach((c) => { c.classList.remove("lit"); c.classList.add("out"); });
  $("blow-row").hidden = true; $("mic-hint").hidden = true; $("party-line").hidden = false;
  buzz([40, 60, 40]); fireworks(); earn("candles");
}
$("blow-btn").addEventListener("click", blowOut);
$("mic-btn").addEventListener("click", async () => {
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (e) { toast("Ma khdemch l micro 😅 klixi 3la « Wla klixi hna »"); return; }
  $("mic-btn").hidden = true; $("mic-hint").hidden = false;
  const ac = new (window.AudioContext || window.webkitAudioContext)();
  const an = ac.createAnalyser(); an.fftSize = 512;
  ac.createMediaStreamSource(micStream).connect(an);
  const buf = new Uint8Array(an.fftSize);
  let loud = 0;
  const listen = () => {
    an.getByteTimeDomainData(buf);
    let sum = 0; for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; sum += v * v; }
    const rms = Math.sqrt(sum / buf.length);
    candles.forEach((c) => c.querySelector(".flame").style.transform = `scale(${1 + rms * 2}, ${1 - rms}) rotate(${(Math.random() - .5) * rms * 120}deg)`);
    loud = rms > .18 ? loud + 1 : Math.max(0, loud - 1);
    if (loud > 12) { candles.forEach((c) => (c.querySelector(".flame").style.transform = "")); ac.close(); blowOut(); return; }
    micRaf = requestAnimationFrame(listen);
  };
  listen();
});

/* ---------- question: "La" runs away ---------- */
const noBtn = $("no-btn");
const noTexts = ["La", "Matb9aych 😅", "Akid? 🥺", "Fekri mzyan…", "Ah ❤️"];
let dodges = 0;
const lastDodge = () => dodges >= noTexts.length - 1;
function dodge(e) {
  if (lastDodge()) return;
  if (e) e.preventDefault();
  dodges++; buzz(8);
  const x = (Math.random() * 2 - 1) * Math.min(100, innerWidth * .22), y = 10 + Math.random() * 30;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  noBtn.textContent = noTexts[dodges];
  if (lastDodge()) { noBtn.style.transform = ""; noBtn.classList.remove("ghost"); }
}
function sayYes() {
  $("answers").hidden = true; $("final-letter").hidden = false;
  buzz([30, 50, 30, 50, 80]); fireworks(); earn("yes");
}
noBtn.addEventListener("mouseenter", () => dodge());
noBtn.addEventListener("touchstart", dodge, { passive: false });
noBtn.addEventListener("click", (e) => (lastDodge() ? sayYes() : dodge(e)));
$("yes-btn").addEventListener("click", sayYes);

/* ---------- last page ---------- */
$("chapter-btn").addEventListener("click", (e) => { e.currentTarget.hidden = true; $("chapter3").hidden = false; burst(160, .4); buzz(40); });

/* ---------- greeting by time of day ---------- */
(function greet() {
  const h = new Date().getHours();
  const g = h >= 5 && h < 12 ? "Sba7 lkhir a hbibti ☀️" : h < 18 ? "Nhar sa3id a hbibti 🌤️" : h < 23 ? "Msa lkhir a hbibti 🌙" : "Lila sa3ida a hbibti ✨";
  $("greeting").textContent = g;
})();

/* ---------- word of the day ---------- */
const DAILY = [
  "Nti a7ssen 7aja w9e3at liya f 7yati.",
  "Kol nhar m3ak kayswa 3am.",
  "Ila tbasmti lyoum, ghdi doz nhark zwin.",
  "Kanfker fik… dima, w bla ma n3ya.",
  "Nti ra7a dyali f had dnya.",
  "Wakha lb3d, 9albi 3ndek.",
  "Dhektek hiya lmusic li kanbghi.",
  "M3ak, kolchi kaywelli sahel.",
  "Kanbghik lyoum ktar mn lbar7.",
  "Nti l7olm li 3aych m3aya f lw9i3.",
  "Ma kaynch b7alek, w ma ghadich ykoun.",
  "Ila 3yiti lyoum, 3ndek wa7ed kaybghik bzaf.",
  "Kol message mnek kayfer7ni.",
  "Nti lmalja2 dyali.",
  "7ta l'ayam l3adiya katwelli zwina m3ak.",
  "Ana fakhour bik, dima.",
  "Kantmenna nchouf dhektek daba.",
  "Nti a7ssen « sba7 lkhir » w a7ssen « tsb7i 3la khir ».",
  "Ghadi nb9a m3ak, f lfar7 w f l7ozn.",
  "Lyoum, ghedda, w dima: nti.",
];
(function wordOfDay() {
  const now = new Date();
  const dayIndex = Math.floor((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - START_DATE) / 86400000);
  $("today-text").textContent = DAILY[((dayIndex % DAILY.length) + DAILY.length) % DAILY.length];
  $("today-date").textContent = "Kelma dyal lyoum · " + now.toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
})();

/* ---------- memory game ---------- */
const GAME_PICS = ["photo-01.jpg", "photo-04.jpg", "photo-05.jpg", "photo-06.jpg", "photo-09.jpg", "photo-16.jpg"];
let gameOpen = [], gameBusy = false, gameMoves = 0, gamePairs = 0;
function newGame() {
  const grid = $("memory-grid");
  grid.innerHTML = "";
  gameOpen = []; gameBusy = false; gameMoves = 0; gamePairs = 0;
  $("game-moves").textContent = "0 mra"; $("game-pairs").textContent = "0/6"; $("game-win").hidden = true;
  const deckPics = [...GAME_PICS, ...GAME_PICS].sort(() => Math.random() - .5);
  deckPics.forEach((pic) => {
    const c = document.createElement("button");
    c.className = "mcard"; c.dataset.pic = pic;
    c.innerHTML = `<span class="in"><span class="face front">♥</span><span class="face back"><img src="images/thumbs/${pic}" alt="" loading="lazy"></span></span>`;
    c.addEventListener("click", () => flipCard(c));
    grid.appendChild(c);
  });
}
function flipCard(c) {
  if (gameBusy || c.classList.contains("open") || c.classList.contains("done")) return;
  c.classList.add("open"); buzz(8);
  gameOpen.push(c);
  if (gameOpen.length < 2) return;
  gameMoves++; $("game-moves").textContent = gameMoves + " mra";
  const [a, b] = gameOpen;
  if (a.dataset.pic === b.dataset.pic) {
    a.classList.add("done"); b.classList.add("done"); gameOpen = [];
    gamePairs++; $("game-pairs").textContent = gamePairs + "/6"; buzz(25);
    if (gamePairs === GAME_PICS.length) {
      const best = store.gameBest;
      if (!best || gameMoves < best) { store.gameBest = gameMoves; save(); }
      $("game-win").innerHTML = `Bravo a 7bibti! Rbhtini ana a hyati 😍<br><small>${gameMoves} mra${best && gameMoves < best ? " · record jdid! 🏆" : best ? ` · record dyalek: ${best}` : ""}</small>`;
      $("game-win").hidden = false; burst(120, .5); buzz([30, 40, 30]); earn("game");
    }
  } else {
    gameBusy = true;
    setTimeout(() => { a.classList.remove("open"); b.classList.remove("open"); gameOpen = []; gameBusy = false; }, 850);
  }
}
$("game-reset").addEventListener("click", newGame);
newGame();

/* ---------- hold-to-send hug ---------- */
const hugBtn = $("hug-heart"), hugFill = $("hug-fill");
let hugLevel = 0, hugHolding = false, hugDone = false, hugLast = 0;
function hugTick(t) {
  const dt = hugLast ? (t - hugLast) / 1000 : 0; hugLast = t;
  if (!hugDone) hugLevel = Math.min(1, Math.max(0, hugLevel + (hugHolding ? dt / 2.2 : -dt / 1.2)));
  hugFill.setAttribute("y", 90 - hugLevel * 98);
  $("hug-pct").textContent = hugDone ? "∞" : Math.round(hugLevel * 100) + "%";
  if (hugLevel >= 1 && !hugDone) {
    hugDone = true; hugBtn.classList.add("full"); hugBtn.classList.remove("pressing");
    $("hug-done").hidden = false; burst(150, .5); buzz([40, 50, 40, 50, 120]); earn("hug");
  }
  if (hugHolding || (hugLevel > 0 && !hugDone)) requestAnimationFrame(hugTick); else hugLast = 0;
}
function hugStart(e) { e.preventDefault(); if (hugDone) return; hugHolding = true; hugBtn.classList.add("pressing"); buzz(10); if (!hugLast) requestAnimationFrame(hugTick); }
function hugEnd() { hugHolding = false; hugBtn.classList.remove("pressing"); }
hugBtn.addEventListener("pointerdown", hugStart);
["pointerup", "pointerleave", "pointercancel"].forEach((t) => hugBtn.addEventListener(t, hugEnd));
hugBtn.addEventListener("contextmenu", (e) => e.preventDefault());

/* ---------- next "20" of the month ---------- */
function monthLine() {
  const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const el = $("month-line");
  if (now.getDate() === 20) { el.innerHTML = "Lyoum <b>20</b>! Mabrouk 3lina l3id sghir dyal had chhar 💌"; return; }
  let next = new Date(now.getFullYear(), now.getMonth(), 20);
  if (next <= today) next = new Date(now.getFullYear(), now.getMonth() + 1, 20);
  const d = Math.round((next - today) / 86400000);
  el.innerHTML = `W l <b>20</b> jay (l3id sghir dyalna kol chhar) ba9i <b>${d}</b> ${d === 1 ? "nhar" : "iyam"} 💌`;
}
monthLine();

/* ---------- mood check ---------- */
const MOODS = [
  ["😊", "Far7ana", "Hadi a7ssen khbar f nhari! Khlli dhektek 3amra had lwjha 😍"],
  ["🥰", "Mwa7chani", "Ta ana wa7chek bzaf… sifti liya message daba, kantsnak 💌"],
  ["😔", "M9l9a", "Ji 3ndi w 7kili kolchi. Nti machi bo7dek, w ana hna dima ❤️"],
  ["😴", "3eyana", "Sir n3si chwiya a 7bibti… w 7lmi biya 😴💤"],
  ["😤", "M3asba", "Chkon 3assbek?! 😤 Gouli liya… w ila kont ana, sma7 liya 🙈"],
];
const moodBox = $("moods");
MOODS.forEach(([e, label, reply]) => {
  const b = document.createElement("button");
  b.className = "mood";
  b.innerHTML = `<span>${e}</span><small>${label}</small>`;
  b.addEventListener("click", () => {
    moodBox.querySelectorAll(".mood").forEach((x) => x.classList.toggle("on", x === b));
    const r = $("mood-reply"); r.hidden = true; void r.offsetWidth;
    $("mood-text").textContent = reply; r.hidden = false; buzz(15);
    if (e === "😊" || e === "🥰") burst(60, .55);
  });
  moodBox.appendChild(b);
});

/* ---------- postcard ---------- */
const pcInput = $("pc-input"), pcText = $("pc-text");
function updatePostcard() {
  const v = pcInput.value.trim();
  pcText.textContent = v || "Kteb hna…";
  pcText.classList.toggle("empty", !v);
}
pcInput.addEventListener("input", updatePostcard);
pcInput.addEventListener("change", () => { if (pcInput.value.trim()) { buzz(20); toast("Zwina! Daba klixi « Sajjli l carte » w sifetiha liya 📥"); } });
updatePostcard();

/* ---------- postcard: save as an image ---------- */
function wrapLines(c, text, maxW) {
  const words = text.split(/\s+/), out = []; let line = "";
  words.forEach((w) => { const t = line ? line + " " + w : w; if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; });
  if (line) out.push(line);
  return out;
}
$("pc-save").addEventListener("click", async () => {
  const msg = pcInput.value.trim();
  if (!msg) { toast("Kteb chi kelma 9bel ✍️"); pcInput.focus(); return; }
  buzz(20);
  const W = 1000, H = 700, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const c = cv.getContext("2d");
  try { await document.fonts.load("700 56px Caveat"); await document.fonts.load("800 26px Fraunces"); } catch (e) {}
  const img = new Image(); img.src = "images/photo-16.jpg";
  try { await img.decode(); } catch (e) {}
  c.fillStyle = "#fffdf7"; c.fillRect(0, 0, W, H);
  c.strokeStyle = "#eadcc6"; c.lineWidth = 4; c.strokeRect(2, 2, W - 4, H - 4);
  const pw = 430, ph = 620, px = 35, py = 40;
  if (img.naturalWidth) {
    const s = Math.max(pw / img.naturalWidth, ph / img.naturalHeight), sw = pw / s, sh = ph / s;
    c.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) * .45, sw, sh, px, py, pw, ph);
  }
  c.setLineDash([8, 8]); c.strokeStyle = "#d9c3a0"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(500, 50); c.lineTo(500, 650); c.stroke(); c.setLineDash([]);
  c.save(); c.translate(880, 95); c.rotate(.1);
  c.setLineDash([6, 5]); c.strokeStyle = "#b3263a"; c.lineWidth = 3; c.strokeRect(-70, -40, 140, 80); c.setLineDash([]);
  c.fillStyle = "#b3263a"; c.font = "800 26px Fraunces, Georgia, serif"; c.textAlign = "center"; c.fillText("♥ 2 ans", 0, 9); c.restore();
  c.fillStyle = "#3b2a2a"; c.font = "700 54px Caveat, 'Segoe Print', cursive"; c.textAlign = "left";
  wrapLines(c, msg, 440).slice(0, 7).forEach((l, i) => c.fillText(l, 530, 230 + i * 62));
  c.strokeStyle = "#d9c3a0"; c.beginPath(); c.moveTo(530, 600); c.lineTo(965, 600); c.stroke();
  c.fillStyle = "#6f5a55"; c.font = "600 26px Nunito, 'Segoe UI', sans-serif"; c.fillText("L: lhbibk ♥ Amine", 530, 640);
  saveCanvas(cv, "carte-samia.png", "Carte postale ♥");
});
function saveCanvas(cv, name, title) {
  cv.toBlob(async (blob) => {
    if (!blob) { toast("Ma tsajjlatch 😅 diri screenshot"); return; }
    const file = new File([blob], name, { type: blob.type });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title }); return; }
    } catch (e) { if (e.name === "AbortError") return; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast("Tsajjlat! Daba sifetiha liya 💌");
  }, name.endsWith(".jpg") ? "image/jpeg" : "image/png", .92);
}

/* ---------- advent calendar: 1 → 20 December ---------- */
const ADVENT = [
  "Ba9i 20 nhar… w ana deja fer7an 🎈",
  "Lyoum: sifti liya tswira dyalek daba, bla filtre 📸",
  "Kanbghik… hadi ghir tadkir sghir 😌",
  "Tafsil sghir: nti a7ssen 7aja f 2026.",
  "Gouli liya chi haja 3jbatek fiya… w ana ngoul lik 3 7wayj 😉",
  "Chrbi kas dyal atay 3la sse77a dyalna 🍵",
  "Simana kamla dazt… w ana mazal kanfker fik.",
  "Lyoum nti li katkhtari l film li ghadi nchoufo 🎬",
  "Tkhayli awel nhar bla masafa binatna… ghadi ykoun zwin bzaf.",
  "Nos triq! 10 iyam w nwslo l 20/12 🚗",
  "Sm3i chi oghniya katfekrek fiya, w sifti liya smitha 🎶",
  "Dhektek hiya l cadeau dyali kol nhar.",
  "Compliment dyal lyoum: nti zwina bzaf, mn dakhel w mn barra 🌸",
  "Kteb liya chi kelma f l carte postale li l ta7t ✍️",
  "Ba9i simana… w l9alb kayzid ydu9 💓",
  "Fekri f a7ssen dkra dyalna w 7kiha liya lyoum.",
  "3 iyam ba9yin… sbri m3aya 😅",
  "Lyoum appel twil, w ana li kan3iyet 📞",
  "Ghedda howa nhar! N3si bkri w 7lmi biya 🌙",
  "Joyeux 2 ans a 7yati! 🎉 Sir l chm3at w ch3liha 🎂",
];
const adventDate = (d) => new Date(2026, 11, d);
const adventOpen = (d) => forceParty || new Date() >= adventDate(d);
(function advent() {
  const grid = $("advent-grid"), now = new Date();
  const todayN = now.getFullYear() === 2026 && now.getMonth() === 11 ? now.getDate() : 0;
  if (!adventOpen(1)) {
    const n = daysUntil(adventDate(1));
    $("advent-sub").textContent = `Awel bab kayt7el nhar 1 décembre… ba9i ${n} ${n === 1 ? "nhar" : "iyam"} ⏳`;
  }
  ADVENT.forEach((txt, i) => {
    const d = i + 1, b = document.createElement("button"), open = adventOpen(d), seen = listOf("advent").includes(d);
    b.className = "door" + (open ? " ready" : "") + (seen ? " seen" : "") + (d === todayN ? " today" : "") + (d === 20 ? " big" : "");
    b.innerHTML = `<b>${d}</b><small>${open ? (seen ? "✓" : "♥") : "🔒"}</small>`;
    b.setAttribute("aria-label", `Bab ${d} décembre`);
    b.addEventListener("click", () => {
      if (!adventOpen(d)) {
        b.classList.remove("nope"); void b.offsetWidth; b.classList.add("nope"); buzz(20);
        const n = daysUntil(adventDate(d));
        toast(`Mazal 🔒 had l bab kayt7el f ${d} décembre (ba9i ${n} ${n === 1 ? "nhar" : "iyam"})`);
        return;
      }
      grid.querySelectorAll(".door").forEach((x) => x.classList.remove("on"));
      b.classList.add("on", "seen"); b.querySelector("small").textContent = "✓";
      remember("advent", d); buzz(15);
      const n = $("advent-note"); n.hidden = true; void n.offsetWidth;
      $("advent-text").textContent = txt; $("advent-day").textContent = `— ${d} décembre`; n.hidden = false;
      if (d === 20) fireworks(); else burst(40, .6);
    });
    grid.appendChild(b);
  });
})();

/* ---------- quiz ---------- */
const QUIZ = [
  ["Chkon fina li kaybghi ktar?", [
    ["Ana (Samia)", "Hmm… ghanb9a nkhalfek f had l9adiya 😌"],
    ["Amine", "Bravo, jwab s7i7 💯 😎"],
    ["Bjoj kif kif", "Diplomasiya! Walakin ana chwiya ktar 😅"]]],
  ["Chno a7ssen haja fiya?", [
    ["Dhekti", "Ana kangoul dhektek, walakin merci 😊"],
    ["9albi", "9albi dyalek, ya3ni jwab s7i7 ❤️"],
    ["Kolchi", "Tbarkellah 3lik, 3endek dw9 zwin 😎"]]],
  ["Ila kont ana makla, chno nkoun?", [
    ["Chocolat 🍫", "7it ana 7lou? Ah, 3endek l7a9 😌"],
    ["Pizza 🍕", "7it ma kat9adch mni? Mfhoum 😂"],
    ["Atay b n3na3 🍵", "Skhoun, mghrebi, w dima m3ak ☺️"]]],
  ["Fin bghiti nsafro awel mra bjoj?", [
    ["L b7er 🏖️", "Tsjjel f l lista dyal a7lamna ✍️"],
    ["L jbel 🏔️", "Tsjjel f l lista dyal a7lamna ✍️"],
    ["Bra lbled ✈️", "Tsjjel f l lista dyal a7lamna ✍️"]]],
  ["Ch7al mn 3am bghiti tb9ay m3aya?", [
    ["100", "Ghir 100? 🥺 Ana bghit ktar…"],
    ["1000", "Hakka nbghik! Walakin ktar 😌"],
    ["∞", "Hadi hiya! Jwab s7i7 100% ♾️❤️"]]],
];
let quizI = 0;
function showQuiz() {
  const [q, opts] = QUIZ[quizI];
  $("quiz-step").textContent = `So2al ${quizI + 1} / ${QUIZ.length}`;
  $("quiz-q").textContent = q; $("quiz-reply").textContent = ""; $("quiz-next").hidden = true;
  const box = $("quiz-opts"); box.innerHTML = "";
  opts.forEach(([label, reply]) => {
    const b = document.createElement("button");
    b.className = "quiz-opt"; b.textContent = label;
    b.addEventListener("click", () => {
      box.querySelectorAll(".quiz-opt").forEach((x) => { x.disabled = true; x.classList.toggle("on", x === b); });
      $("quiz-reply").textContent = reply; buzz(15);
      $("quiz-next").textContent = quizI < QUIZ.length - 1 ? "Jaya →" : "Chouf natija 🏆";
      $("quiz-next").hidden = false;
    });
    box.appendChild(b);
  });
}
$("quiz-next").addEventListener("click", () => {
  if (quizI === -1) { quizI = 0; showQuiz(); return; }
  if (quizI < QUIZ.length - 1) { quizI++; showQuiz(); return; }
  $("quiz-step").textContent = "Natija";
  $("quiz-q").textContent = `${QUIZ.length}/${QUIZ.length} 💯`;
  $("quiz-opts").innerHTML = "";
  $("quiz-reply").textContent = "Kat3erfini mzyan bzaf… (w kolchi kan jwab s7i7, 7it nti dima 3endek l7a9 😌)";
  $("quiz-next").textContent = "3awdi ↺"; quizI = -1;
  burst(100, .5); buzz([30, 40, 30]); earn("quiz");
});
showQuiz();

/* ---------- wheel: what do we do today? ---------- */
const WHEEL = [
  ["📹", "Appel vidéo lyoum… w nti li kat9arri mta ysali 😌"],
  ["🎬", "Nchoufo nfs l film f nfs lw9t, w nhdro 3lih f tel 🍿"],
  ["🎙️", "Sifti liya voice note twil… ana ghan3ti b wa7d ktar 🎙️"],
  ["🍕", "Nkoulo nfs lmakla lyoum, kol wa7ed f blasto 🍕"],
  ["🎶", "Ndiro playlist dyalna: kol wa7ed yzid 5 oghniyat 🎶"],
  ["📸", "Nchoufo tsawer 9dam dyalna w ndh7ko 3lihom 📸"],
  ["✉️", "Ana nkteb lik bra… w nti tkteb liya wa7da 💌"],
  ["🌙", "Nkhrjo f lil, nchoufo l9mar bjoj w nhdro f tel 🌙"],
];
const wheel = $("wheel"), SLICE = 360 / WHEEL.length;
const WHEEL_COLORS = ["#d6455a", "#ead2b0", "#b98478", "#e7a1a8", "#c9a26b", "#fff8ef", "#b3263a", "#d9c3a0"];
(function drawWheel() {
  const R = 96, at = (deg, r) => [r * Math.sin(deg * Math.PI / 180), -r * Math.cos(deg * Math.PI / 180)];
  let svg = "";
  WHEEL.forEach(([e], i) => {
    const a0 = i * SLICE - SLICE / 2, [x0, y0] = at(a0, R), [x1, y1] = at(a0 + SLICE, R);
    svg += `<path d="M0 0 L${x0.toFixed(2)} ${y0.toFixed(2)} A${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z" fill="${WHEEL_COLORS[i % WHEEL_COLORS.length]}" stroke="#fff8ef" stroke-width="2"/>`;
    svg += `<text transform="rotate(${i * SLICE}) translate(0 -64)" text-anchor="middle" dominant-baseline="central" font-size="22">${e}</text>`;
  });
  svg += `<circle r="${R}" fill="none" stroke="#fff8ef" stroke-width="4"/>`;
  wheel.innerHTML = svg;
})();
let wheelRot = 0, spinning = false;
$("wheel-btn").addEventListener("click", () => {
  if (spinning) return;
  spinning = true; buzz(15);
  const k = (Math.random() * WHEEL.length) | 0, jitter = (Math.random() - .5) * SLICE * .6;
  const target = (360 - k * SLICE + jitter + 360) % 360;
  wheelRot += 360 * 5 + ((target - (wheelRot % 360)) + 360) % 360;
  wheel.style.transform = `rotate(${wheelRot}deg)`;
  $("wheel-result").textContent = "Kadour… 🎡";
  setTimeout(() => {
    spinning = false;
    $("wheel-result").textContent = WHEEL[k][1];
    burst(50, .6); buzz([20, 30, 20]); earn("wheel");
  }, reduceMotion ? 50 : 4300);
});

/* ---------- open when… letters ---------- */
const OPEN_WHEN = [
  ["😔", "Mli tkouni 7azina", "Ana hna. Ghmmdi 3inik, tnffsi mzyan, w 3refi bli kayn wa7ed f had dnya kaybghik kif ma nti, b kolchi dyalek. Had l7zn ghadi ydouz, w ana ghadi nb9a. Sifti liya message daba ❤️"],
  ["🥺", "Mli twa7chini", "Ta ana wa7chek… w akid ktar mennek 😌 Chofi chi tswira dyalna, w tkhayli rani 7dak kangoul lik: sbri chwiya, lmasafa ghadi tsali, w ghadi nb9aw m3a ba3d."],
  ["🌙", "Mli ma tjikch n3ass", "Tkhayli rassek 3la ktafi, w ana kan7ki lik 3la nhar li ghadi ntla9aw fih. 3eddi m3aya: 1 kanbghik, 2 kanbghik, 3 kanbghik… daba n3si a 7bibti 😴"],
  ["😤", "Mli tkouni m3asba 3liya", "Sma7 liya a 7yati. Ma kanbghich nkhssrek 3la chi haja sghira. Gouli liya chno 9l9ek, w ana ghadi nsme3 lik bla ma nkhasmek. (W 3fak ma tb9aych m3asba bzaf, 7it kanwelli 7zin 🙈)"],
  ["😊", "Mli tkouni fer7ana", "Waaa! Hadi a7ssen khbar! Diri liya selfie daba w sifetih, bghit nchouf had dhka. Far7tek hiya far7ti 🥰"],
  ["💪", "Mli t7taji chi tchjii3", "Nti 9adra 3la kolchi. Chfti ch7al mn 7aja s3iba douztiha? Hadi ghir wa7da mnhom. Ana fakhour bik, w ghadi nb9a nchjje3 fik dima. Yallah a batala! 💪"],
];
const owList = $("ow-list");
OPEN_WHEN.forEach(([e, title, text], i) => {
  const b = document.createElement("button");
  b.className = "ow" + (listOf("openwhen").includes(i) ? " read" : "");
  b.innerHTML = `<span class="ow-head"><span class="ow-e">${e}</span><b>${title}</b><span class="ow-seal">❤</span></span><span class="ow-body hand">${text}<em>— Amine</em></span>`;
  b.addEventListener("click", () => {
    const open = b.classList.toggle("open"); buzz(15);
    if (open) { b.classList.add("read"); remember("openwhen", i); earn("openwhen"); }
  });
  owList.appendChild(b);
});

/* ---------- music box (soft melody made in the browser) ---------- */
const NOTE = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, B5: 987.77, C6: 1046.5, C3: 130.81, A2: 110, F2: 87.31, G2: 98 };
const MELODY = ["E5", "G5", "C6", "G5", "A5", "G5", "E5", "D5", "E5", "G5", "A5", "C6", "B5", "G5", "E5", null,
                "D5", "E5", "G5", "E5", "C5", "D5", "E5", "G5", "A5", "G5", "E5", "D5", "C5", null, null, null];
const BASS = ["C3", "A2", "F2", "G2", "C3", "A2", "F2", "C3"];
let audio = null, musicOn = false, musicStep = 0, musicNext = 0, musicTimer = null;
function pluck(freq, t, vol = .22, len = 1.6) {
  const o = audio.createOscillator(), o2 = audio.createOscillator(), g = audio.createGain(), g2 = audio.createGain();
  o.type = "sine"; o2.type = "triangle"; o.frequency.value = freq; o2.frequency.value = freq * 2; g2.gain.value = .15;
  o.connect(g); o2.connect(g2); g2.connect(g); g.connect(audio.master);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0008, t + len);
  o.start(t); o2.start(t); o.stop(t + len + .05); o2.stop(t + len + .05);
}
function scheduleMusic() {
  const beat = .34;
  while (musicNext < audio.currentTime + .25) {
    const n = MELODY[musicStep % MELODY.length];
    if (n) pluck(NOTE[n], musicNext);
    if (musicStep % 4 === 0) pluck(NOTE[BASS[(musicStep / 4) % BASS.length]], musicNext, .16, 2.4);
    musicStep++; musicNext += beat;
  }
}
$("music-btn").addEventListener("click", () => {
  const btn = $("music-btn");
  if (!audio) {
    try {
      audio = new (window.AudioContext || window.webkitAudioContext)();
      audio.master = audio.createGain(); audio.master.gain.value = .5;
      const dl = audio.createDelay(); dl.delayTime.value = .27; const fb = audio.createGain(); fb.gain.value = .28;
      audio.master.connect(audio.destination); audio.master.connect(dl); dl.connect(fb); fb.connect(dl); fb.connect(audio.destination);
    } catch (e) { toast("Ma khdmatch l music f had telephone 😅"); return; }
  }
  musicOn = !musicOn;
  btn.classList.toggle("on", musicOn);
  if (musicOn) {
    audio.resume(); musicNext = audio.currentTime + .1;
    musicTimer = setInterval(scheduleMusic, 80); scheduleMusic();
    toast("🎵 Musique sghira lik… (klixi mra okhra bach tw9fha)");
  } else { clearInterval(musicTimer); audio.suspend(); }
});

/* ---------- table of contents ---------- */
const NAV = [
  ["counter", "⏳", "Ch7al hadi"], ["today", "📝", "Kelma dyal lyoum"], ["flower", "🌱", "Warda dyalna"],
  ["advent", "🎁", "20 bab l 20/12"], ["meet", "🤍", "Ch7al ba9i ntla9aw"],
  ["mood", "😊", "Kifach nti lyoum"], ["langs", "🌍", "F kol lougha"], ["meter", "📏", "Ch7al kanbghik"], ["map", "🗺️", "Lkharita"],
  ["photos", "📸", "Tsawer"], ["game", "🎮", "L3ba"], ["puzzle", "🧩", "Puzzle"], ["quiz", "🧠", "Quiz"],
  ["catch", "🧺", "Chddi l9loub"], ["jar-page", "🫙", "Bocal"], ["cookie", "🥠", "Ftira dyal l7dd"],
  ["hug", "🤗", "T3ni9a"], ["sky-page", "✨", "Sma dyalna"], ["dreams", "🌈", "Mosta9balna"],
  ["coupons", "🎟️", "Bons"], ["wheel-page", "🎡", "Roue"], ["postcard", "✍️", "Carte postale"], ["booth", "📷", "Photobooth"],
  ["letter-page", "✉️", "Bra lik"], ["openwhen", "💌", "7elliha mli…"], ["promises", "🤝", "Wa3dat"],
  ["bottle-page", "🍾", "Bra 2027"], ["candles-page", "🎂", "Chm3at"], ["question", "❓", "So2al"], ["end", "🏆", "Stickers + lekher"],
];
const sheet = $("nav-sheet"), navLinks = $("nav-links");
NAV.forEach(([id, e, label]) => {
  const a = document.createElement("a");
  a.href = "#" + id; a.innerHTML = `<span>${e}</span>${label}`;
  a.addEventListener("click", (ev) => { ev.preventDefault(); closeNav(); $(id).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); });
  navLinks.appendChild(a);
});
function closeNav() { sheet.classList.remove("open"); sheet.setAttribute("aria-hidden", "true"); }
$("nav-btn").addEventListener("click", () => { sheet.classList.add("open"); sheet.setAttribute("aria-hidden", "false"); buzz(10); });
sheet.addEventListener("click", (e) => { if (e.target === sheet) closeNav(); });

/* ---------- double tap anywhere = little hearts ---------- */
let kissShown = false;
document.addEventListener("dblclick", (e) => {
  if (document.body.classList.contains("locked") || e.target.closest("button, a, input, .deck, .lightbox, .sheet, .modal")) return;
  for (let i = 0; i < 6; i++) {
    const h = document.createElement("span");
    h.className = "float-heart"; h.textContent = ["❤", "💕", "♥", "💗"][i % 4];
    h.style.left = e.clientX + (Math.random() - .5) * 50 + "px"; h.style.top = e.clientY + "px";
    h.style.animationDelay = i * 60 + "ms"; h.style.fontSize = 16 + Math.random() * 16 + "px";
    document.body.appendChild(h); setTimeout(() => h.remove(), 1600);
  }
  buzz(12);
  if (!kissShown) { kissShown = true; toast("Bousa sghira wslatni 😘"); }
});

/* ---------- growing flower: water it once a day ---------- */
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function drawFlower(n) {
  const grow = Math.min(1, n / 7), top = 178 - grow * 118;
  let s = "";
  if (n >= 1) {
    s += `<path d="M100 180 C 96 ${180 - (180 - top) * .5}, 104 ${top + 20}, 100 ${top}" stroke="#6f8a3a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (n >= 2) s += `<path d="M99 ${180 - (180 - top) * .35} q -34 -6 -40 -30 q 30 2 40 30z" fill="#7f9a52"/>`;
    if (n >= 3) s += `<path d="M101 ${180 - (180 - top) * .6} q 34 -6 40 -30 q -30 2 -40 30z" fill="#7f9a52"/>`;
    if (n >= 7) {
      for (let k = 0; k < 6; k++) { const a = k * 60; s += `<ellipse cx="100" cy="${top - 15}" rx="11" ry="17" fill="#d6455a" transform="rotate(${a} 100 ${top})"/>`; }
      s += `<circle cx="100" cy="${top}" r="10" fill="#c9a26b"/>`;
    } else if (n >= 5) s += `<ellipse cx="100" cy="${top - 8}" rx="10" ry="15" fill="#e7a1a8"/><path d="M90 ${top} q10 8 20 0" fill="#7f9a52"/>`;
    else s += `<circle cx="100" cy="${top - 4}" r="5" fill="#a5c26a"/>`;
    if (n >= 14) [[52, 120], [148, 110]].forEach(([x, y]) => {
      s += `<path d="M100 175 Q ${(x + 100) / 2} ${y + 30} ${x} ${y}" stroke="#6f8a3a" stroke-width="3" fill="none"/>`;
      for (let k = 0; k < 5; k++) s += `<ellipse cx="${x}" cy="${y - 9}" rx="7" ry="10" fill="#e7a1a8" transform="rotate(${k * 72} ${x} ${y})"/>`;
      s += `<circle cx="${x}" cy="${y}" r="6" fill="#c9a26b"/>`;
    });
  } else s += `<ellipse cx="100" cy="178" rx="6" ry="4" fill="#8b6b4a"/>`;
  s += `<ellipse cx="100" cy="182" rx="58" ry="9" fill="#6b4a33"/>`;
  s += `<path d="M40 182 L160 182 L148 236 L52 236 Z" fill="#b3263a"/><rect x="34" y="176" width="132" height="16" rx="5" fill="#d6455a"/>`;
  s += `<text x="100" y="218" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="20" fill="#fff8ef">S ♥ A</text>`;
  $("pot").innerHTML = s;
  const stage = n === 0 ? "Ba9i ma s9itihach… bdi lyoum 💧" : n < 3 ? "Zri3a sghira 🌱" : n < 5 ? "Bdat tkber 🌿" : n < 7 ? "Ba9i chwiya w tfta7 🌷" : n < 14 ? "Fte7at! B7al l7ob dyalna 🌹" : "Wllat bouquet kaml 💐";
  $("flower-line").textContent = n ? `S9itiha ${n} ${n === 1 ? "nhar" : "iyam"} · ${stage}` : stage;
}
drawFlower(listOf("water").length);
$("water-btn").addEventListener("click", () => {
  if (listOf("water").includes(dayKey())) { toast("S9itiha lyoum 💧 rj3i ghedda 😉"); buzz(10); return; }
  const drops = $("drops");
  for (let i = 0; i < 7; i++) {
    const d = document.createElement("i"); d.textContent = "💧";
    d.style.left = 35 + Math.random() * 30 + "%"; d.style.animationDelay = i * 90 + "ms";
    drops.appendChild(d); setTimeout(() => d.remove(), 1400);
  }
  remember("water", dayKey()); buzz(20);
  const n = listOf("water").length;
  setTimeout(() => { drawFlower(n); if (n === 7 || n === 14) burst(90, .5); }, 700);
});

/* ---------- next meeting countdown ---------- */
const meetInput = $("meet-input");
meetInput.min = dayKey();
function meetTick() {
  if (!store.meet) { $("meet-set").hidden = false; $("meet-show").hidden = true; return; }
  $("meet-set").hidden = true; $("meet-show").hidden = false;
  const [y, m, d] = store.meet.split("-").map(Number), target = new Date(y, m - 1, d), now = new Date();
  const secs = Math.max(0, Math.floor((target - now) / 1000));
  $("m-days").textContent = Math.floor(secs / 86400); $("m-hours").textContent = pad(Math.floor(secs / 3600) % 24);
  $("m-mins").textContent = pad(Math.floor(secs / 60) % 60); $("m-secs").textContent = pad(secs % 60);
  const nice = target.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  if (secs > 0) $("meet-line").textContent = `L ${nice}… w ana kan7sb m3ak 🤍`;
  else if (dayKey(now) === store.meet) $("meet-line").textContent = "Lyoum howa nhar! 🥳 Ghadi nchoufek a 7bibti";
  else $("meet-line").textContent = "Tla9ina? 🥰 Diri tarikh dyal l li9a jaya";
}
$("meet-save").addEventListener("click", () => {
  if (!meetInput.value) { toast("Khtari tarikh 9bel 📅"); return; }
  store.meet = meetInput.value; save(); meetTick(); burst(60, .5); buzz(20);
});
$("meet-edit").addEventListener("click", () => { meetInput.value = store.meet || ""; delete store.meet; save(); meetTick(); });
meetTick(); setInterval(meetTick, 1000);

/* ---------- love meter ---------- */
let meterMaxed = false;
$("meter-input").addEventListener("input", (e) => {
  const v = +e.target.value;
  $("meter-heart").style.transform = `scale(${.7 + v / 100 * .9})`;
  e.target.style.setProperty("--p", v + "%");
  $("meter-pct").textContent = v === 100 ? "∞" : v + "%";
  $("meter-line").textContent = v < 20 ? "Hmm… ghir hakka? Zidi 😏" : v < 50 ? "Ktar… zidi" : v < 80 ? "Ktar bzaf… mazal" : v < 100 ? "Ba9i… ba9i… 😅" : "Ma kaynch l'apareil li y9iso… ∞ 😌";
  if (v === 100 && !meterMaxed) { meterMaxed = true; burst(120, .5); buzz([30, 40, 30]); $("meter-heart").classList.add("max"); }
  if (v < 100) { meterMaxed = false; $("meter-heart").classList.remove("max"); }
  if (v % 10 === 0) buzz(5);
});

/* ---------- sliding puzzle ---------- */
const pzBoard = $("puzzle-board"), pzTiles = [];
let pz = [0, 1, 2, 3, 4, 5, 6, 7, 8], pzMoves = 0, pzDone = false, pzBusy = false;
// shortest list of positions the empty spot must visit to solve the board (breadth-first search)
function pzSolution() {
  const goal = "012345678", start = pz.join("");
  if (start === goal) return [];
  const prev = new Map([[start, null]]), queue = [start];
  for (let qi = 0; qi < queue.length; qi++) {
    const s = queue[qi], e = s.indexOf("8");
    for (const n of pzNeighbors(e)) {
      const a = s.split(""); [a[e], a[n]] = [a[n], a[e]];
      const t = a.join("");
      if (prev.has(t)) continue;
      prev.set(t, s);
      if (t === goal) {
        const path = []; let cur = t;
        while (prev.get(cur) !== null) { path.unshift(cur.indexOf("8")); cur = prev.get(cur); }
        return path;
      }
      queue.push(t);
    }
  }
  return [];
}
const pzNeighbors = (i) => [i - 3, i + 3, i % 3 ? i - 1 : -1, i % 3 < 2 ? i + 1 : -1].filter((j) => j >= 0 && j < 9);
function pzRender() {
  pz.forEach((v, pos) => { if (v < 8) pzTiles[v].style.transform = `translate(${(pos % 3) * 100}%, ${Math.floor(pos / 3) * 100}%)`; });
}
function pzShuffle() {
  if (pzBusy) return;
  pz = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  let e = 8, prev = -1;
  for (let k = 0; k < 160 || pz.every((v, i) => v === i); k++) {
    const opts = pzNeighbors(e).filter((j) => j !== prev), n = opts[(Math.random() * opts.length) | 0];
    [pz[e], pz[n]] = [pz[n], pz[e]]; prev = e; e = n;
  }
  pzMoves = 0; pzDone = false; $("pz-moves").textContent = "0 mra"; $("pz-win").hidden = true;
  $("pz-win").textContent = "Rj3at tswira kamla… b7al 9albi mli katkouni m3aya 🧩❤️"; $("pz-solve").disabled = false;
  pzBoard.classList.remove("solved"); pzRender();
}
for (let v = 0; v < 8; v++) {
  const t = document.createElement("button");
  t.className = "tile"; t.setAttribute("aria-label", "9et3a " + (v + 1));
  t.style.backgroundPosition = `${(v % 3) * 50}% ${Math.floor(v / 3) * 50}%`;
  t.addEventListener("click", () => {
    if (pzDone || pzBusy) return;
    const pos = pz.indexOf(v), e = pz.indexOf(8);
    if (!pzNeighbors(e).includes(pos)) { buzz(5); return; }
    [pz[e], pz[pos]] = [pz[pos], pz[e]]; pzMoves++; buzz(8);
    $("pz-moves").textContent = pzMoves + " mra"; pzRender();
    if (pz.every((x, i) => x === i)) {
      pzDone = true; pzBoard.classList.add("solved"); $("pz-win").hidden = false;
      burst(120, .5); buzz([30, 40, 30]); earn("puzzle");
    }
  });
  pzTiles.push(t); pzBoard.appendChild(t);
}
(function pzImage() {
  const img = new Image();
  img.onload = () => {
    const c = document.createElement("canvas"), s = Math.min(img.width, img.height); c.width = c.height = 600;
    c.getContext("2d").drawImage(img, (img.width - s) / 2, (img.height - s) * .3, s, s, 0, 0, 600, 600);
    pzBoard.style.setProperty("--pz", `url(${c.toDataURL("image/jpeg", .85)})`);
  };
  img.src = "images/thumbs/photo-01.jpg";
})();
$("pz-reset").addEventListener("click", pzShuffle);
$("pz-solve").addEventListener("click", () => {
  if (pzDone || pzBusy) return;
  pzBusy = true; $("pz-solve").disabled = true; buzz(15);
  const path = pzSolution(), delay = reduceMotion ? 0 : 170;
  const step = () => {
    if (!path.length) {
      pzBusy = false; pzDone = true; pzBoard.classList.add("solved");
      $("pz-win").textContent = "Ha hiya t9addat 🪄 b7al ma kan9addo kolchi bjoj ❤️ Jerrbi nti daba!";
      $("pz-win").hidden = false; burst(90, .5); buzz([20, 30, 20]);
      return;
    }
    const to = path.shift(), e = pz.indexOf(8);
    [pz[e], pz[to]] = [pz[to], pz[e]]; pzRender();
    setTimeout(step, delay);
  };
  step();
});
pzShuffle();

/* ---------- catch the hearts ---------- */
const cg = $("catch-canvas"), cc = cg.getContext("2d");
let cgS = null;
function startCatch() {
  const r = cg.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
  cg.width = r.width * dpr; cg.height = r.height * dpr; cc.setTransform(dpr, 0, 0, dpr, 0, 0);
  cgS = { w: r.width, h: r.height, x: r.width / 2, items: [], score: 0, lives: 3, t0: performance.now(), last: performance.now(), spawn: 0 };
  $("catch-over").hidden = true; cg.classList.add("playing"); buzz(15);
  requestAnimationFrame(catchLoop);
}
function catchLoop(t) {
  const s = cgS; if (!s) return;
  const dt = Math.min(.05, (t - s.last) / 1000), el = (t - s.t0) / 1000, left = Math.max(0, 30 - el);
  s.last = t; s.spawn -= dt;
  if (s.spawn <= 0) {
    s.spawn = Math.max(.3, .8 - el * .017);
    const bad = Math.random() < .18 + el * .005;
    s.items.push({ x: 18 + Math.random() * (s.w - 36), y: -20, v: 120 + Math.random() * 70 + el * 6, bad, e: bad ? "💔" : ["❤️", "💖", "💕", "💗"][(Math.random() * 4) | 0] });
  }
  const by = s.h - 32;
  s.items.forEach((it) => {
    it.y += it.v * dt;
    if (!it.hit && it.y > by - 18 && it.y < by + 14 && Math.abs(it.x - s.x) < 38) {
      it.hit = true;
      if (it.bad) { s.lives--; buzz(40); cg.classList.remove("ouch"); void cg.offsetWidth; cg.classList.add("ouch"); } else { s.score++; buzz(6); }
    }
  });
  s.items = s.items.filter((it) => !it.hit && it.y < s.h + 30);
  cc.clearRect(0, 0, s.w, s.h);
  cc.textAlign = "center"; cc.textBaseline = "middle";
  cc.font = "28px serif"; s.items.forEach((it) => cc.fillText(it.e, it.x, it.y));
  cc.font = "46px serif"; cc.fillText("🧺", s.x, by);
  $("cg-score").textContent = s.score; $("cg-time").textContent = Math.ceil(left);
  $("cg-lives").textContent = "❤️".repeat(Math.max(0, s.lives)) + "🤍".repeat(3 - Math.max(0, s.lives));
  if (left <= 0 || s.lives <= 0) return endCatch();
  requestAnimationFrame(catchLoop);
}
function endCatch() {
  const s = cgS; cgS = null; cg.classList.remove("playing");
  const best = store.catchBest || 0;
  if (s.score > best) { store.catchBest = s.score; save(); }
  const msg = s.score >= 25 ? "Wa3ra! 9albi kamel 3endek daba 😍" : s.score >= 15 ? "Bravo a 7bibti! Chdditi 9albi 🥰" : "Mazal… 3awdi, 9albi kaytsennak 😉";
  $("catch-msg").innerHTML = `Jm3ti <b>${s.score}</b> 9alb!<br>${msg}<br><small>Record: ${Math.max(best, s.score)}</small>`;
  $("catch-start").textContent = "3awdi ↺"; $("catch-over").hidden = false;
  if (s.score >= 15) { burst(100, .5); earn("catch"); }
}
function catchMove(e) { if (!cgS) return; const r = cg.getBoundingClientRect(); cgS.x = Math.max(24, Math.min(r.width - 24, e.clientX - r.left)); }
cg.addEventListener("pointermove", catchMove);
cg.addEventListener("pointerdown", (e) => { catchMove(e); try { cg.setPointerCapture(e.pointerId); } catch (_) {} });
$("catch-start").addEventListener("click", startCatch);

/* ---------- fortune cookie ---------- */
const FORTUNES = [
  "Chi wa7ed kaybghik bzaf… w smito katbda b A 😌",
  "Had l3am ghadi ykoun a7ssen 3am lina bjoj ✨",
  "Ghadi tdhki lyoum… 7it ghadi tfekri fiya 😏",
  "Kayna surprise katsennak 9rib 🎁",
  "Lmasafa ghadi tsali, w l7ob ghadi yb9a 🤍",
  "Ila tmnniti chi haja lyoum, ana ghadi n3awnek t7a99qiha",
  "Nti a7ssen haja w9e3at f 2024… w f 2025… w f 2026 😌",
  "Chi message zwin ghadi yjik lyoum 💌",
  "L7dd dyalek: 1000 bousa. Ma katkhlesch 😘",
  "Chi nhar ghadi nchoufo l9mar mn nfs l blassa 🌙",
  "3endek l7a9 f t3ni9a twila mni, bla limite 🤗",
  "Lmosta9bal dyalna zwin… w ana chfto 😉",
];
let cookieTaps = 0, lastFortune = -1;
const cookieBtn = $("cookie-btn");
cookieBtn.addEventListener("click", () => {
  if (cookieBtn.classList.contains("cracked")) return;
  cookieTaps++; buzz(12 + cookieTaps * 8);
  cookieBtn.classList.remove("shake"); void cookieBtn.offsetWidth; cookieBtn.classList.add("shake");
  if (cookieTaps < 3) return;
  cookieBtn.classList.add("cracked");
  let i; do { i = (Math.random() * FORTUNES.length) | 0; } while (i === lastFortune);
  lastFortune = i; $("fortune-text").textContent = FORTUNES[i];
  setTimeout(() => { $("fortune").hidden = false; $("cookie-again").hidden = false; burst(50, .55); }, 350);
  earn("cookie");
});
$("cookie-again").addEventListener("click", () => {
  cookieTaps = 0; cookieBtn.classList.remove("cracked", "shake");
  $("fortune").hidden = true; $("cookie-again").hidden = true;
});

/* ---------- photobooth ---------- */
const bVideo = $("booth-video"), bShot = $("booth-shot");
let boothStream = null, boothCanvas = null;
const bShow = (ids) => ["booth-open", "booth-snap", "booth-save", "booth-retry"].forEach((id) => ($(id).hidden = !ids.includes(id)));
function stopBooth() { if (boothStream) boothStream.getTracks().forEach((t) => t.stop()); boothStream = null; bVideo.srcObject = null; }
async function openBooth() {
  try {
    boothStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1080 }, height: { ideal: 1350 } }, audio: false });
  } catch (e) { toast("Ma khdmatch camera 😅 3tiha l'autorisation"); return; }
  bVideo.srcObject = boothStream; try { await bVideo.play(); } catch (e) {}
  $("booth-idle").hidden = true; bShot.hidden = true; bVideo.hidden = false;
  bShow(["booth-snap"]); buzz(10);
}
function snapBooth() {
  bShow([]);
  let n = 3; const cnt = $("booth-count");
  const step = () => {
    if (n > 0) { cnt.textContent = n; cnt.classList.remove("go"); void cnt.offsetWidth; cnt.classList.add("go"); buzz(10); n--; setTimeout(step, 800); return; }
    cnt.textContent = "";
    const W = 900, H = 1150, PW = 810, PH = 900, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const c = cv.getContext("2d"), vw = bVideo.videoWidth || 720, vh = bVideo.videoHeight || 960;
    const s = Math.max(PW / vw, PH / vh), sw = PW / s, sh = PH / s;
    c.fillStyle = "#fffdf7"; c.fillRect(0, 0, W, H);
    c.save(); c.translate(45 + PW, 45); c.scale(-1, 1); c.drawImage(bVideo, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, PW, PH); c.restore();
    c.font = "64px serif"; c.textAlign = "center"; c.textBaseline = "middle";
    [["💕", 105, 105], ["✨", 795, 100], ["❤️", 790, 880], ["🌸", 110, 880]].forEach(([e, x, y]) => c.fillText(e, x, y));
    c.fillStyle = "#b3263a"; c.font = "700 86px Caveat, 'Segoe Print', cursive"; c.fillText("Samia ♥ 2 ans", W / 2, 1030);
    c.fillStyle = "#6f5a55"; c.font = "600 30px Nunito, 'Segoe UI', sans-serif"; c.fillText("20.12.2024 → 20.12.2026 · Amine ♥", W / 2, 1100);
    boothCanvas = cv; bShot.src = cv.toDataURL("image/jpeg", .9);
    stopBooth(); bVideo.hidden = true; bShot.hidden = false;
    $("booth-cam").classList.remove("flash"); void $("booth-cam").offsetWidth; $("booth-cam").classList.add("flash");
    bShow(["booth-save", "booth-retry"]); buzz([20, 30, 20]); earn("booth");
  };
  step();
}
$("booth-open").addEventListener("click", openBooth);
$("booth-snap").addEventListener("click", snapBooth);
$("booth-retry").addEventListener("click", openBooth);
$("booth-save").addEventListener("click", () => { if (boothCanvas) saveCanvas(boothCanvas, "samia-2-ans.jpg", "Samia ♥ 2 ans"); });
document.addEventListener("visibilitychange", () => {
  if (document.hidden && boothStream) { stopBooth(); bVideo.hidden = true; $("booth-idle").hidden = false; bShow(["booth-open"]); }
});

renderStickers();
