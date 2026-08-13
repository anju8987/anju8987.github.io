(function () {
  const config = window.SITE_CONFIG || {};
  document.querySelectorAll('[data-site-name]').forEach(el => el.textContent = config.name || '안주연 원장의 보육노트');
  document.title = document.title.replace('48개월 보육노트', config.name || '안주연 원장의 보육노트');
  document.querySelectorAll('[data-site-description]').forEach(el => el.textContent = config.description || '');
  document.querySelectorAll('[data-site-english]').forEach(el => el.textContent = config.englishName || '');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open');
    }));
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
