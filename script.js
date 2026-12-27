/* Touch navigation works on the homepage and every shared navbar. */
(() => {
  const touchMenu = window.matchMedia('(max-width: 992px), (pointer: coarse)');
  const triggers = '.navbar .dropdown > .dropbtn';
  function closeMenus(except) {
    document.querySelectorAll('.navbar .dropdown.mobile-open').forEach(drop => {
      if (drop !== except) {
        drop.classList.remove('mobile-open');
        drop.querySelector('.dropbtn')?.setAttribute('aria-expanded', 'false');
      }
    });
  }
  function configure() {
    document.querySelectorAll(triggers).forEach(trigger => {
      if (touchMenu.matches) {
        trigger.setAttribute('aria-haspopup', 'true');
        trigger.setAttribute('aria-expanded', String(trigger.parentElement.classList.contains('mobile-open')));
      } else {
        trigger.removeAttribute('aria-expanded');
        trigger.removeAttribute('aria-haspopup');
      }
    });
  }
  document.addEventListener('click', event => {
    if (!touchMenu.matches || !(event.target instanceof Element)) return;
    const trigger = event.target.closest(triggers);
    if (trigger) {
      event.preventDefault();
      const drop = trigger.parentElement;
      const open = !drop.classList.contains('mobile-open');
      closeMenus(drop);
      drop.classList.toggle('mobile-open', open);
      trigger.setAttribute('aria-expanded', String(open));
      return;
    }
    if (!event.target.closest('.navbar .dropdown-content') || event.target.closest('.dropdown-content a')) closeMenus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const trigger = document.querySelector('.navbar .mobile-open > .dropbtn');
      closeMenus();
      trigger?.focus();
    }
  });
  if (touchMenu.addEventListener) touchMenu.addEventListener('change', () => { closeMenus(); configure(); });
  configure();
  const placeholder = document.getElementById('navbar');
  if (placeholder && !placeholder.querySelector('.navbar') && 'MutationObserver' in window) {
    const observer = new MutationObserver(() => {
      if (placeholder.querySelector('.navbar')) { configure(); observer.disconnect(); }
    });
    observer.observe(placeholder, {childList:true});
  }
})();
