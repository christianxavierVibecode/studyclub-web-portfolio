'use strict';

document.documentElement.classList.add('js');

/* ---------------------------------------------------------------
   Header, mobile menu, active navigation
   --------------------------------------------------------------- */

const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
const sections = ['home', 'about', 'skills', 'projects', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function syncHeader() {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 24);
}

function closeMenu(returnFocus) {
  if (!menuToggle || !mobileMenu) return;
  mobileMenu.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
  if (returnFocus) menuToggle.focus();
}

function openMenu() {
  if (!menuToggle || !mobileMenu) return;
  mobileMenu.hidden = false;
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', 'Tutup menu navigasi');
  const firstLink = mobileMenu.querySelector('a');
  if (firstLink) firstLink.focus();
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    if (mobileMenu.hidden) {
      openMenu();
    } else {
      closeMenu(true);
    }
  });

  mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileMenu.hidden) closeMenu(true);
  });

  document.addEventListener('click', (event) => {
    if (mobileMenu.hidden) return;
    if (mobileMenu.contains(event.target) || menuToggle.contains(event.target)) return;
    closeMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) closeMenu(false);
  });
}

function setActiveNav(id) {
  navLinks.forEach((link) => {
    const isActive = link.dataset.nav === id;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

if ('IntersectionObserver' in window && sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
    },
    { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
  );

  sections.forEach((section) => navObserver.observe(section));
}

syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

/* ---------------------------------------------------------------
   Scroll reveal
   --------------------------------------------------------------- */

const revealItems = Array.from(document.querySelectorAll('.reveal'));
let revealObserver = null;

function revealPassedItems() {
  const limit = window.innerHeight * 0.96;

  revealItems.forEach((item) => {
    if (item.classList.contains('is-visible')) return;
    if (item.getBoundingClientRect().top < limit) {
      item.classList.add('is-visible');
      if (revealObserver) revealObserver.unobserve(item);
    }
  });
}

if (!prefersReducedMotion.matches && 'IntersectionObserver' in window) {
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  let revealTick = false;
  window.addEventListener(
    'scroll',
    () => {
      if (revealTick) return;
      revealTick = true;
      window.requestAnimationFrame(() => {
        revealPassedItems();
        revealTick = false;
      });
    },
    { passive: true }
  );

  window.requestAnimationFrame(revealPassedItems);
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

/* ---------------------------------------------------------------
   Skill bars
   --------------------------------------------------------------- */

const skillsSection = document.getElementById('skills');
let skillsObserver = null;

function revealSkillsIfPassed() {
  if (!skillsSection || skillsSection.classList.contains('is-inview')) return;
  if (skillsSection.getBoundingClientRect().top < window.innerHeight * 0.9) {
    skillsSection.classList.add('is-inview');
    if (skillsObserver) skillsObserver.unobserve(skillsSection);
  }
}

if (skillsSection) {
  if ('IntersectionObserver' in window) {
    skillsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            skillsSection.classList.add('is-inview');
            skillsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    skillsObserver.observe(skillsSection);
    window.addEventListener('scroll', revealSkillsIfPassed, { passive: true });
    window.requestAnimationFrame(revealSkillsIfPassed);
  } else {
    skillsSection.classList.add('is-inview');
  }
}

/* ---------------------------------------------------------------
   Typing headline
   --------------------------------------------------------------- */

const typedRole = document.getElementById('typed-role');

if (typedRole) {
  const fullText = typedRole.textContent.trim();

  if (prefersReducedMotion.matches === false) {
    typedRole.textContent = '';
    let index = 0;

    const typeNext = () => {
      if (index >= fullText.length) return;
      typedRole.textContent += fullText.charAt(index);
      index += 1;
      window.setTimeout(typeNext, 42);
    };

    window.setTimeout(typeNext, 450);
  }
}

/* ---------------------------------------------------------------
   Project filter
   --------------------------------------------------------------- */

const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const projectCards = Array.from(document.querySelectorAll('.project-card'));
const projectsGrid = document.getElementById('projects-grid');
const projectEmpty = document.getElementById('project-empty');
const projectCount = document.getElementById('project-count');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });

    if (projectsGrid) projectsGrid.classList.toggle('is-filtered', filter !== 'all');

    let visible = 0;

    projectCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.hidden = !matches;
      if (matches) visible += 1;
    });

    if (projectEmpty) projectEmpty.hidden = visible !== 0;
    if (projectCount) {
      projectCount.textContent = visible === 0
        ? 'Tidak ada proyek pada kategori ini.'
        : `Menampilkan ${visible} proyek.`;
    }
  });
});

