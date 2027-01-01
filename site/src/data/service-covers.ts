import type { ServiceSlug } from './services';

// Photos d'ouverture des pages « prestation », choisies à l'œil : l'ouvrage y est bien visible.
// Chaque nombre est la position (à partir de 0) dans `service.photos`.
export const serviceCovers: Record<ServiceSlug, number[]> = {
  electricite: [1, 6, 0],
  'desenfumage-smsi': [2, 1, 0],
  'climatisation-vmc': [2, 0, 3],
  'traitement-air': [0, 1, 3],
  plomberie: [0, 1, 2],
  'plombage-radiologie': [0, 5, 4, 1],
  'controle-fuites-rx': [2, 1, 0],
  'revetement-mural-bloc': [3, 0, 1],
  'sol-conducteur-bloc': [0, 1, 2],
  'menuiserie-bois': [2, 0, 4, 7],
  'menuiserie-aluminium': [2, 3, 0, 1],
  peinture: [1, 2, 0, 4],
  'construction-metallique': [0, 3, 1],
  'platre-ba13': [0, 1, 3, 4],
  'revetement-sol': [3, 1, 2, 0],
};
