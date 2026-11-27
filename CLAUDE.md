# qr-vitrine

Mini-app web statique : un éditeur (`index.html`) génère un QR code vers une page mobile (`v.html`) qui affiche horaires, statut ouvert/fermé et contacts. Les données sont encodées dans le fragment d'URL (`#…`) : aucun serveur, aucun stockage.

## Commandes

- Lancer en local : `python -m http.server 8000` puis http://localhost:8000
- Pas de build, pas de dépendance npm.

## Arborescence

- `js/codec.js` : encodage/décodage du lien, lecture des créneaux horaires, calcul du statut (logique pure, sans DOM)
- `js/editor.js` : formulaire, QR, téléchargement PNG, affiche A5 (impression)
- `js/viewer.js` : rendu de la page publique
- `css/` : `editeur.css` (charte Octomalin), `vitrine.css` (page commerçant, couleur paramétrable)
- `vendor/qrcode.js` : qrcode-generator (MIT), ne pas modifier

## Règles

- Le format des données (clés courtes `n t p a i w c x h`, `"="` = même horaire que la veille) ne doit jamais casser : d'anciens QR imprimés doivent continuer à fonctionner. Toute évolution reste rétrocompatible.
- Garder le lien le plus court possible : un QR moins dense se scanne mieux.
- Interface en français, accessible au clavier, mobile d'abord.
- Aucune donnée envoyée à un service tiers ; pas de traceur, pas d'analytics.
- Les exemples utilisent des commerces fictifs.
