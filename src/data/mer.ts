// Habillage vidéo des pages activité : titre H1 court, séquence, réponse directe et repères.
// Chaque fait vient des textes déjà validés de activites.ts.
export interface Mer { slug: string; clip: string; alt: string; h1: string; carte: string; bref: string; reperes: [string, string][]; }
export const mer: Mer[] = [
  {
    slug: 'parc-aquatique-arena', clip: 'parc', carte: 'Parc aquatique géant',
    alt: "Vue aérienne du parc aquatique géant sur le lac de l'Aréna, à Roquebrune-sur-Argens",
    h1: "Parc aquatique géant du lac de l'Aréna, à Roquebrune-sur-Argens",
    bref: "Le parc aquatique du lac de l'Aréna est un parc de 250 structures gonflables posé sur l'eau, à 13 km de Fréjus, dans le Var. Les 2 à 8 ans ont leur espace, le grand parc est ouvert dès 5 ans avec un adulte et la tour de saut de 12 m dès 8 ans. Les gilets sont fournis et le parking est gratuit.",
    reperes: [["Où", "131 chemin du Lac, Roquebrune-sur-Argens"], ["Pour qui", "Dès 2 ans, tour de 12 m dès 8 ans"], ["Durée", "Demi-journée ou journée"], ["Sur place", "Très grand parking gratuit, restaurant, snack, îlot bar"]],
  },
  {
    slug: 'parachute-ascensionnel', clip: 'parachute', carte: 'Parachute ascensionnel',
    alt: "Parachute ascensionnel jaune à visage souriant au-dessus de la mer, face à la côte varoise",
    h1: "Parachute ascensionnel à Sainte-Maxime, près de Fréjus",
    bref: "Le parachute ascensionnel est un vol au-dessus de la mer, sous une voile tirée par un bateau. Vous montez jusqu'à 50 m, vous n'avez rien à piloter et vous vous reposez sur le bateau. Le départ se fait à Sainte-Maxime, secteur de La Nartelle, à 19 km de Fréjus. Réservation au 07 69 95 38 31.",
    reperes: [["Départ", "La Nartelle, Sainte-Maxime"], ["Hauteur", "Jusqu'à 50 m"], ["Niveau", "Aucun, rien à piloter"], ["Âge et poids", "À vérifier au 07 69 95 38 31"]],
  },
  {
    slug: 'ski-nautique-wakeboard', clip: 'ski', carte: 'Ski nautique et wakeboard',
    alt: 'Deux personnes en wakeboard côte à côte dans le sillage du bateau',
    h1: "Ski nautique, wakeboard et baby-ski dans le Var",
    bref: "Le ski nautique se pratique sur deux skis, le wakeboard sur une seule planche. Les séances sont encadrées, aux Issambres et à Sainte-Maxime, dès 5 ans. Les plus petits commencent par le baby-ski, dès 3 ans. Le matériel est fourni. Réservation au 07 69 95 38 31.",
    reperes: [["Où", "Les Issambres et Sainte-Maxime"], ["Niveau", "Du débutant au confirmé"], ["Enfants", "Baby-ski dès 3 ans, ski dès 5 ans"], ["Matériel", "Fourni"]],
  },
  {
    slug: 'bateau-sans-permis', clip: 'bateau', carte: 'Bateau sans permis',
    alt: "Bateau sans permis en mer devant les roches rouges de l'Estérel",
    h1: "Location de bateau sans permis à Agay et aux Issambres",
    bref: "Vous louez un bateau sans permis à Agay, à 7 km de Saint-Raphaël et 13 km de Fréjus, ou aux Issambres. Il accueille jusqu'à 5 personnes, pour 4 heures ou la journée, après une explication au départ. Vous préférez ne rien piloter ? Une balade avec skipper part des Issambres.",
    reperes: [["Permis", "Aucun"], ["À bord", "Jusqu'à 5 personnes"], ["Durée", "4 heures ou la journée"], ["Départs", "Agay et Les Issambres"]],
  },
  {
    slug: 'bouees-tractees', clip: 'bouee', carte: 'Bouées tractées',
    alt: 'Bouée tractée lancée derrière un bateau, face aux collines du littoral varois',
    h1: "Bouée tractée aux Issambres et à Sainte-Maxime",
    bref: "La bouée tractée est une bouée gonflable tirée par un bateau, dès 5 ans. Canapé, banane, Air Stream ou Fly Fish : vous choisissez la bouée et l'allure, douce ou sportive. Les départs se font aux Issambres et à Sainte-Maxime, près de Fréjus. Réservation au 07 69 95 38 31.",
    reperes: [["Où", "Les Issambres et Sainte-Maxime"], ["Âge", "Dès 5 ans"], ["Par bouée", "6 à 10 personnes"], ["Rythme", "Doux ou sportif"]],
  },
  {
    slug: 'kayak-paddle-pedalo', clip: 'pedalo', carte: 'Kayak, paddle, pédalo',
    alt: 'Pédalo à toboggan vu du ciel sur une eau turquoise, baigneurs autour',
    h1: "Kayak, paddle et pédalo, au lac de l'Aréna et aux Issambres",
    bref: "Kayaks, paddles et pédalos se louent au lac de l'Aréna, à Roquebrune-sur-Argens, et en mer aux Issambres, où s'ajoutent les trottinettes des mers. Le gilet est fourni. Vous partez du bord, en autonomie et sans moniteur. Réservation au 07 69 95 38 31.",
    reperes: [['Où', "Lac de l'Aréna et Les Issambres"], ['Départ', 'Directement du bord'], ['Moniteur', 'Pas nécessaire'], ['Gilet', 'Fourni et obligatoire']],
  },
];
