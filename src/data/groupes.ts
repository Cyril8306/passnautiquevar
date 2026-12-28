// Pages groupes. Règles du projet : aucun prix, aucune mention de la marque du réseau.
// Faits repris de l'offre publique du réseau (groupes jusqu'à 1 500 personnes, 40 bus, privatisation,
// olympiades, relais, repas sur demande) ou déjà publiés sur ce site.

export interface GroupeFaq { question: string; answer: string; source?: string; }
export interface Groupe {
  slug: string;
  cle: 'camping' | 'colonie' | 'mairie' | 'cse' | 'seminaire' | 'club';
  menu: string;
  accroche: string;
  title: string;
  description: string;
  h1: string;
  slogan: string;
  clip: string;
  clipAlt: string;
  reponse: string;
  image: string;
  imageAlt: string;
  cadrage?: string;
  offres: { titre: string; texte: string }[];
  prouver: { titre: string; points: string[]; source?: { texte: string; url: string } };
  etapes: string[];
  faq: GroupeFaq[];
}

export const groupes: Groupe[] = [
  {
    slug: 'camping-village-vacances',
    cle: 'camping',
    menu: 'Campings & villages vacances',
    accroche: 'La sortie de la semaine, sans rien organiser.',
    title: 'Sortie nautique pour campings et villages vacances | Var',
    description: "Campings et villages vacances de l'Est-Var : proposez le parc aquatique géant et la mer à vos vacanciers. Un seul interlocuteur, d'Agay à Pampelonne.",
    h1: 'Sorties nautiques pour campings et villages vacances du Var',
    slogan: 'Vos vacanciers à l\'eau, votre équipe tranquille.',
    clip: 'parc',
    clipAlt: 'Parc aquatique géant du lac de l\'Aréna vu du ciel, à Roquebrune-sur-Argens',
    reponse: "Un camping ou un village vacances de l'Est-Var peut proposer toutes les activités nautiques du réseau, d'Agay à Pampelonne, avec un seul interlocuteur. Deux formules : une sortie de groupe à date fixe, avec vos animateurs, ou des bons que vos vacanciers utilisent quand ils veulent.",
    image: '/media/g-arena-1.webp',
    imageAlt: "Parc aquatique gonflable du lac de l'Aréna, à Roquebrune-sur-Argens",
    offres: [
      { titre: 'La sortie de la semaine', texte: "Un jour fixe au parc aquatique géant, avec votre équipe d'animation. Les 2-8 ans ont leur espace, les grands ont la tour de 12 m." },
      { titre: 'Les bons à l\'accueil', texte: "Vos vacanciers repartent de chez vous avec l'idée, et du comptoir avec leur bon. Il n'est pas daté : ils choisissent leur jour." },
      { titre: 'La mer pour les ados', texte: 'Bouées tractées, ski nautique, wakeboard, parachute ascensionnel : de quoi remplir l\'après-midi de ceux qui « s\'ennuient ».' },
    ],
    prouver: {
      titre: 'Ce qui simplifie la vie de votre équipe',
      points: ['Grand parking gratuit au parc, avec de la place pour les bus.', 'Restaurant, snack, bar et tables de pique-nique sur place.', 'Vestiaires et casiers au parc.', 'Gilets et équipements fournis pour les activités.'],
    },
    etapes: ['Vous dites combien de vacanciers et quels jours.', 'On cale la base, les activités et les créneaux.', 'Vous recevez un devis et un programme à afficher.', 'Le jour J, un seul numéro à appeler.'],
    faq: [
      { question: 'Peut-on fixer un jour de sortie chaque semaine ?', answer: 'Oui, c\'est la formule la plus simple pour un camping. On fixe ensemble le jour, la base et le nombre de places, puis on ajuste selon vos arrivées. Appelez le 07 69 95 38 31 pour vérifier les disponibilités.' },
      { question: 'Que faire avec un groupe qui mélange petits et ados ?', answer: 'Le parc aquatique du lac de l\'Aréna répond aux deux : un espace pour les 2 à 8 ans, des parcours de plusieurs niveaux, une tour de saut de 12 m dès 8 ans, de l\'accrobranche et une tyrolienne géante.' },
      { question: 'Nos vacanciers peuvent-ils venir sans le groupe ?', answer: 'Oui. Ils passent au comptoir de La Gaillarde, aux Issambres, choisissent leurs activités et repartent avec un bon non daté, valable sur la base qui opère l\'activité.' },
      { question: 'Peut-on manger sur place ?', answer: 'Au parc aquatique, oui : restaurant, snack et bar, plus des tables pour votre pique-nique. Sur les bases en mer, prévoyez votre repas ou demandez-nous une solution au moment du devis.' },
    ],
  },
  {
    slug: 'mairie-centre-de-loisirs',
    cle: 'mairie',
    menu: 'Mairies & centres de loisirs',
    accroche: 'Un devis clair, un dossier prêt à signer.',
    title: 'Sortie centre de loisirs et mairie : parc aquatique | Var',
    description: "Mairies et centres de loisirs : organisez une journée au parc aquatique géant de Roquebrune-sur-Argens. Devis, programme et points de sécurité réunis.",
    h1: 'Sorties de centre de loisirs et de mairie au parc aquatique',
    slogan: 'La sortie d\'été que les enfants racontent.',
    clip: 'ilot',
    clipAlt: 'Tour à toboggans et structures gonflables du lac de l\'Aréna, vues depuis l\'îlot',
    reponse: "Une mairie ou un centre de loisirs peut réserver une journée au parc aquatique du lac de l'Aréna, à Roquebrune-sur-Argens, avec un espace pour les 2 à 8 ans et des parcours pour les plus grands. Le devis réunit le programme, l'effectif et les points de sécurité à vérifier.",
    image: '/media/feat-arena.webp',
    imageAlt: "Vue du parc aquatique de l'Aréna et du rocher de Roquebrune",
    offres: [
      { titre: 'La journée au lac', texte: 'Structures gonflables, espace 2-8 ans, accrobranche et tables de pique-nique : tout tient sur un seul site.' },
      { titre: 'Le séjour ados', texte: 'Kayak, paddle, bouées tractées ou ski nautique : on compose sur un ou plusieurs jours, selon l\'âge et le niveau.' },
      { titre: 'La journée des habitants', texte: 'Fête de la jeunesse, sortie des familles, fin d\'année scolaire : le site accueille de très grands groupes.' },
    ],
    prouver: {
      titre: 'La sécurité, point par point',
      points: ['En accueil collectif de mineurs, le kayak et le paddle demandent une attestation ou un test d\'aisance aquatique.', 'Pour ces activités, les mineurs portent tous un gilet de sécurité. Les équipements sont fournis.', 'L\'assurance et les qualifications des encadrants se demandent en même temps que le devis.', 'Vous nous donnez l\'effectif, les âges et le nombre d\'animateurs : on adapte les groupes.'],
      source: { texte: 'Arrêté du 25 avril 2012 sur les activités physiques en accueil collectif de mineurs', url: 'https://www.loir-et-cher.gouv.fr/index.php/contenu/telechargement/3725/24889/file/Arr%C3%AAt%C3%A9%20du%2025%20avril%202012%20.pdf' },
    },
    etapes: ['Vous donnez l\'effectif, les âges et la date.', 'On propose un programme par tranche d\'âge.', 'Vous recevez le devis à joindre à votre bon de commande.', 'Vous arrivez en bus, le parking est prévu pour.'],
    faq: [
      { question: 'Une mairie doit-elle lancer un appel d\'offres pour une sortie ?', answer: 'Pas pour un petit montant. Depuis le 1er avril 2026, un acheteur public peut acheter des services de moins de 60 000 € HT sans publicité ni mise en concurrence préalables. Il doit tout de même choisir une offre pertinente et bien utiliser l\'argent public.', source: 'https://entreprendre.service-public.gouv.fr/vosdroits/F23371?lang=fr' },
      { question: 'À partir de quel âge peut-on venir avec un centre de loisirs ?', answer: 'Le parc aquatique a un espace pour les enfants de 2 à 8 ans. La tour de saut de 12 m est accessible dès 8 ans. Pour chaque autre activité, l\'âge minimum se confirme au 07 69 95 38 31.' },
      { question: 'Faut-il une attestation d\'aisance aquatique ?', answer: 'Pour le kayak et le paddle en accueil collectif de mineurs, oui : une attestation, ou un test réalisé avant l\'activité. Préparez la liste des enfants concernés avant la sortie.' },
      { question: 'Peut-on venir en bus ?', answer: 'Oui. Le site du lac de l\'Aréna dispose d\'un grand parking gratuit et peut recevoir jusqu\'à 40 bus.' },
    ],
  },
  {
    slug: 'colonie-de-vacances',
    cle: 'colonie',
    menu: 'Colonies & séjours jeunes',
    accroche: 'Un programme par âge, du lac à la mer.',
    title: 'Colonie de vacances : activités nautiques | Var, Estérel',
    description: "Colonies et séjours jeunes : parc aquatique, kayak, paddle, bouées et ski nautique entre Agay et Pampelonne. Un programme par âge, sur un ou plusieurs jours.",
    h1: 'Activités nautiques pour colonies de vacances dans le Var',
    slogan: 'Le jour dont ils parlent encore dans le train du retour.',
    clip: 'jeux',
    clipAlt: "Parcours gonflables du parc aquatique du lac de l'Aréna vus du ciel",
    reponse: "Une colonie de vacances peut réserver ses activités nautiques sur un ou plusieurs jours : parc aquatique du lac de l'Aréna dès 2 ans, kayak, paddle, bouées tractées ou ski nautique en mer. Le programme se construit par tranche d'âge, avec un seul interlocuteur. L'hébergement n'est pas compris.",
    image: '/media/g-arena-1.webp',
    imageAlt: "Parc aquatique gonflable du lac de l'Aréna, à Roquebrune-sur-Argens",
    offres: [
      { titre: 'Le grand jour au lac', texte: "Les petits dans l'espace 2-8 ans, les grands sur la tour de 12 m dès 8 ans, le pique-nique aux tables du parc. Un seul site à surveiller." },
      { titre: 'La mer sur plusieurs jours', texte: 'Un jour kayak et paddle, un jour bouées tractées, un jour ski nautique ou wakeboard : chaque sortie change du jour précédent.' },
      { titre: 'Les olympiades de la colo', texte: 'Relais en pédalo ou en kayak, course chronométrée sur le parc gonflable : des équipes, un classement et une vraie finale.' },
    ],
    prouver: {
      titre: 'Ce que la direction du séjour doit préparer',
      points: ["Les attestations d'aisance aquatique pour le kayak et le paddle. À défaut, un test se fait avant l'activité.", 'La liste des enfants par tranche d\'âge et le nombre d\'animateurs.', "L'assurance et les qualifications des encadrants, à demander avec le devis.", 'Une journée de repli, à fixer avec nous avant de signer.'],
      source: { texte: 'Arrêté du 25 avril 2012 sur les activités physiques en accueil collectif de mineurs', url: 'https://www.loir-et-cher.gouv.fr/index.php/contenu/telechargement/3725/24889/file/Arr%C3%AAt%C3%A9%20du%2025%20avril%202012%20.pdf' },
    },
    etapes: ['Vous donnez les dates du séjour, les âges et l\'effectif.', 'On place les activités jour par jour.', 'Vous recevez le devis et le programme à joindre au projet du séjour.', 'Le jour J, un seul numéro à appeler.'],
    faq: [
      { question: 'Peut-on réserver plusieurs jours pour une même colonie ?', answer: 'Oui. On répartit les activités sur la durée du séjour, au lac et en mer, selon les âges et les disponibilités. Le devis regroupe toutes les journées.' },
      { question: 'Quelles activités pour une colonie avec des âges mélangés ?', answer: "Le parc aquatique du lac de l'Aréna est le plus simple : un espace pour les 2 à 8 ans, des parcours de plusieurs niveaux et une tour de saut de 12 m dès 8 ans. Pour chaque activité en mer, l'âge minimum se confirme au 07 69 95 38 31." },
      { question: "L'hébergement est-il compris ?", answer: "Non. L'offre porte sur les activités nautiques et le parc aquatique. Vous gardez votre centre ou votre camping, et on choisit les bases en fonction de l'endroit où vous dormez, entre Agay et Pampelonne." },
      { question: 'Le site peut-il recevoir nos bus ?', answer: "Oui. Le lac de l'Aréna a un très grand parking gratuit et peut recevoir jusqu'à 40 bus. Des tables de pique-nique et des vestiaires sont sur place." },
    ],
  },
  {
    slug: 'cse-comite-entreprise',
    cle: 'cse',
    menu: 'CSE & comités d\'entreprise',
    accroche: 'Une facture. Des bons pour tous. Zéro casse-tête.',
    title: 'CSE : activités nautiques et parc aquatique | Est-Var',
    description: "CSE du Var et des Alpes-Maritimes : journée des familles ou bons nautiques non datés à distribuer aux salariés. Une seule facture, 10 bases en bord de mer.",
    h1: 'CSE : sorties et bons nautiques pour vos salariés',
    slogan: 'Le cadeau d\'été qui ne finit pas au tiroir.',
    clip: 'pedalo',
    clipAlt: 'Pédalo à toboggan vu du ciel sur une eau turquoise',
    reponse: "Un CSE peut offrir à ses salariés soit une journée des familles au parc aquatique, soit des bons nautiques à utiliser librement pendant l'été. Les bons ne sont pas datés à l'heure près, ils sont valables sur la base qui opère l'activité, et le CSE reçoit une seule facture.",
    image: '/media/act-pedalo.webp',
    imageAlt: 'Pédalo avec toboggan devant la plage de La Gaillarde, aux Issambres',
    offres: [
      { titre: 'Les bons à distribuer', texte: 'Chaque salarié choisit son jour et vient en famille. Vous réglez une fois, vous distribuez, c\'est fini.' },
      { titre: 'La journée des familles', texte: 'Tout le monde au lac : espace enfants, sensations pour les ados, transats et restaurant pour les autres.' },
      { titre: 'L\'arbre de Noël… en juin', texte: 'Un évènement d\'été privatisé, avec défis par équipes et repas sur demande.' },
    ],
    prouver: {
      titre: 'Ce que votre trésorier va demander',
      points: ['Une facture unique, à garder avec la liste des bénéficiaires.', 'Un choix d\'activités pour tous les âges, donc un avantage qui sert vraiment.', 'Une offre ouverte à tous vos salariés, sans condition d\'ancienneté.'],
      source: { texte: 'Prestations du CSE et cotisations : les règles', url: 'https://www.editions-tissot.fr/actualite/representants-du-personnel-ce/prestations-du-cse-et-cotisations-lurssaf-repond-aux-questions-des-elus' },
    },
    etapes: ['Vous donnez le nombre de salariés et la formule.', 'On prépare le devis et une page à montrer aux élus.', 'Vous validez en réunion.', 'Vous recevez les bons et une seule facture.'],
    faq: [
      { question: 'Les bons sont-ils nominatifs ?', answer: 'Non, un bon peut être offert. Il n\'est pas daté à l\'heure près : le salarié choisit son jour, sur la base qui opère l\'activité. Sa durée de validité se confirme au moment du devis.' },
      { question: 'Un avantage sportif du CSE est-il soumis à cotisations ?', answer: 'Les prestations de sport et de loisirs du CSE peuvent être exonérées de cotisations, à condition de garder les justificatifs et de ne pas discriminer entre salariés. Faites valider votre cas par votre expert-comptable.' },
      { question: 'Peut-on inviter les conjoints et les enfants ?', answer: 'Oui. Le parc aquatique a un espace pour les 2 à 8 ans, des parcours de plusieurs niveaux et une tour de saut dès 8 ans. Chacun trouve son rythme, y compris ceux qui préfèrent le pédalo.' },
      { question: 'Nos salariés habitent entre Cannes et Saint-Tropez. Est-ce pratique ?', answer: 'Oui. Le réseau compte 10 bases entre Agay et Pampelonne. Le bon s\'utilise sur la base qui propose l\'activité choisie.' },
    ],
  },
  {
    slug: 'seminaire-team-building',
    cle: 'seminaire',
    menu: 'Séminaires & team building',
    accroche: 'Sortez de la salle de réunion. Vraiment.',
    title: 'Séminaire et team building nautique | Var, Côte d\'Azur',
    description: "Séminaire ou team building sur l'eau entre Agay et Pampelonne : olympiades, relais, parc aquatique privatisable. Groupes jusqu'à 1 500 personnes.",
    h1: 'Séminaire et team building nautique dans le Var',
    slogan: 'Celui où le patron tombe à l\'eau.',
    clip: 'bouee',
    clipAlt: 'Équipe sur une bouée tractée, face au littoral varois',
    reponse: "Le réseau organise séminaires et team buildings sur l'eau, entre Agay et Pampelonne : olympiades, relais en pédalo ou kayak, courses chronométrées sur le parc aquatique. Le site du lac de l'Aréna se privatise et accueille jusqu'à 1 500 personnes, avec des espaces adaptés pour la réunion.",
    image: '/media/act-bouees.webp',
    imageAlt: "Équipe sur une bouée tractée face au massif de l'Estérel",
    offres: [
      { titre: 'Les olympiades', texte: 'Relais en pédalo ou kayak, course chronométrée sur le parc gonflable, défi collectif : des équipes, un classement, des fous rires.' },
      { titre: 'Réunion puis grand bain', texte: 'Un espace au calme le matin, l\'eau l\'après-midi. Le repas se prévoit sur demande : panier, buffet ou restaurant.' },
      { titre: 'Le site rien que pour vous', texte: 'Le parc du lac de l\'Aréna se privatise pour une convention, une soirée d\'entreprise ou une intégration étudiante.' },
    ],
    prouver: {
      titre: 'Côté organisation',
      points: ['Jusqu\'à 1 500 personnes au lac de l\'Aréna.', 'Un parking prévu pour 40 bus.', 'Équipements et gilets fournis.', 'Des activités douces pour ceux qui ne veulent pas de sensations.'],
    },
    etapes: ['Vous donnez l\'effectif, la date et l\'ambiance.', 'On propose un déroulé de la journée.', 'On ajuste la réunion, le repas et les défis.', 'Vous arrivez, tout est en place.'],
    faq: [
      { question: 'Combien de participants pouvez-vous accueillir ?', answer: 'De la petite équipe au très grand groupe : le site du lac de l\'Aréna accueille jusqu\'à 1 500 personnes et 40 bus. Sur les bases en mer, les groupes tournent par petites équipes selon les bateaux.' },
      { question: 'Et ceux qui n\'aiment pas l\'eau ?', answer: 'Ils ont leur place : accrobranche, tyrolienne, balade en bateau avec capitaine, arbitrage des défis ou transat. Un bon team building ne force personne.' },
      { question: 'Peut-on réunir travail et activités le même jour ?', answer: 'Oui. Des espaces peuvent être privatisés pour votre réunion, avant ou après les activités. Dites-nous ce qu\'il vous faut (écran, tables, son) pour que ce soit confirmé dans le devis.' },
      { question: 'Quelle période choisir ?', answer: 'Juin et septembre sont en général plus calmes que juillet et août. C\'est souvent plus simple pour réserver un espace et circuler sur la côte.' },
    ],
  },
  {
    slug: 'club-association',
    cle: 'club',
    menu: 'Clubs & associations',
    accroche: 'La sortie de fin d\'année qui soude l\'équipe.',
    title: 'Sortie club et association : activités nautiques | Var',
    description: "Clubs sportifs, associations et amicales : sortie de fin d'année au parc aquatique ou en mer, entre Agay et Pampelonne. Un seul règlement pour le groupe.",
    h1: 'Sortie de club et d\'association sur l\'eau, dans le Var',
    slogan: 'La fin de saison se fête dans l\'eau.',
    clip: 'paddle',
    clipAlt: 'Paddle électrique au large de la plage',
    reponse: "Un club ou une association peut organiser sa sortie de fin d'année au parc aquatique du lac de l'Aréna ou sur les bases en mer, entre Agay et Pampelonne. Le groupe règle en une fois, repart avec une seule facture, et chacun choisit entre sensations et détente.",
    image: '/media/act-paddle.webp',
    imageAlt: 'Groupe en paddle au coucher du soleil sur la plage de La Gaillarde',
    cadrage: 'center 62%',
    offres: [
      { titre: 'La sortie des jeunes', texte: 'Fin de saison du foot, du judo ou de la danse : parcours gonflables, tour de saut, pique-nique. Et tout le monde dort dans le bus.' },
      { titre: 'Le stage qui change', texte: 'Équilibre, gainage, esprit d\'équipe : une session de paddle ou de kayak pour casser la routine d\'entraînement.' },
      { titre: 'La journée des bénévoles', texte: 'Une balade en bateau avec capitaine ou un paddle au calme, pour remercier ceux qui font tourner le club.' },
    ],
    prouver: {
      titre: 'Pour le bureau de l\'association',
      points: ['Un seul règlement et une seule facture pour la comptabilité.', 'Tables de pique-nique au parc : le repas reste simple.', 'Grand parking gratuit, pratique en minibus comme en covoiturage.', 'Gilets et équipements fournis.'],
    },
    etapes: ['Vous donnez l\'âge, le nombre et la date.', 'On propose deux programmes, sensations ou détente.', 'Vous validez avec le bureau.', 'Le club règle en une fois et reçoit sa facture.'],
    faq: [
      { question: 'À partir de combien de personnes est-on un groupe ?', answer: 'Appelez dès que vous êtes plusieurs familles ou une équipe : on vous dit ce qui est possible selon la date et l\'activité. Le numéro est le 07 69 95 38 31.' },
      { question: 'Peut-on mélanger enfants et adultes ?', answer: 'Oui. Au parc aquatique, les 2 à 8 ans ont leur espace et la tour de saut est accessible dès 8 ans. Les adultes peuvent suivre ou préférer le pédalo.' },
      { question: 'Et si la météo tourne ?', answer: 'Prévenez-nous dès que vous avez un doute : le report d\'une sortie de groupe se précise dans le devis, avant de signer. Demandez-le noir sur blanc.' },
      { question: 'Est-ce adapté à des débutants ?', answer: 'Oui. Le kayak, le paddle et le pédalo se pratiquent à votre rythme. Pour le ski nautique et le wakeboard, les sessions sont encadrées.' },
    ],
  },
];
