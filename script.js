//Mobile nav
const navToggle = document.querySelector('[data-nav-toggle]');
const navLinks = document.querySelector('[data-nav-links]');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  //Close nav when clicking a link in mobile
  navLinks.addEventListener('click', (e) => {
    const target = e.target;
    if (target && target.matches('a')) {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

//Support modal
const modal = document.getElementById('supportModal');
const openBtns = document.querySelectorAll('[data-open-support]');
const closeTargets = () => document.querySelectorAll('[data-close-modal]');

function openModal() {
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

openBtns.forEach(btn => btn.addEventListener('click', openModal));
closeTargets().forEach(el => el.addEventListener('click', closeModal));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
