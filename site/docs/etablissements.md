# Établissements — page Radiologie fondée sur le descriptif MSI

Mise à jour : 2 novembre 2026.

La page associe désormais 21 photographies extraites de la présentation Yakmann Energy et 12 images améliorées d’Al Hadika fournies par le propriétaire : familles de métiers, lots illustrés, focus et mosaïque de réalisations. Les 23 extractions originales restent conservées. Les correspondances, fichiers et vérifications sont détaillés dans [radiologie-images.md](radiologie-images.md) et [radiologie-images-ameliorees.md](radiologie-images-ameliorees.md).

## Source et périmètre

La page `/etablissements/radiologie` présente les prestations du document fourni par le propriétaire : `MSI - DESIGNATION DES PRESTATIONS - CENTRE DE RADIOLOGIE.pdf` (4 pages). Le texte des quatre pages a été extrait et leurs rendus ont été examinés.

Le PDF est traité comme une source de contenu. Il reste intact dans Downloads et n’est pas publié comme téléchargement sur le site. Les rubriques de prestations sont reformulées pour la lecture web. Les six familles de métiers sont un regroupement éditorial ; les 18 numéros de lots d’origine sont conservés.

La page remplace le précédent guide générique : les tableaux de budgets et délais `[À VÉRIFIER]`, la liste d’appareils à acheter et les démarches administratives génériques ne font plus partie de cette présentation. La FAQ et la checklist restent retirées conformément aux demandes du propriétaire.

## Présentation livrée

1. Introduction et photographie d’une référence existante, avec accès au catalogue et au devis.
2. Vue d’ensemble des six familles : études/structure, électricité/sécurité, climatisation/plomberie, plombage, finitions, agencement/façade.
3. Catalogue des 18 lots, filtrable par famille. Les détails se déplient avec des éléments HTML `details` utilisables au clavier et sans JavaScript. Sans JavaScript, les filtres sont masqués et tous les lots restent accessibles.
4. Deux mises en avant illustrées : plombage des salles à rayons X et études/travaux de renforcement de la dalle IRM.
5. Déroulement indicatif des interventions en cinq phases, sans promesse de délai.
6. Points à cadrer au devis : fournitures, exclusions, études et limites du périmètre.
7. Formulaire existant, contextualisé pour un centre de radiologie.

Les liens directs vers un lot ouvrent son détail et réaffichent son groupe s’il était filtré. Les filtres annoncent le nombre de lots affichés. Le catalogue reste dans le template commun des établissements, sous forme de variante de prestations ; le template de guide reste disponible pour les futurs contenus.

La palette, les polices, le logo transparent, les autres pages et le système Astro sont conservés. Aucun fichier n’a été supprimé. Les neuf autres établissements restent en préparation, dans l’attente de la validation de ce modèle.

## Correspondance avec le PDF

| Lot | Prestation | Pages du PDF |
| --- | --- | --- |
| 01 | Électricité courant fort, hors branchement régie | 1 |
| 02 | Courants faibles, détection, vidéosurveillance et réseau | 1 |
| 03 | Climatisation et VMC | 1 |
| 04 | Plomberie et sanitaires | 1–2 |
| 05 | Protection incendie | 2 |
| 06 | Faux plafonds | 2 |
| 07 | Revêtements de sol et muraux | 2 |
| 08 | Menuiseries bois et portes plombées | 2–3 |
| 09 | Peinture et préparation des supports | 3 |
| 10 | Plombage et habillage des salles | 3 |
| 11 | Génie civil et construction | 3 |
| 12 | Démolition et mezzanine | 3 |
| 13 | Menuiseries aluminium et cloisons vitrées | 3 |
| 14 | Escalier et menuiserie métallique | 4 |
| 15 | Façade, habillage et enseigne | 4 |
| 16 | Travaux de renforcement de la dalle IRM | 4 |
| 17 | Étude de renforcement IRM, BET et bureau de contrôle | 4 |
| 18 | Études techniques pour le dossier Santé | 4 |

Les détails du périmètre sont importants : le branchement régie est exclu ; les salles radio disposent de préinstallations split avec climatiseurs à la charge du client ; les études et travaux de renforcement IRM sont deux lots distincts. Les épaisseurs de plomb, dimensions et capacités du document ne sont pas présentées comme des prescriptions universelles. Les études et attestations ne sont pas assimilées à une autorisation d’ouverture.

Le descriptif ne comporte pas de prix ni de planning. Aucun chiffre commercial ou délai n’a été inventé. La fourniture des appareils d’imagerie n’y est pas mentionnée ; la page la distingue des travaux d’aménagement.

