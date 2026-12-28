// Les 15 prestations de la présentation, chacune avec sa page /prestations/[slug].
// Le détail « Ce que comprend la prestation » reprend, lorsqu'il existe, le contenu des
// lots du descriptif MSI (voir src/data/establishments/radiology.ts, `lots`).
// Les photos sont choisies dans les réalisations et gardent le nom de leur projet.
// Aucun chiffre, délai, marque ou certification n'est ajouté.

export type ServiceSlug =
  | 'electricite'
  | 'desenfumage-smsi'
  | 'climatisation-vmc'
  | 'traitement-air'
  | 'plomberie'
  | 'plombage-radiologie'
  | 'controle-fuites-rx'
  | 'revetement-mural-bloc'
  | 'sol-conducteur-bloc'
  | 'menuiserie-bois'
  | 'menuiserie-aluminium'
  | 'peinture'
  | 'construction-metallique'
  | 'platre-ba13'
  | 'revetement-sol';

export interface ServicePhoto {
  project: string;
  index: number;
}

export interface Service {
  slug: ServiceSlug;
  /** Libellé exact de la présentation (company.ts → expertises). */
  label: string;
  title: string;
  domain: 'energie' | 'air' | 'imagerie' | 'finitions';
  tagline: string;
  intro: string;
  includes: string[];
  /** Où la prestation intervient dans un établissement de santé. */
  settings: string[];
  /** Lots correspondants du descriptif « Centre de radiologie ». */
  lots?: string[];
  note?: string;
  photos: ServicePhoto[];
}

export const domainLabels: Record<Service['domain'], string> = {
  energie: 'Courant fort & courant faible',
  air: 'Climatisation, air & fluides',
  imagerie: 'Radioprotection & bloc opératoire',
  finitions: 'Second œuvre & finitions',
};

