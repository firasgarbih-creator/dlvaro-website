(() => {
  'use strict';
  const page = document.querySelector('.dial-page');
  if (!page) return;
  const localize = () => {
    const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
    page.querySelectorAll('[data-dial-localized]').forEach(holder => {
      const src = lang === 'ar' ? holder.dataset.imageAr : holder.dataset.imageEn;
      const img = holder.querySelector('img');
      img.srcset = src.replace('.jpg', '-640.jpg') + ' 640w, ' + src + ' 1024w';
      img.src = src;
    });
  };
  document.addEventListener('dlvaro:locale', localize);
  localize();
})();
