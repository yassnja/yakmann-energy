# Photos de la page Radiologie

Source : présentation Yakmann Energy fournie par le propriétaire (64 pages).

Les agrandissements sont désormais pris en charge par PhotoSwipe, avec révélations GSAP et regroupement par centre. Voir [Galérie des projets](galeries-projets.md) pour l’implémentation actuelle ; la boîte de dialogue native décrite dans l’étape initiale ci-dessous a été remplacée.

Mise à jour : 12 PNG améliorés fournis pour le centre Al Hadika ont été intégrés. Voir [les correspondances et la conservation de qualité](radiologie-images-ameliorees.md). Les fichiers PDF extraits restent conservés ; `littoral-scanner` et `mdiq-salle-irm` ne sont plus affichés sur cette page, leurs emplacements étant occupés par les versions améliorées d’Al Hadika. La première correspond visuellement à la photo 09 du projet Al Hadika existant.

Les pages ci-dessous sont les numéros physiques du PDF, couverture comprise. Les images ont été extraites des objets photographiques du PDF, puis encodées en JPEG pour le dépôt ; les cadres, logos et textes des diapositives ne sont pas intégrés aux photos. Les photos n’ont pas fait l’objet de génération ou de retouche créative.

Certaines ressources du PDF contiennent des photos non visibles sur la diapositive où elles sont embarquées. La sélection a été confrontée aux rendus des pages afin de conserver la bonne attribution aux projets.

Le manifeste `src/assets/radiology-presentation/manifest.json` conserve les pages, noms de ressources, dimensions, lots associés et empreintes SHA-256. Les images sont importées dans `src/data/radiology-photos.ts` puis associées aux familles et lots dans `src/data/establishments/radiology.ts`.

## Sélection et correspondance

| Fichier | Projet | Page PDF | Lots illustrés |
| --- | --- | --- | --- |
| `littoral-reception.jpg` | Le Littoral — Casablanca | 44 | 13 |
| `littoral-attente.jpg` | Le Littoral — Casablanca | 44 | Vue de contexte / galerie |
| `littoral-scanner.jpg` | Attribution initiale du PDF : Le Littoral | 44 | Archivée ; remplacée à l’affichage par la version améliorée Al Hadika |
| `littoral-peinture.jpg` | Le Littoral — Casablanca | 42 | 09 |
| `littoral-plafond.jpg` | Le Littoral — Casablanca | 43 | 06 |
| `littoral-chantier.jpg` | Le Littoral — Casablanca | 43 | 11 |
| `lumieres-plombage-panorama.jpg` | Les Lumières — Casablanca | 41 | 10 |
| `lumieres-plombage-detail.jpg` | Les Lumières — Casablanca | 41 | 10 |
| `al-quods-plombage.jpg` | Al Quods — Casablanca | 51 | 10 |
| `stendhal-menuiseries.jpg` | Stendhal — Casablanca | 28 | 08 |
| `stendhal-couloir.jpg` | Stendhal — Casablanca | 28 | 07 |
| `vital-climatisation.jpg` | Vital Radiology — Casablanca | 35 | 03 |
| `vital-salle-radio.jpg` | Vital Radiology — Casablanca | 35 | 07 |
| `cil-sanitaires.jpg` | C.I.L. — Casablanca | 37 | 04 |
| `cil-escalier.jpg` | C.I.L. — Casablanca | 37 | 14 |
| `radiopole-facade.jpg` | Radiopôle — Casablanca | 13 | 15 |
| `al-madina-tableau.jpg` | Al Madina — El Jadida | 56 | 01 |
| `al-amal-mesures.jpg` | Clinique Al Amal — Casablanca | 54 | 01 |
| `ville-verte-smsi.jpg` | Clinique Ville Verte — Bouskoura | 61 | 02 |
| `mdiq-salle-irm.jpg` | Hôpital Mohammed VI — M’diq | 19 | Archivée ; mise en avant IRM remplacée par Al Hadika |
| `castilla-scanner.jpg` | Castilla — Tanger | 7 | Vue de contexte / galerie |
| `al-amal-porte.jpg` | Clinique Al Amal — Casablanca | 53 | 08 |
| `riverside-securite.jpg` | Riverside — Salé | 47 | 05 |

## Présentation sur le site

- Photo d’accueil : réception et accès IRM d’Al Hadika, version améliorée fournie.
- Six familles de métiers illustrées, avec un aperçu du projet et une photo légendée dans le catalogue.
- Quatorze lots disposent de photos directement associées à leur prestation ; les lots sans vue probante ne reçoivent pas de photographie prétendant démontrer le travail.
- Détails du plombage, menuiseries, réseaux, installations et finitions ; photos des projets conservées avec leurs noms.
- Deux mises en avant sur le plombage et la salle IRM, avec une réserve explicite : la salle IRM aménagée ne montre pas le renforcement de la dalle.
- Mosaïque « Du chantier aux espaces de soins » : travaux et attente au Littoral, IRM et scanner à Al Hadika, scanner à Castilla. Il ne s’agit pas d’un avant/après d’un même local.
- Agrandissement par boîte de dialogue native, précédent/suivant, navigation par flèches du clavier, fermeture par Échap et retour du focus. Sans JavaScript, les liens ouvrent directement la photo optimisée.

Le système SMSI est attribué à la Clinique Ville Verte, conformément à la diapositive ; il illustre le métier sans devenir artificiellement une réalisation de centre de radiologie. Les photos d’appareils de mesure ne sont pas présentées comme la preuve d’une certification ou d’un contrôle des fuites de rayons X.

## Performance et vérification

Astro produit des formats WebP et plusieurs largeurs selon les emplacements. Les images hors introduction sont chargées en différé. Les agrandissements ne sont téléchargés que lorsqu’ils sont ouverts. Les images cadrées dans les cartes peuvent être consultées sans recadrage dans la galerie.

Les 23 JPEG sources représentent environ 5.3 Mo. Le poids total des 23 agrandissements WebP générés est d’environ 2.4 Mo ; ce total ne correspond pas au chargement initial de la page et ne constitue pas une mesure de performance navigateur.

Les contrôles portent sur les images affichées, leurs correspondances avec les lots, la validité des images et liens et la conservation du périmètre de prestations. La mise à jour des images améliorées ajoute une vérification des empreintes des PNG et de l’identité des pixels des WebP à leur taille native.

La vérification visuelle dans Chrome et la manipulation effective de la galerie en navigateur restent à effectuer, l’accès à Chrome ayant été refusé dans cette session de travail. Aucun contrôle navigateur n’est annoncé comme réalisé.

## Fichiers de cette mise à jour

Créés :

- `src/assets/radiology-presentation/` : 23 photographies JPEG et leur manifeste.
- `src/data/radiology-photos.ts` : registre typé et provenance.
- `src/components/ReferencePhoto.astro` : photographie légendée, optimisée et lien d’agrandissement.
- `src/components/ReferenceLightbox.astro` : galerie d’agrandissement accessible.
- `docs/radiologie-images.md` : le présent rapport.

Modifiés :

- `src/data/establishments.ts` : champs photo et galerie réutilisables.
- `src/data/establishments/radiology.ts` : associations métier/photo et composition de la galerie.
- `src/components/EstablishmentServices.astro` : mise en page des photographies et carnet de réalisations.
- `tests/establishments.test.mjs` : validation des associations et de la provenance.
- `docs/etablissements.md` : lien vers ce rapport et actualisation de la validation.

Aucun fichier existant n’a été supprimé. La FAQ et la checklist restent absentes de la page Radiologie. Le PDF source est conservé à son emplacement initial et n’est pas publié sur le site.
