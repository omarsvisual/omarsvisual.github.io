const $ = (s, el = document) => el.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)");

/* light: one gradient, and each section moves it. tune these at hazeglow.dev/generator */
const light = {
  ...hazeglow.DEFAULT_CONFIG,
  shape: "band", motion: "drift", speed: 1, warpScale: .9, softness: .85, rampDirection: 0, grain: .34, hover: .45,
  palette: ["#7d47c4", "#5a27a3", "#38136f", "#1d093d", "#0d041b"], background: "#0b0414",
  center: [.44, .5], size: [1.4, .55], rotation: 308, warp: .4, effect: "none", effectSize: 8, effectAmount: 0,
};
const rooms = {
  home:    { center: [.44, .5], size: [1.4, .55], rotation: 308, warp: .4 },
  design:  { center: [.4, .36], size: [1.3, .6], rotation: 322, warp: .6, effect: "halftone", effectSize: 9, effectAmount: .4 },
  video:   { center: [.6, .45], size: [1.4, .6],  rotation: 325, warp: .4, effect: "glass", effectSize: 44, effectAmount: .6 },
  events:  { center: [.5, .4],  size: [1.4, .7],  rotation: 350, warp: .7, effect: "pixelate", effectSize: 18, effectAmount: .7 },
  contact: { center: [.35, .6], size: [1.35, .5], rotation: 320, warp: .5 },
};
let room = "home";
const mix = (a, b, t) => Array.isArray(a) ? a.map((v, i) => mix(v, b[i], t)) : a + (b - a) * t;

function move(t) {
  const to = { effect: "none", effectAmount: 0, ...rooms[room] };
  for (const k of ["center", "size", "rotation", "warp"]) light[k] = mix(light[k], to[k], t);
  // an effect cannot blend into another one, so fade it out, swap, fade in
  light.effectAmount = mix(light.effectAmount, light.effect === to.effect ? to.effectAmount : 0, t);
  if (light.effect !== to.effect && light.effectAmount < .02) { light.effect = to.effect; light.effectSize = to.effectSize ?? 8; }
}

const canvas = $(".light canvas"), renderer = hazeglow.createRenderer(canvas);
let time = 8, last, pointer = hazeglow.IDLE_POINTER;
const target = { x: .5, y: .5, inside: false };

function frame(now) {
  const dt = Math.min((now - (last ?? now)) / 1000, .1);
  last = now;
  if (still.matches) { move(1); move(1); }
  else { time += dt; move(1 - Math.exp(-dt * 2.2)); pointer = hazeglow.stepPointer(pointer, target, dt); }
  renderer.render(light, time, pointer);
  if (!still.matches) requestAnimationFrame(frame);
}
if (renderer) {
  const fit = () => {
    const d = Math.min(devicePixelRatio, 2);
    renderer.resize(innerWidth * d, innerHeight * d);
    renderer.render(light, time, pointer);
  };
  addEventListener("resize", fit);
  addEventListener("pointermove", (e) => { target.x = e.clientX / innerWidth; target.y = e.clientY / innerHeight; target.inside = e.pointerType === "mouse"; });
  document.documentElement.addEventListener("pointerleave", () => { target.inside = false; });
  still.addEventListener("change", () => { last = undefined; requestAnimationFrame(frame); });
  canvas.addEventListener("webglcontextlost", () => canvas.classList.remove("on"));
  renderer.ready.then((ok) => { if (!ok) return; fit(); canvas.classList.add("on"); requestAnimationFrame(frame); });
}

function enter(id) {
  room = id;
  $$(".light b").forEach((b) => b.classList.toggle("on", b.dataset.for === id));
  if (renderer && still.matches) requestAnimationFrame(frame);
}
let current = "home";
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) enter(current = e.target.id); }), { rootMargin: "-50% 0px" });
$$("section").forEach((s) => seen.observe(s));

/* pointing at a section on the landing previews its light */
$$(".index a").forEach((a) => {
  for (const on of ["pointerenter", "focus"]) a.addEventListener(on, () => enter(a.hash.slice(1)));
  for (const off of ["pointerleave", "blur"]) a.addEventListener(off, () => enter(current));
});

/* bar */
const bar = $(".bar"), toggle = $("button", bar);
function menu(open) {
  bar.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  $(".state", bar).textContent = open ? "close" : "menu";
}
toggle.addEventListener("click", () => menu(!bar.classList.contains("open")));
addEventListener("click", (e) => { if (!bar.contains(e.target) || e.target.closest("nav a")) menu(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && bar.classList.contains("open")) { menu(false); toggle.focus(); } });

/* films: a poster until pressed, then the browser's own player */
$$(".film video").forEach((v) => {
  const b = Object.assign(document.createElement("button"), { type: "button", textContent: "play" });
  b.setAttribute("aria-label", "play " + v.closest("figure").querySelector("figcaption").firstChild.textContent.trim());
  v.controls = false;
  b.addEventListener("click", () => { b.remove(); v.controls = true; v.play(); v.focus(); });
  v.addEventListener("play", () => $$("video").forEach((o) => o !== v && o.pause()));
  v.after(b);
});
