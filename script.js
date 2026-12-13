// =========================================================
// EasyPick website script
// 1. Header shadow on scroll    2. Phone menu
// 3. Fade-in on scroll          4. Counting numbers
// 5. Sales flow animation       6. Screen tabs
// 7. Demo request form       8. Country contacts
// =========================================================

// ---------------------------------------------------------
// CONTACT DETAILS - edit only this part.
// Type each number with the country code, e.g. '+971 50 123 4567'.
// Leave a number empty ('') and that line is not shown.
// ---------------------------------------------------------
const CONTACT_EMAIL = 'info@easypicksolutions.com';

// Web3Forms public access key: demo requests are delivered to CONTACT_EMAIL.
const WEB3FORMS_KEY = 'f69635a8-66d5-4e28-9a36-52b3855804a5';
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

const CONTACTS = [
  { country: 'KSA',   phone: '', whatsapp: '' },
  { country: 'Qatar', phone: '', whatsapp: '' },
  { country: 'UAE',   phone: '', whatsapp: '' },
  { country: 'India', phone: '', whatsapp: '' },
];

// True when the visitor asked their device for less motion.
const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- 1. Header shadow on scroll ----------
function setupHeaderShadow() {
  const header = document.getElementById('site-header');
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ---------- 2. Phone menu (hamburger button) ----------
function setupPhoneMenu() {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the menu after a link is chosen
  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- 3. Fade-in on scroll ----------
// Calls onSeen(element) once, the first time each element scrolls into view.
function whenSeen(elements, onSeen) {
  if (!('IntersectionObserver' in window)) {
    elements.forEach(onSeen);
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        onSeen(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  elements.forEach((element) => observer.observe(element));
}

function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  // Cards in the same row appear one after another (small delay each)
  items.forEach((item) => {
    const siblings = Array.from(item.parentElement.children).filter((el) => el.classList.contains('reveal'));
    const position = siblings.indexOf(item);
    item.style.transitionDelay = Math.min(position, 5) * 80 + 'ms';
  });
  whenSeen(items, (item) => item.classList.add('is-visible'));
}

// ---------- 4. Counting numbers ----------
// Counts an element's number from 0 to data-count in about 1.2 seconds.
function countUp(element) {
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || '';
  if (REDUCE_MOTION) {
    element.textContent = target + suffix;
    return;
  }
  const durationMs = 1200;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / durationMs, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // fast start, slow end
    element.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function setupCounters() {
  whenSeen(document.querySelectorAll('[data-count]'), countUp);
}

// ---------- 5. Sales flow: steps light up one by one ----------
function setupSalesFlow() {
  const flow = document.getElementById('sales-flow');
  const steps = flow.querySelectorAll('.flow-step');

  whenSeen([flow], () => {
    steps.forEach((step, index) => {
      const delayMs = REDUCE_MOTION ? 0 : index * 350;
      setTimeout(() => step.classList.add('is-lit'), delayMs);
    });
  });
}

// ---------- 6. Screen tabs ----------
function showScreen(tab, tabs) {
  const image = document.getElementById('screen-image');
  const caption = document.getElementById('screen-caption');

  tabs.forEach((t) => {
    t.classList.toggle('is-active', t === tab);
    t.setAttribute('aria-selected', String(t === tab));
  });

  // Fade out, swap the picture, fade back in
  image.classList.add('is-changing');
  setTimeout(() => {
    image.src = tab.dataset.screen;
    image.alt = tab.textContent + ' screen';
    caption.textContent = tab.dataset.caption;
    image.classList.remove('is-changing');
  }, REDUCE_MOTION ? 0 : 200);
}

function setupScreenTabs() {
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach((tab) => tab.addEventListener('click', () => showScreen(tab, tabs)));
}

// ---------- 7. Demo request form ----------
// Checks the fields, then sends the request through Web3Forms.

// Returns the label text of every empty required field.
function findMissingFields(form) {
  const missing = [];
  form.querySelectorAll('input[required]').forEach((input) => {
    if (input.value.trim() === '') {
      missing.push(input.parentElement.firstChild.textContent.trim());
    }
  });
  return missing;
}

// A phone number needs at least 7 digits (spaces, + and - are allowed).
function isValidPhone(value) {
  return value.replace(/[^0-9]/g, '').length >= 7;
}

// E-mail is optional; when filled it must look like name@domain.com.
function isValidEmail(value) {
  return value === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showFormMessage(text, isError) {
  const message = document.getElementById('demo-form-message');
  message.textContent = text;
  message.style.color = isError ? '#B91C1C' : '#6D28D9';
}

// Collects the form values that go into the e-mail.
function readDemoFields(form) {
  const fields = form.elements;
  return {
    name: fields.name.value.trim(),
    company: fields.company.value.trim(),
    email: fields.email.value.trim(),
    phone: fields.phone.value.trim(),
    country: fields.country.value.trim(),
  };
}

// Backup: opens the visitor's e-mail app if the online send fails.
function openMailApp(details) {
  const body =
    'Name: ' + details.name + '\n' +
    'Company: ' + details.company + '\n' +
    'E-mail: ' + (details.email || '') + '\n' +
    'Phone / WhatsApp: ' + details.phone + '\n' +
    'Country: ' + details.country;
  window.location.href =
    'mailto:' + CONTACT_EMAIL +
    '?subject=' + encodeURIComponent('EasyPick demo request') +
    '&body=' + encodeURIComponent(body);
}

// Sends the request to Web3Forms, which e-mails it to CONTACT_EMAIL.
// When the visitor gives an e-mail, Web3Forms uses it as Reply-To,
// so pressing Reply in Zoho answers the visitor directly.
async function sendDemoRequest(form) {
  const details = readDemoFields(form);
  if (details.email === '') delete details.email;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  showFormMessage('Sending...', false);

  try {
    const response = await fetch(WEB3FORMS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: 'EasyPick demo request - ' + details.company,
        from_name: 'EasyPick website',
        ...details,
      }),
    });
    const result = await response.json();
    if (!result.success) throw new Error(result.message);

    form.reset();
    showFormMessage('Thank you! We will contact you soon.', false);
  } catch (error) {
    showFormMessage('Could not send online. Your e-mail app is opening instead.', true);
    openMailApp(details);
  } finally {
    button.disabled = false;
  }
}

// ---------- 8. Country contacts ----------
// Turns '+971 50 123 4567' into '971501234567' for WhatsApp links.
function digitsOnly(number) {
  return number.replace(/[^0-9]/g, '');
}

// Builds one line: "UAE  +971 ...  WhatsApp"
function buildContactLine(contact) {
  const item = document.createElement('li');

  const name = document.createElement('span');
  name.className = 'contact-country';
  name.textContent = contact.country;
  item.appendChild(name);

  if (contact.phone) {
    const call = document.createElement('a');
    call.href = 'tel:' + contact.phone.replace(/\s/g, '');
    call.textContent = contact.phone;
    item.appendChild(call);
  }

  if (contact.whatsapp) {
    const chat = document.createElement('a');
    chat.href = 'https://wa.me/' + digitsOnly(contact.whatsapp);
    chat.target = '_blank';
    chat.rel = 'noopener';
    chat.className = 'contact-wa';
    chat.textContent = 'WhatsApp';
    item.appendChild(chat);
  }
  return item;
}

// Only countries with a phone or WhatsApp number are shown.
function filledContacts() {
  return CONTACTS.filter((c) => c.phone || c.whatsapp);
}

function setupContacts() {
  const list = document.getElementById('contact-list');
  filledContacts().forEach((contact) => list.appendChild(buildContactLine(contact)));

  // Footer: one short line per country with a phone number
  const footer = document.getElementById('footer-contact');
  filledContacts().forEach((contact) => {
    const line = document.createElement('p');
    line.textContent = contact.country + ': ' + (contact.phone || contact.whatsapp);
    footer.appendChild(line);
  });

  // Hero button: opens WhatsApp when at least one number exists
  const firstChat = CONTACTS.find((c) => c.whatsapp);
  if (firstChat) {
    const button = document.getElementById('hero-whatsapp');
    button.href = 'https://wa.me/' + digitsOnly(firstChat.whatsapp);
    button.target = '_blank';
    button.rel = 'noopener';
    button.textContent = 'WhatsApp us';
  }
}

function handleDemoSubmit(event) {
  event.preventDefault();
  const form = event.target;

  const missing = findMissingFields(form);
  if (missing.length > 0) {
    showFormMessage('Please fill in: ' + missing.join(', '), true);
    return;
  }
  if (!isValidEmail(form.elements.email.value.trim())) {
    showFormMessage('Please enter a valid e-mail address.', true);
    return;
  }
  if (!isValidPhone(form.elements.phone.value)) {
    showFormMessage('Please enter a valid phone or WhatsApp number.', true);
    return;
  }
  sendDemoRequest(form);
}

function setupDemoForm() {
  document.getElementById('demo-form').addEventListener('submit', handleDemoSubmit);
}

// ---------- Start everything ----------
// Every page (home page and user manual)
setupHeaderShadow();
setupPhoneMenu();

// Home page only: skipped on pages without the demo form
if (document.getElementById('demo-form')) {
  setupReveal();
  setupCounters();
  setupSalesFlow();
  setupScreenTabs();
  setupDemoForm();
  setupContacts();
}
