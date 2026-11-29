const menuToggle = document.getElementById('menuToggle');
const primaryNav = document.getElementById('primaryNav');

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    primaryNav.classList.toggle('open', !expanded);
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      primaryNav.classList.remove('open');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      primaryNav.classList.remove('open');
      menuToggle.focus();
    }
  });
}

document.querySelectorAll('a[data-product]').forEach((link) => {
  link.addEventListener('click', () => {
    const select = document.querySelector('#quoteForm [name="door_type"]');
    if (select) select.value = link.dataset.product;
  });
});

const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!quoteForm.reportValidity()) return;
    const phoneInput = quoteForm.elements.phone;
    const phoneDigits = phoneInput.value.replace(/\D/g, '').length;
    if (phoneDigits < 8 || phoneDigits > 15) {
      phoneInput.setCustomValidity('Enter a phone number containing 8 to 15 digits.');
      phoneInput.reportValidity();
      phoneInput.setCustomValidity('');
      return;
    }
    const data = new FormData(quoteForm);
    const lines = [
      'Door / wholesale enquiry',
      `Name / business: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Door type: ${data.get('door_type') || 'To discuss'}`,
      `Approx. quantity: ${data.get('quantity') || 'To discuss'}`,
      `Town / delivery location: ${data.get('location') || 'To discuss'}`,
      `Project details: ${data.get('message') || 'None added'}`
    ];
    window.open(`https://wa.me/919922084158?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealTargets.length) {
  document.documentElement.classList.add('motion-ready');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add('is-visible'));
}
