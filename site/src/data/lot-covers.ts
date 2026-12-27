import type { ImageMetadata } from 'astro';
import { projects } from './projects';

// Photo de couverture de chaque carte « prestation », choisie à l'œil parmi les photos des
// réalisations : elle montre l'ouvrage de la prestation. Une photo ne sert qu'une fois par page.
// « à remplacer » : aucune photo du dossier ne montre l'ouvrage lui-même, la plus proche est utilisée.
// `position` : cadrage (object-position) quand le sujet n'est pas au centre.
type Cover = [project: string, index: number, position?: string];

const covers: Record<string, Record<string, Cover>> = {
  radiologie: {
    '01': ['al-madina', 4],
    '02': ['clinique-ville-verte', 12],
    '03': ['al-madina', 21, '50% 0%'],
    '04': ['cil', 12],
    '05': ['cil', 2, '70% 50%'],
    '06': ['le-littoral', 3],
    '07': ['al-quods', 6],
    '08': ['les-lumieres', 12],
    '09': ['le-littoral', 12],
    '10': ['les-lumieres', 4],
    '11': ['clinique-al-amal', 6],
    '12': ['hopital-mohammed-vi-mdiq', 8], // à remplacer : mezzanine
    '13': ['castilla', 4],
    '14': ['stendhal', 5],
    '15': ['radiopole', 1],
    '16': ['riverside', 6], // à remplacer : renfort de dalle
    '17': ['chu-agadir', 3], // à remplacer : étude de renforcement
    '18': ['al-madina', 11],
  },
  dialyse: {
    '01': ['al-madina', 7],
    '02': ['clinique-ville-verte', 10],
    '03': ['dialyse-deroua', 8],
    '04': ['dialyse-deroua', 11, '75% 50%'],
    '05': ['cil', 2, '70% 50%'],
    '06': ['dialyse-deroua', 6, '50% 0%'],
    '07': ['dialyse-deroua', 12],
    '08': ['chu-oujda', 11, '75% 50%'],
    '09': ['riverside', 7],
    '10': ['dialyse-deroua', 4],
    '11': ['clinique-mesbahi', 1],
    '12': ['dialyse-deroua', 3],
    '13': ['cil', 5, '100% 50%'],
    '14': ['clinique-mesbahi', 8],
  },
  clinique: {
    '01': ['poste-mt', 3],
    '02': ['clinique-ville-verte', 12],
    '03': ['castilla', 8],
    '04': ['dakhla', 3, '100% 50%'],
    '05': ['clinique-ville-verte', 6, '100% 50%'],
    '06': ['dakhla', 1, '100% 50%'],
    '07': ['clinique-mesbahi', 12],
    '08': ['clinique-ville-verte', 4, '30% 0%'],
    '09': ['clinique-ville-verte', 11], // à remplacer : désenfumage
    '10': ['dialyse-deroua', 11, '75% 50%'],
    '11': ['clinique-mesbahi', 11],
    '12': ['stendhal', 2],
    '13': ['cil', 12],
    '14': ['clinique-ville-verte', 3],
    '15': ['le-littoral', 12],
    '16': ['clinique-mesbahi', 10],
    '17': ['cil', 3],
    '18': ['radiopole', 20],
    '19': ['clinique-ville-verte', 9],
    '20': ['clinique-ville-verte', 1, '0% 50%'],
    '21': ['cil', 2], // à remplacer : monte-malades
    '22': ['cil', 5, '100% 50%'],
  },
};

export function lotCover(guide: string, lotId: string): { image: ImageMetadata; alt: string; position: string } {
  const cover = covers[guide]?.[lotId];
  if (!cover) throw new Error(`Photo de carte manquante : ${guide} ${lotId}`);
  const [slug, index, position = '50% 50%'] = cover;
  const project = projects.find((p) => p.slug === slug);
  const image = project?.photos[index - 1];
  const caption = project?.story.captions[index];
  if (!project || !image || !caption) throw new Error(`Photo ${index} introuvable pour « ${slug} »`);
  return { image, alt: `${caption} — ${project.name}`, position };
}
