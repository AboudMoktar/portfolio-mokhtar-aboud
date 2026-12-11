/*
 * Traductions du portfolio.
 * Le texte français est écrit directement dans index.html : c'est la langue par défaut.
 * Pour ajouter l'anglais ou l'arabe, ajoutez une entrée "en" ou "ar" ci-dessous
 * avec les mêmes clés que les attributs data-i18n de la page.
 * Le sélecteur de langue apparaît automatiquement dès qu'il y a plus d'une langue.
 * L'arabe passe la page en mode droite à gauche (dir="rtl").
 */
window.I18N = {
  defaultLang: 'fr',
  labels: { fr: 'FR', en: 'EN', ar: 'ع' },
  rtl: ['ar'],
  dict: {
    fr: {} // vide : le français est lu directement dans la page
    // Exemple :
    // en: { 'nav.about': 'About', 'nav.path': 'Background', ... },
    // ar: { 'nav.about': 'نبذة عني', ... }
  }
};
