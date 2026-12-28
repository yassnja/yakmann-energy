// Identity: footer of « MSI - DESIGNATION DES PRESTATIONS - CENTRE DE RADIOLOGIE.pdf ».
// Existing phone and project references remain from the original company material.
// Toute donnée ajoutée ici doit provenir d'un document fourni par l'entreprise.

export const company = {
  name: 'Medico Solution Invest',
  legalName: 'MEDICO SOLUTION INVEST',
  tagline: 'Travaux d’aménagement',
  phone: '+212 6 66 32 37 24',
  phoneHref: 'tel:+212666323724',
  email: 'medicosolutioninvest@gmail.com',
  address: {
    street: '56 Rue Ibn Al Ouannane, Aïn Sebaâ',
    city: 'Casablanca',
    country: 'Maroc',
  },
  // Identifiants figurant au pied des quatre pages du descriptif MSI.
  // Le RIB bancaire est volontairement exclu du site.
  legal: [
    { label: 'RC', value: '619619' },
    { label: 'IF', value: '60291324' },
    { label: 'ICE', value: '003468539000037' },
    { label: 'Patente', value: '30302049' },
  ],
} as const;

export interface ExpertiseDomain {
  id: string;
  title: string;
  lead: string;
  services: string[];
  proof?: string[];
  image: { project: string; index: number; alt: string };
}

// Les 15 prestations de la diapositive 4, regroupées par domaine.
export const expertises: ExpertiseDomain[] = [
  {
    id: 'energie',
    title: 'Courant fort & courant faible',
    lead: "L'alimentation des équipements d'imagerie, la distribution et les réseaux de sécurité, du poste de transformation jusqu'à la prise.",
    services: [
      'Électricité — courant fort (CFO) et courant faible (CFA)',
      'Système de désenfumage et asservissement SMSI',
    ],
    proof: ['Poste MT 630 kVA', 'Câblage de tableaux électriques jusqu’à 1600 A'],
    image: { project: 'tableaux-1600a', index: 6, alt: 'Jeu de barres et départs d’un tableau électrique de puissance jusqu’à 1600 A' },
  },
  {
    id: 'air',
    title: 'Climatisation, air & fluides',
    lead: 'Un air maîtrisé pour les patients, le personnel et des équipements sensibles à la chaleur.',
    services: ['Climatisation et VMC', 'Traitement d’air', 'Travaux de plomberie'],
    image: { project: 'clinique-mesbahi', index: 12, alt: 'Réseau de gaines de traitement d’air en toiture de la Clinique Mesbahi, El Jadida' },
  },
  {
    id: 'imagerie',
    title: 'Radioprotection & bloc opératoire',
    lead: 'Les ouvrages spécifiques au médical : protection au plomb, contrôle des fuites et revêtements techniques de bloc.',
    services: [
      'Plombage des salles de radiologie',
      'Contrôle des fuites de rayons X en salle de radiologie',
      'Revêtement mural de bloc opératoire',
      'Revêtement de sol conducteur de bloc opératoire',
    ],
    image: { project: 'clinique-mesbahi', index: 11, alt: 'Bloc opératoire livré : revêtements muraux et sol de bloc, bras plafonniers et éclairage opératoire, Clinique El Mesbahi, El Jadida' },
  },
  {
    id: 'finitions',
    title: 'Second œuvre & finitions',
    lead: 'Les corps d’état qui livrent un espace fini, cohérent et prêt à accueillir des patients.',
    services: [
      'Menuiserie bois',
      'Menuiserie aluminium',
      'Peinture',
      'Construction métallique',
      'Plâtre et BA13',
      'Revêtement de sol',
    ],
    image: { project: 'stendhal', index: 4, alt: 'Couloir habillé de bois et éclairage linéaire, Centre de radiologie Stendhal' },
  },
];

export const serviceCount = expertises.reduce((n, d) => n + d.services.length, 0);
