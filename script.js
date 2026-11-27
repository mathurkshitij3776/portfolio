// ---------- Theme toggle ----------
const root = document.documentElement;
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
document.getElementById('themeToggle').addEventListener('click', () => {
  const current = root.dataset.theme || (prefersDark.matches ? 'dark' : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// ---------- Mobile menu ----------
const navPill = document.getElementById('navPill');
document.getElementById('menuBtn').addEventListener('click', () => navPill.classList.toggle('open'));
navPill.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navPill.classList.remove('open')));

// ---------- Typewriter roles ----------
const roles = ['AI Engineer', 'Agentic AI Builder', 'Business Analyst', 'Data Analytics', 'Product & Strategy', 'Workflow Automation'];
const roleEl = document.getElementById('roleText');
let r = 0, c = roles[0].length, deleting = true;
function typeLoop() {
  const word = roles[r];
  roleEl.textContent = word.slice(0, c);
  let delay = deleting ? 45 : 85;
  if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
  else if (!deleting && c === roles[r].length) { deleting = true; delay = 1800; }
  c += deleting ? -1 : 1;
  setTimeout(typeLoop, delay);
}
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(typeLoop, 1800);

// ---------- Experience filter ----------
const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.exp');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  const f = tab.dataset.filter;
  cards.forEach(card => {
    const show = f === 'all' || card.dataset.tags.split(' ').includes(f);
    card.classList.toggle('hide', !show);
  });
}));

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${Math.min((i % 4) * 70, 210)}ms`;
  io.observe(el);
});

// ---------- Count-up stats ----------
const countIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count;
    const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    const start = performance.now(), dur = 1200;
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countIO.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => countIO.observe(el));

// ---------- Active nav link ----------
const links = document.querySelectorAll('.nav-link');
const sectionIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['home', 'experience', 'projects', 'toolkit', 'process', 'education', 'hire', 'contact'].forEach(id => {
  const s = document.getElementById(id); if (s) sectionIO.observe(s);
});

// ---------- Copy email ----------
const toast = document.getElementById('toast');
document.getElementById('copyEmail').addEventListener('click', async e => {
  const email = e.currentTarget.dataset.email;
  try { await navigator.clipboard.writeText(email); toast.textContent = 'Email copied ✓'; }
  catch { toast.textContent = email; }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
});

document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Resume picker ----------
const resumeDialog = document.getElementById('resumeDialog');
document.querySelectorAll('[data-open-resume]').forEach(b => b.addEventListener('click', () => {
  navPill.classList.remove('open');
  if (typeof resumeDialog.showModal === 'function') {
    resumeDialog.showModal();
    document.body.style.overflow = 'hidden';   // stop the page scrolling behind the pop-up
  }
  else window.open('resumes/kshitij-mathur-ai-engineer.pdf', '_blank');
}));
resumeDialog.querySelector('[data-close]').addEventListener('click', () => resumeDialog.close());
resumeDialog.addEventListener('click', e => {
  // close when clicking the dimmed area outside the box
  const r = resumeDialog.getBoundingClientRect();
  const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  if (e.target === resumeDialog && outside) resumeDialog.close();
});
resumeDialog.addEventListener('close', () => { document.body.style.overflow = ''; });

// ---------- Contact form ----------
// Paste your Web3Forms access key below (from https://web3forms.com).
// While it still says PASTE_..., the form falls back to opening the visitor's email app.
const WEB3FORMS_KEY = '67b13f2e-8be2-4ad4-a337-463610025fc9';
const EMAIL = 'mathurkshitij3776@gmail.com';
const WA_NUMBER = '918209779608';
const form = document.getElementById('contactForm');
const msgField = document.getElementById('msgField');
const formError = document.getElementById('formError');

const TYPE_INFO = {
  job:       { label: 'Job Opportunity',     ph: 'Role, team and location. Or the job description link.' },
  freelance: { label: 'Freelance Project',   ph: 'What you want built, rough timeline and budget range.' },
  business:  { label: 'Business Automation', ph: 'Your business, and which manual task you want automated.' },
  other:     { label: 'Hello',               ph: 'What would you like to talk about?' }
};

function currentType() { return form.querySelector('input[name="type"]:checked').value; }
function setType(type) {
  const input = form.querySelector(`input[name="type"][value="${type}"]`);
  if (input) input.checked = true;
  msgField.placeholder = TYPE_INFO[type].ph;
}
form.querySelectorAll('input[name="type"]').forEach(r => r.addEventListener('change', () => setType(r.value)));

// "Discuss a role" / "Start a project" / "Discuss my business" buttons
document.querySelectorAll('[data-enquiry]').forEach(btn => btn.addEventListener('click', () => {
  setType(btn.dataset.enquiry);
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => form.querySelector('input[name="name"]').focus({ preventScroll: true }), 600);
}));

function collect() {
  const data = Object.fromEntries(new FormData(form));
  let ok = true;
  ['name', 'reply', 'message'].forEach(k => {
    const el = form.elements[k];
    const bad = !String(data[k] || '').trim();
    el.classList.toggle('invalid', bad);
    if (bad) ok = false;
  });
  formError.textContent = ok ? '' : 'Please fill in your name, how to reach you, and a short message.';
  if (!ok) return null;
  const info = TYPE_INFO[data.type];
  const subject = `${info.label}: ${data.name}${data.company ? ' (' + data.company + ')' : ''}`;
  const body =
`Hi Kshitij,

