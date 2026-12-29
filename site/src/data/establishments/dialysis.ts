import type { EstablishmentGuide, EstablishmentServiceOffer, ReferencePhoto } from '../establishments';
import { projectPhoto } from '../projects';
import { projectReferencePhoto } from '../radiology-lot-photos';

// Source supplied by the owner on 2026-11-07:
// « MSI - DESIGNATION DES PRESTATIONS - CENTRE DE DIALYSE.md » (4 pages, lot « tout corps d'état »).
// The source numbers its lots 1, 3, 4…13, 13, 15. They are renumbered 01–14 here in
// document order; `sourceId` keeps the original number. Brand « variantes » are
// options of the descriptif and are not presented as commitments.
// Photos: Centre de dialyse et maladies du rein, Deroua (images améliorées fournies par le client).

const PROJECT = 'Centre de dialyse et maladies du rein';
function photo(n: number, caption: string, lotIds: string[]): ReferencePhoto {
  return {
    id: `deroua-${n}`,
    image: projectPhoto('dialyse-deroua', n),
    alt: `${caption} — ${PROJECT}, Deroua`,
    caption,
    project: PROJECT,
    location: 'Deroua',
    lotIds,
    source: { title: 'Image améliorée fournie par le client' },
  };
}

const photos = {
  groupe: projectReferencePhoto('clinique-mesbahi', 8, 'Groupe électrogène de secours', ['14']),
  hall: photo(2, 'Hall, ascenseur et escalier', ['13']),
  enseigne: photo(3, 'Enseigne du centre', ['12']),
  escalier: photo(4, 'Escalier et sol granito', ['10', '07']),
  salle: photo(5, 'Salle de dialyse', []),
  salleVue: photo(6, 'Salle de dialyse : faux plafond et luminaires', ['06']),
  batiment: photo(7, 'Le bâtiment et sa façade', ['11']),
  accueil: photo(8, 'Accueil : faux plafond, split mural et luminaire', ['03', '06']),
  postes: photo(9, 'Postes de dialyse', []),
  soins: photo(11, 'Lavabo de la salle de soins', ['04']),
  attente: photo(12, 'Attente : sol granito, RIA et plan d’évacuation', ['05', '07']),
  comptoir: photo(1, 'Circulation et robinet d’incendie armé (RIA)', ['05']),
};
// Photos de chaque fiche, la première montrant l'ouvrage de la prestation.
// Masquées en attendant les images définitives du client : repasser à `true` pour les réafficher.
const SHOW_LOT_PHOTOS = false;
const lotPhotos: Record<string, ReferencePhoto[]> = {
  '03': [photos.accueil],
  '04': [photos.soins],
  '05': [photos.comptoir, photos.attente],
  '06': [photos.salleVue, photos.accueil],
  '07': [photos.attente, photos.escalier],
  '10': [photos.escalier],
  '11': [photos.batiment],
  '12': [photos.enseigne],
  '13': [photos.hall],
  '14': [photos.groupe],
};

