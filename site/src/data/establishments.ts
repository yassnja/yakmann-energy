import type { ImageMetadata } from 'astro';
import type { RoomKind, StageKind } from '../lib/stages';

export interface EstablishmentType {
  slug: string;
  name: string;
  summary: string;
  focus: string;
  icon: 'imaging' | 'clinic' | 'hospital' | 'consultation' | 'laboratory' | 'pharmacy' | 'dialysis' | 'dental' | 'eye' | 'other';
  projectType: string;
  status: 'published' | 'planned';
  pageKind?: 'guide' | 'services';
}

// Only validated guides are published. Planned types lead to a contextual quote request.
export const establishmentTypes: EstablishmentType[] = [
  { slug: 'radiologie', name: 'Radiologie / Imagerie médicale', summary: 'Des études techniques aux finitions, découvrez les 18 prestations de notre lot d’aménagement pour votre centre.', focus: 'Plombage · Réseaux · Structure IRM', icon: 'imaging', projectType: 'Centre de radiologie / imagerie', status: 'published', pageKind: 'services' },
  { slug: 'clinique', name: 'Clinique', summary: 'Du poste MT au bloc opératoire : 22 prestations techniques et de second œuvre pour votre clinique.', focus: 'Fluides médicaux · Traitement d’air · Sécurité incendie', icon: 'clinic', projectType: 'Clinique ou bloc opératoire', status: 'published', pageKind: 'services' },
  { slug: 'hopital-chu', name: 'CHU / Hôpital', summary: 'Organiser un plateau technique et ses interfaces avec les services de soins.', focus: 'Urgences · Flux · Continuité de service', icon: 'hospital', projectType: 'Hôpital / CHU', status: 'planned' },
  { slug: 'cabinet-medical', name: 'Cabinet médical', summary: 'Aménager des espaces de consultation accueillants et confidentiels.', focus: 'Accueil · Accessibilité · Confidentialité', icon: 'consultation', projectType: 'Cabinet médical', status: 'planned' },
  { slug: 'laboratoire', name: 'Laboratoire d’analyses', summary: 'Articuler prélèvements, traitement des échantillons et espaces techniques.', focus: 'Circuits · Hygiène · Stockage', icon: 'laboratory', projectType: 'Laboratoire d’analyses', status: 'planned' },
  { slug: 'pharmacie', name: 'Pharmacie', summary: 'Concilier accueil, dispensation et conditions de conservation des produits.', focus: 'Chaîne du froid · Réserves · Sécurité', icon: 'pharmacy', projectType: 'Pharmacie', status: 'planned' },
  { slug: 'dialyse', name: 'Centre de dialyse', summary: 'Un lot tout corps d’état : 14 prestations, de la façade au groupe électrogène.', focus: 'Salles de dialyse · Ascenseur · Groupe électrogène', icon: 'dialysis', projectType: 'Centre de dialyse', status: 'published', pageKind: 'services' },
  { slug: 'cabinet-dentaire', name: 'Cabinet dentaire', summary: 'Relier fauteuils, stérilisation et locaux techniques dans un espace maîtrisé.', focus: 'Stérilisation · Aspiration · Imagerie', icon: 'dental', projectType: 'Cabinet dentaire', status: 'planned' },
  { slug: 'ophtalmologie', name: 'Centre d’ophtalmologie', summary: 'Adapter les salles aux examens et au programme de soins envisagé.', focus: 'Parcours · Éclairage · Équipements', icon: 'eye', projectType: 'Centre d’ophtalmologie', status: 'planned' },
  { slug: 'autres', name: 'Autres établissements', summary: 'Polyclinique, rééducation ou projet de santé avec un programme spécifique.', focus: 'Programme sur mesure · Coordination', icon: 'other', projectType: 'Autre établissement de santé', status: 'planned' },
];

export function establishmentHref(type: EstablishmentType): string {
  return type.status === 'published'
    ? `/etablissements/${type.slug}`
    : `/?etablissement=${encodeURIComponent(type.slug)}#contact`;
}

export interface GuideSource {
  id: string;
  label: string;
  url: string;
  scope: string;
}