export const services: Service[] = [
  {
    slug: 'electricite',
    label: 'Électricité — courant fort (CFO) et courant faible (CFA)',
    title: 'Électricité courant fort & courant faible',
    domain: 'energie',
    tagline: 'Du poste de transformation jusqu’à la prise, l’énergie et les réseaux qui font fonctionner l’établissement.',
    intro:
      'Les équipements d’imagerie et les plateaux techniques demandent une alimentation dédiée, protégée et documentée. Nous réalisons la distribution courant fort, les tableaux, la mise à la terre et l’éclairage, ainsi que les réseaux courant faible : détection incendie, vidéosurveillance et précâblage informatique.',
    includes: [
      'Tableaux électriques et câbles d’alimentation, y compris tableaux dédiés à la radiologie.',
      'Mise à la terre générale, chemins de câbles, tubage et boîtes de raccordement.',
      'Commandes, prises de courant et luminaires.',
      'Centrale incendie, détecteurs, déclencheurs manuels et sirènes.',
      'Caméras, enregistreur, alimentations et paramétrage de la vidéosurveillance.',
      'Câbles réseau, goulottes, boîtiers et baies ou points de terminaison.',
      'Essais, vérifications et mise en service des installations.',
    ],
    settings: ['Postes MT', 'Tableaux jusqu’à 1600 A', 'Salles d’imagerie', 'Blocs opératoires', 'Locaux techniques'],
    lots: ['01', '02'],
    note: 'Dans le descriptif « Centre de radiologie », le branchement régie est exclu de la prestation électricité courant fort.',
    photos: [
      { project: 'tableaux-1600a', index: 6 },
      { project: 'poste-mt', index: 3 },
      { project: 'clinique-mesbahi', index: 9 },
      { project: 'clinique-al-amal', index: 3 },
      { project: 'clinique-mesbahi', index: 8 },
      { project: 'clinique-al-amal', index: 1 },
      { project: 'poste-mt', index: 1 },
      { project: 'al-madina', index: 11 },
    ],
  },
  {
    slug: 'desenfumage-smsi',
    label: 'Système de désenfumage et asservissement SMSI',
    title: 'Désenfumage & asservissements SMSI',
    domain: 'energie',
    tagline: 'Détecter, alerter, mettre en sécurité : les systèmes qui protègent patients et personnel en cas d’incendie.',
    intro:
      'Le système de mise en sécurité incendie (SMSI) commande automatiquement le désenfumage, les portes et les équipements asservis lorsque la détection se déclenche. Nous installons la centrale, les modules d’asservissement et un câblage lisible, organisé sur chemins de câbles.',
    includes: [
      'Centrale de mise en sécurité incendie et ses modules.',
      'Coffrets et modules d’asservissement des équipements commandés.',
      'Câblage organisé sur chemins de câbles, repérage des liaisons.',
      'Liaison avec la détection incendie et les déclencheurs manuels.',
      'Réseaux de protection incendie : tubes acier galvanisé, robinets d’incendie armés, extincteurs.',
    ],
    settings: ['Cliniques', 'Blocs opératoires', 'Hospitalisation', 'Circulations'],
    lots: ['02', '05'],
    note: 'Types, quantités et implantations sont arrêtés selon les études et le périmètre du devis.',
    photos: [
      { project: 'clinique-ville-verte', index: 12 },
      { project: 'clinique-ville-verte', index: 10 },
      { project: 'clinique-ville-verte', index: 11 },
      { project: 'clinique-ville-verte', index: 13 },
    ],
  },
  {
    slug: 'climatisation-vmc',
    label: 'Climatisation et VMC',
    title: 'Climatisation & VMC',
    domain: 'air',
    tagline: 'Le confort des patients et du personnel, et des salles d’examen tenues à bonne température.',
    intro:
      'Accueil, bureaux médecins, salles d’examen : chaque espace a ses besoins. Nous installons des systèmes gainables ou split selon les espaces, les préinstallations des salles radio, ainsi que la ventilation mécanique et ses grilles de soufflage, de reprise et d’extraction.',
    includes: [
      'Système gainable pour la réception et les bureaux ; systèmes split selon les espaces.',
      'Préinstallations split dans les salles de radiologie.',
      'Cuivre frigorifique, calorifuge, condensats, câbles de liaison et supportage.',
      'Gaines, grilles de soufflage, de reprise et d’extraction.',
      'Raccordements et mise en service.',
    ],
    settings: ['Accueil & attente', 'Salles d’examen', 'Bureaux médicaux', 'Dialyse'],
    lots: ['03'],
    note: 'Pour les salles radio, le descriptif prévoit les préinstallations ; les climatiseurs restent à la charge du client.',
    photos: [
      { project: 'castilla', index: 3 },
      { project: 'al-quods', index: 6 },
      { project: 'le-littoral', index: 3 },
      { project: 'riverside', index: 2 },
      { project: 'dialyse-deroua', index: 5 },
    ],
  },
  {
    slug: 'traitement-air',
    label: 'Traitement d’air',
    title: 'Traitement d’air',
    domain: 'air',
    tagline: 'Un air filtré et renouvelé là où l’hygiène l’exige.',
    intro:
      'Les blocs opératoires et les zones sensibles demandent un air maîtrisé. Nous réalisons les réseaux de gaines, leur supportage et les bouches de soufflage et de reprise, jusqu’aux équipements installés en toiture.',
    includes: [
      'Réseaux de gaines de soufflage, de reprise et d’extraction.',
      'Supportage et cheminement des gaines, en intérieur comme en toiture.',
      'Grilles et diffuseurs intégrés aux faux plafonds.',
      'Raccordements et mise en service des installations.',
    ],
    settings: ['Blocs opératoires', 'Salles d’intervention', 'Toitures techniques'],
    lots: ['03'],
    photos: [
      { project: 'clinique-mesbahi', index: 12 },
      { project: 'clinique-mesbahi', index: 11 },
      { project: 'le-littoral', index: 7 },
      { project: 'al-madina', index: 21 },
    ],
  },
  {
    slug: 'plomberie',
    label: 'Travaux de plomberie',
    title: 'Plomberie & sanitaires',
    domain: 'air',
    tagline: 'Alimentation en eau, évacuations et sanitaires, intégrés aux finitions.',
    intro:
      'Nous réalisons les réseaux d’alimentation et d’évacuation et posons les appareils sanitaires, en coordination avec les cloisons, les revêtements et les menuiseries pour un rendu fini.',
    includes: [
      'Évacuations en PVC des eaux pluviales, usées et vannes ; siphons de sol.',
      'Réseaux d’alimentation en PPR et PER.',
      'Lavabos ou vasques, WC et accessoires des espaces sanitaires.',
    ],
    settings: ['Sanitaires patients', 'Salles de soins', 'Dialyse', 'Locaux techniques'],
    lots: ['04'],
    photos: [
      { project: 'cil', index: 12 },
      { project: 'cil', index: 11 },
      { project: 'dialyse-deroua', index: 9 },
    ],
  },
  {
    slug: 'plombage-radiologie',
    label: 'Plombage des salles de radiologie',
    title: 'Plombage des salles de radiologie',
    domain: 'imagerie',
    tagline: 'La radioprotection intégrée aux murs, aux portes et aux hublots, puis habillée pour disparaître.',
    intro:
      'Scanner, radiographie, mammographie, panoramique dentaire, ostéodensitométrie : chaque salle à rayons X est protégée au plomb sur ses parois, ses portes et ses ouvertures. Nous fournissons et posons les protections, réservons les hublots, puis habillons les murs plombés.',
    includes: [
      'Plombage des parois des salles concernées.',
      'Portes plombées et jonctions de protection en seuil et en encadrement.',
      'Réservation et pose des hublots de la salle de commande.',
      'Habillage des murs plombés en MDF haute brillance, avec éléments en aluminium.',
    ],
    settings: ['Scanner', 'Radiographie X', 'Mammographie', 'Panoramique dentaire', 'Ostéodensitométrie', 'Cathétérisme'],
    lots: ['08', '10'],
    note: 'Les épaisseurs, hauteurs et dimensions sont validées pour chaque installation dans les études du projet.',
    photos: [
      { project: 'les-lumieres', index: 4 },
      { project: 'les-lumieres', index: 3 },
      { project: 'les-lumieres', index: 14 },
      { project: 'al-quods', index: 10 },
      { project: 'al-madina', index: 22 },
      { project: 'les-lumieres', index: 12 },
      { project: 'cnss', index: 7 },
      { project: 'clinique-riviera', index: 3 },
    ],
  },
  {
    slug: 'controle-fuites-rx',
    label: 'Contrôle des fuites de rayons X en salle de radiologie',
    title: 'Contrôle des fuites de rayons X',
    domain: 'imagerie',
    tagline: 'Vérifier que la protection tient ses promesses, aux points sensibles de chaque salle.',
    intro:
      'Une fois les protections posées, les zones de jonction méritent une attention particulière : seuils et encadrements de portes, hublots, traversées de gaines et angles. Le contrôle des fuites de rayons X vérifie la continuité de la protection autour de la salle de radiologie.',
    includes: [
      'Contrôle autour des parois, portes, hublots et traversées.',
      'Attention portée aux jonctions : seuils, angles, encadrements.',
      'Reprise des points de fuite éventuellement identifiés.',
    ],
    settings: ['Scanner', 'Radiographie X', 'Mammographie', 'Panoramique dentaire'],
    lots: ['10'],
    note: 'Le protocole de mesure et l’intervention éventuelle d’un organisme de contrôle sont définis pour chaque projet. Les photos montrent des salles protégées ; les mesures elles-mêmes n’y figurent pas.',
    photos: [
      { project: 'clinique-al-amal', index: 5 },
      { project: 'les-lumieres', index: 5 },
      { project: 'al-quods', index: 9 },
    ],
  },
  {
    slug: 'revetement-mural-bloc',
    label: 'Revêtement mural de bloc opératoire',
    title: 'Revêtement mural de bloc opératoire',
    domain: 'imagerie',
    tagline: 'Des parois continues, lisses et faciles à désinfecter.',
    intro:
      'Au bloc opératoire, les murs participent à l’hygiène. Nous posons des revêtements muraux continus, aux jonctions soignées, coordonnés avec les bras plafonniers, les prises et les équipements fixés au mur.',
    includes: [
      'Préparation des supports avant pose.',
      'Pose de revêtements muraux continus adaptés au bloc.',
      'Traitement des jonctions, angles et pénétrations.',
      'Coordination avec les équipements muraux et plafonniers.',
    ],
    settings: ['Blocs opératoires', 'Salles d’intervention', 'Stérilisation'],
    photos: [
      { project: 'clinique-ville-verte', index: 3 },
      { project: 'clinique-ville-verte', index: 7 },
      { project: 'clinique-mesbahi', index: 7 },
      { project: 'clinique-mesbahi', index: 11 },
    ],
  },
  {
    slug: 'sol-conducteur-bloc',
    label: 'Revêtement de sol conducteur de bloc opératoire',
    title: 'Sol conducteur de bloc opératoire',
    domain: 'imagerie',
    tagline: 'Un sol qui écoule l’électricité statique et reste simple à entretenir.',
    intro:
      'Dans les salles où sont utilisés des équipements électromédicaux, le sol conducteur limite l’accumulation d’électricité statique. Nous préparons le support et posons un revêtement continu, soudé, relié à la terre.',
    includes: [
      'Préparation du support : ragréage ou chape de réglage.',
      'Pose du revêtement conducteur et soudure des joints.',
      'Liaison à la terre du revêtement.',
      'Remontées en plinthe pour un nettoyage facilité.',
    ],
    settings: ['Blocs opératoires', 'Salles d’intervention'],
    photos: [
      { project: 'clinique-ville-verte', index: 7 },
      { project: 'clinique-ville-verte', index: 3 },
      { project: 'clinique-mesbahi', index: 7 },
    ],
  },
  {
    slug: 'menuiserie-bois',
    label: 'Menuiserie bois',
    title: 'Menuiserie bois',
    domain: 'finitions',
    tagline: 'Habillages, portes et mobilier qui donnent leur chaleur aux espaces de soins.',
    intro:
      'Le bois est la signature de nombreux centres que nous avons livrés : lames murales, portes à large passage, encadrements de hublots et postes de travail sur mesure. Nous réalisons aussi les portes plombées des salles à rayons X.',
    includes: [
      'Portes en bois ou MDF, finition selon le choix du client.',
      'Portes à un vantail ou à large passage pour les salles d’examen.',
      'Portes plombées pour les salles concernées.',
      'Habillages muraux, lames décoratives et encadrements de hublots.',
    ],
    settings: ['Circulations', 'Accueil', 'Salles d’imagerie', 'Sanitaires'],
    lots: ['08'],
    photos: [
      { project: 'clinique-riviera', index: 5 },
      { project: 'hopital-mohammed-vi-mdiq', index: 3 },
      { project: 'stendhal', index: 4 },
      { project: 'cnss', index: 1 },
      { project: 'radiopole', index: 20 },
      { project: 'cil', index: 11 },
      { project: 'chu-oujda', index: 11 },
      { project: 'castilla', index: 6 },
    ],
  },
  {
    slug: 'menuiserie-aluminium',
    label: 'Menuiserie aluminium',
    title: 'Menuiserie aluminium & façades',
    domain: 'finitions',
    tagline: 'Vitrines, cloisons vitrées et façades qui donnent une présence au centre.',
    intro:
      'Une façade lisible rassure le patient avant même qu’il entre. Nous réalisons vitrines, cloisons vitrées entre bureaux et accueil, habillages composites de façade et enseignes lumineuses.',
    includes: [
      'Vitrine principale en aluminium et verre.',
      'Cloisons amovibles à profils aluminium et vitrage trempé.',
      'Habillage de façade en panneaux composites.',
      'Enseigne lumineuse et éclairage extérieur.',
      'Faux cadres et cadres métalliques.',
    ],
    settings: ['Façades', 'Accueil', 'Bureaux', 'Circulations'],
    lots: ['13', '15'],
    photos: [
      { project: 'cil', index: 8 },
      { project: 'riverside', index: 9 },
      { project: 'radiopole', index: 1 },
      { project: 'castilla', index: 4 },
      { project: 'dakhla', index: 6 },
      { project: 'radiopole', index: 19 },
      { project: 'clinique-ville-verte', index: 1 },
    ],
  },
  {
    slug: 'peinture',
    label: 'Peinture',
    title: 'Peinture & préparation des supports',
    domain: 'finitions',
    tagline: 'Une finition uniforme, du rebouchage à la dernière couche.',
    intro:
      'Le rendu final dépend d’abord de la préparation. Nous rebouchons, enduisons, poncions et nettoyons avant d’appliquer les peintures, des surfaces blanches satinées aux murs de couleur et aux moulures.',
    includes: [
      'Rebouchage des fissures et imperfections, enduit, dressage et lissage.',
      'Ponçage et nettoyage des surfaces.',
      'Peinture satinée en deux couches minimum.',
      'Murs de couleur, moulures et finitions décoratives.',
    ],
    settings: ['Toutes surfaces', 'Accueil', 'Salles d’examen', 'Circulations'],
    lots: ['09'],
    photos: [
      { project: 'riverside', index: 7 },
      { project: 'le-littoral', index: 12 },
      { project: 'riverside', index: 17 },
      { project: 'riverside', index: 18 },
      { project: 'riverside', index: 3 },
    ],
  },
  {
    slug: 'construction-metallique',
    label: 'Construction métallique',
    title: 'Construction métallique',
    domain: 'finitions',
    tagline: 'Escaliers, résilles de façade, mezzanines et renforts de structure.',
    intro:
      'Escalier suspendu, garde-corps, résille de façade ou renfort de la dalle sous une IRM : la construction métallique allie structure et dessin. Nous réalisons les ouvrages selon les plans et, pour les renforts, selon l’étude du bureau d’études.',
    includes: [
      'Escaliers métalliques, marches bois ou marbre selon le choix du client.',
      'Garde-corps et ouvrages décoratifs.',
      'Mezzanine mixte béton et structure métallique.',
      'Renforcement métallique de la dalle IRM selon les plans BET.',
      'Assemblages boulonnés et soudés, peinture antirouille.',
    ],
    settings: ['Escaliers', 'Façades', 'Mezzanines', 'Structure IRM'],
    lots: ['12', '14', '16', '17'],
    photos: [
      { project: 'stendhal', index: 5 },
      { project: 'cil', index: 8 },
      { project: 'al-hadika', index: 6 },
      { project: 'cil', index: 3 },
    ],
  },
  {
    slug: 'platre-ba13',
    label: 'Plâtre et BA13',
    title: 'Plâtre, BA13 & faux plafonds',
    domain: 'finitions',
    tagline: 'Cloisons et plafonds qui intègrent lumière, soufflage et réseaux.',
    intro:
      'Les plafonds cachent une grande part des réseaux d’un centre de santé. Nous réalisons cloisons et faux plafonds en plaques de plâtre ou en dalles démontables, avec lignes lumineuses encastrées, plafonds lumineux et intégration des grilles.',
    includes: [
      'Faux plafonds en plaques de plâtre lisses, joints et caches rideaux.',
      'Dalles démontables 60 × 60 pour l’accès aux réseaux.',
      'Cloisons de séparation et gaines techniques.',
      'Intégration des luminaires, plafonds lumineux et grilles de soufflage.',
    ],
    settings: ['Accueil', 'Circulations', 'Salles d’examen', 'Bureaux'],
    lots: ['06', '11'],
    photos: [
      { project: 'stendhal', index: 2 },
      { project: 'hopital-mohammed-vi-mdiq', index: 6 },
      { project: 'le-littoral', index: 3 },
      { project: 'cnss', index: 4 },
      { project: 'radiopole', index: 18 },
      { project: 'le-littoral', index: 4 },
    ],
  },
  {
    slug: 'revetement-sol',
    label: 'Revêtement de sol',
    title: 'Revêtements de sol',
    domain: 'finitions',
    tagline: 'PVC homogène, carrelage ou effet marbre : un sol adapté à chaque espace.',
    intro:
      'Les salles d’examen reçoivent un PVC homogène soudé, facile à entretenir ; l’accueil et les circulations, un carrelage ou un effet marbre plus représentatif. Nous préparons les supports et soignons remontées, plinthes et seuils.',
    includes: [
      'Sols PVC homogènes en salle de radiologie, collage et soudures.',
      'Carrelage de sol et carrelage mural des sanitaires.',
      'Plinthes assorties et remontées en plinthe.',
      'Mise à niveau par ragréage ou chape avant pose.',
    ],
    settings: ['Salles d’examen', 'Accueil', 'Circulations', 'Sanitaires'],
    lots: ['07'],
    photos: [
      { project: 'radiopole', index: 4 },
      { project: 'chu-oujda', index: 2 },
      { project: 'al-quods', index: 6 },
      { project: 'hopital-mohammed-vi-mdiq', index: 5 },
      { project: 'al-quods', index: 3 },
      { project: 'le-littoral', index: 8 },
    ],
  },
];

export function serviceBySlug(slug: string): Service {
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Prestation inconnue : ${slug}`);
  return service;
}

export function serviceByLabel(label: string): Service {
  const service = services.find((s) => s.label === label);
  if (!service) throw new Error(`Aucune page de prestation pour « ${label} »`);
  return service;
}
