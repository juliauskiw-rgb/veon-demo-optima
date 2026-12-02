// Page behaviour. Everything degrades to plain anchors without scripting.
// 1) hero grade scale → lime bar + status + formats filter; 2) channel dialog; 3) sticky channel bar; 4) menu links close the popover.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- 1. Grade scale and formats filter ---------- */
const scale = document.querySelector<HTMLElement>("[data-scale]");
const map = document.querySelector<HTMLElement>("[data-map]");
const rows = Array.from(document.querySelectorAll<HTMLElement>(".fmt[data-bands]"));
const statusEl = scale?.querySelector<HTMLElement>("[data-status]");
const filterLabel = map?.querySelector<HTMLElement>("[data-filter-label]");
const resetBtn = map?.querySelector<HTMLButtonElement>("[data-filter-reset]");
const pickers = Array.from(scale?.querySelectorAll<HTMLButtonElement>("button[data-from]") ?? []);
const digits = Array.from(scale?.querySelectorAll<HTMLButtonElement>(".scale__digit") ?? []);

const plural = (n: number) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "формат";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "формати";
  return "форматів";
};
const gradeText = (from: number, to: number) => (from === to ? `${from} класу` : `${from}–${to} класів`);
const parseBands = (el: HTMLElement) =>
  (el.dataset.bands ?? "").split(",").filter(Boolean).map((b) => b.split("-").map(Number) as [number, number]);
const hits = (a: [number, number], from: number, to: number) => a[0] <= to && a[1] >= from;

function applyFilter(from: number | null, to: number | null) {
  if (!map) return;
  const on = from !== null && to !== null;
  map.classList.toggle("is-filtered", on);
  let count = 0;
  rows.forEach((row, i) => {
    const bands = parseBands(row);
    const match = on && bands.some((b) => hits(b, from!, to!));
    if (match) count += 1;
    row.classList.toggle("is-dim", on && !match);
    row.querySelectorAll<HTMLElement>(".fmt__bar").forEach((bar) => {
      const b: [number, number] = [Number(bar.dataset.from), Number(bar.dataset.to)];
      const hit = on && hits(b, from!, to!);
      bar.classList.toggle("is-hit", hit);
      bar.classList.toggle("is-miss", on && !hit);
      bar.classList.remove("is-grow");
      if (hit && !reduce.matches) {
        void bar.offsetWidth; // restart the grow animation
        const narrow = window.matchMedia("(max-width: 767px)").matches;
        bar.style.setProperty("--row-delay", narrow ? "0ms" : `${i * 40}ms`);
        bar.classList.add("is-grow");
      }
    });
  });
  if (filterLabel) filterLabel.textContent = on ? `Для ${gradeText(from!, to!)} підходять ${count} ${plural(count)}; Cambridge — поза шкалою класів.` : "Показано всі формати.";
  if (resetBtn) resetBtn.hidden = !on;
  return count;
}

function select(from: number | null, to: number | null) {
  if (!scale) return;
  const on = from !== null && to !== null;
  scale.classList.toggle("has-pick", on);
  if (on) {
    scale.style.setProperty("--from", String(from));
    scale.style.setProperty("--to", String(to));
  }
  pickers.forEach((b) => {
    const f = Number(b.dataset.from), t = Number(b.dataset.to);
    b.setAttribute("aria-pressed", String(on && f === from && t === to));
  });
  digits.forEach((d) => {
    const n = Number(d.dataset.from);
    d.classList.toggle("is-in", on && n >= from! && n <= to!);
  });
  const count = applyFilter(from, to) ?? 0;
  if (statusEl) statusEl.textContent = on ? `Для ${gradeText(from!, to!)} — ${count} ${plural(count)}.` : "Оберіть клас або групу класів.";
}

// The intro animation (digits, thin scale) runs once; afterwards it is removed so a resize never replays it.
window.setTimeout(() => scale?.classList.add("is-ready"), 900);

pickers.forEach((b) => {
  b.addEventListener("click", () => {
    const f = Number(b.dataset.from), t = Number(b.dataset.to);
    const same = b.getAttribute("aria-pressed") === "true";
    if (same) select(null, null); else select(f, t);
  });
});
resetBtn?.addEventListener("click", () => select(null, null));

/* ---------- 2. Channel dialog ---------- */
const dialog = document.querySelector<HTMLDialogElement>("#channels");
let opener: HTMLElement | null = null;

function placeDialog(trigger: HTMLElement) {
  if (!dialog) return;
  if (!window.matchMedia("(min-width: 768px)").matches) return;
  const r = trigger.getBoundingClientRect();
  const w = Math.min(352, window.innerWidth - 32);
  const h = dialog.offsetHeight || 300;
  let x = Math.min(Math.max(16, r.right - w), window.innerWidth - w - 16);
  let y = r.bottom + 8;
  if (y + h > window.innerHeight - 16) y = Math.max(16, r.top - h - 8);
  dialog.style.setProperty("--sheet-x", `${x}px`);
  dialog.style.setProperty("--sheet-y", `${y}px`);
}

function openChannels(trigger: HTMLElement) {
  if (!dialog || typeof dialog.showModal !== "function") return false;
  opener = trigger;
  dialog.showModal();
  placeDialog(trigger);
  return true;
}
function closeChannels() {
  if (!dialog?.open) return;
  dialog.close();
}
dialog?.addEventListener("close", () => {
  opener?.focus();
  opener = null;
});
dialog?.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) closeChannels();
  }
});
dialog?.querySelector("[data-close]")?.addEventListener("click", closeChannels);

document.querySelectorAll<HTMLAnchorElement>("a[data-channels]").forEach((a) => {
  a.setAttribute("aria-haspopup", "dialog");
  a.addEventListener("click", (e) => {
    if (openChannels(a)) e.preventDefault();
  });
});

/* ---------- 3. Sticky channel bar (phones) ---------- */
const dock = document.querySelector<HTMLElement>("[data-dock]");
const hero = document.querySelector<HTMLElement>("#hero");
const contactsEl = document.querySelector<HTMLElement>("#contacts");
if (dock && hero && contactsEl && "IntersectionObserver" in window) {
  let pastHero = false, nearContacts = false;
  const sync = () => {
    const on = pastHero && !nearContacts;
    dock.classList.toggle("is-on", on);
    dock.inert = !on;
  };
  dock.inert = true;
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; sync(); }).observe(hero);
  new IntersectionObserver(([e]) => { nearContacts = e.isIntersecting || e.boundingClientRect.top < 0; sync(); }).observe(contactsEl);
}

/* ---------- 4. Menu: close the popover after jumping to a section ---------- */
const menu = document.querySelector<HTMLElement>("#menu");
menu?.querySelectorAll<HTMLAnchorElement>("[data-menu-link]").forEach((a) => {
  a.addEventListener("click", () => {
    if (menu.matches(":popover-open")) menu.hidePopover();
  });
});

/* ---------- 5. FutureLink notes stay inside the screen on narrow widths ---------- */
document.querySelectorAll<HTMLElement>(".future-link").forEach((el) => {
  const note = el.querySelector<HTMLElement>(".future-link__note");
  if (!note) return;
  const fit = () => {
    note.style.removeProperty("--note-shift");
    const r = note.getBoundingClientRect();
    const over = r.right - (document.documentElement.clientWidth - 8);
    if (over > 0) note.style.setProperty("--note-shift", `${-Math.ceil(over)}px`);
  };
  el.addEventListener("pointerenter", fit);
  el.addEventListener("focusin", fit);
});
