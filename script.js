const menuButton = document.querySelector(".menu-toggle"),
  nav = document.querySelector(".primary-nav");
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("is-open", !open);
});
nav?.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }),
);
const statement = document.querySelector(".statement");
if (statement && "IntersectionObserver" in window) {
  new IntersectionObserver(
    ([entry]) => statement.classList.toggle("is-visible", entry.isIntersecting),
    { threshold: 0.55 },
  ).observe(statement);
}
document
  .querySelector('meta[name="theme-color"]')
  ?.setAttribute("content", "#F7F8FA");
const heroCopy = document.querySelector(".hero-copy");
const heroTitle = document.querySelector("#hero-title");
const syncHeroLeadWidth = () => {
  if (!heroCopy || !heroTitle) return;
  const range = document.createRange();
  range.selectNodeContents(heroTitle);
  const first = heroTitle.firstChild;
  const last = heroTitle.lastChild;
  if (first?.nodeType === Node.TEXT_NODE) {
    const start = first.textContent.search(/\S/);
    if (start >= 0) range.setStart(first, start);
  }
  if (last?.nodeType === Node.TEXT_NODE) {
    const end = last.textContent.trimEnd().length;
    if (end > 0) range.setEnd(last, end);
  }
  const rect = range.getBoundingClientRect();
  if (rect.width > 0) {
    heroCopy.style.setProperty("--hero-title-w", `${rect.width.toFixed(2)}px`);
  }
};
if (heroCopy && heroTitle) {
  syncHeroLeadWidth();
  document.fonts?.ready.then(syncHeroLeadWidth);
  window.addEventListener("resize", syncHeroLeadWidth);
  if ("ResizeObserver" in window) {
    new ResizeObserver(syncHeroLeadWidth).observe(heroTitle);
  }
}
