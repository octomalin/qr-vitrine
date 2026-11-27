import { encode, decode, JOURS } from './codec.js';

const form = document.getElementById('form');
const $ = (id) => document.getElementById(id);

// Base de la page publique : la page v.html hébergée à côté de cet éditeur.
const BASE = new URL('v.html', location.href).href;

const EXEMPLE = {
  n: '', t: '', p: '', a: '', i: '', w: '', c: 'corail', x: '',
  h: ['9h-12h30, 14h-19h', '9h-12h30, 14h-19h', '9h-12h30, 14h-19h', '9h-12h30, 14h-19h', '9h-12h30, 14h-19h', '9h-18h', ''],
};

// Champs des 7 jours
$('jours').innerHTML = JOURS.map((j, i) =>
  `<label class="jour">${j} <input name="h${i}" maxlength="40" placeholder="Fermé"></label>`).join('');

function lire() {
  const f = new FormData(form);
  const d = { h: JOURS.map((_, i) => (f.get('h' + i) || '').trim()) };
  for (const k of ['n', 't', 'p', 'a', 'i', 'w', 'c', 'x']) {
    const v = (f.get(k) || '').trim();
    if (v) d[k] = v;
  }
  return d;
}

function remplir(d) {
  for (const [k, v] of Object.entries(d)) if (k !== 'h' && form.elements[k]) form.elements[k].value = v;
  d.h.forEach((v, i) => (form.elements['h' + i].value = v));
}

function dessinerQR(texte, cible, taille) {
  const qr = qrcode(0, 'M');
  qr.addData(texte);
  qr.make();
  const n = qr.getModuleCount();
  const marge = 4;
  const canvas = document.createElement('canvas');
  const px = Math.floor(taille / (n + marge * 2));
  canvas.width = canvas.height = px * (n + marge * 2);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#000';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++)
    if (qr.isDark(r, c)) ctx.fillRect((c + marge) * px, (r + marge) * px, px, px);
  cible.replaceChildren(canvas);
  return canvas;
}

let url = '';
function maj() {
  const d = lire();
  url = BASE + '#' + encode(d);
  dessinerQR(url, $('qr'), 300);
  $('vue').src = url;
  $('ouvrir').href = url;
  $('poster-nom').textContent = d.n || 'Votre commerce';
  $('info').textContent = d.n ? `Lien de ${url.length} caractères. Testez-le avec votre téléphone avant d'imprimer.` : 'Commencez par le nom de votre commerce.';
  history.replaceState(null, '', '#' + encode(d)); // brouillon gardé dans l'adresse
}

let minuteur;
form.addEventListener('input', () => { clearTimeout(minuteur); minuteur = setTimeout(maj, 250); });

$('copier-lundi').addEventListener('click', () => {
  for (let i = 1; i <= 5; i++) form.elements['h' + i].value = form.elements.h0.value;
  maj();
});

$('dl').addEventListener('click', () => {
  const canvas = dessinerQR(url, document.createElement('div'), 1200);
  const a = document.createElement('a');
  a.download = 'qr-vitrine.png';
  a.href = canvas.toDataURL('image/png');
  a.click();
});

$('affiche').addEventListener('click', () => {
  dessinerQR(url, $('poster-qr'), 900);
  window.print();
});

$('copier').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(url); $('copier').textContent = 'Lien copié ✓'; }
  catch { prompt('Copiez ce lien :', url); }
  setTimeout(() => ($('copier').textContent = 'Copier le lien'), 1500);
});

// Reprise d'un brouillon présent dans l'adresse de l'éditeur
try { remplir(location.hash.length > 1 ? decode(location.hash.slice(1)) : EXEMPLE); }
catch { remplir(EXEMPLE); }
maj();