const serviceOffer: EstablishmentServiceOffer = {
  source: { title: 'MSI — Désignation des prestations — Centre de dialyse', pages: 4, reviewedAt: '2026-11-07' },
  heroAccent: 'de la façade au groupe électrogène.',
  heroRooms: [
    { label: 'Salle de dialyse', project: 'dialyse-deroua', photo: 6, position: '50% 55%' },
    { label: 'Réception', project: 'dialyse-deroua', photo: 8, position: '50% 50%' },
    { label: 'Attente', project: 'dialyse-deroua', photo: 12, position: '50% 62%' },
    { label: 'Postes de soins', project: 'dialyse-deroua', photo: 9, position: '50% 52%' },
  ],
  copy: {
    lotName: 'Lot A · Travaux tout corps d’état — fourniture & installation',
    crumb: 'Dialyse',
    eyebrow: 'Pour les néphrologues · centres de dialyse',
    heroFoot: 'Centres de dialyse · Maroc',
    catalogSource: 'Présentation des prestations issue de la désignation MSI pour les centres de dialyse (lot A, tout corps d’état). Les prestations suivent l’ordre du descriptif. Les marques et finitions y sont proposées en variantes, à confirmer sur les plans de chaque projet.',
    catalogName: 'Prestations d’aménagement de centres de dialyse',
    specificsKicker: 'Au cœur du centre',
    galleryId: 'realisations-dialyse',
    storySource: 'Photos améliorées fournies par le client. Touchez une photo pour la voir entière.',
  },
  families: [
    { id: 'electricite', title: 'Énergie & sécurité', description: 'Alimenter le centre, le secourir et le protéger.', icon: 'power', photo: photos.groupe },
    { id: 'reseaux', title: 'Climatisation & plomberie', description: 'Le confort des patients et l’eau au plus près des soins.', icon: 'air', photo: photos.postes },
    { id: 'structure', title: 'Gros œuvre & ascenseur', description: 'Séparations, escaliers et un ascenseur sur quatre niveaux.', icon: 'structure', photo: photos.hall },
    { id: 'finitions', title: 'Second œuvre & finitions', description: 'Plafonds, sols, portes et peintures.', icon: 'finishes', photo: photos.accueil },
    { id: 'facade', title: 'Façade & enseigne', description: 'Une façade aluminium et une enseigne lumineuse.', icon: 'facade', photo: photos.batiment },
  ],
  lots: [
    {
      id: '01', family: 'electricite', title: 'Électricité courant fort',
      summary: 'Des tableaux dédiés au centre de dialyse jusqu’aux prises et à l’éclairage.',
      items: ['Fourniture et installation des tableaux électriques dédiés au centre de dialyse et des câbles d’alimentation.', 'Mise à la terre générale, chemins de câbles, tubage et boîtes de raccordement.', 'Commandes individuelles, prises de courant et luminaires.', 'Essais, vérifications et mise en service des installations.'],
      reference: 'Legrand pour les tableaux électriques, Ingelec pour les commandes individuelles (variante mixte).', sourcePages: [1],
    },
    {
      id: '02', family: 'electricite', title: 'Courants faibles & systèmes de sécurité',
      summary: 'Détection incendie, vidéosurveillance et précâblage informatique.',
      items: ['Centrale incendie, détecteurs, déclencheurs manuels, sirènes, câblage et accessoires.', 'Caméras, enregistreur DVR, alimentations, supports et paramétrage.', 'Câbles réseau, chemins de câbles, goulottes, boîtiers et baies ou points de terminaison.'],
      reference: 'Ingelec ou équivalent.', sourcePages: [1],
    },
    {
      id: '03', family: 'reseaux', title: 'Climatisation & VMC',
      summary: 'Gainable à la réception, systèmes split dans les salles, ventilation mécanique.',
      items: ['Système gainable au niveau de la réception ; systèmes split au niveau des salles.', 'Cuivre frigorifique, calorifuge, condensats, câbles de liaison et supportage.', 'Chemins de câbles pour les unités extérieures, grilles de soufflage, reprise et extraction.', 'Mise en service.'],
      specs: [{ label: 'Puissances split', value: '3,5 kW · 5 kW' }, { label: 'Calorifuge', value: 'EP 19 mm' }, { label: 'Ventouses VMC', value: '30 à 120 m³/h' }, { label: 'Grilles d’extraction', value: '30 à 100 m³/h' }],
      reference: 'Midea ou similaire.', sourcePages: [1],
    },
    {
      id: '04', family: 'reseaux', title: 'Plomberie & sanitaires',
      summary: 'Les réseaux d’eau, avec un lavabo dans la salle de dialyse et en consultation.',
      items: ['Lavabos au niveau de la salle de dialyse et de la consultation.', 'Évacuations en PVC des eaux pluviales, usées et vannes ; siphons de sol.', 'Réseaux d’alimentation en PPR et PER.', 'Lavabos ou vasques, WC et accessoires des espaces sanitaires.'],
      specs: [{ label: 'Évacuations', value: 'PVC — EP, EU, EV' }, { label: 'Eau froide & chaude', value: 'PPR PN20 · PER PN20' }],
      reference: 'Fabrication turque ou similaire.', sourcePages: [2],
    },
    {
      id: '05', family: 'electricite', title: 'Protection incendie',
      summary: 'Réseau en acier galvanisé, robinets d’incendie armés et extincteurs.',
      items: ['Réseaux en tubes d’acier galvanisé.', 'Robinets d’incendie armés et accessoires.', 'Fourniture et pose d’extincteurs CO₂ et à poudre polyvalente.'],
      specs: [{ label: 'Réseau', value: 'Acier galvanisé DN 50/60 · DN 40/49' }, { label: 'RIA', value: 'DN 25' }, { label: 'Extincteurs', value: 'CO₂ 6 kg · poudre 10 kg' }],
      note: 'Types, quantités et implantations à arrêter selon les études et le périmètre du devis.', sourcePages: [2],
    },
    {
      id: '06', family: 'finitions', title: 'Faux plafonds',
      summary: 'Plâtre, dalles démontables et finitions des plafonds.',
      items: ['Faux plafonds en plaques de plâtre lisses.', 'Joints et caches rideaux en plâtre.', 'Dalles Armstrong 60 × 60 et travaux de finition.'],
      specs: [{ label: 'Plâtre', value: '1 cm' }, { label: 'Dalles démontables', value: 'Armstrong 60 × 60' }],
      sourcePages: [2],
    },
    {
      id: '07', family: 'finitions', title: 'Revêtements de sol & muraux',
      summary: 'Un carrelage adapté à chaque niveau, du sous-sol à l’étage.',
      items: ['Carrelage de sol, couleur au choix du client, avec joints et plinthes assorties si prévues.', 'Carrelage mural des WC, colle, joints et accessoires de finition.', 'Mise à niveau par ragréage ou chape de réglage avant la pose.'],
      specs: [{ label: 'Réception', value: 'Carrelage 1200 × 600 mm' }, { label: '1er étage', value: 'Carrelage 600 × 600 mm' }, { label: 'Sous-sol & mezzanine', value: 'Carrelage 600 × 600 mm' }],
      reference: 'Carrelage espagnol, émirati ou marocain selon le niveau, ou équivalent.', sourcePages: [2],
    },
    {
      id: '08', family: 'finitions', title: 'Menuiseries bois',
      summary: 'Des portes en bois hydrofuge, peintes, avec leurs faux cadres.',
      items: ['Portes à un vantail ouvrant à la française, selon les plans.', 'Bois hydrofuge avec peinture.', 'Faux cadres de portes.'],
      specs: [{ label: 'Portes', value: '840, 940, 1100 × 2200 mm · 1600 × 2400 mm' }],
      sourcePages: [2, 3],
    },
    {
      id: '09', family: 'finitions', title: 'Peinture & préparation des supports',
      summary: 'Une finition soignée, du rebouchage à la dernière couche.',
      items: ['Rebouchage des fissures et imperfections, enduit blanc, dressage et lissage.', 'Ponçage et nettoyage des surfaces.', 'Peinture satinée blanche type Sati Lac, deux couches minimum.', 'Finitions pour un rendu uniforme.'],
      specs: [{ label: 'Finition', value: 'Satinée blanche, 2 couches minimum' }],
      reference: 'Facop ou équivalent.', sourcePages: [3],
    },
    {
      id: '10', family: 'structure', title: 'Génie civil & construction',
      summary: 'Séparations, gaines, cage d’ascenseur et escaliers entre les niveaux.',
      items: ['Murs de séparation conformément aux plans architecturaux.', 'Gaines techniques pour les réseaux électriques, climatiques et sanitaires.', 'Enduits, dressage et préparation des surfaces.', 'Cage d’ascenseur en béton.', 'Escaliers entre sous-sol, rez-de-chaussée, mezzanine et étage.', 'Démolition partielle des dalles en béton ; évacuation des déblais et nettoyage.'],
      sourcePages: [3],
    },
    {
      id: '11', family: 'facade', title: 'Menuiserie aluminium de façade',
      summary: 'La façade principale en aluminium et verre trempé.',
      items: ['Façade principale en aluminium.', 'Vitrage simple trempé.', 'Mise en place des faux cadres.'],
      sourcePages: [3],
    },
    {
      id: '12', family: 'facade', title: 'Habillage & enseigne lumineuse',
      summary: 'Donner au centre une présence lisible dès la rue.',
      items: ['Habillage de façade en Alucobond selon la configuration décorative définie.', 'Fourniture et installation d’une enseigne lumineuse.'],
      specs: [{ label: 'Habillage', value: 'Alucobond' }],
      sourcePages: [3],
    },
    {
      id: '13', family: 'structure', title: 'Ascenseur quatre niveaux',
      summary: 'Un ascenseur sur quatre niveaux, cabine au choix du client.',
      items: ['Cabine décorée au choix du client.', 'Système électrique et automatisme de l’ascenseur.', 'Système d’accrochage.', 'Essais et mise en marche.'],
      specs: [{ label: 'Niveaux', value: '4, avec réservation' }, { label: 'Cage', value: '1400 × 1100 mm' }],
      reference: 'Delta Asc ou équivalent.', sourcePages: [3],
    },
    {
      id: '14', family: 'electricite', title: 'Groupe électrogène',
      summary: 'Une alimentation de secours pour la continuité des séances.',
      items: ['Fourniture et installation d’un groupe électrogène adapté au centre de dialyse.', 'Tableau de commande automatique.', 'Socle anti-vibration en béton.', 'Raccordement, essais et mise en marche.'],
      sourcePages: [4],
    },
  ].map((lot) => ({ ...lot, photos: SHOW_LOT_PHOTOS ? lotPhotos[lot.id] ?? [] : [] })),
  plan: {
    aside: 'Un plan type de centre de dialyse. Sélectionnez un espace : les prestations du descriptif MSI qui s’y appliquent s’affichent, avec leurs repères techniques.',
    aria: 'Plan type d’un centre de dialyse',
    areas: [
      'dia dia dia dia dia cons cons cons wc wc asc asc',
      'dia dia dia dia dia cons cons cons wc wc asc asc',
      'dia dia dia dia dia cons cons cons wc wc asc asc',
      'circ circ circ circ circ circ circ circ circ circ asc asc',
      'acc acc acc acc acc niv niv niv niv ge ge ge',
      'acc acc acc acc acc niv niv niv niv ge ge ge',
      'fac fac fac fac fac fac fac fac fac fac fac fac',
    ],
    mobileAreas: ['dia dia', 'cons wc', 'circ asc', 'acc niv', 'ge ge', 'fac fac'],
    legend: [{ kind: 'care', label: 'Espace de soins' }, { kind: 'public', label: 'Espaces patients' }, { kind: 'tech', label: 'Technique' }],
    zones: [
      { id: 'dialyse', label: 'Salle de dialyse', area: 'dia', kind: 'care', text: 'Splits dans la salle, lavabo au plus près des postes, carrelage, faux plafond, éclairage et prises.', lots: ['03', '04', '07', '06', '01', '09'], notes: { '07': 'Carrelage, couleur au choix du client', '04': 'Lavabo au niveau de la salle de dialyse' }, photo: { project: 'dialyse-deroua', index: 6, caption: 'Salle de dialyse' } },
      { id: 'consultation', label: 'Consultation', area: 'cons', kind: 'care', text: 'Un lavabo, la climatisation, une porte bois hydrofuge et des finitions faciles d’entretien.', lots: ['04', '03', '08', '07', '09'], notes: { '04': 'Lavabo au niveau de la consultation', '07': 'Carrelage, couleur au choix du client' }, photo: { project: 'dialyse-deroua', index: 10, caption: 'Poste isolé' } },
      { id: 'sanitaires', label: 'Sanitaires', area: 'wc', kind: 'tech', text: 'Alimentation, évacuations, appareils sanitaires et carrelage mural.', lots: ['04', '07', '08'], notes: { '07': 'Carrelage mural des WC' }, photo: { project: 'cil', index: 12, caption: 'Sanitaires' } },
      { id: 'ascenseur', label: 'Ascenseur & escaliers', area: 'asc', kind: 'tech', text: 'Une cage d’ascenseur en béton, un ascenseur quatre niveaux et les escaliers entre les étages.', lots: ['13', '10'], photo: { project: 'dialyse-deroua', index: 2, caption: 'Hall, ascenseur et escalier' } },
      { id: 'circulation', label: 'Circulations', area: 'circ', kind: 'public', text: 'Cloisons, faux plafonds, peinture, détection et protection incendie le long du parcours.', lots: ['10', '06', '09', '05', '02'], photo: { project: 'dialyse-deroua', index: 11, caption: 'Circulation' } },
      { id: 'accueil', label: 'Réception & attente', area: 'acc', kind: 'public', text: 'Climatisation gainable, carrelage 1200 × 600, faux plafonds, éclairage et vidéosurveillance.', lots: ['03', '07', '06', '01', '02', '09'], notes: { '03': 'Système gainable à la réception' }, photo: { project: 'dialyse-deroua', index: 8, caption: 'Réception' } },
      { id: 'niveaux', label: 'Étage, sous-sol & mezzanine', area: 'niv', kind: 'public', text: 'Carrelage 600 × 600, séparations, faux plafonds et peinture sur chaque niveau.', lots: ['07', '10', '06', '09'], notes: { '07': 'Carrelage 600 × 600 mm à l’étage, au sous-sol et en mezzanine' }, photo: { project: 'dialyse-deroua', index: 4, caption: 'Escalier et attente' } },
      { id: 'groupe', label: 'Groupe électrogène', area: 'ge', kind: 'tech', text: 'Le groupe sur son socle anti-vibration, le tableau de commande automatique et les tableaux du centre.', lots: ['14', '01'], photo: { project: 'clinique-mesbahi', index: 8, caption: 'Groupe électrogène' } },
      { id: 'facade', label: 'Façade', area: 'fac', kind: 'facade', text: 'Façade aluminium et verre trempé, habillage Alucobond et enseigne lumineuse.', lots: ['11', '12', '09'], photo: { project: 'dialyse-deroua', index: 7, caption: 'Le bâtiment' } },
    ],
    everywhere: { label: 'Dans tout le centre · réseaux & sécurité', text: 'L’électricité, les courants faibles et la protection incendie desservent tous les niveaux.', lots: ['01', '02', '05'] },
  },
  focus: [
    {
      id: 'salle-dialyse', label: 'Salle de dialyse', title: 'Le confort et l’hygiène, autour de chaque poste.',
      text: 'La salle de dialyse réunit plusieurs prestations : climatisation par splits, lavabo dans la salle, carrelage, faux plafond et éclairage.',
      items: ['Splits muraux', 'Lavabo en salle', 'Carrelage', 'Faux plafond', 'Éclairage & prises'],
      note: 'Le descriptif décrit l’aménagement du bâtiment. Les générateurs de dialyse et le traitement d’eau n’y sont pas mentionnés : ils sont à définir séparément.',
      image: photos.salleVue.image, imageAlt: photos.salleVue.alt, imageCaption: 'Salle de dialyse — Centre de dialyse et maladies du rein, Deroua.', lotIds: ['03', '04', '07'],
      photo: photos.salleVue,
    },
    {
      id: 'continuite', label: 'Continuité électrique', title: 'Un groupe électrogène pour ne pas interrompre les séances.',
      text: 'Le groupe électrogène est livré avec son tableau de commande automatique et posé sur un socle anti-vibration en béton, puis raccordé et mis en marche.',
      items: ['Groupe électrogène', 'Commande automatique', 'Socle anti-vibration', 'Essais & mise en marche'],
      note: 'La puissance du groupe se définit selon le bilan électrique du centre.',
      image: photos.groupe.image, imageAlt: photos.groupe.alt, imageCaption: 'Groupe électrogène — Clinique El Mesbahi, El Jadida.', lotIds: ['14', '01'],
      photo: photos.groupe,
    },
  ],
  gallery: {
    title: 'Un centre de dialyse livré.',
    introduction: 'De la façade aux salles de traitement : le Centre de dialyse et maladies du rein, à Deroua. Tournez les pages.',
    cover: 'Centre de dialyse',
    spreads: [
      { title: 'Le bâtiment', project: 'dialyse-deroua', photos: [7, 3], text: 'Une façade claire et une enseigne lisible depuis la rue.' },
      { title: 'L’accueil', project: 'dialyse-deroua', photos: [8, 12], text: 'Un comptoir ouvert, un sol granito et une attente au calme.' },
      { title: 'La salle de dialyse', project: 'dialyse-deroua', photos: [6, 9], text: 'Les postes s’alignent sous un faux plafond aux luminaires intégrés.' },
      { title: 'Le poste isolé', project: 'dialyse-deroua', photos: [10, 5], text: 'Une pièce à part, avec les mêmes finitions que la grande salle.' },
      { title: 'Le hall', project: 'dialyse-deroua', photos: [2, 4], text: 'L’ascenseur et l’escalier relient les niveaux du centre.' },
    ],
  },
  phases: [
    { title: 'Cadrer & planifier', text: 'Relever le bâtiment, arrêter les plans, les niveaux desservis et les variantes de marques et finitions.' },
    { title: 'Préparer le bâtiment', text: 'Démolitions partielles, séparations, gaines techniques, cage d’ascenseur et escaliers.' },
    { title: 'Installer les réseaux', text: 'Électricité, courants faibles, climatisation, VMC, plomberie et protection incendie.' },
    { title: 'Aménager & finir', text: 'Faux plafonds, carrelages, portes, peintures, façade et enseigne.' },
    { title: 'Mettre en service', text: 'Ascenseur, groupe électrogène et installations : essais, vérifications et mise en marche.' },
  ],
  scope: [
    { label: 'Tout corps d’état', title: 'Un lot unique, de la structure aux finitions.', text: 'Le descriptif réunit fourniture et installation pour l’ensemble des corps d’état du centre.' },
    { label: 'Variantes', title: 'Des marques et finitions au choix.', text: 'Le descriptif propose plusieurs variantes de marques et de finitions selon les prestations : elles se choisissent au devis.' },
    { label: 'Équipements de dialyse', title: 'Un périmètre à distinguer de l’aménagement.', text: 'Les générateurs de dialyse et le traitement d’eau ne sont pas mentionnés dans le descriptif : ils sont à définir séparément.' },
    { label: 'Chiffrage & calendrier', title: 'Un devis établi pour votre configuration.', text: 'Le descriptif ne précise ni prix ni délai. Le chiffrage et le planning dépendent des plans, des quantités et des variantes retenues.' },
  ],
};

