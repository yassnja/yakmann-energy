// Contenu éditorial des pages de réalisations.
// Les légendes décrivent ce qui est visible sur chaque photo du dossier de références ;
// elles n'ajoutent ni chiffre, ni client, ni périmètre contractuel qui ne figure pas
// dans la présentation. Les prestations associées (`services`) correspondent aux
// ouvrages identifiables sur les photos et renvoient aux pages /prestations/.
// Les numéros de photos suivent l'ordre des fichiers (01.jpg = 1).

import type { ServiceSlug } from './services';

export interface ProjectChapter {
  title: string;
  text: string;
  photos: number[];
}

export interface ProjectStory {
  summary: string;
  services: ServiceSlug[];
  chapters: ProjectChapter[];
  captions: Record<number, string>;
  /** Logo du centre (fichier de src/assets/project-logos/), affiché près du titre. */
  logo?: string;
  /** Perspective 3D (avant) mise en regard de la photo livrée (après). */
  compare?: { before: number; after: number; label: string; stage?: string }[];
  /** Photos remplacées par une version améliorée fournie par le client ('all' ou numéros). */
  clientEnhanced?: 'all' | number[];
}

export const projectStories: Record<string, ProjectStory> = {
  'hopital-mohammed-vi-mdiq': {
    clientEnhanced: 'all',
    summary:
      'Aménagement d’une salle IRM et de ses circulations dans un hôpital public : habillage bois rythmé, faux plafonds lumineux et sols clairs pour un parcours patient lisible et apaisant.',
    services: ['menuiserie-bois', 'platre-ba13', 'revetement-sol', 'electricite', 'climatisation-vmc'],
    chapters: [
      { title: 'La salle IRM', text: 'L’appareil sous un plafond lumineux, la commande derrière son hublot.', photos: [1, 2, 10] },
      { title: 'Les circulations', text: 'Des lames bois en diagonale guident le regard vers les salles.', photos: [6, 3, 4, 5, 7] },
      { title: 'Le chantier', text: 'De la pose des plafonds lumineux aux dernières finitions.', photos: [9, 8, 11] },
    ],
    captions: {
      1: 'Salle IRM sous plafond lumineux à motif palmier',
      2: 'Salle IRM : hublot de la salle de commande',
      3: 'Couloir : habillage bois en lames obliques et plafond lumineux',
      4: 'Détail des lames bois sous le plafond lumineux',
      5: 'Circulation, poste d’accueil et sol effet marbre',
      6: 'Perspective du couloir et plafond lumineux végétal',
      7: 'Porte bois et sol effet marbre',
      8: 'Chantier : travaux dans la circulation',
      9: 'Pose des dalles du plafond lumineux',
      10: 'Installation de l’appareil, faux plafond ouvert',
      11: 'Fin de chantier : habillage bois posé sous le plafond lumineux',
    },
  },

  'chu-agadir': {
    clientEnhanced: 'all',
    summary:
      'Un plateau d’imagerie hospitalier : deux salles IRM, deux salles de cathétérisme, deux salles de mammographie et une salle de panoramique dentaire, préparées pour l’arrivée des équipements.',
    services: ['electricite', 'plombage-radiologie', 'platre-ba13', 'peinture', 'revetement-sol', 'menuiserie-bois', 'climatisation-vmc'],
    chapters: [
      { title: 'Salles IRM', text: 'De l’arrivée de l’aimant à la salle équipée.', photos: [2, 1, 3, 4] },
      { title: 'Cathétérisme', text: 'Des salles interventionnelles sous plafond lumineux.', photos: [9, 10, 11] },
      { title: 'Mammographie', text: 'Des fresques murales pour adoucir l’examen.', photos: [7, 8] },
      { title: 'Finitions & circulations', text: 'Portes, paillasses et éclairage indirect.', photos: [6, 5] },
    ],
    captions: {
      1: 'Salle IRM en cours d’équipement',
      2: 'IRM en place sous plafond lumineux, raccordements en cours',
      3: 'Arrivée de l’aimant IRM sous protection',
      4: 'Salle IRM : finitions murales et attentes électriques',
      5: 'Porte de salle et habillage en cours de finition',
      6: 'Circulation technique, paillasses et éclairage indirect',
      7: 'Salle de mammographie : fresque murale, équipement sous protection',
      8: 'Seconde salle de mammographie et fresque murale',
      9: 'Salle de cathétérisme sous plafond lumineux',
      10: 'Arceau de cathétérisme et bras plafonniers',
      11: 'Salle de cathétérisme, vue d’ensemble',
    },
  },

  cnss: {
    summary:
      'Un programme mené sur le réseau CNSS dans neuf sites, aux côtés de Siemens Healthineers : salles scanner et IRM habillées de bois sous plafond lumineux, portes plombées et accompagnement de la mise en place des équipements.',
    services: ['plombage-radiologie', 'menuiserie-bois', 'electricite', 'platre-ba13', 'revetement-sol'],
    clientEnhanced: 'all',
    chapters: [
      { title: 'Les salles livrées', text: 'Habillage bois, plafonds lumineux et accès signalés.', photos: [4, 5, 7, 1] },
      { title: 'L’arrivée des équipements', text: 'Mise en place de l’aimant IRM jusqu’à la salle.', photos: [3, 2] },
      { title: 'Le chantier', text: 'Atelier sur place et pose des habillages bois.', photos: [8, 6] },
    ],
    captions: {
      1: 'Salle habillée de bois : porte plombée et hublot de commande',
      2: 'Aimant IRM installé, encore sous protection',
      3: 'Mise en place de l’aimant IRM',
      4: 'Salle scanner sous plafond lumineux',
      5: 'Scanner, habillage bois et plafond lumineux',
      6: 'Salle habillée de lames bois, avant l’installation de l’équipement',
      7: 'Porte plombée signalée, salle scanner en arrière-plan',
      8: 'Atelier de chantier : préparation de l’habillage bois',
    },
  },

  'chu-oujda': {
    clientEnhanced: 'all',
    summary:
      'Une salle de cathétérisme et sa salle de commande : habillages muraux, sol continu, menuiseries à large passage et vitrage de contrôle sur la salle d’intervention.',
    services: ['plombage-radiologie', 'revetement-sol', 'menuiserie-bois', 'platre-ba13', 'electricite', 'climatisation-vmc'],
    chapters: [
      { title: 'La salle d’intervention', text: 'Un volume dégagé autour de l’arceau et des bras plafonniers.', photos: [2, 1, 3, 5, 12, 6] },
      { title: 'La salle de commande', text: 'Le contrôle visuel direct sur la salle.', photos: [4, 7] },
      { title: 'Habillages & accès', text: 'Panneaux muraux, trappes de visite et portes bois.', photos: [9, 10, 11, 8] },
    ],
    captions: {
      1: 'Salle de cathétérisme : arceau et écrans plafonniers',
      2: 'Vue d’ensemble de la salle, sol bleu continu',
      3: 'Arceau, table et bras de suspension',
      4: 'Salle de commande et vitrage de contrôle',
      5: 'Salle d’intervention et rails plafonniers',
      6: 'Baies vitrées de la salle et occultations',
      7: 'Poste de commande en cours d’installation',
      8: 'Circulation et portes bois',
      9: 'Habillage mural et trappes de visite',
      10: 'Panneaux muraux et accès à la salle',
      11: 'Sas et porte bois à large passage',
      12: 'Salle de cathétérisme, vue depuis l’entrée',
    },
  },

  'clinique-ville-verte': {
    summary:
      'Une clinique multidisciplinaire : blocs opératoires, chambres d’hospitalisation et installation d’un système de mise en sécurité incendie (SMSI), de l’accueil aux réseaux de sécurité.',
    clientEnhanced: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13],
    services: ['desenfumage-smsi', 'revetement-mural-bloc', 'sol-conducteur-bloc', 'electricite', 'menuiserie-aluminium', 'menuiserie-bois', 'platre-ba13'],
    chapters: [
      { title: 'Le bâtiment', text: 'Une façade en résille et un accès éclairé.', photos: [9, 2] },
      { title: 'Blocs opératoires', text: 'Bras plafonniers, scialytiques et revêtements de bloc.', photos: [3, 7] },
      { title: 'Hospitalisation', text: 'Des chambres équipées, chaleureuses et faciles d’entretien.', photos: [6] },
      { title: 'Mise en sécurité incendie', text: 'Modules d’asservissement, alimentations et câblage soigné sur chemins de câbles.', photos: [12, 10, 11, 13] },
      { title: 'Accueil & circulations', text: 'De l’accueil aux circulations colorées.', photos: [1, 8, 5, 4] },
    ],
    captions: {
      1: 'Accueil et cloisons vitrées',
      2: 'Accès de la clinique et rampe éclairée',
      3: 'Bloc opératoire : bras plafonniers et scialytiques',
      4: 'Tabliers de radioprotection sur mur couleur',
      5: 'Circulation : portes coulissantes à hublot',
      6: 'Chambre d’hospitalisation : habillage bois et gaine tête de lit',
      7: 'Bloc opératoire, tables et éclairage opératoire',
      8: 'Circulation et attente : assises colorées et main courante',
      9: 'Façade de la clinique',
      10: 'Coffrets d’asservissement sur chemins de câbles',
      11: 'Module d’asservissement et boîte de raccordement',
      12: 'Local SMSI : modules, coffrets et câblage',
      13: 'Alimentations du système de mise en sécurité incendie',
    },
  },

  'clinique-mesbahi': {
    clientEnhanced: 'all',
    logo: 'clinique-mesbahi.png',
    summary:
      'Une clinique neuve à El Jadida, de la perspective architecturale à la livraison : blocs, réseaux électriques et secours, traitement d’air en toiture et plateaux prêts à être équipés.',
    services: ['electricite', 'traitement-air', 'climatisation-vmc', 'platre-ba13', 'revetement-sol', 'menuiserie-bois'],
    compare: [{ before: 3, after: 2, label: 'Façade' }],
    chapters: [
      { title: 'Le bâtiment', text: 'La façade livrée, fidèle à la perspective.', photos: [1, 2] },
      { title: 'Blocs & salles d’intervention', text: 'Bras plafonniers et éclairage chirurgical en place.', photos: [11, 7, 4, 10] },
      { title: 'Énergie & secours', text: 'Armoires électriques et groupe électrogène.', photos: [8, 9, 5] },
      { title: 'Traitement d’air', text: 'Un réseau de gaines en toiture.', photos: [12] },
      { title: 'Les plateaux', text: 'Circulations et plateaux en fin de travaux.', photos: [13, 6] },
    ],
    captions: {
      1: 'Façade livrée et accès principal',
      2: 'Façade et emmarchement',
      3: 'Perspective 3D de la façade',
      4: 'Salle en préparation : bras plafonniers installés',
      5: 'Raccordement d’une armoire électrique',
      6: 'Circulation et portes de service',
      7: 'Salle d’intervention : bras et scialytique',
      8: 'Groupe électrogène de secours',
      9: 'Armoire électrique en cours de câblage',
      10: 'Accès au bloc par porte automatique',
      11: 'Salle opératoire et éclairage chirurgical',
      12: 'Gaines de traitement d’air en toiture',
      13: 'Plateau en fin de travaux',
    },
  },

  'clinique-riviera': {
    clientEnhanced: 'all',
    summary:
      'Un service de radiologie au sein d’une clinique casablancaise : un couloir signé par un habillage bois sombre, une salle scanner claire et protégée, et sa salle de commande.',
    services: ['plombage-radiologie', 'menuiserie-bois', 'revetement-sol', 'platre-ba13', 'electricite', 'climatisation-vmc'],
    chapters: [
      { title: 'Le parcours', text: 'Un habillage bois continu qui identifie le service.', photos: [5, 1, 6, 7] },
      { title: 'Salle scanner', text: 'Murs protégés, commande vitrée, accès à large passage.', photos: [2, 3, 4] },
    ],
    captions: {
      1: 'Habillage bois et signalétique « Scanner »',
      2: 'Salle scanner',
      3: 'Salle scanner, vue d’ensemble et murs protégés',
      4: 'Salle de commande, hublot et accès au scanner',
      5: 'Circulation « Radiologie » habillée de bois',
      6: 'Habillage bois continu du couloir',
      7: 'Porte vers la salle de radiographie',
    },
  },

  'clinique-al-amal': {
    summary:
      'Un chantier technique au cœur de l’imagerie : installation du scanner, portes plombées, alimentation des salles et mesures de terre avant mise en service.',
    clientEnhanced: 'all',
    services: ['electricite', 'plombage-radiologie', 'menuiserie-bois'],
    chapters: [
      { title: 'Salle scanner', text: 'Fixation, raccordements et mise en place.', photos: [7, 4, 9] },
      { title: 'Électricité & mesures', text: 'Coffret de commande, local technique et contrôle de la terre.', photos: [2, 3, 1] },
      { title: 'Protection & chantier', text: 'Portes plombées et préparation des supports.', photos: [5, 8, 6] },
    ],
    captions: {
      1: 'Mesure de résistance de terre',
      2: 'Coffret de commande : arrêt, défaut, marche',
      3: 'Local technique et alimentation',
      4: 'Raccordements internes du scanner',
      5: 'Porte plombée et consignes de sécurité',
      6: 'Salle en cours de travaux',
      7: 'Scanner : statif fixé au sol',
      8: 'Préparation des supports avant habillage',
      9: 'Scanner sous protection, en attente d’installation',
    },
  },

  'al-hadika': {
    summary:
      'Un centre complet, de la façade aux salles d’examen : IRM sous plafond lumineux, scanner, radiographie, mammographie et échographie, autour d’un escalier métallique et d’un jardin intérieur.',
    services: ['construction-metallique', 'plombage-radiologie', 'menuiserie-bois', 'menuiserie-aluminium', 'platre-ba13', 'revetement-sol', 'electricite', 'climatisation-vmc'],
    chapters: [
      { title: 'Accueil & jardin', text: 'Une façade identifiable, un accueil clair, la végétation sous l’escalier.', photos: [3, 1, 5, 6] },
      { title: 'L’espace IRM', text: 'Signalétique, accès contrôlé et salle sous ciel lumineux.', photos: [8, 2, 4] },
      { title: 'Les salles d’examen', text: 'Scanner, radiographie, mammographie et échographie.', photos: [12, 11, 7, 10, 9] },
    ],
    captions: {},
  },

  castilla: {
    clientEnhanced: 'all',
    summary:
      'Un centre d’imagerie à Tanger livré dans ses moindres détails : accueil signé, salles IRM et scanner, mammographie, échographie et espaces médicaux.',
    services: ['menuiserie-bois', 'menuiserie-aluminium', 'platre-ba13', 'revetement-sol', 'plombage-radiologie', 'peinture', 'electricite', 'climatisation-vmc'],
    chapters: [
      { title: 'Accueil', text: 'Bois, végétal et une touche de rouge pour l’identité.', photos: [14, 1, 2, 5, 4] },
      { title: 'IRM & scanner', text: 'L’imagerie lourde et son poste de commande.', photos: [10, 6, 3, 7] },
      { title: 'Salles d’examen', text: 'Mammographie et échographie.', photos: [13, 9, 15] },
      { title: 'Espaces médicaux', text: 'Interprétation et réunion.', photos: [11, 8, 12] },
    ],
    captions: {
      1: 'Accueil : habillage bois, logo et assise rouge',
      2: 'Accueil et vitrine végétalisée',
      3: 'Salle scanner',
      4: 'Circulation vitrée et éclairage indirect',
      5: 'Espace d’attente, papier peint végétal',
      6: 'Poste de commande et hublot sur la salle IRM',
      7: 'Scanner, vue d’ensemble',
      8: 'Salle d’interprétation',
      9: 'Salle d’échographie',
      10: 'Salle IRM',
      11: 'Plateau d’interprétation',
      12: 'Salle de réunion',
      13: 'Salle de mammographie',
      14: 'Façade et enseigne',
      15: 'Seconde salle d’échographie',
    },
  },

  'jnan-al-alia': {
    clientEnhanced: 'all',
    summary:
      'Un centre de radiologie aux finitions sobres : façade bilingue, attentes lumineuses, salles IRM, scanner et radiographie signalées et protégées.',
    services: ['plombage-radiologie', 'menuiserie-bois', 'platre-ba13', 'revetement-sol', 'peinture', 'electricite', 'climatisation-vmc'],
    chapters: [
      { title: 'Accueil & attente', text: 'De l’enseigne aux salons d’attente.', photos: [3, 2, 4, 5] },
      { title: 'Imagerie', text: 'IRM, scanner et radiographie derrière des portes signalées.', photos: [8, 1, 7, 6] },
    ],
    captions: {
      1: 'Salle scanner et signalétique de radioprotection',
      2: 'Accueil et espace d’attente',
      3: 'Façade et enseigne bilingue',
      4: 'Attente et calligraphie murale',
      5: 'Attente baignée de lumière',
      6: 'Salle de radiographie, vue depuis l’accès',
      7: 'Accès à la salle scanner',
      8: 'Salle IRM sous plafond lumineux',
    },
  },

  radiopole: {
    summary:
      'Du dessin à la réalité : un centre de radiologie au design affirmé, avec façade turquoise, accueil en courbe, lumière linéaire et habillages bois dans toutes les circulations.',
    services: ['menuiserie-bois', 'menuiserie-aluminium', 'platre-ba13', 'revetement-sol', 'peinture', 'plombage-radiologie', 'electricite'],
    clientEnhanced: 'all',
    compare: [
      { before: 2, after: 1, label: 'Façade' },
      { before: 7, after: 15, label: 'Accueil', stage: 'Fin de chantier' },
    ],
    chapters: [
      { title: 'Façade & accueil', text: 'Une vitrine turquoise, un comptoir sculpté, des lames lumineuses, le végétal.', photos: [1, 15, 10, 11, 19, 9] },
      { title: 'Les salles', text: 'Radiographie, mammographie et scanner.', photos: [3, 4, 12, 16, 6, 5, 22] },
      { title: 'Circulations & lumière', text: 'Éclairage indirect, bois et vitrages.', photos: [17, 20, 18, 8, 13, 14, 21] },
    ],
    captions: {
      1: 'Façade livrée : vitrine et jardinières',
      2: 'Perspective 3D de la façade',
      3: 'Salle de radiographie et éclairage linéaire',
      4: 'Salle de mammographie, sol à motif courbe',
      5: 'Poste de commande et hublot sur la salle scanner',
      6: 'Salle scanner en fin d’installation',
      7: 'Perspective 3D de l’accueil',
      8: 'Circulation et cloisons vitrées',
      9: 'Perspective 3D de l’accès scanner',
      10: 'Accueil : comptoir en courbe sous protection',
      11: 'Hall : baie vitrée et mur végétal',
      12: 'Mammographie et paravent',
      13: 'Circulation et plinthes couleur',
      14: 'Habillages bois et menuiseries décoratives',
      15: 'Comptoir d’accueil en courbe et lames lumineuses, en fin de chantier',
      16: 'Salle scanner',
      17: 'Escalier bois et ligne lumineuse',
      18: 'Couloir vitré et éclairage indirect',
      19: 'Cloison vitrée et mur végétal',
      20: 'Couloir bois et éclairage indirect',
      21: 'Salle d’interprétation',
      22: 'Poste de commande',
    },
  },

  stendhal: {
    clientEnhanced: 'all',
    logo: 'stendhal.png',
    summary:
      'Un centre où la lumière dessine l’espace : lignes lumineuses encastrées, bois en découpes obliques, escalier métallique suspendu et salles d’examen protégées.',
    services: ['menuiserie-bois', 'platre-ba13', 'construction-metallique', 'revetement-sol', 'plombage-radiologie', 'peinture', 'electricite'],
    chapters: [
      { title: 'Circulations', text: 'Un fil lumineux guide le patient.', photos: [7, 1, 4, 6] },
      { title: 'Plafonds & lumière', text: 'Faux plafonds, lignes encastrées, ciel lumineux.', photos: [2, 11, 9] },
      { title: 'Accueil & escalier', text: 'Marbre, miroir et métal.', photos: [3, 10, 5] },
      { title: 'Salles', text: 'Radiographie et postes de travail sur mesure.', photos: [12, 8] },
    ],
    captions: {
      1: 'Couloir bois et ligne lumineuse',
      2: 'Faux plafond : lignes lumineuses encastrées',
      3: 'Attente et colonne effet marbre',
      4: 'Habillage bois en découpes obliques',
      5: 'Escalier métallique suspendu',
      6: 'Circulation et portes bois',
      7: 'Perspective du couloir principal',
      8: 'Poste de travail sur mesure',
      9: 'Lames bois verticales et lumière',
      10: 'Hall et colonne miroir',
      11: 'Plafond lumineux en salle scanner',
      12: 'Salle de radiographie',
    },
  },

  'vital-radiology': {
    summary:
      'Un accueil qui marque : comptoir, mur à lames bois et suspensions annulaires, puis des salles scanner, radiographie et mammographie aux ambiances maîtrisées.',
    services: ['menuiserie-bois', 'platre-ba13', 'revetement-sol', 'menuiserie-aluminium', 'plombage-radiologie', 'electricite', 'climatisation-vmc'],
    clientEnhanced: 'all',
    chapters: [
      { title: 'Accueil', text: 'Bois, lumière et espace administratif.', photos: [9, 4] },
      { title: 'Attente', text: 'Assises colorées, sol marbre et vitrophanie.', photos: [6, 2, 5] },
      { title: 'Salles d’examen', text: 'Scanner, radiographie, mammographie et commande.', photos: [1, 7, 8, 3] },
    ],
    captions: {
      1: 'Salle scanner : habillage bois et split mural',
      2: 'Attente IRM : assises et mur bleu',
      3: 'Poste de commande et hublot de la salle',
      4: 'Espace administratif et impression',
      5: 'Attente et circulation vers les salles',
      6: 'Attente IRM et vitrophanie',
      7: 'Salle de radiographie',
      8: 'Mammographie et rétroéclairage',
      9: 'Accueil : comptoir, lames bois et suspensions annulaires',
    },
  },

  cil: {
    summary:
      'Une façade-signal en résille métallique et, derrière elle, un centre complet : IRM, scanner, radiographie, accueil bois et marbre, escaliers métalliques et sanitaires habillés de noyer.',
    services: ['construction-metallique', 'menuiserie-bois', 'menuiserie-aluminium', 'platre-ba13', 'revetement-sol', 'plomberie', 'plombage-radiologie', 'electricite'],
    clientEnhanced: 'all',
    chapters: [
      { title: 'La façade', text: 'Une résille métallique et une enseigne lumineuse.', photos: [8] },
      { title: 'Accueil & salons', text: 'Bois, marbre, suspensions et attente confortable.', photos: [9, 5, 15, 6] },
      { title: 'Imagerie', text: 'IRM, scanner et radiographie.', photos: [4, 1, 13, 10, 7] },
      { title: 'Circulations & finitions', text: 'Escaliers, circulations et sanitaires habillés de noyer.', photos: [3, 2, 14, 11, 12] },
    ],
    captions: {
      1: 'Salle scanner',
      2: 'Circulation, ascenseur et extincteur',
      3: 'Escalier et garde-corps métalliques',
      4: 'Salle IRM vue depuis le hublot de commande',
      5: 'Accueil : comptoir marbre et bois, ascenseur',
      6: 'Bureau médecin',
      7: 'Salle d’interprétation',
      8: 'Façade : résille métallique et enseigne',
      9: 'Accueil : lames bois, logo et suspensions',
      10: 'Salle de radiographie en cours d’installation',
      11: 'Blocs sanitaires et portes noyer',
      12: 'Sanitaires : lavabo, WC et carrelage marbre',
      13: 'Aimant IRM sous protection, plafond lumineux',
      14: 'Circulation vers les salles d’imagerie',
      15: 'Espace d’attente',
    },
  },

  'les-lumieres': {
    summary:
      'Le plombage dans toutes ses étapes : rouleaux de plomb, parois protégées, portes plombées signalées, puis des salles livrées pour le scanner, la radiographie et le panoramique dentaire.',
    clientEnhanced: 'all',
    services: ['plombage-radiologie', 'menuiserie-bois', 'platre-ba13', 'revetement-sol', 'peinture', 'electricite'],
    chapters: [
      { title: 'Le plombage', text: 'Du rouleau de plomb à la paroi protégée.', photos: [3, 4] },
      { title: 'Les salles', text: 'Équipements installés dans des volumes protégés.', photos: [5, 6, 7, 1, 2, 11, 9] },
      { title: 'Circulations', text: 'Portes plombées signalées, hublots et signalétique.', photos: [12, 14, 13, 8, 10] },
    ],
    captions: {
      1: 'Salle livrée avant la pose des équipements',
      2: 'Scanner en cours de montage',
      3: 'Rouleaux de plomb avant la pose',
      4: 'Parois plombées avant leur habillage',
      5: 'Salle scanner et hublot de commande',
      6: 'Salle de radiographie',
      7: 'Panoramique dentaire',
      8: 'Circulation, éclairage de sécurité et vestiaires',
      9: 'Poste de travail en cours d’installation',
      10: 'Vitrophanie de l’entrée',
      11: 'Raccordements de l’équipement',
      12: 'Portes plombées signalées : radiologie et scanner',
      13: 'Portes plombées protégées avant la livraison',
      14: 'Circulation, signalétique et hublot',
    },
  },

  'le-littoral': {
    summary:
      'La transformation d’un centre en activité, avec Oncorad Groupe : électricité, faux plafonds et peintures repris pas à pas, puis un accueil chaleureux et une salle scanner habillée de bois.',
    clientEnhanced: 'all',
    services: ['peinture', 'platre-ba13', 'revetement-sol', 'menuiserie-bois', 'electricite', 'climatisation-vmc'],
    chapters: [
      { title: 'L’accueil livré', text: 'Assises colorées, colonnes bleues et identité du centre.', photos: [8, 9, 4, 6] },
      { title: 'Salle scanner', text: 'Plafond lumineux et habillage bois.', photos: [13, 7, 5, 2] },
      { title: 'Le chantier', text: 'Électricité, plafonds et peintures repris pas à pas.', photos: [3, 1, 12, 11, 10] },
    ],
    captions: {
      1: 'Chantier : installation électrique dans l’accueil',
      2: 'Porte bois et porte plombée de la salle scanner',
      3: 'Pose du plafond lumineux',
      4: 'Attente : colonnes bleues et lignes lumineuses',
      5: 'Salle scanner : habillage bois en cours',
      6: 'Circulation : habillage mural bleu et blanc',
      7: 'Plafond lumineux et habillage bois',
      8: 'Espace d’attente et accueil',
      9: 'Secrétariat : claustra bois et cadres',
      10: 'Chantier : intervention en zone balisée',
      11: 'Reprise des habillages dans l’attente',
      12: 'Peinture en cours dans la circulation',
      13: 'Salle scanner livrée : plafond lumineux, soufflage et climatisation',
    },
  },

  'al-quods': {
    summary:
      'Un centre de radiologie construit de l’intérieur : parois plombées, sols techniques et finitions, jusqu’au montage du scanner et au panoramique dentaire.',
    clientEnhanced: 'all',
    services: ['plombage-radiologie', 'revetement-sol', 'platre-ba13', 'climatisation-vmc', 'electricite', 'menuiserie-bois'],
    chapters: [
      { title: 'Façade & circulations', text: 'Enseigne, marbre, huisseries bois et hublots.', photos: [7, 3, 1] },
      { title: 'Le plombage', text: 'Des parois protégées avant habillage.', photos: [8, 10, 9] },
      { title: 'Les salles', text: 'Sols techniques, habillages et équipements.', photos: [6, 4, 5, 2] },
    ],
    captions: {
      1: 'Circulation : accès à la salle de radiographie et hublot',
      2: 'Montage du scanner',
      3: 'Circulation en marbre jusqu’à l’entrée vitrée',
      4: 'Panoramique dentaire',
      5: 'Scanner sous protection',
      6: 'Salle livrée : sol PVC en remontée',
      7: 'Façade et enseigne',
      8: 'Paroi plombée en cours',
      9: 'Salle plombée et huisserie en attente',
      10: 'Angle plombé',
    },
  },

  riverside: {
    summary:
      'Un centre IRM et scanner à Salé : façade à lames métalliques, cage IRM, livraison de l’aimant, salles protégées et finitions colorées.',
    clientEnhanced: 'all',
    services: ['menuiserie-aluminium', 'construction-metallique', 'plombage-radiologie', 'peinture', 'revetement-sol', 'electricite', 'platre-ba13'],
    chapters: [
      { title: 'La façade', text: 'Des lames métalliques et une enseigne lumineuse.', photos: [9, 1] },
      { title: 'L’IRM', text: 'De la cage en montage à l’arrivée de l’aimant.', photos: [6, 16, 5, 4] },
      { title: 'Salles & technique', text: 'Radiographie, salles protégées, commande et coffrets.', photos: [14, 15, 2, 18, 12, 13] },
      { title: 'Accueil & finitions', text: 'Lumière, marbre et moulures.', photos: [10, 11, 3, 8, 17, 7] },
    ],
    captions: {
      1: 'Façade : enseigne lumineuse',
      2: 'Salle protégée, sol bleu et climatisation',
      3: 'Hall : sol effet marbre et mur vert',
      4: 'Cage IRM : panneaux',
      5: 'Cage IRM en cours de montage',
      6: 'Livraison de l’aimant IRM',
      7: 'Moulures sur mur bleu',
      8: 'Circulation et portes vitrées',
      9: 'Façade à lames métalliques',
      10: 'Accueil',
      11: 'Lames lumineuses',
      12: 'Poste de commande',
      13: 'Local technique et coffrets',
      14: 'Salle de radiographie',
      15: 'Radiographie sous protection',
      16: 'Aimant IRM avant introduction',
      17: 'Moulures et peinture',
      18: 'Salle et mur couleur',
    },
  },

  dakhla: {
    summary:
      'Un centre de radiologie à Khouribga : façade bardée qui affiche les examens, salles scanner, radiographie et panoramique dentaire protégées, circulations signalées et poste de surveillance.',
    clientEnhanced: 'all',
    services: ['menuiserie-aluminium', 'plombage-radiologie', 'menuiserie-bois', 'platre-ba13', 'revetement-sol', 'electricite'],
    chapters: [
      { title: 'Façade & accueil', text: 'Bardage, liste des examens et accueil livré.', photos: [6, 1] },
      { title: 'Les salles', text: 'Scanner, radiographie, panoramique et hublot de commande.', photos: [10, 4, 7, 5, 2] },
      { title: 'Circulations & technique', text: 'Signalétique, menuiseries bois et surveillance.', photos: [9, 8, 3] },
    ],
    captions: {
      1: 'Accueil livré : entrée vitrée, faux plafond et spots',
      2: 'Hublot de commande et arrêt d’urgence',
      3: 'Poste de surveillance vidéo',
      4: 'Salle scanner et habillage mural',
      5: 'Panoramique dentaire',
      6: 'Façade : bardage et liste des examens',
      7: 'Salle de radiographie',
      8: 'Signalétique des sanitaires et huisseries bois',
      9: 'Circulation : accès aux salles et signalétique rayons X',
      10: 'Salle scanner livrée',
    },
  },

  'al-madina': {
    summary:
      'Des salles protégées et habillées pour le scanner, la radiographie et la mammographie, avec tableaux électriques câblés et contrôle des installations avant mise en service.',
    clientEnhanced: 'all',
    services: ['plombage-radiologie', 'electricite', 'platre-ba13', 'climatisation-vmc'],
    chapters: [
      { title: 'La façade', text: 'De jour en chantier, de nuit en service.', photos: [13, 14] },
      { title: 'Plombage & habillage', text: 'Parois plombées puis panneaux d’habillage.', photos: [8, 22, 16, 1, 15, 17, 12, 18, 23, 3] },
      { title: 'Les salles', text: 'Scanner, radiographie et mammographe.', photos: [6, 2, 5, 20, 21] },
      { title: 'Électricité & essais', text: 'Tableaux câblés, passages de câbles et contrôle électrique.', photos: [19, 4, 7, 9, 10, 11] },
    ],
    captions: {
      1: 'Salle en cours d’habillage : panneaux et huisserie',
      2: 'Scanner et pose des luminaires',
      3: 'Rabotage d’une menuiserie',
      4: 'Tableau électrique : départs et répartiteurs',
      5: 'Mammographe',
      6: 'Scanner livré',
      7: 'Tableau électrique câblé',
      8: 'Paroi plombée avant habillage',
      9: 'Tranchées au sol pour le passage des câbles',
      10: 'Contrôle des dispositifs différentiels',
      11: 'Contrôleur d’installation et dossier d’essais',
      12: 'Salle habillée et luminaire',
      13: 'Façade et enseigne',
      14: 'Façade de nuit',
      15: 'Salle habillée et attentes électriques',
      16: 'Habillage mural grand format et hublot',
      17: 'Salle habillée avant revêtement de sol',
      18: 'Panneaux d’habillage et porte',
      19: 'Armoire électrique : protections et horloge',
      20: 'Salle de radiographie, équipement sous protection',
      21: 'Salle de radiographie : climatisation cassette et éclairage',
      22: 'Salle plombée, baie de porte et hublot',
      23: 'Salle habillée et attente électrique',
    },
  },

  'dialyse-deroua': {
    clientEnhanced: 'all',
    summary:
      'Un centre de dialyse aménagé du hall aux salles de traitement : accueil, circulations, postes de dialyse et alimentation de secours.',
    services: ['electricite', 'plomberie', 'platre-ba13', 'revetement-sol', 'peinture', 'climatisation-vmc'],
    chapters: [
      { title: 'Salles de dialyse', text: 'Des postes alignés dans des salles lumineuses.', photos: [6, 5, 9, 10] },
      { title: 'Accueil & circulations', text: 'Comptoir, hall, escalier et ascenseur.', photos: [8, 1, 12, 2, 4, 11] },
      { title: 'Le bâtiment', text: 'Enseigne et façade.', photos: [7, 3] },
    ],
    captions: {
      1: 'Comptoir d’accueil et circulation',
      2: 'Hall, ascenseur et escalier',
      3: 'Enseigne du centre',
      4: 'Escalier et attente',
      5: 'Salle de dialyse',
      6: 'Salle de dialyse, vue d’ensemble',
      7: 'Le bâtiment',
      8: 'Accueil',
      9: 'Postes de dialyse',
      10: 'Poste isolé',
      11: 'Circulation',
      12: 'Attente au pied de l’escalier',
    },
  },

  'poste-mt': {
    summary:
      'Un poste de transformation moyenne tension de 630 kVA : cellules MT, transformateur, départs basse tension et mise à la terre.',
    clientEnhanced: 'all',
    services: ['electricite'],
    chapters: [{ title: 'Le poste', text: 'Du transformateur aux cellules et à la terre.', photos: [3, 1, 2, 4] }],
    captions: {
      1: 'Cellules moyenne tension',
      2: 'Disjoncteur de tête et câbles de puissance',
      3: 'Transformateur 630 kVA et coffret de commande',
      4: 'Liaison à la terre',
    },
  },

  'tableaux-1600a': {
    summary: 'Le câblage de tableaux électriques jusqu’à 1600 A : jeux de barres cuivre, départs protégés, borniers repérés et façades signalées.',
    clientEnhanced: 'all',
    services: ['electricite'],
    chapters: [{ title: 'Les tableaux', text: 'Du jeu de barres aux façades.', photos: [6, 4, 2, 1, 3, 5] }],
    captions: {
      1: 'Bornier repéré et contrôle des phases',
      2: 'Disjoncteurs de départ',
      3: 'Façade d’armoire et appareils de mesure',
      4: 'Jeu de barres et raccordement de l’arrivée',
      5: 'Façade, voyants et signalisation du danger',
      6: 'Jeux de barres cuivre et répartiteurs',
    },
  },
};

/** Vrai si la photo n° `n` du projet est une version améliorée fournie par le client. */
export function isClientEnhanced(story: ProjectStory, n: number): boolean {
  return story.clientEnhanced === 'all' || (story.clientEnhanced?.includes(n) ?? false);
}
