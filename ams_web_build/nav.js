(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var container = header.querySelector('.container');
  var nav = header.querySelector('.site-nav');
  if (!container || !nav) return;
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-label', 'Abrir menú');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span></span><span></span><span></span>';
  container.insertBefore(btn, nav);
  btn.addEventListener('click', function () {
    var open = header.classList.toggle('nav-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A' && header.classList.contains('nav-open')) {
      header.classList.remove('nav-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
})();