export const dialysisGuide: EstablishmentGuide = {
  slug: 'dialyse',
  title: 'Aménagement de centres de dialyse au Maroc : nos 14 prestations',
  description: 'Découvrez les 14 prestations MSI pour aménager votre centre de dialyse : électricité, groupe électrogène, climatisation, plomberie, ascenseur, finitions et façade.',
  heading: 'Votre centre de dialyse,',
  introduction: [
    'Électricité et groupe électrogène, climatisation, plomberie, ascenseur, finitions et façade : Medico Solution Invest réalise tous les corps d’état de votre centre de dialyse.',
    'Un lot unique de 14 prestations, fourniture et installation, organisé de la préparation du bâtiment à la mise en service.',
  ],
  highlights: [],
  image: photos.salleVue.image,
  imageAlt: photos.salleVue.alt,
  imageCaption: 'Salle de dialyse — Centre de dialyse et maladies du rein, Deroua.',
  reviewedAt: '2026-11-07',
  steps: [], equipment: [], regulations: [], sources: [], budget: [], schedule: [], budgetNote: '', mistakes: [],
  checklistVersion: 1, checklist: [], faq: [],
  cta: {
    heading: 'Donnons forme à votre centre de dialyse.',
    description: 'Parlez-nous de votre bâtiment, du nombre de postes et des niveaux à aménager. Nous pourrons préparer une visite et cadrer les travaux et le devis.',
    placeholder: 'Ville, surface et niveaux, nombre de postes prévus, état du bâtiment, plans disponibles et calendrier souhaité…',
  },
  serviceOffer,
};
