(function () {
  'use strict';

  /* News: show the three latest items; expand the rest on hover, focus or click. */
  const news = document.querySelector('.news-section');
  const newsList = document.getElementById('news-list');
  const newsToggle = document.getElementById('news-toggle');
  if (!news || !newsList || !newsToggle) return;

  const earlierNews = Array.from(newsList.children).slice(3);
  if (!earlierNews.length) return;

  let hovered = false;
  let pinned = false;
  let collapseTimer;

  function updateNews() {
    const expanded = hovered || pinned || newsList.contains(document.activeElement);
    earlierNews.forEach(function (item) {
      item.toggleAttribute('inert', !expanded);
      if (expanded) item.removeAttribute('aria-hidden');
      else item.setAttribute('aria-hidden', 'true');
    });
    newsToggle.setAttribute('aria-expanded', String(expanded));
    newsToggle.setAttribute('aria-label', expanded ? 'News: collapse earlier updates' : 'News: show earlier updates');
    newsList.scrollTop = 0;
    const lastItem = newsList.children[expanded ? newsList.children.length - 1 : 2];
    const style = getComputedStyle(newsList);
    const height = lastItem.getBoundingClientRect().bottom - newsList.getBoundingClientRect().top +
      (parseFloat(style.paddingBottom) || 0) + (parseFloat(style.borderBottomWidth) || 0);
    newsList.style.height = Math.ceil(height) + 'px';
  }

  newsToggle.disabled = false;
  updateNews();

  news.addEventListener('pointerenter', function (event) {
    if (event.pointerType === 'touch') return;
    clearTimeout(collapseTimer);
    hovered = true;
    updateNews();
  });
  news.addEventListener('pointerleave', function (event) {
    if (event.pointerType === 'touch') return;
    hovered = false;
    clearTimeout(collapseTimer);
    collapseTimer = setTimeout(updateNews, 160);
  });
  newsToggle.addEventListener('click', function () {
    pinned = !pinned;
    updateNews();
  });
  news.addEventListener('focusin', updateNews);
  news.addEventListener('focusout', function (event) {
    if (!news.contains(event.relatedTarget)) pinned = false;
    requestAnimationFrame(updateNews);
  });
  news.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    pinned = false;
    hovered = false;
    newsToggle.focus({ preventScroll: true });
    updateNews();
    event.preventDefault();
  });
  document.addEventListener('pointerdown', function (event) {
    if (!news.contains(event.target)) {
      pinned = false;
      requestAnimationFrame(updateNews);
    }
  });
  window.addEventListener('resize', updateNews, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateNews);
})();
