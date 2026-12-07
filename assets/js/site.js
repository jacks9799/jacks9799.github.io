/* Minimal deferred vanilla JS (CSP-clean, zero inline scripts) */
(() => {
  'use strict';

  // 1. Mobile Navigation Drawer (click + Escape close + aria-expanded)
  const toggleBtn = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (toggleBtn && mobileNav) {
    const setOpen = (open) => {
      mobileNav.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.textContent = open ? 'Close' : 'Menu';
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('is-open');
      setOpen(!isOpen);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        setOpen(false);
        toggleBtn.focus();
      }
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
  }

  // 2. Print ATS Resume Button
  document.querySelectorAll('[data-print-resume]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });

  // 3. Copy Email Button with accessible status live region
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email') || '';
      const statusEl = document.getElementById('copy-status');
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        if (statusEl) statusEl.textContent = `Copied ${email} to clipboard.`;
      } catch {
        if (statusEl) statusEl.textContent = `Email: ${email}`;
      }
    });
  });

  // 4. Hide Mobile Bottom Dock when Footer is visible (keeps focus/links clear)
  const dock = document.getElementById('mobile-dock');
  const footer = document.querySelector('.site-footer');
  if (dock && footer && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const footerVisible = entries.some((entry) => entry.isIntersecting);
        dock.classList.toggle('is-hidden', footerVisible);
      },
      { threshold: 0.08 }
    );
    observer.observe(footer);
  }
})();
