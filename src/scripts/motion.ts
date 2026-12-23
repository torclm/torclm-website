// The page's motion, all with GSAP. The HTML is always the final state: every animation sets its own starting state,
// so without script, or under prefers-reduced-motion: reduce, the drawings stay as drawn.
//   1. Hero drawing: draws itself in, then loops one token (a read sweeps the tiles, the token lifts away, the next rises).
//      Hovering a callout lights the part it names and holds the loop.
//   2. Speed scale: when in view, draws itself, then loops one token's read of the FP8 weights up to their floor and to today, then the step from BF16.
//   3. Milestone strip: once, when in view: done, released, next.
import { gsap } from "gsap";

const root = document.documentElement;
const reveal = () => root.classList.remove("motion-pending");
const inView = (el: Element, threshold: number, cb: (on: boolean) => void) => {
  const io = new IntersectionObserver((es) => cb(es[0].isIntersecting), { threshold });
  io.observe(el);
  return () => io.disconnect();
};
const all = <T extends Element = SVGGeometryElement>(el: ParentNode, s: string) => Array.from(el.querySelectorAll<T>(s));
const drawable = (els: SVGGeometryElement[]) => els.forEach((el) => { const L = el.getTotalLength(); gsap.set(el, { strokeDasharray: L, strokeDashoffset: L }); });

// --- 1. The hero drawing ---------------------------------------------------------------------------------------------
const hero = document.querySelector<SVGSVGElement>("#torc-drawing");
let heroLoop: gsap.core.Timeline | null = null;
let heroReady = false;
let hovering = false;

