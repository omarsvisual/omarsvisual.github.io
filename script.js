const $ = (s, el = document) => el.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)");

/* light: one gradient, and each page moves it. tune these at hazeglow.dev/generator */
const light = {
  ...hazeglow.DEFAULT_CONFIG,
  shape: "band", motion: "drift", speed: 1, warpScale: .9, softness: .85, rampDirection: 0, grain: .34, hover: .45,
  palette: ["#55468f", "#3b2d73", "#261b50", "#14102c", "#09080e"], background: "#09080e",
  center: [.44, .5], size: [1.4, .55], rotation: 308, warp: .4, effect: "none", effectSize: 8, effectAmount: 0,
};
const rooms = {
  index: { center: [.44, .5], size: [1.4, .55], rotation: 308, warp: .4 },
  "graphic-design": { center: [.4, .36], size: [1.3, .6], rotation: 322, warp: .6, effect: "halftone", effectSize: 9, effectAmount: .22 },
  video: { center: [.6, .45], size: [1.4, .6],  rotation: 325, warp: .4, effect: "glass", effectSize: 44, effectAmount: .6 },
  events: { center: [.5, .4],  size: [1.4, .7],  rotation: 350, warp: .7, effect: "pixelate", effectSize: 18, effectAmount: .7 },
  contact: { center: [.35, .6], size: [1.35, .5], rotation: 320, warp: .5 },
};
const here = document.body.dataset.page;
let room = here;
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

/* the next page picks the light up where this one left it. storage can be blocked, and then it just starts fresh */
const carried = ["center", "size", "rotation", "warp", "effect", "effectSize", "effectAmount"];
addEventListener("pagehide", () => {
  try { sessionStorage.light = JSON.stringify({ time, state: Object.fromEntries(carried.map((k) => [k, light[k]])) }); } catch {}
});
try {
  const left = JSON.parse(sessionStorage.light);
  time = left.time;
  Object.assign(light, left.state);
} catch { move(1); move(1); }

/* pointing at a page on the landing previews its light */
const enter = (id) => { room = id; if (renderer && still.matches) requestAnimationFrame(frame); };
$$(".index a").forEach((a) => {
  const id = a.getAttribute("href").replace(".html", "");
  for (const on of ["pointerenter", "focus"]) a.addEventListener(on, () => enter(id));
  for (const off of ["pointerleave", "blur"]) a.addEventListener(off, () => enter(here));
});

/* bar */
const root = document.documentElement, toggle = $(".bar button");
function menu(open) {
  root.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  $(".state").textContent = open ? "close" : "menu";
}
toggle.addEventListener("click", () => menu(!root.classList.contains("open")));
$("#menu").addEventListener("click", (e) => { if (!e.target.closest("a")) menu(false); });
addEventListener("pageshow", () => { menu(false); enter(here); }); // the back button brings a page back as it was left
addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("open")) { menu(false); toggle.focus(); } });

/* films: a poster until pressed, then the browser's own player */
$$(".film video").forEach((v) => {
  const b = Object.assign(document.createElement("button"), { type: "button", textContent: "play" });
  b.setAttribute("aria-label", "play " + v.closest("figure").querySelector("figcaption").firstChild.textContent.trim());
  v.controls = false;
  b.addEventListener("click", () => { b.remove(); v.controls = true; v.play(); v.focus(); });
  v.addEventListener("play", () => $$("video").forEach((o) => o !== v && o.pause()));
  v.after(b);
});
