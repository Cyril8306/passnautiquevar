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
    bref: "Aux Issambres, les activités nautiques partent de deux endroits. Côté plage : kayak, paddle, pédalo et trottinette des mers. Côté port : ski nautique dès 5 ans, baby-ski dès 3 ans, bouées tractées et bateau sans permis. Vous réservez au 07 69 95 38 31.",
    reperes: [["Sur la plage", "Kayak, paddle, pédalo"], ["Au port", "Ski nautique, bouées, bateau"], ["Réservation", "Au 07 69 95 38 31"], ["Bon", "Offrable, sans date imposée"]],
    phares: ["kayak-paddle-pedalo", "bouees-tractees", "bateau-sans-permis"],
    contentHtml: `<h2>Les Issambres, le côté mer de Roquebrune-sur-Argens</h2>
<p>Le village est un vrai coin de Var balnéaire. Une suite de petites plages et de criques, des ports de plaisance, une ambiance familiale et calme. On y vient pour se poser, pas pour la cohue. Les Issambres fait partie de la commune de Roquebrune-sur-Argens, entre mer et collines. C'est ce cadre tranquille qui rend le secteur parfait pour se mettre à l'eau, en famille ou entre amis.</p>

<h2>Quelles activités au départ des Issambres ?</h2>
<h3>Côté plage</h3>
<ul>
<li><strong>Kayak</strong>, <strong>paddle</strong> et <strong>paddle géant</strong> pour longer les criques à votre rythme</li>
<li><strong>Pédalo</strong> et <strong>trottinettes des mers</strong> pour une sortie détendue</li>
<li><strong>Paddle électrique</strong> et <strong>paddle transparent</strong> pour voir la côte autrement</li>
</ul>
<p>Ce sont des locations libres, en autonomie.</p>
<h3>Côté port des Issambres</h3>
<ul>
<li><a href="/ski-nautique-wakeboard/">Ski nautique et wakeboard</a> dès 5 ans, baby-ski dès 3 ans</li>
<li><a href="/bouees-tractees/">Bouées tractées</a> dès 5 ans, douces ou sportives</li>
<li><a href="/bateau-sans-permis/">Bateau sans permis</a>, jusqu'à 5 personnes, pour 4 heures ou la journée</li>
<li><strong>Balade en bateau avec skipper</strong> pour se laisser guider</li>
</ul>
<h2>Et le parc aquatique géant ?</h2>
<p>Il est sur la même commune, mais côté terre : au <strong>lac de l'Aréna</strong>, la base principale du réseau, 131 chemin du Lac, 83520 Roquebrune-sur-Argens. On y trouve les parcours gonflables, l'accrobranche et la tyrolienne géante. Tout est expliqué sur la page du <a href="/parc-aquatique-arena/">parc aquatique du lac de l'Aréna</a>.</p>

<h2>Comment réserver aux Issambres</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. On vous dit s'il vaut mieux venir côté plage ou côté port, et on cale le créneau avec vous. Le même numéro répond pour tout le réseau, d'Agay à Pampelonne.</p>
<p>Pour un cadeau, demandez un bon : il est <strong>offrable</strong> et n'a pas de date imposée.</p>`,
    faq: [
      { question: "Quelles activités nautiques faire aux Issambres ?", answer: "Côté plage : kayak, paddle, paddle géant, pédalo, trottinettes des mers et paddles électriques, en location libre. Côté port : ski nautique, wakeboard, bouées tractées, bateau sans permis et balade en bateau avec skipper.", answered: true },
      { question: "Comment réserver une activité aux Issambres ?", answer: "Par téléphone, au 07 69 95 38 31. On vous indique le lieu de départ, côté plage ou côté port, et le créneau.", answered: true },
      { question: "Le parc aquatique géant est-il aux Issambres ?", answer: "Il est sur la même commune, mais au lac de l'Aréna : 131 chemin du Lac, 83520 Roquebrune-sur-Argens. Un grand parking gratuit est sur place.", answered: true },
      { question: "Peut-on offrir une activité aux Issambres ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
  {
    slug: 'sainte-maxime',
    name: 'Sainte-Maxime',
    title: "Activités nautiques à Sainte-Maxime : parachute, bouées",
    description: "À Sainte-Maxime, parachute ascensionnel, ski nautique et bouées tractées partent de La Nartelle. Aussi paddle, kayak, pédalo. Tél. 07 69 95 38 31.",
    h1: "Activités nautiques à Sainte-Maxime",
    clip: "parachute",
    clipAlt: "Parachute ascensionnel jaune à visage souriant au-dessus de la mer",
    bref: "À Sainte-Maxime, le parachute ascensionnel, le ski nautique, le wakeboard et les bouées tractées partent du secteur de La Nartelle. Plus au calme : pédalo, kayak, paddle, et scooter sous-marin aux Sardinaux. Vous réservez au 07 69 95 38 31.",
    reperes: [["À La Nartelle", "Parachute, ski nautique, bouées"], ["Aux Sardinaux", "Scooter sous-marin, paddle, kayak"], ["Âges", "Bouées et ski dès 5 ans"], ["Réservation", "Au 07 69 95 38 31"]],
    phares: ["parachute-ascensionnel", "ski-nautique-wakeboard", "bouees-tractees"],
    contentHtml: `<h2>Sainte-Maxime, la station familiale du golfe de Saint-Tropez</h2>
<p>Sainte-Maxime tient une place à part sur la côte varoise. Posée sur la rive nord du golfe de Saint-Tropez, elle regarde Saint-Tropez droit dans les yeux, de l'autre côté de la baie. Ici, on vient en famille, souvent depuis des générations. C'est un grand classique des vacances dans le Var.</p>
<p>Sa longue plage de sable donne le ton : baignade tranquille, front de mer vivant, port de plaisance animé et marché qui rythme les matinées. On flâne, on prend son temps, et l'eau du golfe reste à portée de serviette toute la journée. C'est cette ambiance décontractée, tournée vers la mer, qui fait revenir les habitués année après année.</p>

<h2>Quelles activités nautiques depuis Sainte-Maxime</h2>
<h3>À La Nartelle : les sensations</h3>
<ul>
<li><a href="/parachute-ascensionnel/">Parachute ascensionnel</a>, jusqu'à 50 m au-dessus du golfe. C'est le seul départ du réseau. Notre guide du <a href="/premier-vol-parachute-ascensionnel/">premier vol</a> répond à vos questions, vertige compris.</li>
<li><a href="/bouees-tractees/">Bouées tractées</a>, dès 5 ans.</li>
<li><a href="/ski-nautique-wakeboard/">Ski nautique et wakeboard</a>, dès 5 ans avec un moniteur.</li>
</ul>
<h3>À La Nartelle et aux Sardinaux : à votre rythme</h3>
<p>Le <a href="/kayak-paddle-pedalo/">pédalo, le kayak et le paddle</a> se louent sur les deux secteurs, en version classique, transparente ou géante. Aux Sardinaux, vous pouvez aussi essayer le scooter sous-marin et la trottinette des mers.</p>
<h3>Et le parc aquatique ?</h3>
<p>Le <a href="/parc-aquatique-arena/">parc aquatique du lac de l'Aréna</a> est à environ 23 km par la route. Il convient dès 2 ans. Pour le situer parmi les autres, voyez notre <a href="/parcs-aquatiques-var/">comparatif des parcs aquatiques du Var</a>.</p>

<h2>Comment réserver depuis Sainte-Maxime</h2>
<p>Un appel au <strong>07 69 95 38 31</strong> suffit. Dites ce qui vous tente, sensations ou sortie tranquille, et combien vous êtes : on vous indique la base du golfe qui convient et les créneaux.</p>
<p>Fin de séjour, anniversaire ? Le bon est <strong>offrable</strong> et n'a pas de date imposée. La personne l'utilise sur la base de l'activité, le jour qui l'arrange.</p>`,
    faq: [
      { question: "Comment réserver une activité nautique à Sainte-Maxime ?", answer: "Par téléphone, au 07 69 95 38 31. On vous oriente vers la base du golfe qui propose l'activité et on vous donne les créneaux.", answered: true },
      { question: "Quelles activités nautiques peut-on faire dans le secteur de Sainte-Maxime ?", answer: "À La Nartelle : parachute ascensionnel, ski nautique, wakeboard, bouées tractées, pédalo, kayak et paddle. Aux Sardinaux : paddle, kayak, pédalo, trottinette des mers et scooter sous-marin.", answered: true },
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
<p>Le grand rendez-vous, c'est le <a href="/parc-aquatique-arena/">parc aquatique géant du lac de l'Aréna</a>. Un immense terrain de jeux gonflables posé sur l'eau : on saute, on glisse, on grimpe, on tombe. Plusieurs parcours de niveaux différents, une tour de saut de 12 m dès 8 ans, un espace pensé pour les enfants de 2 à 8 ans, un accrobranche, une tyrolienne géante et des trampolines. Vous hésitez avec un autre parc ? Voici notre <a href="/parcs-aquatiques-var/">comparatif des parcs aquatiques du Var</a>.</p>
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
      { question: "À partir de quel âge peut-on profiter du parc aquatique ?", answer: "Dès 2 ans dans l'espace des 2 à 8 ans. Le grand parc est accessible dès 5 ans avec un adulte et dès 8 ans en autonomie. La tour de saut de 12 m est ouverte dès 8 ans, l'accrobranche à partir de 1,10 m.", answered: true },
      { question: "Y a-t-il un parking au lac de l'Aréna ?", answer: "Oui, un grand parking gratuit est disponible sur place, à Roquebrune-sur-Argens, avec restauration 7j/7, tables de pique-nique, vestiaires et casiers.", answered: true },
      { question: "Peut-on offrir une journée au lac ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
  {
    slug: 'frejus',
    name: 'Fréjus',
    title: "Activités à Fréjus : mer, lac et parc aquatique",
    description: "Que faire à Fréjus ? Parc aquatique du lac de l'Aréna à 13 km, bateau sans permis à Agay, bouées et parachute à Sainte-Maxime. Tél. 07 69 95 38 31.",
    h1: "Activités à Fréjus : la mer, le lac et le parc aquatique",
    clip: "parc",
    clipAlt: "Parc aquatique géant du lac de l'Aréna vu du ciel, près de Fréjus",
    bref: "Depuis Fréjus, le parc aquatique géant du lac de l'Aréna est à 13 km, le bateau sans permis à 13 km, à Agay, et le parachute ascensionnel à 19 km, à Sainte-Maxime. Les bouées tractées et le ski nautique partent aussi des Issambres. Un seul numéro : 07 69 95 38 31.",
    reperes: [["Au lac, 13 km", "Parc aquatique dès 2 ans"], ["À Agay, 13 km", "Bateau sans permis"], ["À Sainte-Maxime, 19 km", "Parachute, bouées"], ["Réservation", "Au 07 69 95 38 31"]],
    phares: ["parc-aquatique-arena", "bouees-tractees", "parachute-ascensionnel"],
    contentHtml: `<h2>Que faire à Fréjus, côté eau ?</h2>
<p>Fréjus a de grandes plages de sable et deux mille ans d'histoire à visiter. Nos activités, elles, partent des communes voisines. Voici où aller, selon l'envie.</p>
<div class="tab"><table><thead><tr><th>Envie</th><th>Activité</th><th>Départ</th></tr></thead><tbody>
<tr><td>Une journée entière en famille</td><td><a href="/parc-aquatique-arena/">Parc aquatique géant</a></td><td>Lac de l'Aréna, à 13 km</td></tr>
<tr><td>Se balader en mer sans permis</td><td><a href="/bateau-sans-permis/">Bateau sans permis</a></td><td>Agay, à 13 km</td></tr>
<tr><td>Rire à plusieurs</td><td><a href="/bouees-tractees/">Bouée tractée</a></td><td>Les Issambres ou Sainte-Maxime</td></tr>
<tr><td>Voir la côte d'en haut</td><td><a href="/parachute-ascensionnel/">Parachute ascensionnel</a></td><td>Sainte-Maxime, à 19 km</td></tr>
<tr><td>Apprendre à glisser</td><td><a href="/ski-nautique-wakeboard/">Ski nautique, wakeboard</a></td><td>Les Issambres ou Sainte-Maxime</td></tr>
</tbody></table></div>
<p>Distances par la route, depuis le centre de Fréjus.</p>

<h2>Que faire à Fréjus avec des enfants ?</h2>
<ul>
<li><strong>De 2 à 4 ans</strong> : l'espace enfants du lac de l'Aréna, avec ses jeux d'eau.</li>
<li><strong>Dès 3 ans</strong> : le baby-ski, une première glisse encadrée, aux Issambres.</li>
<li><strong>Dès 5 ans</strong> : le grand parc gonflable avec un adulte, la bouée tractée en version douce.</li>
<li><strong>Dès 8 ans</strong> : le parc gonflable en autonomie et la tour de saut de 12 m.</li>
<li><strong>À partir de 1,10 m</strong> : l'accrobranche et la tyrolienne géante au-dessus du lac.</li>
</ul>
<p>Il y a plusieurs parcs autour de Fréjus, et ils ne se ressemblent pas. Notre <a href="/parcs-aquatiques-var/">comparatif des parcs aquatiques du Var</a> vous aide à choisir selon l'âge et la taille des enfants.</p>

<h2>Une journée type depuis Fréjus</h2>
<p>Le matin au lac, quand les enfants sont en forme. Le pique-nique aux tables, ou le restaurant. Puis l'accrobranche en fin d'après-midi. Vous préférez la mer ? Prenez le bateau à Agay pour 4 heures, avec une pause baignade.</p>

<h2>Comment réserver</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. Dites-nous l'âge des participants et le jour : on vous oriente vers le lac ou la mer. Pour offrir, demandez un bon, sans date imposée.</p>`,
    faq: [
      { question: "Que faire à Fréjus avec des enfants ?", answer: "Le parc aquatique du lac de l'Aréna convient dès 2 ans, avec un espace réservé aux 2 à 8 ans. En mer, le baby-ski commence à 3 ans et la bouée tractée à 5 ans.", answered: true },
      { question: "Comment réserver une activité nautique depuis Fréjus ?", answer: "Par téléphone, au 07 69 95 38 31. Le même numéro répond pour les activités en mer et pour le parc aquatique du lac de l'Aréna.", answered: true },
      { question: "Quelles activités puis-je faire dans le secteur de Fréjus ?", answer: "Le parc aquatique du lac de l'Aréna à 13 km, le bateau sans permis à Agay, les bouées tractées et le ski nautique aux Issambres ou à Sainte-Maxime, et le parachute ascensionnel à Sainte-Maxime.", answered: true },
      { question: "Où est le parc aquatique le plus proche de Fréjus dans le réseau ?", answer: "Au lac de l'Aréna, 131 chemin du Lac, 83520 Roquebrune-sur-Argens, à environ 13 km du centre de Fréjus. Il est ouvert tous les jours de 10h à 19h en juillet et août.", answered: true },
      { question: "Le bon a-t-il une date fixe ?", answer: "Non. Le bon n'a pas de date imposée et il est offrable : c'est une idée de cadeau pour un proche qui aime la mer.", answered: true },
    ],
  },
  {
    slug: 'saint-raphael',
    name: 'Saint-Raphaël',
    title: "Que faire à Saint-Raphaël : mer, Estérel et lac",
    description: "Que faire à Saint-Raphaël ? Bateau sans permis face à l'Estérel, à Agay, parc aquatique du lac de l'Aréna, parachute, bouées. Tél. 07 69 95 38 31.",
    h1: "Que faire à Saint-Raphaël : la mer, l'Estérel et le lac",
    clip: "esterel",
    clipAlt: "Massif de l'Estérel et ses roches rouges vus de la mer",
    clipLarge: true,
    bref: "À Saint-Raphaël, le plus simple est de prendre un bateau sans permis à Agay, à 7 km du centre, pour longer l'Estérel. Pour les enfants, le parc aquatique du lac de l'Aréna est à 19 km. Pour les sensations, le parachute et les bouées partent de Sainte-Maxime. Réservation au 07 69 95 38 31.",
    reperes: [["À Agay, 7 km", "Bateau sans permis"], ["Au lac, 19 km", "Parc aquatique dès 2 ans"], ["À Sainte-Maxime, 25 km", "Parachute, bouées"], ["Réservation", "Au 07 69 95 38 31"]],
    phares: ["bateau-sans-permis", "parachute-ascensionnel", "parc-aquatique-arena"],
    contentHtml: `<h2>L'Estérel depuis la mer</h2>
<p>Les roches rouges se voient bien depuis la route. Depuis l'eau, c'est autre chose. À <a href="/activites-nautiques/agay/">Agay</a>, un quartier de Saint-Raphaël, vous louez un <a href="/bateau-sans-permis/">bateau sans permis</a> pour 4 heures ou la journée, jusqu'à 5 personnes. Vous choisissez la crique, vous coupez le moteur, vous plongez.</p>

<h2>Avec des enfants</h2>
<p>Le <a href="/parc-aquatique-arena/">parc aquatique du lac de l'Aréna</a> est à environ 19 km du centre. Les 2 à 8 ans ont leur espace, les plus grands se lancent sur 250 structures gonflables. Si vous comparez avec d'autres parcs, lisez notre <a href="/parcs-aquatiques-var/">comparatif des parcs aquatiques du Var</a>.</p>

<h2>Pour les sensations</h2>
<p>Le <a href="/parachute-ascensionnel/">parachute ascensionnel</a> monte jusqu'à 50 m au-dessus du golfe de Saint-Tropez. Il part de Sainte-Maxime, à environ 25 km. La <a href="/bouees-tractees/">bouée tractée</a> et le <a href="/ski-nautique-wakeboard/">ski nautique</a> se font aussi aux Issambres, dès 5 ans.</p>

<h2>Trois idées selon votre temps</h2>
<ul>
<li><strong>Une demi-journée</strong> : le bateau à Agay, avec le pique-nique à bord.</li>
<li><strong>Une journée</strong> : le lac de l'Aréna, parc aquatique le matin, accrobranche et tyrolienne l'après-midi.</li>
<li><strong>Un week-end</strong> : le lac le samedi, la mer le dimanche.</li>
</ul>
<p>Distances par la route, depuis le centre de Saint-Raphaël.</p>

<h2>Comment réserver</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. On vous aide à choisir selon la météo, l'âge des enfants et le temps que vous avez. Un proche est en vacances ici ? Offrez-lui un bon, sans date imposée.</p>`,
    faq: [
      { question: "Comment réserver une activité nautique à Saint-Raphaël ?", answer: "Par téléphone, au 07 69 95 38 31. On vous oriente vers l'activité et la base les plus adaptées, puis on cale le créneau.", answered: true },
      { question: "Quelles activités nautiques puis-je faire depuis Saint-Raphaël ?", answer: "À Agay, sur la commune : bateau sans permis et trottinette des mers. Aux Issambres et à Sainte-Maxime : bouées tractées, ski nautique et wakeboard. Le parachute ascensionnel part de Sainte-Maxime. Le parc aquatique est au lac de l'Aréna, à Roquebrune-sur-Argens.", answered: true },
      { question: "Peut-on prévoir plusieurs activités en une seule fois ?", answer: "Oui. Un seul appel suffit pour prévoir plusieurs activités du réseau, pour plusieurs personnes.", answered: true },
      { question: "Le bon d'activité peut-il être offert en cadeau ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
  {
    slug: 'agay',
    name: 'Agay',
    title: "Bateau sans permis et activités nautiques à Agay | Var",
    description: "À Agay, prenez la barre d'un bateau sans permis le long de l'Estérel : 5 personnes, 4 heures ou la journée. Réservation au 07 69 95 38 31.",
    h1: "Activités nautiques et bateau sans permis à Agay",
    clip: "bateau",
    clipAlt: "Bateau sans permis en mer devant les roches rouges de l'Estérel",
    bref: "À Agay, au pied de l'Estérel, vous louez un bateau sans permis pour longer la côte rouge à votre rythme : jusqu'à 5 personnes, pour 4 heures ou la journée. La trottinette des mers part aussi d'ici, dès 5 ans. Réservation au 07 69 95 38 31.",
    reperes: [["Permis", "Aucun"], ["À bord", "Jusqu'à 5 personnes"], ["Durée", "4 heures ou la journée"], ["Réservation", "Au 07 69 95 38 31"]],
    phares: ["bateau-sans-permis", "parc-aquatique-arena", "bouees-tractees"],
    contentHtml: `<h2>Agay, la baie rouge de l'Estérel</h2>
<p>Agay, c'est une baie abritée, blottie au pied du massif de l'Estérel, sur la commune de Saint-Raphaël. Ici la roche est rouge, l'eau est claire, et le cadre reste avant tout nature. Une station familiale où la mer se vit simplement, sans artifice.</p>
<p>C'est justement ce décor qui donne envie de mettre le nez sur l'eau. Pas besoin d'un grand programme : une balade, un bateau, un plongeon dans le bleu et la journée prend une autre couleur. Agay se prête à ça, tranquillement, en famille comme entre amis.</p>

<h2>Que faire sur l'eau à Agay ?</h2>
<ul>
<li><a href="/bateau-sans-permis/">Bateau sans permis</a> : vous prenez la barre et vous longez l'Estérel. Le bateau est ombragé et on peut s'arrêter pour se baigner ou pique-niquer.</li>
<li><strong>Trottinette des mers</strong> : elle est électrique, dès 5 ans, jusqu'à 3 personnes.</li>
</ul>
<p>Vous préférez ne rien piloter ? La balade avec skipper part des <a href="/activites-nautiques/les-issambres/">Issambres</a>. Les bouées tractées et le ski nautique aussi.</p>

<h2>Et pour une journée avec les enfants ?</h2>
<p>Le <a href="/parc-aquatique-arena/">parc aquatique du lac de l'Aréna</a> est à environ 26 km par la route, avec un espace pour les 2 à 8 ans.</p>

<h2>Comment réserver depuis Agay</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. Dites combien vous êtes à bord et combien de temps vous voulez partir : on vous donne le lieu de départ et les créneaux, selon la mer.</p>
<p>Le bon est <strong>offrable</strong> et n'a pas de date imposée, pratique pour choisir une belle journée.</p>`,
    faq: [
      { question: "Comment réserver un bateau sans permis à Agay ?", answer: "Par téléphone, au 07 69 95 38 31. On vous indique le lieu de départ, les créneaux et ce qu'il faut savoir avant de prendre la barre.", answered: true },
      { question: "Quelles activités nautiques faire au départ du secteur d'Agay ?", answer: "Le bateau sans permis, jusqu'à 5 personnes, et la trottinette des mers, dès 5 ans. Les bouées tractées, le ski nautique et la balade avec skipper partent des Issambres.", answered: true },
      { question: "Faut-il un permis bateau à Agay ?", answer: "Non. Le bateau sans permis se pilote après une explication au départ. Si vous préférez ne rien piloter, une balade avec skipper part des Issambres.", answered: true },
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
<p>Depuis ce secteur, vous avez les activités du réseau nautique de l'Est-Var à portée. Pour les familles, le <a href="/parc-aquatique-arena/">parc aquatique du lac de l'Aréna</a>, à Roquebrune-sur-Argens, est une valeur sûre : trampolines, toboggans et jeux gonflables sur l'eau, de quoi occuper petits et grands.</p>
<p>La base la plus proche en mer est celle des <a href="/activites-nautiques/les-issambres/">Issambres</a>. On y trouve le <a href="/ski-nautique-wakeboard/">ski nautique</a>, les <a href="/bouees-tractees/">bouées tractées</a> dès 5 ans, le <a href="/bateau-sans-permis/">bateau sans permis</a>, la balade avec skipper, et côté plage le kayak, le paddle, le pédalo et la trottinette des mers. Le parachute ascensionnel part plus loin, de Sainte-Maxime.</p>

<h2>Comment réserver depuis Saint-Aygulf</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. On vous explique chaque activité et on vous conseille selon l'âge des enfants : le parc aquatique du lac de l'Aréna pour une journée entière, le pédalo ou le kayak pour une sortie courte.</p>
<p>Le lac est au 131 chemin du Lac, 83520 Roquebrune-sur-Argens, avec un grand parking gratuit. Pour offrir une activité, demandez un bon : il n'a pas de date imposée.</p>`,
    faq: [
      { question: "Comment réserver une activité nautique à Saint-Aygulf ?", answer: "Par téléphone, au 07 69 95 38 31. On vous conseille selon l'âge et l'envie de chacun, puis on cale la base et le créneau.", answered: true },
      { question: "Quelles activités nautiques peut-on faire près de Saint-Aygulf ?", answer: "Aux Issambres : ski nautique, wakeboard, bouées tractées, kayak, paddle, pédalo, bateau sans permis et balade avec skipper. Au lac de l'Aréna, à Roquebrune-sur-Argens : le parc aquatique géant. Le parachute ascensionnel part de Sainte-Maxime.", answered: true },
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
    bref: "Sur la plage de Pampelonne, à Ramatuelle, une base du réseau propose paddle, paddle géant, paddle transparent, kayak, surf, scooter sous-marin et pédalo. Vous réservez au 07 69 95 38 31.",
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
<li><strong>Pédalo</strong>, à l'heure ou à la demi-journée</li>
</ul>
<p>Et si vous cherchez plus de sensations, le reste du réseau propose aussi : parachute ascensionnel, ski nautique, wakeboard, bouées tractées, bateau sans permis, balade avec skipper, parc aquatique géant au lac de l'Aréna, à Roquebrune-sur-Argens.</p>

<h3>Comment réserver à Pampelonne</h3>
<p>Appelez le <strong>07 69 95 38 31</strong> avant de rejoindre la plage. On vous dit ce qui est disponible sur le secteur de Pampelonne et on vous oriente selon la météo, votre journée et votre groupe.</p>
<p>Envie d'offrir une sortie paddle ou scooter sous-marin ? Le bon est <strong>offrable</strong> et n'a pas de date imposée.</p>`,
    faq: [
      { question: "Quelles activités nautiques peut-on faire à Pampelonne (Ramatuelle) ?", answer: "Sur le secteur de Pampelonne, une base du réseau propose paddle, paddle géant, paddles transparents, kayak, surf, scooter sous-marin et pédalo. Les autres bases du réseau proposent aussi parachute ascensionnel, ski nautique, bouées tractées, bateau sans permis et balade avec skipper.", answered: true },
      { question: "Comment réserver une activité nautique à Ramatuelle ou Pampelonne ?", answer: "Par téléphone, au 07 69 95 38 31. On vous dit ce qui est disponible sur la plage de Pampelonne et on cale le créneau.", answered: true },
      { question: "Le paddle transparent, c'est quoi exactement ?", answer: "C'est un paddle dont la coque laisse voir le fond. Vous pagayez au-dessus de l'eau claire de Pampelonne en observant ce qui se passe sous la surface.", answered: true },
      { question: "Peut-on offrir une activité à Pampelonne ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
];