${data.message.trim()}

Name: ${data.name}
${data.company ? 'Company: ' + data.company + '\n' : ''}Reach me at: ${data.reply}
Type: ${info.label}

(Sent from your portfolio)`;
  return { subject, body, data, info };
}

const submitBtn = form.querySelector('button[type="submit"]');
const formStatus = document.getElementById('formStatus');
const hasKey = WEB3FORMS_KEY && !WEB3FORMS_KEY.startsWith('PASTE_');

function openMailto(m) {
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const m = collect(); if (!m) return;
  if (form.elements.botcheck.checked) return;          // spam bot filled the hidden box
  if (!hasKey) { openMailto(m); return; }

  const reply = m.data.reply.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reply);
  const payload = {
    access_key: WEB3FORMS_KEY,
    subject: `[Portfolio] ${m.subject}`,
    from_name: `${m.data.name} via Portfolio`,
    name: m.data.name,
    company: m.data.company || '-',
    enquiry_type: m.info.label,
    contact: reply,
    message: m.data.message.trim()
  };
  if (isEmail) payload.email = reply;                   // lets you hit "Reply" in Gmail

  submitBtn.disabled = true;
  const original = submitBtn.textContent;
  submitBtn.textContent = 'Sending…';
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    const out = await res.json();
    if (!res.ok || !out.success) throw new Error(out.message || 'Send failed');
    form.reset();
    setType('job');
    formStatus.textContent = `✓ Thanks ${m.data.name.split(' ')[0]}! Your message reached my inbox. I'll get back to you soon.`;
    formStatus.classList.add('ok');
  } catch (err) {
    formStatus.innerHTML = `Couldn't send right now. Please email <a href="mailto:${EMAIL}">${EMAIL}</a> or use WhatsApp.`;
    formStatus.classList.add('bad');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = original;
  }
});
document.getElementById('sendWa').addEventListener('click', () => {
  const m = collect(); if (!m) return;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('*' + m.subject + '*\n\n' + m.body)}`, '_blank', 'noopener');
});
form.querySelectorAll('input, textarea').forEach(el => el.addEventListener('input', () => el.classList.remove('invalid')));

// ---------- Hide mobile bar while the contact section is on screen ----------
const mobileBar = document.getElementById('mobileBar');
new IntersectionObserver(([e]) => mobileBar.classList.toggle('hidden', e.isIntersecting), { threshold: 0.15 })
  .observe(document.getElementById('contact'));
