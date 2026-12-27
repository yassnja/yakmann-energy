// Vidéos de réalisations.
// La visite filmée de Castilla est la vidéo de présentation du centre (fournie par le
// client), coupée avant le carton de fin. Fichiers dans public/videos/castilla/ :
// visite.mp4 (720p) et visite-hd.mp4 (1080p, agrandie depuis l'original 720p), une image d'attente par vidéo, une vignette par chapitre et
// six extraits courts pour le parcours patient de la page d'accueil.

import type { ServiceSlug } from './services';

export interface VideoChapter {
  /** Début du chapitre, en secondes. */
  t: number;
  label: string;
  text: string;
  /** Ouvrages visibles à l'image et réalisés par MSI (pages /prestations/). */
  services: ServiceSlug[];
  thumb: string;
}

export interface ProjectVideo {
  /** Version 720p (mobile et tablette). */
  src: string;
  /** Version Full HD, pour le plein cadre sur ordinateur. */
  srcHd: string;
  poster: string;
  duration: number;
  /** Crédit affiché sous la vidéo. */
  credit: string;
  chapters: VideoChapter[];
}

const base = '/videos/castilla';
const thumb = (n: number) => `${base}/chapitres/${String(n).padStart(2, '0')}.jpg`;

export const projectVideos: Record<string, ProjectVideo> = {
  castilla: {
    src: `${base}/visite.mp4`,
    srcHd: `${base}/visite-hd.mp4`,
    poster: `${base}/visite.jpg`,
    duration: 58.5,
    credit: 'Vidéo de présentation du Centre de radiologie Castilla, Tanger.',
    chapters: [
      { t: 0, label: 'Façade', text: 'Habillage turquoise, enseignes et vitrine sur rue.', services: ['menuiserie-aluminium', 'electricite'], thumb: thumb(1) },
      { t: 1.55, label: 'Accueil', text: 'Bois, mur végétal, cercles lumineux et banque d’accueil.', services: ['menuiserie-bois', 'platre-ba13', 'revetement-sol'], thumb: thumb(2) },
      { t: 6.5, label: 'Échographie', text: 'Une salle claire, signalée dès la circulation.', services: ['platre-ba13', 'electricite', 'climatisation-vmc'], thumb: thumb(3) },
      { t: 9, label: 'Mammographie', text: 'Parois protégées et habillées autour du mammographe.', services: ['plombage-radiologie', 'platre-ba13'], thumb: thumb(4) },
      { t: 13.5, label: 'Interprétation', text: 'Postes de lecture et hublot encadré de bois.', services: ['menuiserie-bois', 'electricite'], thumb: thumb(5) },
      { t: 19, label: 'Radiographie', text: 'Une salle protégée, du sol au plafond.', services: ['plombage-radiologie', 'platre-ba13', 'climatisation-vmc'], thumb: thumb(6) },
      { t: 24.5, label: 'Scanner', text: 'La salle, puis le poste de commande derrière son hublot.', services: ['plombage-radiologie', 'menuiserie-bois', 'climatisation-vmc'], thumb: thumb(7) },
      { t: 38.5, label: 'IRM', text: 'Signalétique, plafond lumineux et salle d’examen.', services: ['platre-ba13', 'electricite', 'climatisation-vmc'], thumb: thumb(8) },
      { t: 49.5, label: 'Attente & bureaux', text: 'Attente, salle de réunion et bureaux.', services: ['revetement-sol', 'peinture', 'electricite'], thumb: thumb(9) },
    ],
  },
};

/** Extraits courts du parcours patient (page d'accueil), par espace du plan type. */
export const tourClips: Record<string, { src: string; poster: string; caption: string; project: string }> = {
  facade: { src: `${base}/facade.mp4`, poster: `${base}/facade.jpg`, caption: 'Façade et enseignes', project: 'castilla' },
  accueil: { src: `${base}/accueil.mp4`, poster: `${base}/accueil.jpg`, caption: 'Accueil et circulation', project: 'castilla' },
  radio: { src: `${base}/radio.mp4`, poster: `${base}/radio.jpg`, caption: 'Salle de radiographie', project: 'castilla' },
  scanner: { src: `${base}/scanner.mp4`, poster: `${base}/scanner.jpg`, caption: 'Salle scanner', project: 'castilla' },
  irm: { src: `${base}/irm.mp4`, poster: `${base}/irm.jpg`, caption: 'Salle IRM', project: 'castilla' },
  bureau: { src: `${base}/bureau.mp4`, poster: `${base}/bureau.jpg`, caption: 'Salle de réunion et bureaux', project: 'castilla' },
};
