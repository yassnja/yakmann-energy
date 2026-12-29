import type { EstablishmentGuide, EstablishmentServiceOffer, ReferencePhoto } from '../establishments';
import { projectReferencePhoto } from '../radiology-lot-photos';

// Source supplied by the owner on 2026-12-15: the designation of an MSI clinic proforma
// (one page). Only the designation of the services is used here: prices, client and
// invoice references are not published. Lot 1 « Électricité CFO/CFA » and lot 2
// « Climatisation – plomberie – désenfumage » are split into one entry per line of the
// source; the eleven second-œuvre lots keep their wording. Numbered 01–22 in document order.
// Photos: Clinique Ville Verte (Bouskoura), Clinique El Mesbahi (El Jadida) and the MSI
// electrical installations (Poste MT 630 kVA, tableaux jusqu'à 1600 A).

function ref(slug: string, n: number, caption: string, lotIds: string[] = []): ReferencePhoto {
  const photo = projectReferencePhoto(slug, n, caption, lotIds);
  // Les installations électriques n'ont pas de ville : pas de virgule orpheline.
  return photo.location ? photo : { ...photo, alt: `${caption} — ${photo.project}` };
}

const photos = {
  bloc: ref('clinique-ville-verte', 3, 'Bloc opératoire : bras plafonniers et scialytiques', ['11', '07', '14']),
  blocMesbahi: ref('clinique-mesbahi', 11, 'Salle opératoire et éclairage chirurgical', ['11', '12']),
  chambre: ref('clinique-ville-verte', 6, 'Chambre d’hospitalisation : habillage bois et gaine tête de lit', ['18', '05', '11']),
  accueil: ref('clinique-ville-verte', 1, 'Accueil et cloisons vitrées', ['20', '12']),
  circulation: ref('clinique-ville-verte', 5, 'Circulation : portes coulissantes à hublot', ['16']),
  attente: ref('clinique-ville-verte', 8, 'Circulation et attente : assises colorées et main courante', ['15']),
  facade: ref('clinique-ville-verte', 9, 'Façade de la clinique', ['19', '20']),
  facadeMesbahi: ref('clinique-mesbahi', 1, 'Façade livrée et accès principal', ['19', '20']),
  porteBloc: ref('clinique-mesbahi', 10, 'Accès au bloc par porte automatique', ['16']),
  gaines: ref('clinique-mesbahi', 12, 'Gaines de traitement d’air en toiture', ['07', '08']),
  groupe: ref('clinique-mesbahi', 8, 'Groupe électrogène de secours', ['01']),
  smsi: ref('clinique-ville-verte', 12, 'Local SMSI : modules, coffrets et câblage', ['02', '09']),
  smsiCoffrets: ref('clinique-ville-verte', 10, 'Coffrets d’asservissement sur chemins de câbles', ['02']),
  posteMt: ref('poste-mt', 3, 'Transformateur 630 kVA et coffret de commande', ['01']),
  tableaux: ref('tableaux-1600a', 6, 'Jeux de barres cuivre et répartiteurs', ['01']),
};

// Photos de chaque fiche, la première montrant l'ouvrage de la prestation.
const lotPhotos: Record<string, ReferencePhoto[]> = {
  '01': [photos.posteMt, photos.tableaux, photos.groupe],
  '02': [photos.smsi, photos.smsiCoffrets],
  '07': [photos.gaines],
  '09': [photos.smsi],
  '11': [photos.bloc, photos.chambre],
  '14': [photos.bloc],
  '16': [photos.porteBloc, photos.circulation],
  '18': [photos.chambre],
  '19': [photos.facade, photos.facadeMesbahi],
  '20': [photos.accueil, photos.facade],
};

