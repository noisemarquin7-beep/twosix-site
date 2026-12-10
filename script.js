// Personalize este arquivo antes de publicar.
const TWOSIX_INSTAGRAM = "SEU_USUARIO"; // Exemplo: twosix.designer (sem @)
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
const contactButton = document.getElementById("contact-button");
if (TWOSIX_INSTAGRAM !== "SEU_USUARIO") {
  contactButton.href = `https://www.instagram.com/${TWOSIX_INSTAGRAM.replace("@","")}/`;
}
