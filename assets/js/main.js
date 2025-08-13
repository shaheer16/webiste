
// Mobile menu toggle (basic enhancement if needed later)
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-menu-btn]');
  if(!btn) return;
  const nav = document.querySelector('[data-menu]');
  nav?.classList.toggle('open');
});
