# 🐙 qr-vitrine

**Un QR code « horaires & contact » pour ton commerce, en 2 minutes.** Tes clients le scannent et voient tout de suite si tu es ouvert, tes horaires de la semaine, et peuvent t'appeler ou lancer l'itinéraire.

👉 **Utiliser l'outil : [octomalin.github.io/qr-vitrine](https://octomalin.github.io/qr-vitrine/)**

![Aperçu de l'éditeur qr-vitrine](docs/apercu.png)

## Ce que ça fait

- Un formulaire simple : nom, téléphone, adresse, Instagram, site, horaires de la semaine.
- Un **QR code** à télécharger en PNG haute définition, ou une **affiche A5 prête à imprimer**.
- Une page mobile qui affiche **« Ouvert · ferme à 19h »** ou **« Fermé · ouvre demain à 9h »** en temps réel, avec les boutons Appeler, Itinéraire et Instagram.

## Gratuit et sans données stockées

Il n'y a **ni compte, ni serveur, ni base de données**. Toutes les informations sont rangées dans le lien du QR code lui-même : la page les lit et les affiche, c'est tout.

Conséquence : si tes horaires changent, tu refais un QR code (ça prend 30 secondes) et tu réimprimes l'affiche.

## Utiliser en local

```bash
git clone https://github.com/octomalin/qr-vitrine.git
cd qr-vitrine
python -m http.server 8000
```

Puis ouvre http://localhost:8000. Un petit serveur local est nécessaire, car les navigateurs bloquent les modules JavaScript ouverts en double-cliquant sur le fichier.

## L'héberger toi-même

C'est un site 100 % statique : GitHub Pages, Cloudflare Pages ou n'importe quel hébergeur fait l'affaire. Le QR code pointe automatiquement vers la page `v.html` hébergée à côté de l'éditeur.

## Comment Octave l'a construit

Prompt de départ donné à Claude :

> Crée une petite app web statique, sans serveur ni dépendance lourde, qui permet à un commerçant de saisir ses horaires et contacts et génère un QR code. Le QR pointe vers une page mobile qui lit les données dans l'URL et affiche « ouvert / fermé » en temps réel, avec boutons Appeler et Itinéraire. Interface en français, accessible, affiche A5 imprimable.

Ensuite : tests sur téléphone, raccourcissement du lien (les jours identiques ne sont stockés qu'une fois, donc le QR est moins dense), et réglages à la main. 🐙

## Crédits

Génération du QR code : [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) de Kazuhiko Arase (licence MIT).

---

Licence [MIT](LICENSE) · Fait par [Octomalin](https://github.com/octomalin) · Suivre Octave sur [Instagram](https://www.instagram.com/octomalin) et [TikTok](https://www.tiktok.com/@octomalin)
