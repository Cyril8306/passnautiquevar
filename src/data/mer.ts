// Habillage vidéo des pages activité : titre H1 court, séquence, réponse directe et repères.
// Chaque fait vient des textes déjà validés de activites.ts.
export interface Mer { slug: string; clip: string; alt: string; h1: string; carte: string; bref: string; reperes: [string, string][]; }
export const mer: Mer[] = [
  {
    slug: 'parc-aquatique-arena', clip: 'parc', carte: 'Parc aquatique géant',
    alt: "Vue aérienne du parc aquatique géant sur le lac de l'Aréna, à Roquebrune-sur-Argens",
    h1: "Parc aquatique géant du lac de l'Aréna, à Roquebrune-sur-Argens",
    bref: "Le parc aquatique géant du lac de l'Aréna est un parc de structures gonflables posé sur l'eau, à Roquebrune-sur-Argens, dans le Var. Il a un espace pour les 2 à 8 ans et une tour de saut de 12 m dès 8 ans. Vous choisissez un pass demi-journée ou journée, à réserver au 07 69 95 38 31.",
    reperes: [['Où', "131 chemin du Lac, Roquebrune-sur-Argens"], ['Pour qui', 'Dès 2 ans, tour de 12 m dès 8 ans'], ['Durée', 'Demi-journée ou journée'], ['Sur place', 'Très grand parking gratuit, restaurant, snack, îlot bar']],
  },
  {
    slug: 'parachute-ascensionnel', clip: 'parachute', carte: 'Parachute ascensionnel',
    alt: "Parachute ascensionnel jaune à visage souriant au-dessus de la mer, face à la côte varoise",
    h1: 'Parachute ascensionnel dans le golfe de Saint-Tropez',
    bref: "Le parachute ascensionnel est un vol en mer sous une voile tractée par un bateau. Vous êtes harnaché et vous n'avez rien à piloter. Il se pratique dans le golfe de Saint-Tropez et l'Est-Var, autour des Issambres et de Sainte-Maxime. Vous réservez votre vol au 07 69 95 38 31.",
    reperes: [['Où', 'Les Issambres, Sainte-Maxime et le golfe'], ['Niveau', 'Aucun, rien à piloter'], ['Âge et poids', 'À confirmer au 07 69 95 38 31'], ['Bon', 'Offrable, sans date imposée']],
  },
  {
    slug: 'ski-nautique-wakeboard', clip: 'ski', carte: 'Ski nautique et wakeboard',
    alt: 'Deux personnes en wakeboard côte à côte dans le sillage du bateau',
    h1: 'Ski nautique, wakeboard et baby-ski dans le Var',
    bref: "Le ski nautique se pratique sur deux skis, le wakeboard sur une seule planche, le baby-ski est la première approche des moins de 10 ans. Les sessions sont encadrées par un pilote, en mer, dans l'Est-Var. Vous réservez au 07 69 95 38 31.",
    reperes: [['Où', "En mer, dans l'Est-Var"], ['Niveau', 'Du débutant au confirmé'], ['Enfants', 'Baby-ski pour les moins de 10 ans'], ['Bon', 'Offrable, sans date imposée']],
  },
  {
    slug: 'bateau-sans-permis', clip: 'bateau', carte: 'Bateau sans permis',
    alt: "Bateau sans permis en mer devant les roches rouges de l'Estérel",
    h1: 'Bateau sans permis et balade en mer aux Issambres',
    bref: "Le bateau sans permis se loue et se pilote sans aucun permis, après un briefing au départ. Vous préférez ne rien piloter ? La balade se fait avec un skipper à la barre. Les deux partent des Issambres et du golfe de Saint-Tropez, et se réservent au 07 69 95 38 31.",
    reperes: [['Permis', 'Aucun'], ['Départ', 'Après un briefing'], ['Autre formule', 'Balade avec skipper'], ['Bon', 'Offrable, sans date imposée']],
  },
  {
    slug: 'bouees-tractees', clip: 'bouee', carte: 'Bouées tractées',
    alt: 'Bouée tractée lancée derrière un bateau, face aux collines du littoral varois',
    h1: "Bouée tractée en mer dans l'Est-Var",
    bref: "La bouée tractée est une bouée gonflable tirée par un bateau. Il y a une version douce, au rythme calme, adaptée aux enfants, et une version sportive avec virages et vitesse. Elle est proposée entre Agay et le golfe de Saint-Tropez, et se réserve au 07 69 95 38 31.",
    reperes: [['Où', "D'Agay au golfe de Saint-Tropez"], ['Rythme', 'Doux ou sportif'], ['Enfants', 'Version douce'], ['Bon', 'Offrable, sans date imposée']],
  },
  {
    slug: 'kayak-paddle-pedalo', clip: 'pedalo', carte: 'Kayak, paddle, pédalo',
    alt: 'Pédalo à toboggan vu du ciel sur une eau turquoise, baigneurs autour',
    h1: "Kayak, paddle et pédalo, au lac de l'Aréna et aux Issambres",
    bref: "Kayaks, paddles et pédalos se louent au lac de l'Aréna, à Roquebrune-sur-Argens, et en mer aux Issambres, où s'ajoutent trottinettes des mers et scooters sous-marins. Vous partez du bord, en autonomie et sans moniteur. Réservation au 07 69 95 38 31.",
    reperes: [['Où', "Lac de l'Aréna et Les Issambres"], ['Départ', 'Directement du bord'], ['Moniteur', 'Pas nécessaire'], ['Aussi', 'Paddle électrique, scooter sous-marin']],
  },
];
