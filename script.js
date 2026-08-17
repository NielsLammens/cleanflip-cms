const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuButton && nav) menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Menu openen' : 'Menu sluiten');
  nav.classList.toggle('open', !open);
  document.body.classList.toggle('menu-open', !open);
});

if (menuButton && nav) nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Menu openen');
  nav.classList.remove('open');
  document.body.classList.remove('menu-open');
}));

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    const select = document.querySelector('#service-select');
    if (select) select.value = link.dataset.service;
  });
});

const form = document.querySelector('#quote-form');
const status = form?.querySelector('.form-status');

// Access key van Web3Forms (https://web3forms.com) — bepaalt naar welk e-mailadres aanvragen worden gestuurd.
const WEB3FORMS_ACCESS_KEY = '09fa805b-ad44-48b1-aeac-93bf2d746fb1';

if (form) form.addEventListener('submit', async event => {
  event.preventDefault();
  form.querySelectorAll('.invalid').forEach(field => field.classList.remove('invalid'));
  const invalid = [...form.elements].filter(field => field.hasAttribute('required') && !field.checkValidity());

  if (invalid.length) {
    invalid.forEach(field => field.classList.add('invalid'));
    invalid[0].focus();
    status.textContent = 'Controleer de verplichte velden en probeer opnieuw.';
    status.className = 'form-status error';
    return;
  }

  const button = form.querySelector('.submit-button');
  button.disabled = true;
  status.textContent = 'Uw aanvraag wordt verstuurd…';
  status.className = 'form-status';

  const data = new FormData(form);
  data.append('access_key', WEB3FORMS_ACCESS_KEY);
  data.append('subject', 'Nieuwe offerteaanvraag via de CleanFlip-website');
  data.append('from_name', 'CleanFlip website');

  try {
    const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
    const result = await response.json();
    if (!result.success) throw new Error(result.message);
    form.reset();
    window.location.assign('bedankt.html');
  } catch {
    status.textContent = 'Er ging iets mis bij het versturen. Probeer het opnieuw of mail ons rechtstreeks.';
    status.className = 'form-status error';
    button.disabled = false;
  }
});

// Meet klikken op telefoonnummers; zodra in Google Ads de conversieactie "Oproepen via website"
// bestaat, kan hier het bijhorende send_to-label toegevoegd worden.
document.querySelectorAll('a[href^="tel:"]').forEach(link => link.addEventListener('click', () => {
  if (typeof gtag === 'function') gtag('event', 'tel_click', { event_category: 'contact', event_label: location.pathname });
}));

document.querySelectorAll('[data-year], #year').forEach(year => year.textContent = new Date().getFullYear());

document.querySelectorAll('.accordion details').forEach(item => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.accordion details').forEach(other => {
      if (other !== item) other.open = false;
    });
  });
});
