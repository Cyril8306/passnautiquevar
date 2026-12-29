// ============================================================
// Source unique des infos du site. Modifie ICI, ça se propage
// partout (header, footer, schema JSON-LD, barre de contact).
// Les champs marqués TODO attendent une validation de Cyril.
// ============================================================

export const site = {
  name: 'Pass Nautique Var',
  domain: 'https://www.passnautiquevar.fr',
  tagline: "Toutes les activités de l'Est-Var, un seul numéro : 07 69 95 38 31.",

  // Contact
  phone: '07 69 95 38 31',
  phoneIntl: '+33769953831',
  email: '', // TODO Cyril : adresse qui recevra les demandes de devis groupe (le bouton apparaît quand elle est remplie)

  // Réservation en ligne : coller ici le lien d'affiliation Regiondo de Cyril.
  // Vide = aucun bouton ni texte « en ligne » sur le site. Rempli = ils apparaissent partout, avec la mention du lien partenaire.
  regiondo: '',

  // Base principale : le lac de l'Aréna (décision de Cyril, 29/12/2026)
  place: "Lac de l'Aréna",
  street: '131 chemin du Lac',
  town: 'Roquebrune-sur-Argens',
  city: 'Roquebrune-sur-Argens',
  postal: '83520',
  region: 'Var',
  country: 'FR',

  // Coordonnées GPS du chemin du Lac (géocodeur IGN)
  geo: { lat: 43.4521, lng: 6.6317 },

  // Horaires du lac, publiés par le site officiel de la base : 10h-19h en juillet et août.
  // Ouvert d'avril à octobre ; les horaires hors été varient et se demandent par téléphone.
  hoursHuman: 'Tous les jours, de 10h à 19h en juillet et août',
  opening: { days: 'Mo,Tu,We,Th,Fr,Sa,Su', opens: '10:00', closes: '19:00' },

  // Itinéraire (ouvre Google Maps vers le lac)
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=131+chemin+du+Lac+83520+Roquebrune-sur-Argens',
};

// Villes couvertes (rayon d'achat) — sert au schema areaServed
// Doit correspondre exactement aux pages /activites-nautiques/[ville]/ publiées (site/src/data/villes.ts).
export const areaServed = [
  'Agay', 'Saint-Raphaël', 'Fréjus', 'Saint-Aygulf', 'Les Issambres',
  'Roquebrune-sur-Argens', 'Sainte-Maxime', 'Ramatuelle',
];

// Bandeau défilant — les activités phares
export const activities = [
  'Parc aquatique géant',
  'Parachute ascensionnel',
  'Ski nautique',
  'Wakeboard',
  'Bouées tractées',
  'Bateau sans permis',
  'Balade en bateau',
  'Accrobranche & tyrolienne',
  'Kayak',
  'Paddle',
  'Pédalo',
  'Scooter sous-marin',
];
