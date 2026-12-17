// Mobile menu
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

// Image viewer. The native dialog handles Escape and returns focus.
const viewer = document.querySelector('.viewer');
const big = viewer.querySelector('img');
document.querySelectorAll('.zoom').forEach((button) => {
  const img = button.querySelector('img');
  button.setAttribute('aria-label', `Enlarge image: ${img.alt}`);
  button.addEventListener('click', () => {
    big.src = img.src;
    big.alt = img.alt;
    viewer.showModal();
  });
});
viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
