// Copy buttons.
document.querySelectorAll("button.copy").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const el = document.getElementById(btn.dataset.copy);
    if (!el) return;
    try {
      await navigator.clipboard.writeText(el.textContent.trim());
      btn.textContent = "Copied";
      btn.classList.add("done");
      setTimeout(() => {
        btn.textContent = "Copy";
        btn.classList.remove("done");
      }, 1600);
    } catch {
      const r = document.createRange();
      r.selectNodeContents(el);
      const s = getSelection();
      s.removeAllRanges();
      s.addRange(r);
    }
  });
});

// Decorative visualizer bars, shaped like a typical music spectrum.
const viz = document.getElementById("viz");
if (viz) {
  const n = window.matchMedia("(max-width: 560px)").matches ? 28 : 44;
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1);
    const shape = 0.35 + 0.6 * Math.exp(-((x - 0.18) ** 2) / 0.05) + 0.25 * Math.sin(x * 9);
    const hi = Math.min(0.98, Math.max(0.25, shape * (0.75 + Math.random() * 0.3)));
    const bar = document.createElement("span");
    bar.style.setProperty("--hi", hi.toFixed(2));
    bar.style.setProperty("--lo", (hi * (0.15 + Math.random() * 0.3)).toFixed(2));
    bar.style.animationDuration = (0.45 + Math.random() * 0.7).toFixed(2) + "s";
    bar.style.animationDelay = (-Math.random()).toFixed(2) + "s";
    viz.appendChild(bar);
  }
}
