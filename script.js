// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => links.classList.remove('open'))
    );
  }

  // Reservation form (contact page) — no backend, just a friendly confirmation
  const form = document.getElementById('reserve-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = document.getElementById('form-note');
      const name = document.getElementById('res-name').value.trim() || 'there';
      note.textContent = `Grazie, ${name} — your table request is in. We'll confirm by email shortly.`;
      note.classList.add('show');
      form.reset();
    });
  }
});
