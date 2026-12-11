# Portfolio · Mokhtar ABOUD

Site statique en HTML, CSS et JavaScript natifs, sans framework, prévu pour GitHub Pages.

## Structure

- `index.html` : toute la page (accueil, à propos, parcours, compétences, projets, CV, contact)
- `assets/css/style.css` : le design
- `assets/js/main.js` : menu mobile, animations, formulaire de contact
- `assets/js/i18n.js` : traductions (français par défaut)
- `assets/cv/CV-Mokhtar-ABOUD.pdf` : le CV téléchargeable
- `assets/img/` : photo et aperçus du CV

## Ajouter les captures d'écran des projets

1. Placer les images anonymisées dans `assets/img/projets/` (par exemple `gtm-1.jpg`).
2. Dans `index.html`, remplacer chaque bloc `<div class="shot shot--todo">…</div>` par :

```html
<figure class="shot"><img src="assets/img/projets/gtm-1.jpg" alt="Tableau de bord GTM GROUPE" loading="lazy"></figure>
```

## Ajouter l'anglais ou l'arabe

Dans `assets/js/i18n.js`, ajouter une entrée `en` ou `ar` avec les mêmes clés que les attributs `data-i18n` de la page. Le sélecteur de langue apparaît seul, et l'arabe passe la page de droite à gauche.

## Formulaire de contact

GitHub Pages n'exécute aucun serveur : le formulaire ouvre la messagerie du visiteur avec le message prêt à envoyer.

## Sécurité

Ce dépôt ne contient aucune clé Firebase, aucun mot de passe et aucune donnée des applications.
