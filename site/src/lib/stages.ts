// Les moments d'un chantier : une même salle, dessinée en volume du plan à la mise en service.
// Chaque fonction renvoie le contenu SVG d'un plateau (voir ProjectStages.astro).
import { at, box, furniture, ground } from './iso';

export type StageKind = 'plan' | 'structure' | 'reseaux' | 'energie' | 'air' | 'finitions' | 'service';
export type RoomKind = 'scanner' | 'dialyse' | 'bloc';

const W = 6, D = 3.2, H = 1.45;
export const stageView = '-124 -78 346 282';

const line = (points: [number, number, number][], cls: string) => `<path class="${cls}" pathLength="100" d="M${points.map((p) => at(...p).map((n) => n.toFixed(1)).join(' ')).join('L')}"/>`;
const dot = (x: number, y: number, z: number, r: number, cls: string) => { const [a, b] = at(x, y, z); return `<circle class="${cls}" cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${r}"/>`; };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const slab = (cls = 'slab') => box(0, 0, -0.16, W, D, 0.16, 'slab') + (cls === 'slab' ? '' : ground(0, 0, 0, W, D, cls));
const grid = (step: number, cls: string) =>
  range(Math.round(W / step) - 1).map((i) => line([[(i + 1) * step, 0, 0], [(i + 1) * step, D, 0]], cls)).join('') +
  range(Math.round(D / step) - 1).map((i) => line([[0, (i + 1) * step, 0], [W, (i + 1) * step, 0]], cls)).join('');
/** Murs du fond ; `tone` règle leur opacité selon l'étape. */
const walls = (cls: string) => `<g class="${cls}">${box(0, 0, 0, W, 0.12, H, 'wall')}${box(0, 0.12, 0, 0.12, D - 0.12, H, 'wall')}</g>`;
const door = (cls: string) => `<path class="${cls}" d="M${[[4.7, 0], [5.5, 0], [5.5, 1.12], [4.7, 1.12]].map(([x, z]) => at(x, 0.13, z).map((n) => n.toFixed(1)).join(' ')).join('L')}Z"/>`;
const lights = () => [0.9, 2.7, 4.5].map((x) => ground(x, 1.1, H + 0.12, 1.1, 0.8, 'lamp')).join('');
const cables = () =>
  line([[0.13, D, 1.2], [0.13, 0.13, 1.2], [W, 0.13, 1.2]], 'tray') +
  [0.9, 2.2, 3.5].map((x) => line([[x, 0.13, 1.2], [x, 0.13, 0.35]], 'wire') + dot(x, 0.13, 0.35, 3, 'node')).join('') +
  line([[W, 0.13, 1.2], [0.13, 0.13, 1.2], [0.13, 2.2, 1.2], [0.13, 2.2, 0], [2.6, 2.2, 0], [2.6, 1.2, 0]], 'wire live') + dot(2.6, 1.2, 0, 4, 'node');
const pipes = () => line([[W, 2.75, 0], [3.4, 2.75, 0], [3.4, 0.13, 0], [3.4, 0.13, 0.6]], 'pipe') + dot(3.4, 0.13, 0.6, 3, 'node warm');
const ducts = () => box(0.12, 0.75, 1.12, W - 0.12, 0.34, 0.24, 'duct') + [1.1, 2.9, 4.7].map((x) => box(x, 1.09, 1.16, 0.3, 0.85, 0.16, 'duct') + ground(x - 0.12, 1.94, 1.1, 0.54, 0.44, 'vent') + line([[x + 0.15, 2.16, 1.05], [x + 0.15, 2.16, 0.4]], 'flow live')).join('');

export function stage(kind: StageKind, room: RoomKind): string {
  switch (kind) {
    case 'plan':
      return ground(0, 0, 0, W, D, 'sheet') + grid(0.4, 'fine') +
        line([[0.12, 0.12, 0], [W - 0.12, 0.12, 0], [W - 0.12, D - 0.12, 0], [0.12, D - 0.12, 0], [0.12, 0.12, 0]], 'draw live') +
        line([[4.4, 0.12, 0], [4.4, 1.1, 0]], 'draw') + line([[4.4, 2, 0], [4.4, D - 0.12, 0]], 'draw') + line([[4.4, 1.1, 0], [5.1, 1.35, 0], [5.3, 2, 0], [4.4, 2, 0]], 'thin') +
        line([[0, D + 0.3, 0], [W, D + 0.3, 0]], 'thin') + line([[0, D + 0.18, 0], [0, D + 0.42, 0]], 'thin') + line([[W, D + 0.18, 0], [W, D + 0.42, 0]], 'thin');
    case 'structure':
      return slab() + walls('solid') + door('hole') +
        [1.9, 3.9].map((x) => box(x, 0.12, 0, 0.14, 0.14, H, 'steel') + box(x, 0.12, H, 0.14, D - 0.12, 0.13, 'steel') + box(x, D - 0.14, 0, 0.14, 0.14, H, 'steel')).join('');
    case 'reseaux':
      return slab() + walls('ghost') + door('hole') + pipes() + cables() + ducts();
    case 'energie':
      return slab() + walls('ghost') + door('hole') + box(0.35, 0.3, 0, 0.45, 0.4, 0.95, 'steel') + box(0.85, 0.3, 0, 0.45, 0.4, 0.95, 'steel') + pipes() + cables();
    case 'air':
      return slab() + walls('ghost') + door('hole') + [0, 0.12, 0.24].map((z) => line([[0.13, D, 0.55 + z], [0.13, 0.13, 0.55 + z], [2.9 + z * 2, 0.13, 0.55 + z]], z ? 'pipe' : 'wire')).join('') + ducts();
    case 'finitions':
      return slab('floor') + grid(0.8, 'joint') + walls('done') + line([[0.13, D, 0.42], [0.13, 0.13, 0.42], [4.7, 0.13, 0.42]], 'band') + door('wood-door') + lights();
    case 'service':
      return slab('floor') + grid(0.8, 'joint') + walls('done') + line([[0.13, D, 0.42], [0.13, 0.13, 0.42], [4.7, 0.13, 0.42]], 'band') + (room === 'scanner' ? door('wood-door') : '') + furniture[room](room === 'scanner' ? 0.7 : 0.4, 0.35, W) + lights();
  }
}
