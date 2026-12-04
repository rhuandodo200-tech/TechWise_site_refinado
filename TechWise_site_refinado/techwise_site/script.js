const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".topbar nav");

menuButton?.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
  menuButton.textContent = opened ? "×" : "☰";
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) menuButton.textContent = "☰";
}));

document.querySelector("#contactForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const feedback = form.querySelector(".form-feedback");
  feedback.textContent = `Obrigado, ${data.get("name")}! O formulário está pronto para ser conectado ao e-mail ou backend da empresa.`;
  form.reset();
});
