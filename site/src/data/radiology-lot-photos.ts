import type { ReferencePhoto } from './establishments';
import { projects } from './projects';
import { isClientEnhanced } from './project-stories';
import { radiologyPhoto } from './radiology-photos';
import { enhancedRadiologyPhoto } from './enhanced-radiology';

// Photos des fiches « Centre de radiologie », choisies une à une : chaque photo
// montre l'ouvrage de la prestation (et non un appareil d'imagerie au premier plan).
// La première photo de la liste sert de vignette et de grande photo de la fiche.

// Photos des fiches masquées en attendant les images définitives du client :
// repasser à `true` pour les réafficher (la sélection ci-dessous est conservée).
export const SHOW_LOT_PHOTOS = false;

type Pick = { project: string; index: number; caption: string } | { pdf: string } | { enhanced: string };

const picks: Record<string, Pick[]> = {
  '01': [
    { project: 'tableaux-1600a', index: 6, caption: 'Jeu de barres d’un tableau de puissance' },
    { project: 'clinique-mesbahi', index: 9, caption: 'Câblage d’un tableau de distribution' },
    { project: 'clinique-al-amal', index: 3, caption: 'Raccordements dans le local technique' },
    { project: 'al-madina', index: 11, caption: 'Contrôleur d’installation pour les essais' },
  ],
  '02': [
    { project: 'clinique-ville-verte', index: 12, caption: 'Modules, coffrets et câblage du système de sécurité incendie' },
    { project: 'clinique-ville-verte', index: 11, caption: 'Module d’asservissement et boîte de raccordement' },
  ],
  '03': [
    { project: 'clinique-mesbahi', index: 12, caption: 'Gaines de traitement d’air en toiture' },
    { project: 'le-littoral', index: 7, caption: 'Grille de soufflage et plafond lumineux' },
    { project: 'riverside', index: 2, caption: 'Split mural dans une salle livrée' },
  ],
  '04': [
    { project: 'cil', index: 12, caption: 'Sanitaires : lavabo, WC et carrelage marbre' },
    { project: 'cil', index: 11, caption: 'Blocs sanitaires et portes noyer' },
  ],
  '06': [
    { project: 'stendhal', index: 2, caption: 'Faux plafond plâtre, lignes lumineuses et diffuseurs' },
    { project: 'cnss', index: 4, caption: 'Plafond lumineux à motif de ciel' },
    { project: 'le-littoral', index: 3, caption: 'Pose du plafond lumineux sur chantier' },
    { project: 'dakhla', index: 1, caption: 'Faux plafond et spots encastrés dans l’accueil' },
  ],
  '07': [
    { project: 'hopital-mohammed-vi-mdiq', index: 5, caption: 'Sol en marbre et habillage mural' },
    { project: 'radiopole', index: 18, caption: 'Carrelage grand format dans une circulation' },
    { project: 'al-quods', index: 6, caption: 'Sol PVC posé dans une salle' },
    { project: 'dakhla', index: 9, caption: 'Revêtement de sol et plinthes de la circulation' },
  ],
  '08': [
    { project: 'les-lumieres', index: 12, caption: 'Portes plombées et signalétique des salles' },
    { project: 'radiopole', index: 20, caption: 'Portes bois affleurantes' },
    { project: 'chu-oujda', index: 11, caption: 'Porte bois à deux vantaux' },
    { project: 'castilla', index: 6, caption: 'Encadrement bois du hublot de commande' },
  ],
  '09': [
    { project: 'le-littoral', index: 12, caption: 'Travaux de peinture en cours' },
    { project: 'riverside', index: 7, caption: 'Peinture et moulures décoratives' },
    { project: 'riverside', index: 17, caption: 'Mur peint et encadrements' },
  ],
  '10': [
    { project: 'les-lumieres', index: 4, caption: 'Parois plombées avant leur habillage' },
    { project: 'les-lumieres', index: 3, caption: 'Rouleaux de plomb avant la pose' },
    { project: 'les-lumieres', index: 13, caption: 'Portes plombées protégées avant la livraison' },
    { project: 'al-quods', index: 10, caption: 'Protection des parois, avant les finitions' },
  ],
  '11': [
    { project: 'al-madina', index: 1, caption: 'Cloisons d’une salle en cours de construction' },
    { project: 'les-lumieres', index: 1, caption: 'Cloisons et habillages d’une salle livrée' },
  ],
  '13': [
    { project: 'castilla', index: 4, caption: 'Portes vitrées coulissantes' },
    { project: 'radiopole', index: 19, caption: 'Verrière et cloisons vitrées' },
    { project: 'clinique-ville-verte', index: 1, caption: 'Accueil et cloisons vitrées' },
  ],
  '14': [
    { project: 'stendhal', index: 5, caption: 'Escalier métallique et marches bois' },
    { enhanced: 'escalier-bois' },
    { project: 'cil', index: 3, caption: 'Escalier et garde-corps métalliques' },
  ],
  '15': [
    { project: 'radiopole', index: 1, caption: 'Façade et enseigne du centre' },
    { enhanced: 'facade' },
    { project: 'riverside', index: 9, caption: 'Habillage de façade et enseigne' },
    { project: 'cil', index: 8, caption: 'Façade en résille métallique et enseigne' },
  ],
};

function fromProject(lotId: string | string[], slug: string, index: number, caption: string): ReferencePhoto {
  const project = projects.find((p) => p.slug === slug);
  const image = project?.photos[index - 1];
  if (!project || !image) throw new Error(`Photo ${index} introuvable pour « ${slug} »`);
  return {
    id: `${slug}-${index}`,
    image,
    alt: `${caption} — ${project.name}, ${project.location}`,
    caption,
    project: project.name.replace('Centre de radiologie ', ''),
    location: project.location,
    lotIds: Array.isArray(lotId) ? lotId : [lotId],
    source: { title: isClientEnhanced(project.story, index) ? 'Image améliorée fournie par le client' : 'Dossier de références Medico Solution Invest' },
  };
}

export function radiologyLotPhotos(lotId: string): ReferencePhoto[] {
  if (!SHOW_LOT_PHOTOS) return [];
  return (picks[lotId] ?? []).map((pick) => {
    if ('pdf' in pick) return radiologyPhoto(pick.pdf);
    if ('enhanced' in pick) return enhancedRadiologyPhoto(pick.enhanced);
    return fromProject(lotId, pick.project, pick.index, pick.caption);
  });
}

// Photo d'une réalisation présentée comme ReferencePhoto (familles, focus, carnet).
export function projectReferencePhoto(slug: string, index: number, caption: string, lotIds: string[] = []): ReferencePhoto {
  return fromProject(lotIds, slug, index, caption);
}
