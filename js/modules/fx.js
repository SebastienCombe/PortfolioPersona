const DAYS_FR = ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function getDayPhase(hour) {
  if (hour >= 6 && hour < 12) return "MATIN";
  if (hour >= 12 && hour < 18) return "APRÈS-MIDI";
  if (hour >= 18 && hour < 23) return "SOIRÉE";
  return "NUIT";
}

export function initPersonaCalendar(container) {
  if (!container) return;

  const now = new Date();
  const dayNum = String(now.getDate()).padStart(2, "0");
  const monthNum = String(now.getMonth() + 1).padStart(2, "0");
  const dayName = DAYS_FR[now.getDay()];
  const phase = getDayPhase(now.getHours());

  container.innerHTML = `
    <div class="cal-top">
      <span class="cal-date">${dayNum}/${monthNum}</span>
      <span class="cal-day">${dayName}</span>
    </div>
    <span class="cal-phase">${phase} · AVIGNON</span>
  `;
}

let shatterSwapTimer = null;
let shatterEndTimer = null;

export function playShatterTransition(overlayEl, onMidpoint) {
  clearTimeout(shatterSwapTimer);
  clearTimeout(shatterEndTimer);

  if (!overlayEl || prefersReducedMotion()) {
    onMidpoint?.();
    return;
  }

  overlayEl.classList.remove("is-playing");
  void overlayEl.offsetWidth;
  overlayEl.classList.add("is-playing");

  shatterSwapTimer = setTimeout(() => {
    onMidpoint?.();
  }, 70);

  shatterEndTimer = setTimeout(() => {
    overlayEl.classList.remove("is-playing");
  }, 520);
}

export function applyStagger(container, selector) {
  if (!container || prefersReducedMotion()) return;

  const items = container.querySelectorAll(selector);
  items.forEach((el, index) => {
    el.classList.remove("is-staggered");
    el.style.setProperty("--stagger-index", String(index));
    void el.offsetWidth;
    el.classList.add("is-staggered");
  });
}

export function initParallax() {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  let rafId = null;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener(
    "pointermove",
    (event) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;

      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--px", targetX.toFixed(3));
        document.documentElement.style.setProperty("--py", targetY.toFixed(3));
        rafId = null;
      });
    },
    { passive: true }
  );
}
