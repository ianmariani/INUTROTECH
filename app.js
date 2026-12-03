/* Inutrotech: optional, dependency-free interaction enhancements.
 * Load this file through your hosting platform's JavaScript asset pipeline.
 * The HTML/CSS site also works without JavaScript.
 */
(() => {
  'use strict';
  function initInutrotech() {
    const hero = document.querySelector('.hero');
    const slides = Array.from(document.querySelectorAll('.slide-input'));
    const menus = Array.from(document.querySelectorAll('.mega-menu, .mobile-menu'));

    function selectSlide(index) {
      if (!slides.length) return;
      const next = slides[(index + slides.length) % slides.length];
      next.checked = true;
      next.dispatchEvent(new Event('change', { bubbles: true }));
    }

    // Make the visible pagination and previous/next controls keyboard accessible.
    document.querySelectorAll('.hero label[for]').forEach(label => {
      label.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          const control = document.getElementById(label.htmlFor);
          if (control) {
            control.checked = true;
            control.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }
      });
    });
    if (hero) {
      hero.addEventListener('keydown', event => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const index = slides.findIndex(slide => slide.checked);
        selectSlide(index + (event.key === 'ArrowRight' ? 1 : -1));
      });
    }

    // Only one navigation panel stays open at a time.
    menus.forEach(menu => {
      menu.addEventListener('toggle', () => {
        if (menu.open) menus.forEach(other => { if (other !== menu) other.open = false; });
      });
      menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => { menu.open = false; });
      });
    });
    document.addEventListener('click', event => {
      menus.forEach(menu => { if (!menu.contains(event.target)) menu.open = false; });
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        menus.forEach(menu => {
          if (menu.open) {
            menu.open = false;
            menu.querySelector('summary')?.focus();
          }
        });
      }
    });

    // Open the matching product description when following a service link.
    function openLinkedService() {
      const id = window.location.hash.slice(1);
      if (!id.startsWith('service-')) return;
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) target.open = true;
    }
    document.querySelectorAll('a[href^="#service-"]').forEach(link => {
      link.addEventListener('click', () => {
        const target = document.getElementById(link.getAttribute('href').slice(1));
        if (target instanceof HTMLDetailsElement) target.open = true;
      });
    });
    window.addEventListener('hashchange', openLinkedService);
    openLinkedService();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInutrotech, { once: true });
  } else {
    initInutrotech();
  }
})();