const serviceOffer: EstablishmentServiceOffer = {
  source: { title: 'MSI — Désignation des prestations — Clinique', pages: 1, reviewedAt: '2026-12-15' },
  heroAccent: 'du poste MT au bloc opératoire.',
  heroRooms: [
    { label: 'Bloc opératoire', project: 'clinique-ville-verte', photo: 7, position: '50% 50%' },
    { label: 'Chambre', project: 'clinique-ville-verte', photo: 6, position: '50% 60%' },
    { label: 'Circulation', project: 'clinique-ville-verte', photo: 5, position: '50% 55%' },
    { label: 'Accueil', project: 'clinique-ville-verte', photo: 1, position: '50% 60%' },
    { label: 'Façade', project: 'clinique-ville-verte', photo: 9, position: '50% 45%' },
  ],
  copy: {
    lotName: 'Lots techniques & second œuvre — fourniture & installation',
    crumb: 'Clinique',
    eyebrow: 'Pour les promoteurs et directions de cliniques',
    heroFoot: 'Cliniques · Maroc',
    catalogSource: 'Présentation des prestations issue de la désignation MSI pour les cliniques : trois lots techniques (électricité, climatisation et plomberie, fluides médicaux) et onze lots de second œuvre. Le périmètre de chaque prestation se confirme sur les plans et les études du projet.',
    catalogName: 'Prestations d’aménagement de cliniques',
    specificsKicker: 'Au cœur de la clinique',
    galleryId: 'realisations-clinique',
    storySource: 'Photos du dossier de références MSI, certaines améliorées. Touchez une photo pour la voir entière.',
    stamp: 'techniques & finitions',
  },
  families: [
    { id: 'energie', title: 'Électricité MT & BT', description: 'Du poste de transformation aux prises de chaque chambre.', icon: 'power', photo: photos.posteMt },
    { id: 'courants-faibles', title: 'Sécurité & courants faibles', description: 'Détection incendie, réseaux, vidéosurveillance, appel infirmier.', icon: 'shield', photo: photos.smsi },
    { id: 'fluides', title: 'Air, eau & fluides médicaux', description: 'Traitement d’air, climatisation, désenfumage, plomberie et gaz médicaux.', icon: 'air', photo: photos.gaines },
    { id: 'finitions', title: 'Second œuvre', description: 'Plafonds, sols médicaux, peintures, portes et menuiseries.', icon: 'finishes', photo: photos.chambre },
    { id: 'facade', title: 'Façade & enseignes', description: 'Alucobond, menuiserie aluminium, enseignes et éclairage extérieur.', icon: 'facade', photo: photos.facade },
    { id: 'levage', title: 'Monte-malades & ascenseur', description: 'Déplacer les patients couchés et le public entre les niveaux.', icon: 'structure', photo: photos.circulation },
  ],
  lots: [
    {
      id: '01', family: 'energie', title: 'Électricité moyenne & basse tension',
      summary: 'L’alimentation de la clinique, du raccordement moyenne tension aux circuits basse tension.',
      items: ['Travaux d’électricité moyenne tension (MT).', 'Travaux d’électricité basse tension (BT).'],
      sourcePages: [1],
    },
    {
      id: '02', family: 'courants-faibles', title: 'Détection & sécurité incendie',
      summary: 'Détecter un départ de feu et mettre le bâtiment en sécurité.',
      items: ['Fourniture et installation du système de détection incendie.', 'Fourniture et installation du système de sécurité incendie.'],
      sourcePages: [1],
    },
    {
      id: '03', family: 'courants-faibles', title: 'Précâblage informatique, téléphonie & réseau IP',
      summary: 'Le réseau qui relie les postes, les téléphones et les équipements.',
      items: ['Fourniture et installation du précâblage informatique.', 'Fourniture et installation de la téléphonie.', 'Fourniture et installation du réseau IP.'],
      sourcePages: [1],
    },
    {
      id: '04', family: 'courants-faibles', title: 'Vidéosurveillance IP',
      summary: 'Surveiller les accès et les circulations de la clinique.',
      items: ['Fourniture et installation du système de vidéosurveillance IP.'],
      sourcePages: [1],
    },
    {
      id: '05', family: 'courants-faibles', title: 'Appel infirmier',
      summary: 'Permettre à chaque patient d’appeler l’équipe soignante.',
      items: ['Fourniture et installation du système d’appel infirmier.'],
      sourcePages: [1],
    },
    {
      id: '06', family: 'courants-faibles', title: 'Télédiffusion',
      summary: 'La télévision dans les chambres et les espaces d’attente.',
      items: ['Fourniture et installation du système de télédiffusion analogique.'],
      sourcePages: [1],
    },
    {
      id: '07', family: 'fluides', title: 'Traitement d’air',
      summary: 'L’air traité des espaces sensibles, dont les blocs.',
      items: ['Travaux de traitement d’air.'],
      sourcePages: [1],
    },
    {
      id: '08', family: 'fluides', title: 'Climatisation & ventilation',
      summary: 'Le confort thermique et le renouvellement d’air de tous les locaux.',
      items: ['Travaux de climatisation.', 'Travaux de ventilation.'],
      sourcePages: [1],
    },
    {
      id: '09', family: 'fluides', title: 'Désenfumage',
      summary: 'Évacuer les fumées pour protéger les évacuations.',
      items: ['Travaux de désenfumage.'],
      sourcePages: [1],
    },
    {
      id: '10', family: 'fluides', title: 'Plomberie sanitaire & protection incendie',
      summary: 'Les réseaux d’eau, les sanitaires et le réseau de lutte contre l’incendie.',
      items: ['Travaux de plomberie sanitaire.', 'Travaux de protection incendie.'],
      sourcePages: [1],
    },
    {
      id: '11', family: 'fluides', title: 'Fluides médicaux',
      summary: 'Le réseau de gaz médicaux jusqu’aux blocs et aux chambres.',
      items: ['Fourniture et installation du réseau de fluides médicaux.', 'Y compris les équipements et accessoires nécessaires.'],
      sourcePages: [1],
    },
    {
      id: '12', family: 'finitions', title: 'Faux plafonds',
      summary: 'Des plafonds qui intègrent l’éclairage et les réseaux.',
      items: ['Travaux de faux plafonds.'],
      sourcePages: [1],
    },
    {
      id: '13', family: 'finitions', title: 'Carrelage des sanitaires',
      summary: 'Des sols et des murs faciles à entretenir dans les espaces d’eau.',
      items: ['Revêtement des sols des sanitaires en carrelage.', 'Revêtement des murs des sanitaires en carrelage.'],
      sourcePages: [1],
    },
    {
      id: '14', family: 'finitions', title: 'Sol médical spécifique',
      summary: 'Un revêtement de sol adapté aux exigences des espaces de soins.',
      items: ['Travaux de revêtement de sol médical spécifique.'],
      sourcePages: [1],
    },
    {
      id: '15', family: 'finitions', title: 'Peinture intérieure & extérieure',
      summary: 'Les finitions des murs, dedans comme dehors.',
      items: ['Travaux de peinture intérieure.', 'Travaux de peinture extérieure.'],
      sourcePages: [1],
    },
    {
      id: '16', family: 'finitions', title: 'Portes automatiques & sectionnelles',
      summary: 'Des passages sans contact pour les locaux médicaux.',
      items: ['Fourniture et installation de portes automatiques spécifiques aux locaux médicaux.', 'Fourniture et installation de portes sectionnelles.'],
      sourcePages: [1],
    },
    {
      id: '17', family: 'finitions', title: 'Menuiserie métallique',
      summary: 'Les ouvrages métalliques du bâtiment.',
      items: ['Travaux de menuiserie métallique.'],
      sourcePages: [1],
    },
    {
      id: '18', family: 'finitions', title: 'Menuiserie bois',
      summary: 'Portes, habillages et ouvrages en bois des chambres et des bureaux.',
      items: ['Travaux de menuiserie bois.'],
      sourcePages: [1],
    },
    {
      id: '19', family: 'facade', title: 'Habillage de façade, enseignes & éclairage',
      summary: 'Donner à la clinique une présence lisible, de jour comme de nuit.',
      items: ['Habillage décoratif extérieur des façades en Alucobond.', 'Enseignes.', 'Éclairage extérieur.'],
      specs: [{ label: 'Habillage', value: 'Alucobond' }],
      sourcePages: [1],
    },
    {
      id: '20', family: 'facade', title: 'Menuiserie aluminium',
      summary: 'Les ouvrants, vitrages et cloisons vitrées en aluminium.',
      items: ['Travaux de menuiserie aluminium.'],
      sourcePages: [1],
    },
    {
      id: '21', family: 'levage', title: 'Monte-malades',
      summary: 'Le transfert des patients couchés entre les niveaux.',
      items: ['Fourniture et installation de deux monte-malades.'],
      specs: [{ label: 'Nombre', value: '2 monte-malades' }],
      sourcePages: [1],
    },
    {
      id: '22', family: 'levage', title: 'Ascenseur',
      summary: 'La desserte des étages pour les patients, les visiteurs et le personnel.',
      items: ['Fourniture et installation d’un ascenseur.'],
      sourcePages: [1],
    },
  ].map((lot) => ({ ...lot, photos: lotPhotos[lot.id] ?? [] })),
  plan: {
    kicker: 'Votre clinique, espace par espace',
    aside: 'Un plan type de clinique. Sélectionnez un espace : les prestations du descriptif MSI qui s’y appliquent s’affichent.',
    aria: 'Plan type d’une clinique',
    areas: [
      'bloc bloc bloc bloc bloc rad rad rad ch ch ch ch lev lev lev',
      'bloc bloc bloc bloc bloc rad rad rad ch ch ch ch lev lev lev',
      'bloc bloc bloc bloc bloc rad rad rad ch ch ch ch lev lev lev',
      'circ circ circ circ circ circ circ circ circ circ circ circ lev lev lev',
      'acc acc acc acc acc cons cons cons cons wc wc tech tech tech tech',
      'acc acc acc acc acc cons cons cons cons wc wc tech tech tech tech',
      'fac fac fac fac fac fac fac fac fac fac fac fac fac fac fac',
    ],
    mobileAreas: ['bloc rad', 'ch lev', 'circ circ', 'acc cons', 'wc tech', 'fac fac'],
    legend: [{ kind: 'care', label: 'Espaces de soins' }, { kind: 'public', label: 'Espaces patients' }, { kind: 'tech', label: 'Technique' }],
    zones: [
      { id: 'bloc', label: 'Bloc opératoire', area: 'bloc', kind: 'care', text: 'Traitement d’air, fluides médicaux, sol médical, portes automatiques, faux plafonds et électricité.', lots: ['07', '11', '14', '16', '12', '01'], notes: { '16': 'Portes automatiques d’accès au bloc' }, photo: { project: 'clinique-ville-verte', index: 3, caption: 'Bloc opératoire' } },
      { id: 'radiologie', label: 'Radiologie', area: 'rad', kind: 'imaging', text: 'Votre clinique a un service d’imagerie ? Nous réalisons aussi le plombage des salles, les portes plombées et le renfort de la dalle IRM.', lots: [], link: { href: '/etablissements/radiologie', label: 'Voir la page Radiologie' }, photo: { project: 'clinique-riviera', index: 3, caption: 'Salle scanner' } },
      { id: 'chambres', label: 'Chambres d’hospitalisation', area: 'ch', kind: 'care', text: 'Fluides médicaux en tête de lit, appel infirmier, télédiffusion, climatisation, menuiserie bois et sol médical.', lots: ['11', '05', '06', '08', '18', '14'], notes: { '11': 'Fluides médicaux en tête de lit' }, photo: { project: 'clinique-ville-verte', index: 6, caption: 'Chambre d’hospitalisation' } },
      { id: 'levage', label: 'Monte-malades & ascenseur', area: 'lev', kind: 'tech', text: 'Deux monte-malades pour les patients couchés et un ascenseur pour le public.', lots: ['21', '22'], photo: { project: 'dialyse-deroua', index: 2, caption: 'Hall, ascenseur et escalier' } },
      { id: 'circulation', label: 'Circulations', area: 'circ', kind: 'public', text: 'Portes automatiques, désenfumage, détection incendie, vidéosurveillance, faux plafonds et peinture.', lots: ['16', '09', '02', '04', '12', '15'], photo: { project: 'clinique-ville-verte', index: 5, caption: 'Circulation' } },
      { id: 'accueil', label: 'Accueil & attente', area: 'acc', kind: 'public', text: 'Cloisons vitrées en aluminium, climatisation, réseau IP, vidéosurveillance et finitions.', lots: ['20', '08', '03', '04', '12', '15'], photo: { project: 'clinique-ville-verte', index: 1, caption: 'Accueil' } },
      { id: 'consultations', label: 'Consultations', area: 'cons', kind: 'care', text: 'Précâblage informatique et téléphonie, climatisation, menuiserie bois et peinture.', lots: ['03', '08', '18', '15', '12'], photo: { project: 'cil', index: 6, caption: 'Bureau médecin' } },
      { id: 'sanitaires', label: 'Sanitaires', area: 'wc', kind: 'tech', text: 'Plomberie sanitaire et carrelage des sols et des murs.', lots: ['10', '13'], photo: { project: 'cil', index: 12, caption: 'Sanitaires' } },
      { id: 'technique', label: 'Locaux techniques', area: 'tech', kind: 'tech', text: 'Poste moyenne tension, tableaux basse tension, centrale de sécurité incendie et production de fluides.', lots: ['01', '02', '11', '17'], notes: { '02': 'Centrale et coffrets de mise en sécurité incendie' }, photo: { project: 'poste-mt', index: 3, caption: 'Poste MT 630 kVA' } },
      { id: 'facade', label: 'Façade', area: 'fac', kind: 'facade', text: 'Habillage Alucobond, enseignes, éclairage extérieur, menuiserie aluminium et peinture extérieure.', lots: ['19', '20', '15'], photo: { project: 'clinique-ville-verte', index: 9, caption: 'Façade' } },
    ],
    everywhere: { label: 'Dans toute la clinique · réseaux & sécurité', text: 'L’électricité, la détection incendie, le réseau IP et la plomberie desservent tous les niveaux.', lots: ['01', '02', '03', '10'] },
  },
  focus: [
    {
      id: 'bloc-operatoire', label: 'Bloc opératoire', title: 'L’air, les gaz et les sols d’un bloc, dans un seul marché.',
      text: 'Au bloc, plusieurs prestations se rejoignent : traitement d’air, réseau de fluides médicaux, sol médical spécifique, portes automatiques et faux plafonds.',
      items: ['Traitement d’air', 'Fluides médicaux', 'Sol médical', 'Portes automatiques', 'Faux plafonds'],
      note: 'Les équipements médicaux (bras plafonniers, scialytiques, tables) sont à définir avec le fournisseur retenu par la clinique.',
      image: photos.bloc.image, imageAlt: photos.bloc.alt, imageCaption: 'Bloc opératoire — Clinique Ville Verte, Bouskoura.', lotIds: ['07', '11', '14', '16'],
      photo: photos.bloc,
    },
    {
      id: 'securite-incendie', label: 'Sécurité incendie', title: 'Détecter, désenfumer, éteindre.',
      text: 'La sécurité incendie d’une clinique réunit trois prestations : le système de détection et de sécurité incendie, le désenfumage et le réseau de protection incendie.',
      items: ['Détection incendie', 'Mise en sécurité', 'Désenfumage', 'Protection incendie'],
      note: 'Les installations se dimensionnent selon les études et les exigences des autorités et du bureau de contrôle.',
      image: photos.smsi.image, imageAlt: photos.smsi.alt, imageCaption: 'Local SMSI — Clinique Ville Verte, Bouskoura.', lotIds: ['02', '09', '10'],
      photo: photos.smsi,
    },
    {
      id: 'energie', label: 'Énergie', title: 'Du poste moyenne tension aux tableaux.',
      text: 'Le lot électricité commence au poste de transformation et se poursuit jusqu’aux tableaux basse tension qui alimentent chaque service.',
      items: ['Poste MT', 'Tableaux BT', 'Distribution', 'Éclairage & prises'],
      note: 'La puissance se définit selon le bilan électrique de la clinique.',
      image: photos.posteMt.image, imageAlt: photos.posteMt.alt, imageCaption: 'Transformateur 630 kVA — installation MSI.', lotIds: ['01'],
      photo: photos.posteMt,
    },
  ],
  gallery: {
    title: 'Des cliniques livrées.',
    introduction: 'De la façade au bloc opératoire, trois cliniques que nous avons aménagées. Tournez les pages.',
    cover: 'Cliniques',
    spreads: [
      { title: 'L’arrivée', project: 'clinique-ville-verte', photos: [9, 1], text: 'Une clinique multidisciplinaire, et derrière sa façade un accueil vitré.' },
      { title: 'Le bloc opératoire', project: 'clinique-ville-verte', photos: [7, 3], text: 'Bras plafonniers, éclairage opératoire et sol médical.' },
      { title: 'La chambre', project: 'clinique-ville-verte', photos: [6, 8], text: 'L’habillage bois adoucit la chambre, la couleur guide dans les circulations.' },
      { title: 'La façade', project: 'clinique-mesbahi', photos: [1, 13], text: 'Une clinique neuve, livrée de la façade aux plateaux intérieurs.' },
      { title: 'La salle opératoire', project: 'clinique-mesbahi', photos: [11, 10], text: 'Éclairage chirurgical en place, accès par porte automatique.' },
      { title: 'Les réseaux', project: 'clinique-mesbahi', photos: [12, 8], text: 'Le traitement d’air en toiture et le groupe électrogène de secours.' },
      { title: 'Le scanner', project: 'clinique-riviera', photos: [4, 3], text: 'Un service de radiologie au sein de la clinique, avec sa salle de commande.' },
    ],
  },
  phases: [
    { title: 'Cadrer & planifier', text: 'Relever le bâtiment, arrêter les plans, les services et l’organisation des blocs et des chambres.' },
    { title: 'Énergie & réseaux', text: 'Poste MT, distribution basse tension, courants faibles, réseaux de plomberie et de protection incendie.' },
    { title: 'Air & fluides médicaux', text: 'Traitement d’air, climatisation, ventilation, désenfumage et réseau de fluides médicaux.' },
    { title: 'Aménager & finir', text: 'Faux plafonds, sols médicaux, carrelages, peintures, portes, menuiseries et façade.' },
    { title: 'Mettre en service', text: 'Monte-malades, ascenseur, systèmes de sécurité et réseaux : essais, vérifications et mise en service.' },
  ],
  scope: [
    { label: 'Lots techniques & second œuvre', title: 'Trois lots techniques, onze lots de second œuvre.', text: 'Le descriptif réunit l’électricité, la climatisation et la plomberie, les fluides médicaux et l’ensemble des finitions, en fourniture et installation.' },
    { label: 'Équipements médicaux', title: 'Un périmètre à distinguer de l’aménagement.', text: 'Les équipements médicaux et le mobilier ne font pas partie du descriptif : ils se définissent avec les fournisseurs retenus.' },
    { label: 'Études & conformité', title: 'Des réseaux dimensionnés pour votre clinique.', text: 'Puissances, débits d’air et réseaux de fluides se calculent sur les plans et les études du projet.' },
    { label: 'Chiffrage & calendrier', title: 'Un devis établi pour votre configuration.', text: 'Le chiffrage et le planning dépendent des plans, des quantités et des choix de finitions.' },
  ],
};

