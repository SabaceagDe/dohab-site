/**
 * Réalisations : ce que le site public sait des pièces.
 * Les réalisations elles-mêmes (photos, textes, prix, publication) sont
 * gérées dans DO HAB Gestion (pointage.dohab.be/admin/realisations), qui
 * écrit dans la même base dohab-db. Le site les lit dans lib/vitrine.ts.
 */

export const ROOMS = ['cuisine', 'dressing', 'salon', 'bain', 'escalier'] as const;
export type Room = (typeof ROOMS)[number];

/** Clé de traduction du nom de chaque pièce (src/i18n/*.json). */
export const roomKey: Record<Room, string> = {
  cuisine: 'filter.kitchen',
  dressing: 'filter.dressing',
  salon: 'filter.living',
  bain: 'filter.bath',
  escalier: 'nav.stairs'
};

/** Ordre d'affichage des pièces dans la galerie « Toutes ». */
export const ROOM_ORDER: Room[] = ['cuisine', 'salon', 'dressing', 'bain', 'escalier'];