export interface EstablishmentGuide {
  slug: string;
  title: string;
  description: string;
  heading: string;
  introduction: string[];
  highlights: { title: string; text: string }[];
  image: ImageMetadata;
  imageAlt: string;
  imageCaption: string;
  reviewedAt: string;
  steps: { title: string; text: string; deliverable: string; caution: string; sources?: string[] }[];
  equipment: { name: string; description: string; planning: string }[];
  regulations: { title: string; text: string; verify: string; sources: string[] }[];
  sources: GuideSource[];
  budget: { scenario: string; scope: string; range: string; driver: string }[];
  schedule: { phase: string; range: string; dependency: string }[];
  budgetNote: string;
  mistakes: { title: string; solution: string }[];
  checklistVersion: number;
  checklist: { id: string; label: string }[];
  faq: { question: string; answer: string }[];
  cta: { heading: string; description: string; placeholder: string };
  serviceOffer?: EstablishmentServiceOffer;
}

export type PlanZoneKind = 'imaging' | 'mri' | 'care' | 'public' | 'tech' | 'facade';

export type ServiceFamilyIcon = 'structure' | 'power' | 'air' | 'shield' | 'finishes' | 'facade';

export interface ReferencePhoto {
  id: string;
  image: ImageMetadata;
  alt: string;
  caption: string;
  project: string;
  location: string;
  lotIds: string[];
  source: { title: string; page?: number; kind?: 'enhanced' };
}

export interface EstablishmentServiceOffer {
  source: { title: string; pages: number; reviewedAt: string };
  heroAccent: string;
  /** Salles montrées en ouverture de page (voir SliceHero). */
  heroRooms: { label: string; project: string; photo: number; position?: string }[];
  families: { id: string; title: string; description: string; icon: ServiceFamilyIcon; photo?: ReferencePhoto }[];
  lots: {
    id: string;
    family: string;
    title: string;
    summary: string;
    items: string[];
    note?: string;
    reference?: string;
    /** Repères chiffrés du descriptif type (dimensions, puissances, matériaux). */
    specs?: { label: string; value: string }[];
    sourcePages: number[];
    photos?: ReferencePhoto[];
  }[];
  /** Plan type du centre : chaque espace renvoie aux prestations qui s'y réalisent. */
  plan?: {
    /** Surtitre de la partie ; « Votre centre, espace par espace » par défaut. */
    kicker?: string;
    aside: string;
    aria: string;
    /** grid-template-areas sur 12 colonnes (bureau) et 2 colonnes (mobile). */
    areas: string[];
    mobileAreas: string[];
    legend: { kind: PlanZoneKind; label: string }[];
    /** `notes` remplace, pour un espace, la ligne affichée sous un lot (lot id → texte). */
    zones: { id: string; label: string; area: string; kind: PlanZoneKind; text: string; lots: string[]; link?: { href: string; label: string }; notes?: Record<string, string>; photo?: { project: string; index: number; caption: string } }[];
    everywhere: { label: string; text: string; lots: string[] };
  };
  /** Textes propres au type d'établissement. */
  copy: {
    /** Intitulé du lot unique du descriptif (ex. « Lot A : Travaux d’aménagement »). */
    lotName: string;
    crumb: string;
    eyebrow: string;
    heroFoot: string;
    catalogSource: string;
    catalogName: string;
    specificsKicker: string;
    galleryId: string;
    storySource: string;
    /** Mention sous le nombre de prestations (photo d'en-tête) ; « en un seul lot » par défaut. */
    stamp?: string;
  };
  focus: {
    id: string;
    label: string;
    title: string;
    text: string;
    items: string[];
    note: string;
    image: ImageMetadata;
    imageAlt: string;
    imageCaption: string;
    lotIds: string[];
    photo?: ReferencePhoto;
  }[];
  /** Carnet de réalisations (voir ProjectBook) : une double page par entrée, `photos` = [page de gauche, page de droite]. */
  gallery?: { title: string; introduction: string; cover: string; spreads: { title: string; project: string; photos: [number, number]; position?: string; text: string }[] };
  /** « Le fil du projet » : en photos si chaque étape en a une (ProjectSteps), sinon dessiné en volume (ProjectStages : `room`, `stage`). */
  room: RoomKind;
  phases: { photo?: { project: string; index: number; position?: string; caption?: string }; stage: StageKind; title: string; text: string }[];
}
