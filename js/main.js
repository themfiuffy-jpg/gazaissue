// No Safe Place — shared site behaviour

// >>> Change this to your name: it fills in every page automatically. <<<
const AUTHOR = 'Ehan Usman';

document.documentElement.classList.remove('no-js');
document.querySelectorAll('.author').forEach((el) => { el.textContent = AUTHOR; });

// Mobile navigation toggle
(function () {
  const btn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });
})();

// Reveal sections as they scroll into view
(function () {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
})();

// Letter builder (Take Action page)
(function () {
  const form = document.getElementById('letter-form');
  if (!form) return;
  const out = document.getElementById('letter-out');
  const copyBtn = document.getElementById('copy-letter');
  const status = document.getElementById('copy-status');

  const concerns = {
    famine: 'the famine in Gaza and the blocking of humanitarian aid, including the 78-day total blockade in 2025',
    civilians: 'the killing of tens of thousands of civilians in Gaza, including thousands of children',
    aidworkers: 'the killing of more than 600 aid workers and about 200 journalists in Gaza',
    ceasefire: 'the more than 1,700 Palestinians killed in Gaza since the October 2025 ceasefire'
  };

  function build() {
    const name = form.elements.name.value.trim() || '[Your name]';
    const city = form.elements.city.value.trim() || '[Your city]';
    const mp = form.elements.mp.value.trim() || '[MP name]';
    const concern = concerns[form.elements.concern.value];
    const ask = form.elements.ask.value;

    out.textContent =
`Dear ${mp},

My name is ${name}, and I am a high school student in ${city}. In my Canadian and International Law course I have been researching human rights in Gaza.

I am especially concerned about ${concern}. These actions conflict with Articles 3, 13 and 25 of the Universal Declaration of Human Rights, the Fourth Geneva Convention, and the binding orders of the International Court of Justice. If they happened in Canada, they would violate section 7 of our Charter of Rights and Freedoms and Canada's Crimes Against Humanity and War Crimes Act.

As a member of the International Criminal Court and a party to the Genocide Convention, Canada has a legal duty to act. I am asking you to ${ask}

Thank you for your time and for standing up for human rights and the protection of all civilians.

Sincerely,
${name}
${city}`;
  }

  form.addEventListener('input', build);
  form.addEventListener('change', build);
  build();

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(out.textContent);
      status.textContent = 'Copied!';
    } catch (e) {
      const range = document.createRange();
      range.selectNodeContents(out);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      status.textContent = 'Selected — press Ctrl+C to copy';
    }
    setTimeout(() => { status.textContent = ''; }, 3000);
  });
})();

// Contact form (static site: opens the visitor's email app)
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const to = form.dataset.to;
    const subject = encodeURIComponent('No Safe Place website: ' + (form.elements.topic.value || 'Question'));
    const body = encodeURIComponent(
      form.elements.message.value + '\n\n— ' + (form.elements.fname.value || 'A visitor')
    );
    const note = document.getElementById('contact-status');
    if (!to) {
      note.textContent = 'Thanks! This is a class project, so messages are collected in person. Please speak to the author directly.';
      return;
    }
    window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;
  });
})();
