/* ===== Iron & Oak — interactions ===== */

/* --- apply config.js content to every tagged element (rebrand in one place) --- */
const CFG = window.SITE_CONFIG || {};

function getPath(obj, path) {
  return path.split('.').reduce((v, k) => (v == null ? v : v[k]), obj);
}

function applyConfig() {
  document.querySelectorAll('[data-cfg]').forEach((el) => {
    const val = getPath(CFG, el.dataset.cfg);
    if (val != null) el.textContent = val;
  });
  document.querySelectorAll('[data-cfg-attr]').forEach((el) => {
    // format: "attr:path" or "attr:prefix:path" (prefix e.g. "tel:", "mailto:")
    const parts = el.dataset.cfgAttr.split(':');
    const attr = parts[0];
    const prefix = parts.length > 2 ? parts[1] + ':' : '';
    const path = parts[parts.length - 1];
    const val = getPath(CFG, path);
    if (val) el.setAttribute(attr, prefix + val);
  });

  // Keep the LocalBusiness JSON-LD in sync with the same config, so there's
  // only ever one place to edit business info for a new client.
  const schemaEl = document.getElementById('localBusinessSchema');
  if (schemaEl && CFG.business) {
    try {
      const schema = JSON.parse(schemaEl.textContent);
      schema.name = CFG.business.fullName || schema.name;
      schema.telephone = CFG.business.phoneHref ? '+' + CFG.business.phoneHref.replace(/[^\d]/g, '') : schema.telephone;
      schema.email = CFG.business.email || schema.email;
      schema.address.streetAddress = CFG.business.address || schema.address.streetAddress;
      if (CFG.business.lat != null) schema.geo.latitude = CFG.business.lat;
      if (CFG.business.lng != null) schema.geo.longitude = CFG.business.lng;
      schemaEl.textContent = JSON.stringify(schema);
    } catch (e) { /* schema block missing or malformed — skip silently */ }
  }

  if (CFG.business && CFG.business.fullName) {
    document.title = document.title.replace('Iron & Oak Fitness', CFG.business.fullName);
  }
}
applyConfig();

/* --- sticky nav + mobile menu --- */
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

const onScroll = () => nav.classList.toggle('solid', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});
navLinks.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

/* --- scroll reveal --- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en, i) => {
    if (en.isIntersecting) {
      en.target.style.transitionDelay = `${Math.min(i * 80, 240)}ms`;
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

/* --- class schedule data (edit freely) --- */
const SCHEDULE = {
  Mon: [
    { t: '06:00', n: 'Sunrise HIIT', d: '45 min', i: 'Dan Whitfield', l: 'Intermediate' },
    { t: '09:30', n: 'Functional Strength', d: '60 min', i: 'Maya Reyes', l: 'All levels' },
    { t: '18:00', n: 'Barbell Club', d: '75 min', i: 'Maya Reyes', l: 'Advanced' },
    { t: '19:30', n: 'Mobility & Recovery', d: '45 min', i: 'Elise Moreau', l: 'Beginner' },
  ],
  Tue: [
    { t: '06:30', n: 'Metcon Express', d: '30 min', i: 'Dan Whitfield', l: 'All levels' },
    { t: '12:00', n: 'Lunch Burn', d: '45 min', i: 'Elise Moreau', l: 'Beginner' },
    { t: '18:30', n: 'Kettlebell Conditioning', d: '60 min', i: 'Dan Whitfield', l: 'Intermediate' },
  ],
  Wed: [
    { t: '06:00', n: 'Sunrise HIIT', d: '45 min', i: 'Dan Whitfield', l: 'Intermediate' },
    { t: '10:00', n: 'Strong Foundations', d: '60 min', i: 'Maya Reyes', l: 'Beginner' },
    { t: '19:00', n: 'Power Hour', d: '60 min', i: 'Maya Reyes', l: 'Advanced' },
  ],
  Thu: [
    { t: '07:00', n: 'Core & Cardio', d: '45 min', i: 'Elise Moreau', l: 'All levels' },
    { t: '17:30', n: 'Functional Strength', d: '60 min', i: 'Maya Reyes', l: 'Intermediate' },
    { t: '19:00', n: 'Yoga Flow', d: '60 min', i: 'Elise Moreau', l: 'Beginner' },
  ],
  Fri: [
    { t: '06:00', n: 'Friday Grind', d: '50 min', i: 'Dan Whitfield', l: 'Intermediate' },
    { t: '12:00', n: 'Open Gym Coaching', d: '90 min', i: 'Floor Coach', l: 'All levels' },
    { t: '18:00', n: 'Team Circuit', d: '45 min', i: 'Dan Whitfield', l: 'All levels' },
  ],
  Sat: [
    { t: '08:00', n: 'Weekend Warrior', d: '60 min', i: 'Maya Reyes', l: 'All levels' },
    { t: '09:30', n: 'Partner Workout', d: '60 min', i: 'Dan Whitfield', l: 'Beginner' },
    { t: '11:00', n: 'Deep Stretch', d: '45 min', i: 'Elise Moreau', l: 'Beginner' },
  ],
  Sun: [
    { t: '09:00', n: 'Recovery Mobility', d: '45 min', i: 'Elise Moreau', l: 'Beginner' },
    { t: '10:30', n: 'Community Conditioning', d: '60 min', i: 'Dan Whitfield', l: 'All levels' },
  ],
};

