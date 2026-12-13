// One frame per native scroll or layout change, not a perpetual drawing loop.
// Separate measurements from writes; only nearby scenery needs updating.
const passages = [...document.querySelectorAll<HTMLElement>("[data-passage]")];
const visible = new Set<HTMLElement>();
const still = matchMedia("(prefers-reduced-motion: reduce)");
const enabled = () => !still.matches && !document.documentElement.dataset.paused;
let frame = 0;

function draw() {
  frame = 0;
  const viewport = window.innerHeight;
  const rest = document.documentElement.scrollHeight - window.scrollY - viewport;
  const updates = [...visible].map((node) => {
    const { top, height } = node.getBoundingClientRect();
    const y = viewport - top;
    // Tune each act to its actual visible scroll span. The lighthouse also
    // reaches its final pose on tall screens, without extra empty scroll room.
    let span = (viewport + height) * .7;
    if (node.dataset.passage === "chart") span = viewport * .66;
    if (node.dataset.passage === "portrait") span = viewport * .62;
    if (node.dataset.passage === "dusk") span = y + rest;
    const t = Math.max(0, Math.min(1, y / Math.max(1, span)));
    return { node, progress: (t * t * (3 - 2 * t)).toFixed(4) };
  });
  for (const { node, progress } of updates) {
    if (node.style.getPropertyValue("--pass") !== progress) node.style.setProperty("--pass", progress);
  }
}

function schedule() {
  if (!frame && visible.size && !document.hidden && enabled()) frame = requestAnimationFrame(draw);
}

function sync() {
  cancelAnimationFrame(frame);
  frame = 0;
  if (!enabled()) {
    for (const node of passages) node.style.removeProperty("--pass");
  } else {
    schedule();
  }
}

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const node = entry.target as HTMLElement;
    if (entry.isIntersecting) {
      if (node.classList.contains("landscape")) node.dataset.ready = "";
      visible.add(node);
    } else visible.delete(node);
  }
  schedule();
}, { rootMargin: "450px 0px" });
passages.forEach(node => observer.observe(node));
window.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", schedule);
document.addEventListener("equinox:motion", sync);
document.addEventListener("visibilitychange", sync);
still.addEventListener("change", sync);
