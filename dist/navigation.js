const links = [...document.querySelectorAll('nav a[href^="#"]')];

function showCurrentTopic() {
  const hash = window.location.hash || '#overview';
  const active = links.find(link => link.hash === hash);
  const section = document.getElementById(hash.slice(1))?.closest('section');
  const current = active ?? links.find(link => section && link.hash === '#' + section.id);

  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

window.addEventListener('hashchange', showCurrentTopic);
showCurrentTopic();