function heroMotion(svg: SVGSVGElement) {
  const inks = all(svg, ".d-ink");
  drawable(inks);
  gsap.set(all(svg, ".d-hatch, .d-dot, .d-label, .d-count, .d-dim-label, .d-ghost, .d-lift"), { opacity: 0 });
  gsap.set("#d-token", { opacity: 0, y: 41 });
  reveal();

  const counter = svg.querySelector("#d-token-n");
  let n = 42;
  const reads = all(svg, ".d-read");
  const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.5, paused: true });
  loop.to(reads, { opacity: 0.3, duration: 0.16, stagger: 0.07, ease: "none" })
    .to(reads, { opacity: 0, duration: 0.35, stagger: 0.07 }, 0.16)
    .to("#d-token", { y: -46, opacity: 0, duration: 0.5, ease: "power2.in" }, "-=0.3")
    .call(() => { n += 1; if (counter) counter.textContent = String(n).padStart(4, "0"); })
    .set("#d-token", { y: 41 })
    .to("#d-token", { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" });
  heroLoop = loop;

  const intro = gsap.timeline();
  intro.to(inks, { strokeDashoffset: 0, duration: 0.6, stagger: 0.008, ease: "power2.inOut" })
    .to(all(svg, ".d-hatch"), { opacity: 1, duration: 0.4 }, "-=0.25")
    .to(all(svg, ".d-ghost"), { opacity: 1, duration: 0.25 }, "<")
    .to("#d-token", { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" })
    .to(all(svg, ".d-lift"), { opacity: 1, duration: 0.3 }, "-=0.3")
    .to(all(svg, ".d-dot, .d-label, .d-count, .d-dim-label"), { opacity: 1, duration: 0.3, stagger: 0.04 }, "-=0.2")
    .add(() => { heroReady = true; if (!hovering) loop.play(); });

  const stopWatching = inView(svg, 0, (on) => { if (heroReady && !hovering) on ? loop.play() : loop.pause(); });
  return () => { stopWatching(); heroLoop = null; heroReady = false; };
}

// Hover works with or without motion: under reduced motion the highlight simply switches without fading.
function heroHover(svg: SVGSVGElement) {
  const still = () => !heroLoop;
  const parts: Record<string, () => gsap.TweenTarget> = {
    "1": () => all(svg, "#d-token .d-piece"),
    "2": () => all(svg, ".d-read"),
    "3": () => svg.querySelector(".d-hl-base"),
  };
  svg.querySelectorAll<SVGGElement>(".d-callout").forEach((c) => {
    const part = c.dataset.part!;
    const lead = c.querySelector(".d-lead");
    c.addEventListener("mouseenter", () => {
      const d = still() ? 0 : 0.2;
      hovering = true;
      heroLoop?.pause();
      if (heroLoop) gsap.to("#d-token", { y: 0, opacity: 1, duration: d, overwrite: true });
      gsap.to(all(svg, ".d-read"), { opacity: 0, duration: d, overwrite: true });
      if (part === "1") gsap.to(parts[part](), { strokeWidth: 3, duration: d, overwrite: true });
      else gsap.to(parts[part](), { opacity: part === "2" ? 0.3 : 0.18, duration: d, overwrite: true });
      gsap.to(lead, { strokeWidth: 2, duration: d, overwrite: true });
    });
    c.addEventListener("mouseleave", () => {
      const d = still() ? 0 : 0.2;
      hovering = false;
      gsap.killTweensOf(parts["1"]());
      gsap.set(parts["1"](), { clearProps: "strokeWidth" });
      gsap.to(all(svg, ".d-read"), { opacity: 0, duration: d, overwrite: true });
      gsap.to(parts["3"](), { opacity: 0, duration: d, overwrite: true });
      gsap.killTweensOf(lead);
      gsap.set(lead, { clearProps: "strokeWidth" });
      if (heroLoop && heroReady) heroLoop.play(0);
    });
  });
}

// --- 2. The speed scale ----------------------------------------------------------------------------------------------
function scaleMotion(svg: SVGSVGElement) {
  const axis = svg.querySelector<SVGGeometryElement>(".s-main")!;
  drawable([axis]);
  const gbEl = svg.querySelector("#s-gb");
  const gb = { v: 5.15 };
  gsap.set(all(svg, ".s-tick"), { scaleY: 0, transformOrigin: "50% 0%" });
  gsap.set(all(svg, ".s-num, .s-label, .s-today, .s-was, .s-head"), { opacity: 0 });
  gsap.set(all(svg, ".s-floor"), { scaleY: 0, transformOrigin: "50% 100%" });
  gsap.set(all(svg, "#s-read, #s-rest"), { scaleX: 0, transformOrigin: "0% 50%" });
  gsap.set(all(svg, ".s-arrow"), { scaleX: 0, transformOrigin: "100% 50%" });

  const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.6, paused: true });
  loop.set(all(svg, "#s-read, #s-rest"), { scaleX: 0, opacity: 1 })
    .set(all(svg, ".s-arrow"), { scaleX: 0, opacity: 1 })
    .set(all(svg, ".s-head, .s-m4"), { opacity: 0 })
    .to(all(svg, "#s-read"), { scaleX: 1, duration: 2.4, ease: "none" })
    .fromTo(gb, { v: 0 }, { v: 5.15, duration: 2.4, ease: "none", onUpdate: () => { if (gbEl) gbEl.textContent = gb.v.toFixed(2); } }, "<")
    .to(all(svg, "#s-rest"), { scaleX: 1, duration: 0.4, ease: "none" })
    .fromTo(all(svg, ".s-today"), { scale: 1.6, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.4, ease: "back.out(3)" })
    .to(all(svg, ".s-arrow"), { scaleX: 1, duration: 0.7, ease: "power2.out" }, "+=0.3")
    .to(all(svg, ".s-head, .s-m4"), { opacity: 1, duration: 0.3 }, "-=0.2")
    .to(all(svg, "#s-read, #s-rest, .s-arrow, .s-head, .s-m4"), { opacity: 0, duration: 0.5 }, "+=1.6");

  const intro = gsap.timeline({ paused: true });
  intro.to(axis, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" })
    .to(all(svg, ".s-tick"), { scaleY: 1, duration: 0.25, stagger: 0.025 }, "-=0.4")
    .to(all(svg, ".s-num"), { opacity: 1, duration: 0.3, stagger: 0.04 }, "-=0.2")
    .to(all(svg, ".s-floor"), { scaleY: 1, duration: 0.45, ease: "power3.out" })
    .to(all(svg, ".s-floor-label, .s-was, .s-today, .s-today-label, .s-count"), { opacity: 1, duration: 0.3, stagger: 0.08 })
    .add(() => { loop.play(0); });

  return inView(svg, 0.4, (on) => {
    if (on && intro.progress() === 0) intro.play();
    else if (intro.progress() === 1) on ? loop.play() : loop.pause();
  });
}

// --- 3. The milestone strip ------------------------------------------------------------------------------------------
function roadMotion(ol: HTMLOListElement) {
  const cells = all<HTMLElement>(ol, ".ms");
  const next = ol.querySelector<SVGGeometryElement>("[data-state=next] .tile-mark path");
  gsap.set(cells, { opacity: 0, y: 14 });
  gsap.set(all(ol, "[data-state=done] .tile-mark"), { scale: 0, transformOrigin: "50% 50%" });
  gsap.set(all(ol, ".ms-fill"), { scaleX: 0, transformOrigin: "0% 50%" });
  gsap.set(all(ol, "[data-state=released] > :not(.ms-fill)"), { opacity: 0 });
  if (next) drawable([next]);
  const tl = gsap.timeline({ paused: true });
  tl.to(cells, { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" })
    .to(all(ol, "[data-state=done] .tile-mark"), { scale: 1, duration: 0.3, stagger: 0.12, ease: "back.out(2.5)" }, "-=0.2")
    .to(all(ol, ".ms-fill"), { scaleX: 1, duration: 0.6, ease: "power2.inOut" })
    .to(all(ol, "[data-state=released] > :not(.ms-fill)"), { opacity: 1, duration: 0.3, stagger: 0.06 }, "-=0.15");
  if (next) tl.to(next, { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, "+=0.1");
  const stop = inView(ol, 0.4, (on) => { if (on) { tl.play(); stop(); } });
  return stop;
}

if (hero) heroHover(hero);
const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  const cleanups: (() => void)[] = [];
  if (hero) cleanups.push(heroMotion(hero));
  const scale = document.querySelector<SVGSVGElement>("#speed-scale");
  if (scale) cleanups.push(scaleMotion(scale));
  const road = document.querySelector<HTMLOListElement>("#milestones");
  if (road) cleanups.push(roadMotion(road));
  return () => cleanups.forEach((c) => c());
});
reveal();
