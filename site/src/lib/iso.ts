// Petit moteur isométrique : produit, à la compilation, le SVG d'une maquette de bâtiment.
// x va vers la droite, y vers l'avant, z vers le haut ; une unité ≈ un mètre et demi.
const U = 40, C = 0.866;
type Tone = 'wall' | 'slab' | 'machine' | 'dark' | 'accent' | 'wood' | 'soft' | 'glass' | 'plant' | 'steel' | 'duct';

export const at = (x: number, y: number, z = 0): [number, number] => [(x - y) * C * U, (x + y) * 0.5 * U - z * U];
const poly = (points: [number, number][], cls: string) => `<path class="${cls}" d="M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z"/>`;
/** Pavé : seules ses trois faces visibles sont dessinées. */
export const box = (x: number, y: number, z: number, w: number, d: number, h: number, tone: Tone) =>
  poly([at(x, y + d, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x, y + d, z + h)], `${tone} f`) +
  poly([at(x + w, y, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x + w, y, z + h)], `${tone} s`) +
  poly([at(x, y, z + h), at(x + w, y, z + h), at(x + w, y + d, z + h), at(x, y + d, z + h)], `${tone} t`);
export const ground = (x: number, y: number, z: number, w: number, d: number, cls: string) => poly([at(x, y, z), at(x + w, y, z), at(x + w, y + d, z), at(x, y + d, z)], cls);
/** Disque posé sur une face tournée vers la droite (tunnel d'un scanner). */
const disc = (x: number, y: number, z: number, r: number, cls: string) => poly(Array.from({ length: 32 }, (_, i) => at(x, y + r * Math.cos((i * Math.PI) / 16), z + r * Math.sin((i * Math.PI) / 16))), cls);
/** Texte couché sur le sol, ou dressé sur une face avant. */
export const floorText = (x: number, y: number, text: string, size = 14) => { const [a, b] = at(x, y); return `<text class="floor-name" transform="matrix(${C} .5 ${-C} .5 ${a.toFixed(1)} ${b.toFixed(1)})" font-size="${+size.toFixed(1)}">${text}</text>`; };
export const signText = (x: number, y: number, z: number, text: string, size = 11) => { const [a, b] = at(x, y, z); return `<text class="sign-name" transform="matrix(${C} .5 0 1 ${a.toFixed(1)} ${b.toFixed(1)})" font-size="${+size.toFixed(1)}">${text}</text>`; };

const plant = (x: number, y: number) => box(x, y, 0, 0.24, 0.24, 0.2, 'soft') + box(x - 0.05, y - 0.05, 0.2, 0.34, 0.34, 0.42, 'plant');
const gantry = (x: number, y: number, w: number, d: number, h: number, r: number) =>
  box(x, y, 0, w, d, h, 'machine') + disc(x + w, y + d / 2, h * 0.53, r * 1.28, 'ring') + disc(x + w, y + d / 2, h * 0.53, r, 'bore');

const steps = (x: number, y: number, n = 6) => Array.from({ length: n }, (_, i) => box(x + i * 0.23, y, 0, 0.23, 0.7, 0.14 + (n - 1 - i) * 0.15, 'wood')).join('');
/** Lit, tête contre le mur du fond. */
const bed = (x: number, y: number) => box(x, y, 0, 0.62, 0.08, 0.62, 'wood') + box(x, y + 0.08, 0, 0.62, 1.3, 0.3, 'machine') + box(x + 0.03, y + 0.12, 0.3, 0.56, 1.22, 0.09, 'accent') + box(x + 0.1, y + 0.16, 0.39, 0.42, 0.26, 0.07, 'machine');
const desk = (x: number, y: number) => box(x, y, 0, 1.15, 0.5, 0.4, 'wood') + box(x + 0.25, y + 0.17, 0.4, 0.5, 0.06, 0.32, 'dark');
/** Cage d'ascenseur et ses portes. */
const shaft = (x: number, y: number) => box(x, y, 0, 1.05, 1, 1.55, 'machine') + box(x + 0.16, y + 1, 0, 0.35, 0.04, 1.1, 'dark') + box(x + 0.54, y + 1, 0, 0.35, 0.04, 1.1, 'dark') + box(x + 0.38, y + 1, 1.24, 0.3, 0.04, 0.14, 'accent');

