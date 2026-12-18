// Shared site interactions
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');

  // Keep the navigation readable after the visitor scrolls beyond the hero.
  const updateHeader = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 35);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile navigation.
  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });

    navigation.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navigation.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
      });
    });
  }

  // Tap-to-reveal cards for touch screens. Desktop hover remains CSS-driven.
  const cards = document.querySelectorAll('.reveal-card');
  cards.forEach(card => {
    card.addEventListener('click', event => {
      // Let links inside an opened card navigate normally.
      if (event.target.closest('a')) return;

      const wasOpen = card.classList.contains('is-open');
      const group = card.parentElement;
      group.querySelectorAll('.reveal-card.is-open').forEach(openCard => {
        openCard.classList.remove('is-open');
        openCard.setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen) {
        card.classList.add('is-open');
        card.setAttribute('aria-expanded', 'true');
      }
    });

    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        card.click();
      }
      if (event.key === 'Escape') {
        card.classList.remove('is-open');
        card.setAttribute('aria-expanded', 'false');
      }
    });
  });


  // If a supplied artwork file has not been copied into its documented folder yet,
  // show a labelled placeholder rather than a broken-image icon.
  document.querySelectorAll('img[src^="sec/images/"]').forEach(image => {
    const showPlaceholder = () => {
      if (image.dataset.placeholderShown) return;
      image.dataset.placeholderShown = 'true';
      const placeholder = document.createElement('div');
      placeholder.className = 'asset-placeholder';
      placeholder.setAttribute('role', 'img');
      placeholder.setAttribute('aria-label', `Image placeholder: ${image.getAttribute('src')}`);
      placeholder.innerHTML = `<span>IMAGE NOT FOUND</span><code>${image.getAttribute('src')}</code>`;
      image.replaceWith(placeholder);
    };
    image.addEventListener('error', showPlaceholder, { once: true });
    if (image.complete && image.naturalWidth === 0) showPlaceholder();
  });

  const year = document.getElementById('copyright-year');
  if (year) year.textContent = new Date().getFullYear();
});
