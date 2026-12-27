# Images améliorées — Al Hadika

Les 12 PNG fournis sont copiés sans modification dans `src/assets/radiology-enhanced/`. Le manifeste conserve les noms d’origine, dimensions, SHA-256 et correspondances avec les photos existantes du centre Al Hadika. Aucun ancien fichier n’a été supprimé.

## Emplacements

| Image fournie | Photo Al Hadika remplacée | Emplacement dans Radiologie |
| --- | --- | --- |
| Bright Siemens MRI Imaging Room | 02 | Mise en avant IRM et lot 06, plafond lumineux |
| Lush Stairwell Garden with Medical Signage | 06 | Lot 14, escalier et jardin intérieur |
| Medical Scanner Room Entrance | 14 | Lot 08, porte d’accès scanner |
| Modern Mammography Imaging Room | 13 | Lot 06, faux plafond et salle de mammographie |
| Modern MRI Reception with Safety Signage | 01 | Introduction et lot 13, accueil / accès IRM |
| Modern Radiology Center Exterior | 03 | Famille Agencement & façade, lot 15 |
| Modern Siemens CT Scanner Room | 15 | Galerie, salle scanner |
| Modern Siemens MRI Suite | 09 | Galerie, salle IRM |
| Modern Siemens Radiography Room | 08 | Lot 03, climatisation de la salle de radiographie |
| Modern Siemens Ultrasound Examination Room | 10 | Lot 07, surfaces de la salle d’échographie |
| Modern Staircase with Lush Planter | 07 | Lot 14, escalier métallique et marches en bois |
| Siemens MRI Suite with Safety Sign | 04 | Galerie, accès et signalétique IRM |

Ces 12 versions remplacent aussi les anciennes vues dans `/realisations/al-hadika`. La façade devient la couverture de ce projet, y compris dans l’index de l’accueil. La bande de réalisations de l’accueil utilise désormais la vue améliorée d’accès IRM.

Les photographies montrent l’aménagement terminé ; elles ne prouvent pas les caractéristiques cachées des parois, la conformité d’une installation ou la fourniture des appareils. Les notes existantes sur le périmètre des prestations sont conservées.

## Qualité

- PNG conservés octet pour octet ; les agrandissements utilisent directement ces fichiers.
- WebP encodés **sans perte**, à la largeur native et en 320, 640, 960 pixels quand ces tailles sont inférieures à l’original.
- Aucun agrandissement artificiel, filtre, modification de couleur ou retouche.
- Formats portrait / paysage conservés dans les photos détaillées et la couverture ; les petites cartes et vignettes gardent leur cadrage d’aperçu.
- Chargement différé hors introduction ; le navigateur choisit la taille adaptée grâce à `srcset` et `sizes`.

Le composant commun `SiteImage.astro` sert les variantes déjà préparées pour ces images, afin d’éviter une seconde compression par Astro. Les autres images gardent leur traitement habituel.

Pour régénérer les variantes après ajout ou remplacement d’un original :

```sh
cd site
node scripts/prepare-enhanced-radiology.mjs
```

## Fichiers

Créés : `src/assets/radiology-enhanced/` (12 PNG, 46 WebP et manifeste), `scripts/prepare-enhanced-radiology.mjs`, `src/data/enhanced-radiology.ts`, `src/components/SiteImage.astro`, ce document.

Modifiés : `src/data/projects.ts`, `src/data/establishments.ts`, `src/data/establishments/radiology.ts`, `src/components/ReferencePhoto.astro`, `src/components/EstablishmentServices.astro`, `src/components/Projects.astro`, `src/components/Expertises.astro`, `src/components/ImagingRoom.astro`, `src/pages/realisations/[slug].astro`, `tests/establishments.test.mjs`, `docs/radiologie-images.md`, `docs/etablissements.md`.

## Vérification

La suite vérifie les 12 PNG dans le résultat construit et dans la réalisation Al Hadika, les empreintes SHA-256, les dimensions natives et l’identité des pixels PNG / WebP natif. Elle contrôle aussi les associations des photos aux lots et les liens de toutes les pages.

L’inspection des correspondances a été faite sur les fichiers d’image. La vérification visuelle et interactive en navigateur reste à effectuer.