export const clinicGuide: EstablishmentGuide = {
  slug: 'clinique',
  title: 'Aménagement de cliniques au Maroc : nos 22 prestations',
  description: 'Découvrez les 22 prestations MSI pour aménager votre clinique : électricité MT/BT, sécurité incendie, appel infirmier, traitement d’air, fluides médicaux, sols médicaux, monte-malades et façade.',
  heading: 'Votre clinique,',
  introduction: [
    'Électricité moyenne et basse tension, sécurité incendie, traitement d’air, fluides médicaux, second œuvre et façade : Medico Solution Invest réalise les lots techniques et les finitions de votre clinique.',
    '22 prestations en fourniture et installation, du poste de transformation au bloc opératoire.',
  ],
  highlights: [],
  image: photos.bloc.image,
  imageAlt: photos.bloc.alt,
  imageCaption: 'Bloc opératoire — Clinique Ville Verte, Bouskoura.',
  reviewedAt: '2026-12-15',
  steps: [], equipment: [], regulations: [], sources: [], budget: [], schedule: [], budgetNote: '', mistakes: [],
  checklistVersion: 1, checklist: [], faq: [],
  cta: {
    heading: 'Donnons forme à votre clinique.',
    description: 'Parlez-nous de votre bâtiment, des services prévus, du nombre de blocs et de lits. Nous pourrons préparer une visite et cadrer les travaux et le devis.',
    placeholder: 'Ville, surface et niveaux, services prévus, nombre de blocs et de lits, plans disponibles et calendrier souhaité…',
  },
  serviceOffer,
};
