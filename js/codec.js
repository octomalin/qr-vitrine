// Encodage des données de la vitrine dans l'URL (aucun serveur, rien n'est stocké).
export const JOURS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

export const COULEURS = {
  corail: '#E0502F',
  ocean: '#1F5FA8',
  sapin: '#1E7B55',
  bordeaux: '#8E2340',
  ardoise: '#2F3A4A',
};

export function encode(data) {
  // jour identique à la veille -> "=" (raccourcit le lien, donc le QR)
  const d = { ...data, h: data.h.map((v, i) => (i > 0 && v && v === data.h[i - 1] ? '=' : v)) };
  const bytes = new TextEncoder().encode(JSON.stringify(d));
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decode(str) {
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  const d = JSON.parse(new TextDecoder().decode(bytes));
  d.h = (d.h || []).slice(0, 7);
  while (d.h.length < 7) d.h.push('');
  d.h.forEach((v, i) => { if (v === '=') d.h[i] = d.h[i - 1] || ''; });
  return d;
}

// "9h-12h30, 14:00-19:00" -> [[540, 750], [840, 1140]] (minutes depuis minuit)
export function parseCreneaux(txt) {
  if (!txt) return [];
  const re = /(\d{1,2})\s*[:hH]?\s*(\d{2})?\s*(?:-|–|à|a)\s*(\d{1,2})\s*[:hH]?\s*(\d{2})?/g;
  const out = [];
  let m;
  while ((m = re.exec(txt))) {
    const debut = +m[1] * 60 + (+m[2] || 0);
    let fin = +m[3] * 60 + (+m[4] || 0);
    if (fin <= debut) fin += 24 * 60; // ex. 18h-1h
    out.push([debut, fin]);
  }
  return out;
}

export function fmt(min) {
  const h = Math.floor(min / 60) % 24;
  const m = min % 60;
  return m ? `${h}h${String(m).padStart(2, '0')}` : `${h}h`;
}

export function formatCreneaux(txt) {
  const c = parseCreneaux(txt);
  return c.length ? c.map(([a, b]) => `${fmt(a)} – ${fmt(b)}`).join(' · ') : 'Fermé';
}

// Statut "ouvert / fermé" à un instant donné (lundi = 0)
export function statut(horaires, now = new Date()) {
  const jour = (now.getDay() + 6) % 7;
  const min = now.getHours() * 60 + now.getMinutes();
  // créneau en cours aujourd'hui, ou commencé la veille après minuit
  for (const [a, b] of parseCreneaux(horaires[jour])) {
    if (min >= a && min < b) return { ouvert: true, texte: `Ouvert · ferme à ${fmt(b)}` };
  }
  for (const [a, b] of parseCreneaux(horaires[(jour + 6) % 7])) {
    if (b > 1440 && min < b - 1440) return { ouvert: true, texte: `Ouvert · ferme à ${fmt(b)}` };
  }
  for (let d = 0; d < 7; d++) {
    const j = (jour + d) % 7;
    const prochains = parseCreneaux(horaires[j]).filter(([a]) => d > 0 || a > min);
    if (prochains.length) {
      const quand = d === 0 ? "aujourd'hui" : d === 1 ? 'demain' : JOURS[j].toLowerCase();
      return { ouvert: false, texte: `Fermé · ouvre ${quand} à ${fmt(prochains[0][0])}` };
    }
  }
  return { ouvert: false, texte: 'Fermé' };
}