## Données, modèle et extension

- `src/data/establishments.ts` : catalogue des dix types et interfaces communes. `pageKind: 'services'` adapte les libellés de la carte Radiologie et du sous-menu.
- `src/data/establishments/radiology.ts` : contenu reformulé, familles, 18 lots, numéros/pages source, focus, phases et périmètre.
- `src/layouts/Establishment.astro` : enveloppe commune, métadonnées et sélection de la présentation. Données structurées `WebPage`, `BreadcrumbList` et, pour cette variante, `Service` avec catalogue de 18 prestations, sans prix ni certification inventés.
- `src/components/EstablishmentServices.astro` : présentation de prestations réutilisable, catalogue et filtres.
- `src/components/ServiceFamilyIcon.astro` : six pictogrammes SVG cohérents.

Pour publier un autre établissement après validation : ajouter des données conformes, les inscrire dans `src/data/establishment-guides.ts`, puis passer le type en `status: 'published'`. La propriété optionnelle `serviceOffer` active la présentation de prestations ; sans cette propriété, le template de guide reste utilisé. Mettre à jour le test de périmètre qui attend actuellement la publication de Radiologie uniquement.

Le site reste en français. Le contenu centralisé peut servir à une future traduction, sans système AR/EN ajouté à cette étape.

## Coordonnées et éléments à confirmer

Les informations publiques de `src/data/company.ts` sont actualisées depuis le pied de page du PDF : nom MSI, e-mail, adresse à Aïn Sebaâ, RC, IF, ICE et patente. L’ancien identifiant CNSS de Yakmann n’est pas reporté sur MSI, car il n’apparaît pas dans le document. Aucune forme juridique non indiquée n’a été ajoutée.

Le téléphone existant reste à confirmer : le descriptif MSI ne donne pas de nouveau numéro. Les photographies de Radiologie sont désormais extraites de la présentation Yakmann Energy fournie et conservent leurs attributions aux projets ; leur provenance et leurs usages sont documentés dans `radiologie-images.md`.

Le formulaire utilise toujours son destinataire de test existant, indépendant de l’e-mail public. Pour le mettre en production, définir `PUBLIC_CONTACT_RECIPIENT` avec la boîte autorisée, reconstruire le site et effectuer l’activation FormSubmit depuis cette boîte. Aucun e-mail réel n’a été envoyé pendant les vérifications.

Faire confirmer le contenu, les équivalences de marques, les quantités, les plans et les exclusions avant de contractualiser un devis. Les autres contraintes propres aux appareils, notamment IRM, ne sont pas inventées à partir de ce descriptif de travaux.

Configurer `SITE_URL`, ou laisser Netlify fournir `URL`, pour les URLs canoniques et structurées absolues.

## Lancement et validation

Depuis la racine, avec Node.js 22.22 ou une version compatible plus récente :

```sh
npm install
npm run dev
```

Page : `http://localhost:4321/etablissements/radiologie`.

```sh
npm run build
npm test
```

Les tests lisent `site/dist` : construire le site avant de les lancer. Aucun paquet supplémentaire n’a été installé. Le runner natif de Node peut afficher un avertissement concernant `--experimental-strip-types`.

Validation réalisée : build de 27 pages sans erreur ni avertissement Astro/TypeScript ; sept tests réussis ; réponse HTTP 200 pour la page locale. Les tests vérifient notamment les 18 numéros de lots, les six familles, les mentions de périmètre essentielles, le catalogue structuré, les liens, images, titres et IDs de toutes les pages générées, ainsi que les réponses simulées du formulaire.

L’accès à Chrome a été refusé dans cette session. Les filtres, les liens profonds et le rendu responsive sont implémentés, mais leur vérification visuelle dans un navigateur reste à effectuer. Aucun audit navigateur ou score de performance n’est annoncé.

## Fichiers modifiés pour cette mise à jour (10)

- `../README.md` — présentation de la page Radiologie et lien vers ce rapport.
- `src/data/establishments.ts` — données typées de prestations et catalogue d’accueil.
- `src/data/establishments/radiology.ts` — contenu fondé sur les 18 lots du PDF.
- `src/data/company.ts` — identité et coordonnées MSI documentées.
- `src/layouts/Establishment.astro` — sélection de la variante et données structurées.
- `src/components/EstablishmentGrid.astro` — libellés de la carte Radiologie.
- `src/components/EstablishmentMenu.astro` — lien « Voir les prestations ».
- `src/components/Footer.astro` — libellé « Prestations Radiologie ».
- `tests/establishments.test.mjs` — vérification du catalogue et de son périmètre.
- `docs/etablissements.md` — documentation, correspondance source et réserves.

