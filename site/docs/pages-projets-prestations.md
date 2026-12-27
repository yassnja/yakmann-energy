# Pages réalisations et prestations

Mise à jour : 6 novembre 2026.

## Réalisations — `/realisations/[slug]`

Chaque page suit la même trame :

1. **En-tête** : typologie, ville, nom et résumé du projet.
2. **Couverture plein cadre** avec bande de chiffres (ville, typologie, partenaires, nombre de vues et de prestations).
3. **Périmètre** (repris de la présentation quand il existe) et **prestations mobilisées**, chacune liée à sa page.
4. **De la perspective à la réalité** (Radiopôle, Clinique El Mesbahi) : comparateur à curseur entre la perspective 3D de la présentation et la photo livrée. Le curseur est un `input type="range"` utilisable au clavier.
5. **Galerie en chapitres** : les photos sont regroupées par espace ou par étape (« Salle IRM », « Le chantier »…). Chaque chapitre est composé en rangées justifiées : les photos d’une rangée ont la même hauteur, gardent leurs proportions et remplissent la largeur. La photo principale alterne à gauche et à droite d’un chapitre à l’autre. Toutes les vignettes ouvrent PhotoSwipe.
6. **Réalisations comparables** (même typologie, puis prestations communes), navigation précédente/suivante et appel à l’action.

Le contenu se trouve dans `src/data/project-stories.ts` : résumé, prestations, chapitres, légende de chaque photo et comparaisons. Les légendes décrivent ce qui est visible sur la photo ; elles n’ajoutent ni chiffre ni périmètre contractuel. Pour Al Hadika, les légendes des 12 images améliorées restent celles du manifeste.

Le build échoue si une photo n’est placée dans aucun chapitre (hors perspectives 3D du comparateur) : ajouter une photo dans `src/assets/projects/<slug>/` impose donc de lui donner une place et une légende.

Couvertures modifiées pour montrer un espace fini : Radiopôle (façade), C.I.L (façade), Riverside (façade), Al Madina (façade de nuit).

## Prestations — `/prestations/` et `/prestations/[slug]`

Les 15 prestations de la présentation ont chacune une page, générée depuis `src/data/services.ts` :

- en-tête avec pile de trois photos en éventail, qui s’ouvre au survol et au défilement ;
- présentation, liste « Ce que comprend la prestation » (reprise des lots du descriptif MSI quand ils existent), mention « À noter » et liens vers les lots de la page Radiologie ;
- bande défilante de photos de chantier, chacune attribuée à son projet et ouverte dans PhotoSwipe ;
- liste des réalisations où la prestation est identifiable, autres prestations du même domaine, navigation et appel à l’action. Le bouton « Demander un devis » préremplit le message du formulaire avec le nom de la prestation.

L’index `/prestations/` regroupe les 15 pages par domaine. Les lignes de prestations de la section Expertises de l’accueil, l’en-tête et le pied de page y renvoient.

Point de vigilance : aucune photo du dossier ne montre une mesure de fuite de rayons X. La page correspondante l’indique et illustre des salles protégées ; elle ne liste aucune réalisation.

## Vérification

```sh
npm run build
npm test
```

`tests/content.test.mjs` contrôle : une légende descriptive par photo, la présence des chapitres et des liens vers les prestations, l’absence de l’ancien nom d’entreprise, les 15 pages de prestations liées depuis l’index et l’accueil, et les comparateurs.

## Images améliorées fournies par le client

Radiopôle, Jnan Al Alia, CHU Agadir, Hôpital Mohammed VI (M’diq), Centre de dialyse Deroua, Castilla, Al Hadika, CHU Oujda, Clinique El Mesbahi, Clinique Riviera et Stendhal n’utilisent plus que les images améliorées fournies par le client (dossier `High_Quality_Image`). Elles sont converties en JPEG qualité 94 dans `src/assets/projects/<slug>/` et créditées « Image améliorée fournie par le client » (`clientEnhanced` dans `project-stories.ts`). Al Hadika garde son manifeste `radiology-enhanced` (PNG d’origine, numéros `replacesPhoto` renumérotés de 1 à 12).

Les anciennes photos sont conservées hors du site dans `archive/<slug>-anciennes-photos/`.

Les perspectives 3D améliorées de Radiopôle restent légendées « Perspective 3D ». Deux images de l’accueil de Radiopôle montrant le comptoir terminé ne sont pas publiées tant que leur fidélité n’est pas confirmée.

## Accueil — « Une vraie salle. Chaque détail, un métier. »

La maquette illustrée (`ImagingModel.astro`, conservé mais inutilisé) est remplacée dans `ImagingRoom.astro` par deux salles réellement livrées : la salle de radio X de Radiopôle (photo 3) et la salle scanner de Jnan Al Alia (photo 1). Des repères numérotés sont posés sur les ouvrages visibles (parois habillées, split, coffret électrique, faux plafond lumineux, sol PVC, porte plombée et signalétique, détecteur incendie). Chaque repère renvoie aux lots de la page Radiologie et à la page de la prestation. Les positions sont exprimées en pourcentage de la photo : à revoir si la photo change.


Le comparateur « De la perspective à la réalité » garde le format des photos verticales (Mesbahi) au lieu d’en recadrer le centre.