/** Mobilier et équipements de chaque pièce ; x, y = angle du fond, w = largeur. */
export const furniture: Record<string, (x: number, y: number, w: number) => string> = {
  scanner: (x, y) => gantry(x + 0.5, y + 0.5, 0.5, 1.35, 1.2, 0.34) + box(x + 1.02, y + 0.98, 0, 1.45, 0.4, 0.4, 'machine') + box(x + 0.95, y + 1, 0.4, 1.5, 0.36, 0.08, 'accent'),
  radio: (x, y) => box(x + 0.45, y + 0.3, 0, 0.22, 0.22, 1.25, 'machine') + box(x + 0.75, y + 0.85, 0, 1.6, 0.6, 0.38, 'machine') + box(x + 0.75, y + 0.9, 0.38, 1.6, 0.5, 0.07, 'accent') + box(x + 1.35, y + 0.35, 0, 0.2, 0.2, 1.3, 'machine') + box(x + 1.28, y + 0.45, 1.05, 0.34, 0.6, 0.26, 'dark'),
  mammo: (x, y) => box(x + 0.6, y + 0.55, 0, 0.6, 0.5, 0.12, 'dark') + box(x + 0.68, y + 0.6, 0.12, 0.32, 0.36, 1.15, 'machine') + box(x + 0.98, y + 0.58, 0.62, 0.42, 0.4, 0.09, 'accent') + box(x + 0.98, y + 0.58, 0.98, 0.42, 0.4, 0.22, 'machine') + box(x + 1.95, y + 0.75, 0, 0.55, 0.5, 0.5, 'wood') + box(x + 2.05, y + 0.95, 0.5, 0.36, 0.06, 0.3, 'dark'),
  irm: (x, y) => gantry(x + 0.4, y + 0.35, 1, 1.6, 1.4, 0.36) + box(x + 1.42, y + 0.92, 0, 1.2, 0.46, 0.42, 'machine') + box(x + 1.38, y + 0.95, 0.42, 1.24, 0.4, 0.08, 'accent'),
  accueil: (x, y, w) => box(x + 0.35, y + 0.35, 0, 1.5, 0.42, 0.5, 'wood') + box(x + 0.35, y + 0.3, 0.5, 1.5, 0.5, 0.06, 'machine') + box(x + 2.2, y + 0.3, 0, 1.2, 0.2, 0.42, 'accent') + box(x + 2.2, y + 0.45, 0, 1.2, 0.4, 0.22, 'accent') + plant(x + w - 0.45, y + 0.35),
  bureau: (x, y) => box(x + 0.4, y + 0.55, 0, 1.15, 0.5, 0.4, 'wood') + box(x + 0.65, y + 0.72, 0.4, 0.5, 0.06, 0.32, 'dark') + box(x + 1.5, y + 0.25, 0, 0.26, 0.26, 0.3, 'soft'),
  sanitaires: (x, y) => box(x + 0.35, y + 0.35, 0, 0.34, 0.5, 0.26, 'machine') + box(x + 0.9, y + 0.25, 0, 0.06, 0.85, 0.65, 'soft') + box(x + 1.15, y + 0.3, 0, 0.6, 0.34, 0.42, 'machine'),
  technique: (x, y) => [0, 1, 2].map((i) => box(x + 0.32 + i * 0.5, y + 0.3, 0, 0.42, 0.42, 0.95, 'dark')).join(''),
  escalier: (x, y) => steps(x + 0.35, y + 0.35),
  // Dialyse
  dialyse: (x, y) => [0, 1, 2, 3].map((i) => bed(x + 0.3 + i * 1.15, y + 0.3) + box(x + 1.02 + i * 1.15, y + 0.4, 0, 0.26, 0.32, 0.72, 'machine') + box(x + 1.02 + i * 1.15, y + 0.4, 0.72, 0.26, 0.32, 0.22, 'dark')).join(''),
  consultation: (x, y) => bed(x + 0.35, y + 0.3) + desk(x + 1.35, y + 0.9) + box(x + 1.75, y + 1.65, 0, 0.3, 0.3, 0.3, 'soft'),
  ascenseur: (x, y) => shaft(x + 0.4, y + 0.35) + steps(x + 0.3, y + 1.75),
  niveaux: (x, y) => steps(x + 0.3, y + 0.35) + box(x + 1.95, y + 0.3, 0, 0.1, 0.1, 0.7, 'dark') + box(x + 3.35, y + 0.3, 0, 0.1, 0.1, 0.7, 'dark') + box(x + 1.95, y + 1.15, 0, 0.1, 0.1, 0.7, 'dark') + box(x + 3.35, y + 1.15, 0, 0.1, 0.1, 0.7, 'dark') + box(x + 1.85, y + 0.25, 0.7, 1.7, 1.05, 0.1, 'machine') + box(x + 2.2, y + 0.4, 0.8, 0.9, 0.35, 0.25, 'accent'),
  groupe: (x, y) => box(x + 0.4, y + 0.35, 0, 1.75, 0.85, 0.1, 'dark') + box(x + 0.48, y + 0.4, 0.1, 1.6, 0.75, 0.72, 'accent') + box(x + 0.7, y + 0.6, 0.82, 0.18, 0.18, 0.35, 'dark') + box(x + 2.35, y + 0.4, 0, 0.36, 0.4, 0.95, 'machine'),
  // Clinique
  radiologie: (x, y, w) => furniture.scanner(x, y, w),
  bloc: (x, y) => box(x + 0.5, y + 0.45, 0, 0.55, 0.45, 0.62, 'machine') + box(x + 0.55, y + 0.55, 0.62, 0.45, 0.06, 0.34, 'dark') + box(x + 1.35, y + 0.4, 0, 0.24, 0.24, 1.5, 'machine') + box(x + 2.15, y + 1.2, 0, 0.45, 0.32, 0.4, 'dark') + box(x + 1.5, y + 1.05, 0.4, 1.75, 0.6, 0.12, 'accent') + box(x + 1.55, y + 0.46, 1.38, 1, 0.12, 0.08, 'machine') + box(x + 2.15, y + 0.75, 1.25, 0.62, 0.62, 0.09, 'machine') + box(x + 3.75, y + 0.5, 0, 0.6, 1.2, 0.45, 'machine') + box(x + 3.8, y + 0.55, 0.45, 0.5, 1.1, 0.05, 'dark'),
  chambres: (x, y) => bed(x + 0.45, y + 0.3) + box(x + 1.25, y + 0.35, 0, 0.32, 0.32, 0.32, 'wood') + box(x + 1.85, y + 0.25, 0, 0.06, 1.35, 0.75, 'soft') + bed(x + 2.3, y + 0.3) + box(x + 3.1, y + 0.35, 0, 0.32, 0.32, 0.32, 'wood'),
  levage: (x, y) => shaft(x + 0.3, y + 0.35) + shaft(x + 1.55, y + 0.35) + box(x + 0.75, y + 1.7, 0, 0.08, 0.5, 0.28, 'dark') + box(x + 2, y + 1.7, 0, 0.08, 0.5, 0.28, 'dark') + box(x + 0.6, y + 1.65, 0.28, 1.65, 0.6, 0.14, 'machine') + box(x + 0.65, y + 1.7, 0.42, 1.55, 0.5, 0.07, 'accent'),
  consultations: (x, y) => desk(x + 0.45, y + 0.55) + box(x + 1.9, y + 0.35, 0, 0.6, 0.85, 0.36, 'machine') + box(x + 1.93, y + 0.38, 0.36, 0.54, 0.79, 0.07, 'accent'),
};
