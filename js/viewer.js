import { decode, statut, formatCreneaux, JOURS, COULEURS } from './codec.js';

const $ = (id) => document.getElementById(id);

function lien(href, texte, icone) {
  const a = document.createElement('a');
  a.href = href;
  a.className = 'btn';
  a.innerHTML = `<span aria-hidden="true">${icone}</span> ${texte}`;
  if (!href.startsWith('tel:')) { a.target = '_blank'; a.rel = 'noopener'; }
  return a;
}

export function afficher(d, now = new Date()) {
  document.documentElement.style.setProperty('--couleur', COULEURS[d.c] || COULEURS.corail);
  document.title = `${d.n} · horaires et contact`;
  $('nom').textContent = d.n;
  $('sous').textContent = d.t || '';
  const s = statut(d.h, now);
  $('statut').textContent = s.texte;
  $('statut').className = 'statut ' + (s.ouvert ? 'ouvert' : 'ferme');

  const actions = $('actions');
  actions.replaceChildren();
  if (d.p) actions.append(lien('tel:' + d.p.replace(/[^\d+]/g, ''), 'Appeler', '📞'));
  if (d.a) actions.append(lien('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${d.n}, ${d.a}`), 'Itinéraire', '📍'));
  if (d.i) actions.append(lien('https://www.instagram.com/' + d.i.replace(/^@/, ''), 'Instagram', '📷'));
  if (d.w) actions.append(lien(d.w.startsWith('http') ? d.w : 'https://' + d.w, 'Site web', '🌐'));

  const auj = (now.getDay() + 6) % 7;
  $('horaires').innerHTML = JOURS.map((j, i) =>
    `<tr${i === auj ? ' class="auj" aria-current="date"' : ''}><th scope="row">${j}</th><td>${formatCreneaux(d.h[i])}</td></tr>`
  ).join('');
  $('note').textContent = d.x || '';
  $('bloc-adresse').hidden = !d.a;
  $('adresse').textContent = d.a || '';
  $('carte').hidden = false;
  $('vide').hidden = true;
}

function depuisUrl() {
  try {
    const code = location.hash.slice(1);
    if (!code) throw new Error('vide');
    afficher(decode(code));
  } catch {
    $('carte').hidden = true;
    $('vide').hidden = false;
  }
}

window.addEventListener('hashchange', depuisUrl);
depuisUrl();
