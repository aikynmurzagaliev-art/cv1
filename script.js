document.documentElement.classList.add('js');
var sheet = document.getElementById('sheet'), body = document.getElementById('sheet-body'), zoom = document.getElementById('zoom');
var online = location.protocol.indexOf('http') === 0;

function show() {
  var id = location.hash.slice(1) || 'home';
  var tpl = document.getElementById('t-' + id);          // это проект?
  var projects = !!tpl || id === 'projects';
  var changed = projects !== document.getElementById('projects').classList.contains('on');
  document.getElementById('projects').classList.toggle('on', projects);
  document.getElementById('page-main').classList.toggle('on', !projects);
  body.innerHTML = '';                                   // останавливает прошлое видео
  if (zoom.open) zoom.close();
  if (!tpl) {
    if (sheet.open) sheet.close();
    var target = !projects && id !== 'home' && document.getElementById(id);
    if (target) target.scrollIntoView(); else if (changed || id === 'home') window.scrollTo(0, 0);
    mark(); return;
  }
  mark();
  body.appendChild(tpl.content.cloneNode(true));
  // YouTube играет прямо на сайте только после публикации (адрес https://)
  if (online) body.querySelectorAll('.player[data-yt]').forEach(function (p) {
    p.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + p.dataset.yt +
      '" title="Project demo" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>';
  });
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
}
// подсветка кнопки меню по тому разделу, который сейчас на экране
function mark() {
  var current = 'projects';
  if (!document.getElementById('projects').classList.contains('on')) {
    current = 'home';
    document.querySelectorAll('#page-main section').forEach(function (s) {
      if (s.getBoundingClientRect().top < window.innerHeight * 0.4) current = s.id;
    });
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = location.hash === '#about' ? 'about' : 'contact';
  }
  document.querySelectorAll('nav a').forEach(function (a) {
    if (a.hash === '#' + current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', mark, { passive: true });
function closeSheet() { location.hash = 'projects'; }
sheet.querySelector('.close').addEventListener('click', closeSheet);
sheet.addEventListener('cancel', function (e) { e.preventDefault(); closeSheet(); });
sheet.addEventListener('click', function (e) {
  if (e.target === sheet) { closeSheet(); return; }
  if (e.target.hasAttribute('data-zoom')) { zoom.firstElementChild.src = e.target.src; zoom.showModal(); }
});
sheet.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && e.target.hasAttribute('data-zoom')) e.target.click();
});
zoom.addEventListener('click', function () { zoom.close(); });
window.addEventListener('hashchange', show);
show();
