// Feature 1: mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('nav-menu');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Feature 2: dark mode saved in localStorage
const themeBtn = document.getElementById('theme-toggle');
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.setAttribute('aria-pressed', t === 'dark');
  themeBtn.textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
}
applyTheme(localStorage.getItem('theme') || 'light');
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  applyTheme(next);
});

// Feature 3: project filter (projects page only)
const WHATSAPP = '233249000892'; // your WhatsApp number
const filters = document.querySelectorAll('.filter');
if (filters.length) {
  const cards = document.querySelectorAll('.product');
  const empty = document.getElementById('empty-msg');
  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('active'); btn.setAttribute('aria-pressed', 'true');
    let shown = 0;
    cards.forEach(c => {
      const show = btn.dataset.filter === 'all' || c.dataset.category === btn.dataset.filter;
      c.hidden = !show; if (show) shown++;
    });
    empty.hidden = shown > 0;
  }));
}

// Feature 4: form validation (contact page only)
const form = document.getElementById('contact-form');
if (form) {
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name (at least 2 characters).',
    email: v => /^[0-9+\s-]{9,15}$/.test(v.trim()) || 'Please enter a valid phone number.',
    message: v => v.trim().length >= 5 || 'Please add your delivery location.'
  };
  const check = id => {
    const input = document.getElementById(id);
    const res = rules[id](input.value);
    document.getElementById(id + '-error').textContent = res === true ? '' : res;
    input.setAttribute('aria-invalid', res !== true);
    return res === true;
  };
  Object.keys(rules).forEach(id => document.getElementById(id).addEventListener('blur', () => check(id)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = Object.keys(rules).map(check).every(Boolean);
    document.getElementById('form-success').hidden = !ok;
    if (ok) {
      const text = `Hi, I want to order ${product.value}. Name: ${name.value}. Phone: ${email.value}. Delivery: ${message.value}`;
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank');
      form.reset();
    }
  });
}

// Feature 5: preselect product from ?product=... link
const sel = document.getElementById('product');
if (sel) { const p = new URLSearchParams(location.search).get('product'); if (p) sel.value = p; }

// Feature 6: FAQ accordion
document.querySelectorAll('.faq-q').forEach(q => q.addEventListener('click', () => {
  const open = q.getAttribute('aria-expanded') === 'true';
  q.setAttribute('aria-expanded', !open);
  q.nextElementSibling.hidden = open;
  q.querySelector('span').textContent = open ? '+' : '\u2212';
}));

// Feature 7: reveal on scroll
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .15});
  reveals.forEach(r => io.observe(r));
} else reveals.forEach(r => r.classList.add('in'));