/* ---------------------------------------------------------------
   Contact form
   --------------------------------------------------------------- */

const form = document.getElementById('contact-form');

if (form) {
  const fields = {
    name: {
      element: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate(value) {
        if (value.length < 2) return 'Nama minimal 2 karakter.';
        return '';
      }
    },
    project: {
      element: document.getElementById('project'),
      error: document.getElementById('project-error'),
      validate(value) {
        if (value.length < 2) return 'Nama project minimal 2 karakter.';
        return '';
      }
    },
    message: {
      element: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate(value) {
        if (value.length < 10) return 'Pesan minimal 10 karakter.';
        return '';
      }
    }
  };

  const status = document.getElementById('form-status');
  const entries = Object.values(fields).filter((field) => field.element && field.error);

  function setFieldError(field, message) {
    field.error.textContent = message;
    field.element.classList.toggle('is-invalid', Boolean(message));
    field.element.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function validateField(field) {
    const message = field.validate(field.element.value.trim());
    setFieldError(field, message);
    return message === '';
  }

  entries.forEach((field) => {
    field.element.addEventListener('input', () => {
      if (field.element.getAttribute('aria-invalid') === 'true') {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalid = null;

    entries.forEach((field) => {
      const valid = validateField(field);
      if (!valid && !firstInvalid) firstInvalid = field.element;
    });

    if (firstInvalid) {
      status.textContent = 'Periksa kembali isian yang ditandai.';
      firstInvalid.focus();
      return;
    }

    const name = fields.name.element.value.trim();
    const project = fields.project.element.value.trim();
    const message = fields.message.element.value.trim();
    const subject = `Project: ${project} - ${name}`;
    const body = [
      `Nama: ${name}`,
      `Project: ${project}`,
      '',
      message
    ].join('\n');

    status.textContent = 'Menyiapkan pesan di aplikasi email Anda.';
    window.location.href = `mailto:christianxavier030@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.setTimeout(() => {
      status.textContent = 'Aplikasi email dibuka. Tekan kirim di sana untuk mengirim pesan.';
    }, 1200);
  });
}

/* ---------------------------------------------------------------
   Welcome popup, shown on first visit
   --------------------------------------------------------------- */

const welcomePopup = document.getElementById('welcome-popup');
const welcomeKey = 'xavier-welcome-seen';

function welcomeWasSeen() {
  try {
    return window.localStorage.getItem(welcomeKey) === '1';
  } catch (error) {
    return false;
  }
}

function rememberWelcome() {
  try {
    window.localStorage.setItem(welcomeKey, '1');
  } catch (error) {
    /* Storage can be blocked. The popup still closes for this visit. */
  }
}

if (welcomePopup && typeof welcomePopup.showModal === 'function' && !welcomeWasSeen()) {
  const welcomeClose = document.getElementById('welcome-close');
  const welcomeStart = document.getElementById('welcome-start');

  const closeWelcome = () => {
    if (welcomePopup.open) welcomePopup.close();
  };

  welcomePopup.addEventListener('close', () => {
    document.body.classList.remove('popup-open');
    rememberWelcome();
  });

  if (welcomeClose) welcomeClose.addEventListener('click', closeWelcome);
  if (welcomeStart) welcomeStart.addEventListener('click', closeWelcome);

  welcomePopup.addEventListener('click', (event) => {
    if (event.target === welcomePopup) closeWelcome();
  });

  window.setTimeout(() => {
    document.body.classList.add('popup-open');
    welcomePopup.showModal();
  }, 400);
}
