'use strict';
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
function closeMenu() { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
toggle.addEventListener('click', () => {
 const open = toggle.getAttribute('aria-expanded') !== 'true';
 toggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); toggle.focus(); } });
const observer = new IntersectionObserver(entries => {
 entries.forEach(entry => { if (entry.isIntersecting) nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === `#${entry.target.id}`)); });
}, { rootMargin: '-15% 0px -65% 0px' });
document.querySelectorAll('.proposal-section').forEach(section => observer.observe(section));