## Fichiers créés (2)

- `src/components/EstablishmentServices.astro` — présentation et interactions du catalogue.
- `src/components/ServiceFamilyIcon.astro` — pictogrammes des familles de métiers.

## Plan du centre et repères chiffrés (6 novembre 2026)

- **Votre centre, espace par espace** (`#plan-du-centre`, composant `RadiologyPlan.astro`) : un plan type de centre de radiologie. Chaque espace (salles scanner, radio X, mammographie/panoramique/ostéo, IRM, circulations, accueil, bureau médecin, sanitaires, local technique, escalier/mezzanine, façade, et « dans tout le centre ») affiche les lots qui s’y réalisent ; chaque lot renvoie à sa fiche. La correspondance espace → lots est dans `serviceOffer.plan` (`radiology.ts`). Sans JavaScript, toutes les fiches restent affichées.
- **Repères du descriptif type** : 12 lots affichent les valeurs du descriptif MSI fourni en Markdown (portes, plomb 2 mm sur 2,20 m, habillage MDF 18 HG, puissances split, débits VMC, DN des réseaux incendie, extincteurs, carrelage 1200 × 600, rattrapage H = 3 m, Alucobond, 9 lots d’études pour le ministère de la Santé). Une mention précise qu’elles se confirment sur les plans et études de chaque projet.
- Les pages des centres d’imagerie et des hôpitaux renvoient vers ce plan (« Nos 18 prestations, salle par salle »).

## Page Dialyse (7 novembre 2026)

`/etablissements/dialyse` reprend le descriptif « MSI - DESIGNATION DES PRESTATIONS - CENTRE DE DIALYSE.md » (4 pages, lot tout corps d’état) dans le même gabarit que Radiologie : familles, catalogue de lots avec repères chiffrés, plan type, focus, réalisation de Deroua, déroulement, périmètre et formulaire « Centre de dialyse ». Contenu : `src/data/establishments/dialysis.ts`.

Numérotation : le descriptif numérote ses lots 1, 3, 4…12, 13, 13, 15 (lot 2 absent, 13 en double). Ils sont renumérotés 01 à 14 dans l’ordre du document :

| Site | Descriptif | Lot |
| --- | --- | --- |
| 01 | 1 | Électricité CFO |
| 02 | 3 | CFA, vidéosurveillance, détection incendie, précâblage |
| 03 | 4 | Climatisation & VMC |
| 04 | 5 | Plomberie |
| 05 | 6 | Protection incendie |
| 06 | 7 | Faux plafonds |
| 07 | 8 | Revêtements de sol & muraux |
| 08 | 9 | Menuiseries bois |
| 09 | 10 | Peinture |
| 10 | 11 | Génie civil & construction |
| 11 | 12 | Menuiserie aluminium de façade |
| 12 | 13 | Habillage & enseigne lumineuse |
| 13 | 13 (bis) | Ascenseur quatre niveaux |
| 14 | 15 | Groupe électrogène |

Points d’interprétation à confirmer : « MEDIA » est présenté comme « Midea » ; « Marque TURC » comme « fabrication turque » ; la marque « chinoise » de la protection incendie n’est pas affichée ; les « variantes » de marques sont présentées comme des options au devis. Le descriptif ne mentionne ni générateurs de dialyse ni traitement d’eau : la page le précise.

Le gabarit commun est désormais paramétré par `serviceOffer.copy` (textes) et `serviceOffer.plan` (disposition `areas`/`mobileAreas`, légende, notes par espace). Le composant du plan s’appelle `EstablishmentPlan.astro`.

`/prestations/` et la section Prestations de l’accueil présentent trois entrées par établissement (`EstablishmentOffers.astro`) : Radiologie, Dialyse et Clinique (sur demande, en attente de son descriptif). La page de la réalisation de Deroua renvoie au plan Dialyse.

## Plan photographique (7 novembre 2026)

Chaque espace du plan (Radiologie et Dialyse) est illustré par une salle réellement livrée (`plan.zones[].photo` : projet, numéro de photo, légende). La fiche de l’espace s’ouvre sur la photo en grand, légendée et créditée à son projet. Correspondances à connaître : « Bureau médecin » montre une salle d’interprétation (Castilla) ; « Consultation » (Dialyse) montre un poste isolé de Deroua ; « Sanitaires » montre ceux du centre C.I.L, sur les deux pages. Les légendes disent ce que montre réellement chaque photo.
