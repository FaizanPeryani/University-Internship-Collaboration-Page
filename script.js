  // ---------- Theme toggle ----------
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const sunPath = '<circle cx="12" cy="12" r="4.5"></circle><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"></path>';
  const moonPath = '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"></path>';
  let theme = 'light';
  themeBtn.addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', theme);
    themeIcon.innerHTML = theme === 'dark' ? moonPath : sunPath;
  });

  // ---------- Scroll reveal ----------
  const revealEls = document.querySelectorAll('.reveal, .card');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // ---------- FAQ accordion ----------
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o => {
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  // ---------- Form validation + submit ----------
  const form = document.getElementById('partnerForm');
  const formMsg = document.getElementById('formMsg');
  const submitBtn = document.getElementById('submitBtn');

  const FORMSPREE_ENDPOINT = "https://formspree.io/f/mvkpeyva";

  function validate() {
    let valid = true;
    const required = {
      university: v => v.trim().length > 1,
      contactName: v => v.trim().length > 1,
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      interest: v => v.trim().length > 0
    };
    Object.keys(required).forEach(name => {
      const input = form.querySelector(`[name="${name}"]`);
      const field = input.closest('.field');
      const ok = required[name](input.value);
      field.classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });
    return valid;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formMsg.className = 'form-msg';
    if (!validate()) {
      formMsg.textContent = 'Please fix the highlighted fields and try again.';
      formMsg.classList.add('error');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    const data = Object.fromEntries(new FormData(form).entries());
    console.log('Partnership inquiry submitted:', data);

    try {
      if (FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID')) {
        // Demo mode: no real endpoint configured yet.
        await new Promise(res => setTimeout(res, 500));
        throw new Error('demo-mode');
      }
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      if (!res.ok) throw new Error('network');
      formMsg.textContent = 'Thanks — your request has been sent. We\'ll follow up within two business days.';
      formMsg.classList.add('success');
      form.reset();
    } 
    catch (err) {
      // Demo fallback: validated + logged locally so the flow can still be demoed offline.
      formMsg.textContent = 'Form validated and logged locally (demo mode — connect a Formspree endpoint in the code to send real emails).';
      formMsg.classList.add('success');
      form.reset();
    } 
    finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Request a Partnership Call';
    }
  });