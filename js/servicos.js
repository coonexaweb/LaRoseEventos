// Menu do celular e cabeçalho das páginas de serviço
const navbar = document.getElementById('navbar');
const menuOverlay = document.getElementById('menuOverlay');
const header = document.querySelector('header');

function toggleMenu(open) {
  navbar.classList.toggle('active', open);
  menuOverlay.classList.toggle('active', open);
}

document.getElementById('menuToggle').addEventListener('click', () => toggleMenu(true));
document.getElementById('navClose').addEventListener('click', () => toggleMenu(false));
menuOverlay.addEventListener('click', () => toggleMenu(false));

let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  header.classList.toggle('nav-hidden', window.scrollY > lastScrollY && window.scrollY > 80);
  lastScrollY = window.scrollY;
}, { passive: true });
