import type { ImageMetadata } from 'astro';

// Diapositive 2 « Nos références » de la présentation.
// Logos extraits de la présentation (détourés), sauf Siemens Healthineers :
// logo vectoriel officiel (Wikimedia Commons, domaine public).

interface ClientSource {
  name: string;
  file: string;
  /** Version « lettrage seul » pour les logos imprimés sur un fond coloré. */
  mark?: string;
  /** Réalisation correspondante sur le site. */
  project?: string;
}

const sources: ClientSource[] = [
  { name: 'Siemens Healthineers', file: 'siemens-healthineers.svg' },
  { name: 'CNSS', file: 'cnss.png', project: 'cnss' },
  { name: 'Ministère de la Santé — Hôpital Mohammed VI, M’diq', file: 'hopital-mdiq.png', project: 'hopital-mohammed-vi-mdiq' },
  { name: 'CHU Souss Massa', file: 'chu-souss-massa.png', project: 'chu-agadir' },
  { name: 'Centre hospitalier Mohammed VI, Oujda', file: 'chu-oujda.png', project: 'chu-oujda' },
  { name: 'Promamec', file: 'promamec.png' },
  { name: 'T2S Group', file: 't2s.png' },
  { name: 'IMAlliance', file: 'imalliance.png' },
  { name: 'Oncorad Groupe', file: 'oncorad.png' },
  { name: 'Clinique Ville Verte — Elsan', file: 'ville-verte.png', project: 'clinique-ville-verte' },
  { name: 'Vital Radiology', file: 'vital-radiology.png', project: 'vital-radiology' },
  { name: 'Clinique Riviera', file: 'riviera.png', project: 'clinique-riviera' },
  { name: 'Clinique El Mesbahi', file: 'mesbahi.png', project: 'clinique-mesbahi' },
  { name: 'Clinique Al Amal', file: 'al-amal.png', project: 'clinique-al-amal' },
  { name: 'Clinique Jnane Taddart', file: 'jnane-taddart.png' },
  { name: 'Clinique Ibn Badis', file: 'ibn-badis.png', mark: 'ibn-badis-mark.png' },
  { name: 'Radiologie Stendhal', file: 'stendhal.png', project: 'stendhal', mark: 'stendhal-mark.png' },
  { name: 'Radiologie Al Quods', file: 'al-quods.png', project: 'al-quods' },
  { name: 'Radiologie Dakhla', file: 'dakhla.png', project: 'dakhla' },
  { name: 'Radiologie Al Madina', file: 'al-madina.png', project: 'al-madina' },
  { name: 'Centre de radiologie Le Littoral', file: 'le-littoral.png', project: 'le-littoral' },
  { name: 'Centre de radiologie Les Lumières', file: 'les-lumieres.png', project: 'les-lumieres' },
  { name: 'Centre de radiologie C.I.L (Siyal)', file: 'siyal.png', project: 'cil' },
  { name: 'Centre de radiologie Riverside', file: 'riverside.png', project: 'riverside' },
  { name: 'FLSH Aïn Chock — Université Hassan II', file: 'flsh.png' },
  { name: 'Passage Fitness', file: 'passage-fitness.png' },
];

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/clients/*.{png,svg}', { eager: true });
const asset = (file: string) => {
  const img = files[`../assets/clients/${file}`]?.default;
  if (!img) throw new Error(`Logo introuvable : ${file}`);
  return img;
};

export interface Client {
  name: string;
  logo: ImageMetadata;
  mark: ImageMetadata;
  project?: string;
  /** Hauteur d'affichage (px) qui donne à chaque logo une surface visuelle comparable. */
  height: number;
}

const TARGET_AREA = 54 * 140;

export const clients: Client[] = sources.map((c) => {
  const logo = asset(c.file);
  const mark = c.mark ? asset(c.mark) : logo;
  const ratio = mark.width / mark.height;
  const height = Math.round(Math.min(64, Math.max(22, Math.sqrt(TARGET_AREA / ratio))));
  return { name: c.name, logo, mark, height, project: c.project };
});
