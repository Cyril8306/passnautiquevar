// ============================================================
// Source unique des infos du site. Modifie ICI, ça se propage
// partout (header, footer, schema JSON-LD, barre de contact).
// Les champs marqués TODO attendent une validation de Cyril.
// ============================================================

export const site = {
  name: 'Pass Nautique Var',
  domain: 'https://www.passnautiquevar.fr',
  tagline: "Toutes les activités de l'Est-Var, un seul comptoir : La Gaillarde.",

  // Contact
  phone: '07 69 95 38 31',
  phoneIntl: '+33769953831',
  email: '', // TODO Cyril : adresse qui recevra les demandes de devis groupe (le bouton apparaît quand elle est remplie)

  // Lieu
  place: 'Base nautique de La Gaillarde (El Moritto Plage)',
  street: 'Plage de La Gaillarde', // TODO Cyril : numéro / voie exacte
  town: 'Les Issambres',
  city: 'Roquebrune-sur-Argens',
  postal: '83380',
  region: 'Var',
  country: 'FR',

  // Coordonnées GPS : plage de La Gaillarde d'après OpenStreetMap (l'ancienne valeur tombait 2 km plus au sud).
  geo: { lat: 43.3668, lng: 6.7130 },

  // Horaires — confirmés pour juillet-août (document tarifs El Moritto Plage).
  // TODO Cyril : horaires de juin et septembre (basse saison) à confirmer.
  hoursHuman: 'Tous les jours, de 9h à 19h en juillet-août',
  opening: { days: 'Mo,Tu,We,Th,Fr,Sa,Su', opens: '09:00', closes: '19:00' },

  // Itinéraire (ouvre Google Maps vers la base)
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Plage+de+La+Gaillarde+Les+Issambres',
};

// Note de la fiche Google de la base de La Gaillarde. À mettre à jour ici quand elle change.
export const avisGoogle = { note: 4.4, nombre: 121 };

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
