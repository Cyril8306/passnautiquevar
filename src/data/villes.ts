// 8 pages villes (activites nautiques a [ville]) — contenu unique verifie, sans WGP, sans distance inventee.
// Genere par src/pages/activites-nautiques/[ville].astro.

export interface VilleFaq { question: string; answer: string; answered: boolean; }
export interface Ville {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  clip: string;
  clipAlt: string;
  clipLarge?: boolean;
  bref: string;
  reperes: [string, string][];
  phares: string[];
  contentHtml: string;
  faq: VilleFaq[];
}

export const villes: Ville[] = [
  {
    slug: 'les-issambres',
    name: 'Les Issambres',
    title: "Activités nautiques aux Issambres : plage et port | Var",
    description: "Aux Issambres, kayak, paddle et pédalo partent de la plage. Ski nautique, bouées et bateau sans permis partent du port. Réservation au 07 69 95 38 31.",
    h1: "Activités nautiques aux Issambres",
    clip: "plage",
    clipAlt: "Eau claire devant une plage des Issambres",
    bref: "Aux Issambres, les activités nautiques partent de deux endroits. Côté plage : kayak, paddle, pédalo, trottinette des mers et scooter sous-marin. Côté port : ski nautique, wakeboard, bouées tractées et bateau sans permis. Vous réservez au 07 69 95 38 31.",
    reperes: [["Sur la plage", "Kayak, paddle, pédalo"], ["Au port", "Ski nautique, bouées, bateau"], ["Réservation", "Au 07 69 95 38 31"], ["Bon", "Offrable, sans date imposée"]],
    phares: ["kayak-paddle-pedalo", "bouees-tractees", "bateau-sans-permis"],
    contentHtml: `<h2>Les Issambres, le côté mer de Roquebrune-sur-Argens</h2>
<p>Le village est un vrai coin de Var balnéaire. Une suite de petites plages et de criques, des ports de plaisance, une ambiance familiale et calme. On y vient pour se poser, pas pour la cohue. Les Issambres fait partie de la commune de Roquebrune-sur-Argens, entre mer et collines. C'est ce cadre tranquille qui rend le secteur parfait pour se mettre à l'eau, en famille ou entre amis.</p>

<h2>Quelles activités au départ des Issambres ?</h2>
<h3>Côté plage</h3>
<ul>
<li><strong>Kayak</strong>, <strong>paddle</strong> et <strong>paddle géant</strong> pour longer les criques à votre rythme</li>
<li><strong>Pédalo</strong> et <strong>trottinettes des mers</strong> pour une sortie détendue</li>
<li><strong>Paddles électriques</strong> et <strong>scooter sous-marin</strong> pour voir la côte autrement</li>
</ul>
<p>Ce sont des locations libres, en autonomie.</p>
<h3>Côté port des Issambres</h3>
<ul>
<li><strong>Ski nautique</strong>, <strong>wakeboard</strong> et <strong>bouées tractées</strong> pour la dose de sensations</li>
<li><strong>Bateau sans permis</strong> pour explorer les criques en autonomie</li>
<li><strong>Balade en bateau avec skipper</strong> pour se laisser guider</li>
</ul>
<h2>Et le parc aquatique géant ?</h2>
<p>Il est sur la même commune, mais côté terre : au <strong>lac de l'Aréna</strong>, la base principale du réseau, 131 chemin du Lac, 83520 Roquebrune-sur-Argens. On y trouve les parcours gonflables, l'accrobranche et la tyrolienne géante.</p>

<h2>Comment réserver aux Issambres</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. On vous dit s'il vaut mieux venir côté plage ou côté port, et on cale le créneau avec vous. Le même numéro répond pour tout le réseau, d'Agay à Pampelonne.</p>
<p>Pour un cadeau, demandez un bon : il est <strong>offrable</strong> et n'a pas de date imposée.</p>`,
    faq: [
      { question: "Quelles activités nautiques faire aux Issambres ?", answer: "Côté plage : kayak, paddle, paddle géant, pédalo, trottinettes des mers, paddles électriques et scooter sous-marin, en location libre. Côté port : ski nautique, wakeboard, bouées tractées, bateau sans permis et balade en bateau avec skipper.", answered: true },
      { question: "Comment réserver une activité aux Issambres ?", answer: "Par téléphone, au 07 69 95 38 31. On vous indique le lieu de départ, côté plage ou côté port, et le créneau.", answered: true },
      { question: "Le parc aquatique géant est-il aux Issambres ?", answer: "Il est sur la même commune, mais au lac de l'Aréna : 131 chemin du Lac, 83520 Roquebrune-sur-Argens. Un grand parking gratuit est sur place.", answered: true },
      { question: "Peut-on offrir une activité aux Issambres ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
  {
    slug: 'sainte-maxime',
    name: 'Sainte-Maxime',
    title: "Activités nautiques à Sainte-Maxime et dans le golfe | Var",
    description: "Ski nautique, wakeboard, parachute ascensionnel, bouées et paddle dans le golfe de Saint-Tropez, côté Sainte-Maxime. Réservation au 07 69 95 38 31.",
    h1: "Activités nautiques à Sainte-Maxime",
    clip: "parachute",
    clipAlt: "Parachute ascensionnel jaune à visage souriant au-dessus de la mer",
    bref: "Autour de Sainte-Maxime, dans le golfe de Saint-Tropez, vous pouvez faire du parachute ascensionnel, du ski nautique, du wakeboard et de la bouée tractée, ou choisir plus calme avec le pédalo, le kayak et le paddle. Vous réservez au 07 69 95 38 31.",
    reperes: [["Sensations", "Parachute, ski nautique, bouées"], ["Au calme", "Pédalo, kayak, paddle"], ["Réservation", "Au 07 69 95 38 31"], ["Bon", "Offrable, sans date imposée"]],
    phares: ["parachute-ascensionnel", "ski-nautique-wakeboard", "bouees-tractees"],
    contentHtml: `<h2>Sainte-Maxime, la station familiale du golfe de Saint-Tropez</h2>
<p>Sainte-Maxime tient une place à part sur la côte varoise. Posée sur la rive nord du golfe de Saint-Tropez, elle regarde Saint-Tropez droit dans les yeux, de l'autre côté de la baie. Ici, on vient en famille, souvent depuis des générations. C'est un grand classique des vacances dans le Var.</p>
<p>Sa longue plage de sable donne le ton : baignade tranquille, front de mer vivant, port de plaisance animé et marché qui rythme les matinées. On flâne, on prend son temps, et l'eau du golfe reste à portée de serviette toute la journée. C'est cette ambiance décontractée, tournée vers la mer, qui fait revenir les habitués année après année.</p>

<h2>Quelles activités nautiques depuis Sainte-Maxime</h2>
<p>Le golfe de Saint-Tropez concentre beaucoup de glisse en mer, et le secteur de Sainte-Maxime en profite pleinement. Plusieurs plages du golfe opèrent les grandes sensations : <strong>ski nautique</strong>, <strong>wakeboard</strong>, <strong>bouées tractées</strong> et <strong>parachute ascensionnel</strong> pour voir la baie et la silhouette de Saint-Tropez depuis le ciel.</p>
<p>Pour un moment plus doux, le plan d'eau se prête aussi au <strong>pédalo</strong>, au <strong>kayak</strong>, au <strong>paddle</strong> et au <strong>paddle géant</strong> à faire à plusieurs. Et si vous voulez varier, le catalogue du réseau va bien au-delà : bateau sans permis, balade en bateau avec skipper, trottinettes des mers, scooter sous-marin, baby-ski pour les plus jeunes, et même le parc aquatique géant sur le lac de l'Aréna, à Roquebrune-sur-Argens. De quoi caler une vraie semaine sans jamais deux fois la même sortie.</p>

<h2>Comment réserver depuis Sainte-Maxime</h2>
<p>Un appel au <strong>07 69 95 38 31</strong> suffit. Dites ce qui vous tente, sensations ou sortie tranquille, et combien vous êtes : on vous indique la base du golfe qui convient et les créneaux.</p>
<p>Fin de séjour, anniversaire ? Le bon est <strong>offrable</strong> et n'a pas de date imposée. La personne l'utilise sur la base de l'activité, le jour qui l'arrange.</p>`,
    faq: [
      { question: "Comment réserver une activité nautique à Sainte-Maxime ?", answer: "Par téléphone, au 07 69 95 38 31. On vous oriente vers la base du golfe qui propose l'activité et on vous donne les créneaux.", answered: true },
      { question: "Quelles activités nautiques peut-on faire dans le secteur de Sainte-Maxime ?", answer: "Le golfe de Saint-Tropez concentre beaucoup de sensations en mer : ski nautique, wakeboard, bouées tractées et parachute ascensionnel, ainsi que pédalo, kayak, paddle et paddle géant pour un moment plus doux. Le réseau propose aussi bateau sans permis, balade avec skipper, trottinettes des mers et scooter sous-marin.", answered: true },
      { question: "Y a-t-il un parc aquatique près de Sainte-Maxime ?", answer: "Le parc aquatique géant du réseau est au lac de l'Aréna, 131 chemin du Lac, 83520 Roquebrune-sur-Argens. Il a un espace pour les 2 à 8 ans et une tour de saut de 12 m dès 8 ans.", answered: true },
      { question: "Le bon peut-il être offert et utilisé un autre jour ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
  {
    slug: 'roquebrune-sur-argens',
    name: 'Roquebrune-sur-Argens',
    title: "Que faire à Roquebrune-sur-Argens ? Lac et mer | Var",
    description: "Le parc aquatique géant du lac de l'Aréna est à Roquebrune-sur-Argens : espace 2-8 ans, tour de 12 m dès 8 ans, accrobranche, très grand parking gratuit.",
    h1: "Activités nautiques à Roquebrune-sur-Argens",
    clip: "jeux",
    clipAlt: "Structures gonflables du parc aquatique du lac de l'Aréna, à Roquebrune-sur-Argens",
    bref: "À Roquebrune-sur-Argens, l'activité phare est le parc aquatique géant du lac de l'Aréna : espace pour les 2 à 8 ans, tour de saut de 12 m dès 8 ans, accrobranche et tyrolienne géante. Le lac propose aussi pédalos, kayaks et paddles. C'est la base principale du réseau. Réservation au 07 69 95 38 31.",
    reperes: [["Au lac", "Parc géant, accrobranche, tyrolienne"], ["Âges", "Dès 2 ans, tour de 12 m dès 8 ans"], ["Sur place", "Très grand parking gratuit, restaurant"], ["Adresse", "131 chemin du Lac"]],
    phares: ["parc-aquatique-arena", "kayak-paddle-pedalo", "bateau-sans-permis"],
    contentHtml: `<h2>Roquebrune-sur-Argens, la commune au grand rocher rouge</h2>
<p>On la reconnaît de loin. Son grand rocher rouge domine la plaine de l'Argens, au cœur de l'Est-Var. C'est une commune à deux visages : le village provençal et son massif d'un côté, le bord de mer et les plages de sable des Issambres de l'autre. Une station familiale, calme, où l'on vient passer la journée en plein air.</p>
<p>Et surtout, c'est ici que bat le cœur du réseau nautique. Sa base principale est au lac de l'Aréna, 131 chemin du Lac.</p>

<h2>Quelles activités nautiques depuis Roquebrune-sur-Argens ?</h2>
<p>Le grand rendez-vous, c'est le <strong>parc aquatique géant du lac de l'Aréna</strong>. Un immense terrain de jeux gonflables posé sur l'eau : on saute, on glisse, on grimpe, on tombe. Plusieurs parcours de niveaux différents, une tour de saut de 12 m dès 8 ans, un espace pensé pour les enfants de 2 à 8 ans, un accrobranche, une tyrolienne géante et des trampolines — avec même un parcours accessible dès 2 ans.</p>
<p>Envie de plus calme ? Le lac propose aussi des pédalos, des kayaks et des paddles. Tout est prévu pour rester la journée entière : restauration ouverte 7j/7, tables de pique-nique, vestiaires, casiers et un <strong>grand parking gratuit</strong>.</p>
<p>En mer, aux Issambres et sur les autres bases d'Agay à Pampelonne, le réseau propose aussi : parachute ascensionnel, ski nautique, wakeboard, baby-ski, bouées tractées, bateau sans permis, balade avec skipper, paddle géant, trottinettes des mers et scooter sous-marin.</p>

<h2>Venir au lac de l'Aréna</h2>
<p>L'adresse : <strong>131 chemin du Lac, 83520 Roquebrune-sur-Argens</strong>. Le parking est gratuit, avec de la place pour les bus. Le lac est ouvert tous les jours de 10h à 19h en juillet et août. La saison va d'avril à octobre, avec des horaires qui varient en dehors de l'été.</p>

<h2>Comment réserver à Roquebrune-sur-Argens</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. On vous aide à choisir entre la demi-journée et la journée au parc, et à ajouter une activité en mer si vous restez plusieurs jours. Le bon est offrable, sans date imposée : parfait pour faire plaisir.</p>`,
    faq: [
      { question: "Quelle activité nautique faire à Roquebrune-sur-Argens ?", answer: "Le grand rendez-vous est le parc aquatique géant du lac de l'Aréna : jeux gonflables, tour de saut de 12 m dès 8 ans, espace enfants de 2 à 8 ans, accrobranche, tyrolienne, trampolines, ainsi que pédalos, kayaks et paddles.", answered: true },
      { question: "Où se trouve le lac de l'Aréna ?", answer: "Au 131 chemin du Lac, 83520 Roquebrune-sur-Argens, dans le Var. Un très grand parking gratuit est sur place.", answered: true },
      { question: "Comment réserver au lac de l'Aréna ?", answer: "Par téléphone, au 07 69 95 38 31. Donnez le jour, le nombre de personnes et l'âge des enfants.", answered: true },
      { question: "Quels sont les horaires du lac de l'Aréna ?", answer: "Tous les jours de 10h à 19h en juillet et août. Le lac ouvre d'avril à octobre, avec des horaires qui varient en dehors de l'été : appelez le 07 69 95 38 31.", answered: true },
      { question: "À partir de quel âge peut-on profiter du parc aquatique ?", answer: "Il y a un espace pour les 2 à 8 ans, une tour de saut de 12 m accessible dès 8 ans et un parcours accessible dès 2 ans. Pour l'âge ou la taille minimum précis de chaque structure, appelez le 07 69 95 38 31.", answered: true },
      { question: "Y a-t-il un parking au lac de l'Aréna ?", answer: "Oui, un grand parking gratuit est disponible sur place, à Roquebrune-sur-Argens, avec restauration 7j/7, tables de pique-nique, vestiaires et casiers.", answered: true },
      { question: "Peut-on offrir une journée au lac ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
  {
    slug: 'frejus',
    name: 'Fréjus',
    title: "Activités nautiques à Fréjus : mer et parc aquatique | Var",
    description: "Près de Fréjus : ski nautique, bouées tractées et parachute en mer, parc aquatique géant à Roquebrune-sur-Argens. Un seul numéro : 07 69 95 38 31.",
    h1: "Activités nautiques à Fréjus",
    clip: "bouee",
    clipAlt: "Bouée tractée lancée derrière un bateau, face au littoral varois",
    bref: "Depuis Fréjus, vous avez deux choix : la mer, avec le ski nautique, le wakeboard, les bouées tractées et le parachute ascensionnel, ou le parc aquatique géant du lac de l'Aréna, à Roquebrune-sur-Argens. Les deux se réservent au même numéro, le 07 69 95 38 31.",
    reperes: [["En mer", "Ski nautique, bouées, parachute"], ["Au lac", "Parc aquatique géant"], ["Réservation", "Au 07 69 95 38 31"], ["Bon", "Offrable, sans date imposée"]],
    phares: ["parc-aquatique-arena", "bouees-tractees", "parachute-ascensionnel"],
    contentHtml: `<h2>Fréjus, la porte romaine de l'Est-Var</h2>
<p>Fréjus ne ressemble à aucune autre ville de la côte. Ici, on marche dans deux mille ans d'histoire. Les arènes romaines, le port antique, les vieilles pierres qui racontent la Rome de Provence. C'est une ville d'art et d'histoire, classée, vivante. Et juste devant, la mer. De grandes plages de sable qui s'étirent au soleil, faciles, familiales.</p>
<p>C'est cette double identité qui rend Fréjus unique. Le matin, on visite le patrimoine. L'après-midi, on file sur l'eau. La ville est la porte d'entrée ouest de l'Est-Var : de là, tout le littoral des activités nautiques s'ouvre à vous.</p>

<h2>Ce que le réseau propose depuis Fréjus</h2>
<p>Le secteur de Fréjus donne accès à deux univers. En mer, les sensations : le <strong>ski nautique</strong>, le <strong>wakeboard</strong>, les <strong>bouées tractées</strong> pour rire en famille, le <strong>parachute ascensionnel</strong> pour voir la côte d'en haut. Et pour un rythme plus doux, le <strong>kayak</strong>, le <strong>paddle</strong> et le <strong>pédalo</strong>, à son propre tempo, au ras de l'eau.</p>
<p>Tout proche, à Roquebrune-sur-Argens, un autre terrain de jeu vous attend : le <strong>parc aquatique géant du lac de l'Aréna</strong>. Des structures gonflables sur l'eau, un vrai parcours de sauts, de glissades et de plongeons. L'idéal quand on vient en famille ou entre amis et qu'on veut une grosse dose de fun sans permis ni technique.</p>
<p>Depuis Fréjus, vous avez donc le choix : l'adrénaline de la mer ou le grand jeu d'eau du lac. Parfois les deux, sur un même séjour.</p>

<h2>Comment réserver depuis Fréjus</h2>
<p>Le même numéro répond pour la mer et pour le lac : le <strong>07 69 95 38 31</strong>. Dites-nous votre envie et l'âge des participants, on vous oriente vers la bonne base.</p>
<p>Pour le parc aquatique, l'adresse est 131 chemin du Lac, 83520 Roquebrune-sur-Argens, avec un grand parking gratuit. Et si c'est pour offrir, demandez un bon : il n'a pas de date imposée.</p>`,
    faq: [
      { question: "Comment réserver une activité nautique depuis Fréjus ?", answer: "Par téléphone, au 07 69 95 38 31. Le même numéro répond pour les activités en mer et pour le parc aquatique du lac de l'Aréna.", answered: true },
      { question: "Quelles activités puis-je faire dans le secteur de Fréjus ?", answer: "En mer : ski nautique, wakeboard, bouées tractées, parachute ascensionnel, kayak, paddle et pédalo. Tout proche, à Roquebrune-sur-Argens, le parc aquatique géant du lac de l'Aréna avec ses structures gonflables sur l'eau.", answered: true },
      { question: "Où est le parc aquatique le plus proche de Fréjus dans le réseau ?", answer: "Au lac de l'Aréna, 131 chemin du Lac, 83520 Roquebrune-sur-Argens. Il est ouvert tous les jours de 10h à 19h en juillet et août.", answered: true },
      { question: "Le bon a-t-il une date fixe ?", answer: "Non. Le bon n'a pas de date imposée et il est offrable : c'est une idée de cadeau pour un proche qui aime la mer.", answered: true },
    ],
  },
  {
    slug: 'saint-raphael',
    name: 'Saint-Raphaël',
    title: "Activités nautiques à Saint-Raphaël, côté Estérel | Var",
    description: "Bateau sans permis, parachute, ski nautique, kayak ou parc aquatique : les activités nautiques à faire depuis Saint-Raphaël. Réservation au 07 69 95 38 31.",
    h1: "Activités nautiques à Saint-Raphaël",
    clip: "esterel",
    clipAlt: "Massif de l'Estérel et ses roches rouges vus de la mer",
    clipLarge: true,
    bref: "Depuis Saint-Raphaël, le réseau propose des sensations en mer (parachute ascensionnel, ski nautique, bouées tractées), des sorties à votre rythme (bateau sans permis, kayak, paddle) et le parc aquatique géant du lac de l'Aréna. Un seul numéro pour tout réserver : 07 69 95 38 31.",
    reperes: [["Sensations", "Parachute, ski nautique, bouées"], ["À votre rythme", "Bateau sans permis, kayak"], ["Réservation", "Au 07 69 95 38 31"], ["Bon", "Offrable, sans date imposée"]],
    phares: ["bateau-sans-permis", "parachute-ascensionnel", "parc-aquatique-arena"],
    contentHtml: `<h2>Saint-Raphaël, la grande station entre mer et Estérel</h2>
<p>Saint-Raphaël, c'est l'une des grandes stations de la Côte d'Azur varoise. Ici, la mer rencontre le massif de l'Estérel et ses roches rouges. Des ports animés, un bord de mer vivant, des criques de porphyre à deux pas, et Fréjus et Agay pour voisines. On vient à Saint-Raphaël pour la plage de sable, l'ambiance familiale et le grand air. Mais surtout, on y vient pour l'eau.</p>
<p>Parce qu'une fois sur place, une question revient toujours : <strong>quoi faire côté nautique ?</strong> Le réseau a de quoi répondre, en mer comme au lac.</p>

<h2>Toutes les activités du réseau, depuis Saint-Raphaël</h2>
<p>Le plan d'eau de l'Est-Var, c'est un terrain de jeu qui va d'Agay à Pampelonne. Depuis Saint-Raphaël, vous profitez de tout le catalogue du réseau :</p>
<ul>
<li><strong>Sensations en mer</strong> : parachute ascensionnel, ski nautique, wakeboard, baby-ski, bouées tractées, trottinettes des mers, scooter sous-marin.</li>
<li><strong>À votre rythme</strong> : bateau sans permis, balade en bateau avec skipper, kayak, paddle, paddle géant, pédalo.</li>
<li><strong>En famille</strong> : le parc aquatique géant du lac de l'Aréna, à Roquebrune-sur-Argens, tout près, pour un grand moment avec les enfants.</li>
</ul>
<p>Face au bleu de la Méditerranée et aux reflets rouges de l'Estérel, le décor de Saint-Raphaël donne une saveur particulière à chaque sortie.</p>

<h2>Comment réserver depuis Saint-Raphaël</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. Vous hésitez entre le ciel, le large et le lac ? On vous aide à trancher selon la météo, l'âge des enfants et le temps que vous avez.</p>
<p>Un proche est en vacances à Saint-Raphaël ? Le bon est <strong>offrable</strong> et n'a pas de date imposée : il choisit son jour.</p>`,
    faq: [
      { question: "Comment réserver une activité nautique à Saint-Raphaël ?", answer: "Par téléphone, au 07 69 95 38 31. On vous oriente vers l'activité et la base les plus adaptées, puis on cale le créneau.", answered: true },
      { question: "Quelles activités nautiques puis-je faire depuis Saint-Raphaël ?", answer: "Parachute ascensionnel, ski nautique, wakeboard, baby-ski, bouées tractées, bateau sans permis, balade avec skipper, kayak, paddle, paddle géant, pédalo, trottinettes des mers, scooter sous-marin, et le parc aquatique géant du lac de l'Aréna à Roquebrune-sur-Argens.", answered: true },
      { question: "Peut-on prévoir plusieurs activités en une seule fois ?", answer: "Oui. Un seul appel suffit pour prévoir plusieurs activités du réseau, pour plusieurs personnes.", answered: true },
      { question: "Le bon d'activité peut-il être offert en cadeau ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
  {
    slug: 'agay',
    name: 'Agay',
    title: "Bateau sans permis et activités nautiques à Agay | Var",
    description: "À Agay, prenez la barre d'un bateau sans permis le long de l'Estérel, ou partez en balade avec skipper. Réservation au 07 69 95 38 31.",
    h1: "Activités nautiques et bateau sans permis à Agay",
    clip: "bateau",
    clipAlt: "Bateau sans permis en mer devant les roches rouges de l'Estérel",
    bref: "À Agay, au pied de l'Estérel, deux sorties reviennent souvent : le bateau sans permis, pour longer la côte rouge à votre rythme, et la balade avec skipper, pour ne rien piloter. Elles se réservent au 07 69 95 38 31, comme tout le reste du réseau.",
    reperes: [["Vous pilotez", "Bateau sans permis"], ["On vous emmène", "Balade avec skipper"], ["Réservation", "Au 07 69 95 38 31"], ["Bon", "Offrable, sans date imposée"]],
    phares: ["bateau-sans-permis", "kayak-paddle-pedalo", "parc-aquatique-arena"],
    contentHtml: `<h2>Agay, la baie rouge de l'Estérel</h2>
<p>Agay, c'est une baie abritée, blottie au pied du massif de l'Estérel, sur la commune de Saint-Raphaël. Ici la roche est rouge, l'eau est claire, et le cadre reste avant tout nature. Une station familiale où la mer se vit simplement, sans artifice.</p>
<p>C'est justement ce décor qui donne envie de mettre le nez sur l'eau. Pas besoin d'un grand programme : une balade, un bateau, un plongeon dans le bleu et la journée prend une autre couleur. Agay se prête à ça, tranquillement, en famille comme entre amis.</p>

<h3>Quelles activités du réseau depuis Agay</h3>
<p>Le réseau nautique de l'Est-Var couvre tout le littoral, d'Agay à Pampelonne. Depuis ce secteur, deux envies reviennent souvent.</p>
<ul>
<li><strong>Le bateau sans permis</strong> : vous prenez la barre, vous longez la côte rouge de l'Estérel à votre rythme. Liberté totale, aucun brevet requis.</li>
<li><strong>La balade en bateau avec skipper</strong> : vous vous laissez guider, vous profitez du paysage sans rien piloter. Idéal pour découvrir les criques et l'eau claire de la baie.</li>
</ul>
<p>Et si vous voulez pousser plus loin, le réseau propose aussi : parachute ascensionnel, ski nautique, wakeboard, baby-ski, bouées tractées, kayak, paddle, paddle géant, pédalo, trottinettes des mers, scooter sous-marin. Pour les familles qui veulent une grosse journée sensations, le <strong>parc aquatique géant du lac de l'Aréna</strong>, à Roquebrune-sur-Argens, complète parfaitement le séjour non loin.</p>

<h3>Comment réserver depuis Agay</h3>
<p>Appelez le <strong>07 69 95 38 31</strong>. Vous dites si vous voulez piloter ou vous laisser emmener, et combien vous êtes à bord : on vous donne le lieu de départ et les créneaux, selon la mer.</p>
<p>Le bon est <strong>offrable</strong> et n'a pas de date imposée, pratique pour choisir une belle journée.</p>`,
    faq: [
      { question: "Comment réserver un bateau sans permis à Agay ?", answer: "Par téléphone, au 07 69 95 38 31. On vous indique le lieu de départ, les créneaux et ce qu'il faut savoir avant de prendre la barre.", answered: true },
      { question: "Quelles activités nautiques faire au départ du secteur d'Agay ?", answer: "Le bateau sans permis et la balade en bateau avec skipper sont idéaux pour longer la côte rouge de l'Estérel. Le réseau propose aussi des activités tractées, du kayak et du paddle, ainsi que le parc aquatique géant du lac de l'Aréna à Roquebrune-sur-Argens.", answered: true },
      { question: "Faut-il un permis bateau à Agay ?", answer: "Non, pas pour cette catégorie de location : le bateau sans permis se pilote après un briefing au départ. Si vous préférez ne rien piloter, choisissez la balade avec skipper.", answered: true },
      { question: "Le bon est-il offrable et peut-on choisir la date plus tard ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
  {
    slug: 'saint-aygulf',
    name: 'Saint-Aygulf',
    title: "Activités nautiques à Saint-Aygulf, en famille | Var",
    description: "Pédalo, kayak, paddle, bouées tractées ou parc aquatique géant : que faire sur l'eau en famille à Saint-Aygulf, entre Fréjus et Les Issambres.",
    h1: "Activités nautiques à Saint-Aygulf",
    clip: "pedalo",
    clipAlt: "Pédalo à toboggan vu du ciel sur une eau turquoise",
    bref: "Saint-Aygulf se trouve entre Fréjus et Les Issambres. En famille, on choisit souvent le pédalo, le kayak et le paddle, ou le parc aquatique géant du lac de l'Aréna. Pour plus de sensations : parachute ascensionnel, ski nautique et bouées. Tout se réserve au 07 69 95 38 31.",
    reperes: [["En famille", "Pédalo, kayak, parc aquatique"], ["Sensations", "Parachute, ski nautique, bouées"], ["Réservation", "Au 07 69 95 38 31"], ["Bon", "Offrable, sans date imposée"]],
    phares: ["kayak-paddle-pedalo", "parc-aquatique-arena", "bouees-tractees"],
    contentHtml: `<h2>Saint-Aygulf, la station familiale entre Fréjus et Les Issambres</h2>
<p>Saint-Aygulf a un caractère bien à elle. Coincée entre Fréjus et Les Issambres, la station alterne longues plages de sable et petites criques discrètes. L'ambiance y est tranquille, posée, très appréciée des familles qui reviennent chaque été. On vient ici pour la douceur de vivre, la baignade facile et des journées qui ne se pressent pas.</p>
<p>C'est justement ce rythme calme qui rend le nautique aussi agréable depuis Saint-Aygulf. Pas besoin de tout organiser à l'avance. On profite de la plage le matin, on décide de l'activité selon l'envie du jour, et un appel suffit pour caler tout ça.</p>

<h2>Quelles activités du réseau depuis Saint-Aygulf</h2>
<p>Depuis ce secteur, vous avez les activités du réseau nautique de l'Est-Var à portée. Pour les familles, le parc aquatique géant du lac de l'Aréna, à Roquebrune-sur-Argens, est une valeur sûre : trampolines, toboggans et jeux gonflables sur l'eau, de quoi occuper petits et grands.</p>
<p>Côté sensations, le catalogue couvre le parachute ascensionnel pour prendre de la hauteur au-dessus de la baie, le ski nautique, le wakeboard et les bouées tractées. Pour un moment plus doux, il y a le kayak, le paddle, le paddle géant et le pédalo, parfaits pour explorer les criques à son rythme. S'ajoutent aussi la balade en bateau avec skipper, le bateau sans permis, les trottinettes des mers et le scooter sous-marin.</p>

<h2>Comment réserver depuis Saint-Aygulf</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. On vous explique chaque activité et on vous conseille selon l'âge des enfants : le parc aquatique du lac de l'Aréna pour une journée entière, le pédalo ou le kayak pour une sortie courte.</p>
<p>Le lac est au 131 chemin du Lac, 83520 Roquebrune-sur-Argens, avec un grand parking gratuit. Pour offrir une activité, demandez un bon : il n'a pas de date imposée.</p>`,
    faq: [
      { question: "Comment réserver une activité nautique à Saint-Aygulf ?", answer: "Par téléphone, au 07 69 95 38 31. On vous conseille selon l'âge et l'envie de chacun, puis on cale la base et le créneau.", answered: true },
      { question: "Quelles activités nautiques peut-on faire près de Saint-Aygulf ?", answer: "Parc aquatique géant du lac de l'Aréna, parachute ascensionnel, ski nautique, wakeboard, bouées tractées, kayak, paddle, paddle géant, pédalo, bateau sans permis, balade avec skipper, trottinettes des mers et scooter sous-marin.", answered: true },
      { question: "Y a-t-il des activités adaptées aux familles à Saint-Aygulf ?", answer: "Oui. Saint-Aygulf est une station très familiale, et le réseau propose notamment le parc aquatique géant du lac de l'Aréna, le kayak, le paddle et le pédalo, faciles à partager en famille.", answered: true },
      { question: "Le bon d'activité est-il offrable ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
  {
    slug: 'ramatuelle-pampelonne',
    name: 'Ramatuelle (Pampelonne)',
    title: "Activités nautiques à Ramatuelle, plage de Pampelonne | Var",
    description: "Paddle, paddle transparent, kayak, surf et scooter sous-marin sur la plage de Pampelonne, à Ramatuelle. Réservation au 07 69 95 38 31.",
    h1: "Activités nautiques à Ramatuelle, plage de Pampelonne",
    clip: "scooter",
    clipAlt: "Nageur tiré par un scooter sous-marin dans une eau bleue",
    bref: "Sur la plage de Pampelonne, à Ramatuelle, une base du réseau propose paddle, paddle géant, paddle transparent, kayak, surf, scooter sous-marin et trottinette électrique. Vous réservez au 07 69 95 38 31.",
    reperes: [["Sur l'eau", "Paddle, kayak, surf"], ["Sous l'eau", "Scooter sous-marin"], ["Réservation", "Au 07 69 95 38 31"], ["Bon", "Offrable, sans date imposée"]],
    phares: ["kayak-paddle-pedalo", "parachute-ascensionnel", "bateau-sans-permis"],
    contentHtml: `<h2>Ramatuelle et Pampelonne, le sable mythique du golfe de Saint-Tropez</h2>
<p>Au sud du golfe de Saint-Tropez, Ramatuelle veille sur l'une des plages les plus célèbres de la Côte d'Azur : Pampelonne. Une longue étendue de sable, une eau claire, un horizon dégagé. Ici, on vient pour la mer. Et la mer, à Pampelonne, ce n'est pas juste bronzer : c'est aussi glisser, pagayer et plonger le regard sous la surface.</p>
<p>C'est exactement ce que propose le réseau nautique de l'Est-Var, qui couvre le littoral d'Agay jusqu'à Pampelonne. Une base du réseau opère directement sur ce secteur mythique, au ras du sable.</p>

<h3>Ce que vous pouvez faire sur l'eau à Pampelonne</h3>
<p>Sur ce secteur, l'ambiance est douce et contemplative, taillée pour profiter de l'eau turquoise. Le catalogue lié à Pampelonne comprend :</p>
<ul>
<li><strong>Paddle</strong> et <strong>paddle géant</strong> pour glisser en groupe ou en solo au petit matin</li>
<li><strong>Paddles transparents</strong> : vous pagayez au-dessus d'un fond visible, magique quand l'eau est claire</li>
<li><strong>Kayak</strong> pour longer la côte à votre rythme</li>
<li><strong>Surf</strong> quand les conditions se lèvent</li>
<li><strong>Scooter sous-marin</strong> pour explorer sous la surface</li>
<li><strong>Trottinettes électriques</strong> pour rejoindre l'eau et rayonner sur le secteur</li>
</ul>
<p>Et si vous cherchez plus de sensations, le reste du réseau propose aussi : parachute ascensionnel, ski nautique, wakeboard, bouées tractées, bateau sans permis, balade avec skipper, parc aquatique géant au lac de l'Aréna, à Roquebrune-sur-Argens.</p>

<h3>Comment réserver à Pampelonne</h3>
<p>Appelez le <strong>07 69 95 38 31</strong> avant de rejoindre la plage. On vous dit ce qui est disponible sur le secteur de Pampelonne et on vous oriente selon la météo, votre journée et votre groupe.</p>
<p>Envie d'offrir une sortie paddle ou scooter sous-marin ? Le bon est <strong>offrable</strong> et n'a pas de date imposée.</p>`,
    faq: [
      { question: "Quelles activités nautiques peut-on faire à Pampelonne (Ramatuelle) ?", answer: "Sur le secteur de Pampelonne, une base du réseau propose paddle, paddle géant, paddles transparents, kayak, surf, scooter sous-marin et trottinettes électriques. Les autres bases du réseau proposent aussi parachute ascensionnel, ski nautique, bouées tractées, bateau sans permis et balade avec skipper.", answered: true },
      { question: "Comment réserver une activité nautique à Ramatuelle ou Pampelonne ?", answer: "Par téléphone, au 07 69 95 38 31. On vous dit ce qui est disponible sur la plage de Pampelonne et on cale le créneau.", answered: true },
      { question: "Le paddle transparent, c'est quoi exactement ?", answer: "C'est un paddle dont la coque laisse voir le fond. Vous pagayez au-dessus de l'eau claire de Pampelonne en observant ce qui se passe sous la surface.", answered: true },
      { question: "Peut-on offrir une activité à Pampelonne ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
];
