# Galeries de réalisations — GSAP et PhotoSwipe

## Fonctionnement

Les pages `/realisations/[slug]` affichent une mosaïque avec les proportions d’origine, une légende et un numéro pour chaque photo. Une colonne sur mobile, deux sur tablette, trois sur grand écran. Le composant `ProjectGallery.astro` est partagé par toutes les réalisations.

Le clic ouvre PhotoSwipe 5.4.4 : affichage plein écran, zoom jusqu’à la taille native, navigation par flèches ou gestes tactiles, compteur et légendes en français. Le lien « Ouvrir l’image » permet d’ouvrir le fichier directement. Les légendes sont aussi présentes dans la page et les liens restent utilisables sans JavaScript.

Dans Radiologie, la visionneuse regroupe les photos **du centre sélectionné**, même lorsqu’elles apparaissent dans plusieurs lots. Une même image n’apparaît qu’une fois dans la visionneuse. L’animation d’ouverture part de la vignette effectivement sélectionnée.

PhotoSwipe gère le focus dans la visionneuse et les touches Échap / flèches. Le focus revient au lien sélectionné à la fermeture. Le curseur personnalisé du site est masqué pendant la consultation afin de laisser les contrôles de la galerie accessibles.

Le cœur PhotoSwipe est importé à la demande à l’ouverture. Les images améliorées gardent leurs PNG originaux en agrandissement et leurs WebP sans perte dans la page. Les autres agrandissements sont des WebP, sans agrandissement artificiel, accompagnés de dimensions précises.

Les révélations GSAP concernent la sélection de projets de l’accueil, les photos des réalisations et les références de Radiologie. Les photos des lots fermés ou des familles filtrées sont préparées lorsqu’elles deviennent visibles. La mise en page est recalculée après chargement d’images ou ouverture de lots. Les animations et transitions de la visionneuse se désactivent avec `prefers-reduced-motion: reduce`.

## Fichiers

Créés :

- `src/components/GalleryViewer.astro` : intégration commune et styles PhotoSwipe.
- `src/components/ProjectGallery.astro` : grille et données d’agrandissement des réalisations.
- `src/scripts/gallery.ts` : visionneuse, navigation, légendes, focus et préférence de mouvement.
- `src/scripts/gallery-motion.ts` : révélations GSAP / ScrollTrigger.
- `src/styles/gallery.css` : habillage Medico Solution Invest.
- `src/lib/gallery-items.ts` : sélection par centre et déduplication.
- `tests/gallery.test.mjs` : regroupement des photos, dimensions et liens des galeries construites.
- Ce document.

Modifiés :

- `package.json` et `package-lock.json` dans `site/` : dépendance PhotoSwipe.
- `src/components/ReferenceLightbox.astro` : point d’intégration existant conservé, utilise la visionneuse commune.
- `src/components/ReferencePhoto.astro` : dimensions PhotoSwipe, légendes et identification du centre.
- `src/components/EstablishmentServices.astro` : groupe de photos Radiologie.
- `src/components/Projects.astro` : révélations de la sélection de projets.
- `src/pages/realisations/[slug].astro` : utilise `ProjectGallery`, remplace l’ancienne visionneuse intégrée.
- `src/scripts/motion.ts` : charge les révélations de galerie.
- `tests/establishments.test.mjs` : contrôle de la nouvelle visionneuse et conservation des 12 images améliorées.
- `docs/radiologie-images.md` et `README.md` à la racine : documentation.

Aucun fichier existant ni aucune photo n’a été supprimé.

## Vérification

```sh
npm run build
npm test
npm run dev
```

Vérifier ensuite `/realisations/al-hadika` et `/etablissements/radiologie` sur `http://localhost:4321`.

Les tests contrôlent le regroupement par centre, les doublons, les dimensions d’agrandissement de toutes les galeries construites, les liens et la conservation octet pour octet des 12 PNG et de leurs variantes WebP. La vérification visuelle et des gestes en navigateur reste à faire : l’outil de contrôle de navigateur était indisponible pendant cette intégration.

Documentation officielle : [PhotoSwipe](https://photoswipe.com/getting-started/), [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/).
