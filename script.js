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