const tabsEl = document.getElementById('dayTabs');
const listEl = document.getElementById('scheduleList');
const days = Object.keys(SCHEDULE);
const today = days[(new Date().getDay() + 6) % 7];

function renderDay(day) {
  listEl.innerHTML = SCHEDULE[day]
    .map(
      (s, idx) => `
    <div class="slot" style="animation-delay:${idx * 60}ms">
      <div class="time">${s.t}</div>
      <div>
        <div class="name">${s.n}<span class="lvl">${s.l}</span></div>
        <div class="meta">${s.d} · with ${s.i}</div>
      </div>
      <a class="btn btn-outline btn-sm" href="#contact">Reserve Spot</a>
    </div>`
    )
    .join('');
}

tabsEl.innerHTML = days
  .map((d) => `<button class="tab${d === today ? ' active' : ''}" data-day="${d}" role="tab">${d}</button>`)
  .join('');
tabsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab');
  if (!btn) return;
  tabsEl.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
  btn.classList.add('active');
  renderDay(btn.dataset.day);
});
renderDay(today);

/* --- gallery lightbox --- */
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
document.getElementById('gallery-grid').addEventListener('click', (e) => {
  const fig = e.target.closest('figure');
  if (!fig) return;
  lbImg.src = fig.dataset.src;
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
});
const closeLb = () => {
  lb.hidden = true;
  document.body.style.overflow = '';
};
lb.addEventListener('click', closeLb);
document.addEventListener('keydown', (e) => e.key === 'Escape' && closeLb());

/* --- lead form: actually sends the lead somewhere --- */
const form = document.getElementById('leadForm');
const note = document.getElementById('formNote');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  // Honeypot: real visitors never fill this hidden field. If it's filled,
  // silently pretend success so bots don't learn to avoid it.
  if (data.company) {
    note.textContent = `Thanks! We'll be in touch shortly.`;
    form.reset();
    return;
  }

  if (!data.name || !data.phone || !/^\S+@\S+\.\S+$/.test(data.email)) {
    note.textContent = 'Please fill in your name, phone and a valid email.';
    return;
  }

  const endpoint = (window.SITE_CONFIG && window.SITE_CONFIG.formEndpoint) || '';
  submitBtn.disabled = true;
  const originalLabel = submitBtn.textContent;
  submitBtn.textContent = 'Sending…';

  try {
    if (endpoint) {
      // Wire this to Formspree, Getform, or an n8n webhook — set
      // formEndpoint in config.js. It should accept a JSON POST.
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: data.name, phone: data.phone, email: data.email, intent: data.intent }),
      });
      if (!res.ok) throw new Error('Submission failed');
    } else {
      // No endpoint configured yet — fall back to opening the visitor's
      // email client so the lead still reaches someone.
      const subject = encodeURIComponent(`New lead: ${data.intent}`);
      const body = encodeURIComponent(`Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nIntent: ${data.intent}`);
      const to = (window.SITE_CONFIG && window.SITE_CONFIG.business && window.SITE_CONFIG.business.email) || '';
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    }
    // Keep a local backup of recent leads so nothing is lost if the
    // endpoint is misconfigured — visible via localStorage for now.
    const leads = JSON.parse(localStorage.getItem('leads') || '[]');
    leads.push({ ...data, ts: new Date().toISOString() });
    localStorage.setItem('leads', JSON.stringify(leads.slice(-50)));

    note.textContent = `Thanks ${data.name.split(' ')[0]}! We'll call you within 24 hours about your ${data.intent.toLowerCase()}.`;
    form.reset();
  } catch (err) {
    note.textContent = `Something went wrong sending that — please call or WhatsApp us instead.`;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;
  }
});
