// Les 6 pages activites (contenu redige + verifie anti-invention/anti-WGP).
// Genere par src/pages/[activite].astro. image = uniquement visuels surs (footage Cyril / parc deja publie).

export interface FaqItem { question: string; answer: string; answered: boolean; }
export interface Activite {
  slug: string;
  name: string;
  image?: string;
  imageAlt?: string;
  title: string;
  description: string;
  h1: string;
  contentHtml: string;
  faq: FaqItem[];
}

export const activites: Activite[] = [
  {
    slug: 'parc-aquatique-arena',
    name: 'Parc aquatique géant',
    image: '/media/feat-arena.webp',
    imageAlt: "Parc aquatique gonflable géant sur le lac de l'Aréna, à Roquebrune-sur-Argens",
    title: "Parc aquatique du Var : lac de l'Aréna, Roquebrune",
    description: "Parc aquatique gonflable au lac de l'Aréna, à 13 km de Fréjus : dès 2 ans, tour de 12 m, gilets fournis, parking gratuit. Réservez au 07 69 95 38 31.",
    h1: "Parc aquatique géant du lac de l'Aréna, à Roquebrune-sur-Argens",
    contentHtml: `<h2>Un parc aquatique gonflable, posé sur un lac</h2>
<p>Ici, pas de bassins en béton. Le parc est installé sur le lac de l'Aréna, au pied du rocher de Roquebrune : <strong>250 structures gonflables sur 3 000 m²</strong>, réparties sur trois niveaux. On saute, on glisse, on grimpe, on tombe dans l'eau.</p>
<p>La tour de saut monte à 12 m. À terre, l'accrobranche se termine par une tyrolienne géante au-dessus du lac.</p>

<h2>Quel âge pour quelle activité ?</h2>
<div class="tab"><table><thead><tr><th>Activité</th><th>Accès</th></tr></thead><tbody>
<tr><td>Espace enfants, sur terre et dans l'eau</td><td>De 2 à 8 ans</td></tr>
<tr><td>Grand parc gonflable</td><td>Dès 5 ans avec un adulte, dès 8 ans en autonomie</td></tr>
<tr><td>Tour de saut de 12 m</td><td>Dès 8 ans</td></tr>
<tr><td>Accrobranche et tyrolienne géante</td><td>À partir de 1,10 m</td></tr>
<tr><td>Pédalo, kayak, paddle</td><td>En famille, gilet fourni</td></tr>
</tbody></table></div>
<p>Vous hésitez avec un autre parc ? Lisez notre <a href="/parcs-aquatiques-var/">comparatif des parcs aquatiques du Var</a>, par âge et par taille.</p>

<h2>Ce qu'il faut apporter</h2>
<p>Un maillot et une serviette. Un short par-dessus le maillot rend les glissades plus confortables. Pour l'accrobranche, prévoyez des chaussures fermées. Le gilet de sauvetage est fourni et obligatoire, même pour les bons nageurs.</p>

<h2>Manger et se poser</h2>
<p>Il y a un restaurant, un snack, un îlot bar et des tables pour votre pique-nique. Vous trouverez aussi des vestiaires, des casiers, des transats à louer et des carbets, des paillotes à l'ombre à privatiser.</p>

<h2>Venir au lac</h2>
<p>L'adresse : <strong>131 chemin du Lac, 83520 Roquebrune-sur-Argens</strong>. Par la route, comptez environ 13 km depuis le centre de <a href="/activites-nautiques/frejus/">Fréjus</a>, 19 km depuis <a href="/activites-nautiques/saint-raphael/">Saint-Raphaël</a> et 23 km depuis <a href="/activites-nautiques/sainte-maxime/">Sainte-Maxime</a>. Le grand parking est gratuit.</p>
<p>Le lac est ouvert tous les jours de 10h à 19h en juillet et août. La saison va d'avril à octobre, avec des horaires qui varient en dehors de l'été.</p>

<h2>Demi-journée ou journée ?</h2>
<p>Dites-nous combien vous êtes, l'âge des enfants et le jour choisi au <strong>07 69 95 38 31</strong> : on vous aide à choisir entre les deux. Pour un cadeau, demandez un bon, sans date imposée.</p>`,
    faq: [
      { question: "Faut-il savoir nager pour le parc aquatique ?", answer: "Non, ce n'est pas nécessaire. Le gilet de sauvetage est fourni et obligatoire. Pour un groupe de mineurs, colonie ou centre de loisirs, demandez les conditions au 07 69 95 38 31.", answered: true },
      { question: "Quelle taille faut-il pour l'accrobranche et la tyrolienne ?", answer: "Il faut mesurer au moins 1,10 m. Le baudrier et le casque sont fournis. Prévoyez des chaussures fermées.", answered: true },
      { question: "Comment réserver le parc aquatique du lac de l'Aréna ?", answer: "Par téléphone, au 07 69 95 38 31. Vous indiquez le nombre de personnes, l'âge des enfants et le jour souhaité, et on vous oriente vers le pass demi-journée ou journée.", answered: true },
      { question: "Où se trouve le parc aquatique de l'Aréna ?", answer: "Au lac de l'Aréna, 131 chemin du Lac, 83520 Roquebrune-sur-Argens, dans le Var. Un grand parking gratuit est sur place.", answered: true },
      { question: "Quels sont les horaires du parc ?", answer: "Le lac de l'Aréna est ouvert tous les jours de 10h à 19h en juillet et août. La saison va d'avril à octobre, avec des horaires qui varient en dehors de l'été : appelez le 07 69 95 38 31.", answered: true },
      { question: "À partir de quel âge peut-on accéder au parc ?", answer: "Dès 2 ans dans l'espace réservé aux 2 à 8 ans. Le grand parc gonflable est accessible dès 5 ans avec un adulte, et dès 8 ans en autonomie. La tour de saut de 12 m est ouverte dès 8 ans.", answered: true },
      { question: "Peut-on offrir une entrée au parc ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
      { question: "Y a-t-il un parking sur place ?", answer: "Oui, un grand parking gratuit est disponible sur place, à Roquebrune-sur-Argens.", answered: true },
      { question: "Les casiers sont-ils gratuits ?", answer: "Cette information se confirme par téléphone, au 07 69 95 38 31.", answered: false },
    ],
  },
  {
    slug: 'parachute-ascensionnel',
    name: 'Parachute ascensionnel',
    image: '/media/card-parachute.webp',
    imageAlt: "Parachute ascensionnel jaune au-dessus du golfe de Saint-Tropez",
    title: "Parachute ascensionnel à Sainte-Maxime, près de Fréjus",
    description: "Vol en parachute ascensionnel au départ de La Nartelle, à Sainte-Maxime, à 19 km de Fréjus. Jusqu'à 50 m de haut. Réservez au 07 69 95 38 31.",
    h1: "Parachute ascensionnel à Sainte-Maxime, près de Fréjus",
    contentHtml: `<h2>Comment se passe un vol ?</h2>
<ol>
<li><strong>L'accueil.</strong> On vous explique les consignes de sécurité.</li>
<li><strong>L'équipement.</strong> Vous mettez un harnais, puis vous vous installez sur la plateforme du bateau.</li>
<li><strong>Le décollage.</strong> Le bateau accélère, la voile vous soulève en douceur.</li>
<li><strong>Le vol.</strong> Vous montez jusqu'à 50 m au-dessus de la mer, face au golfe de Saint-Tropez.</li>
<li><strong>Le retour.</strong> La descente est contrôlée et vous vous posez sur le bateau.</li>
</ol>
<p>Vous n'avez rien à piloter. C'est le bateau qui fait le travail.</p>

<h2>D'où part-on ?</h2>
<p>Du secteur de <strong>La Nartelle, à <a href="/activites-nautiques/sainte-maxime/">Sainte-Maxime</a></strong>. Par la route, c'est à environ 19 km du centre de <a href="/activites-nautiques/frejus/">Fréjus</a> et 25 km de celui de <a href="/activites-nautiques/saint-raphael/">Saint-Raphaël</a>. Le lieu exact du rendez-vous vous est donné à la réservation.</p>

<h2>Seul ou à plusieurs ?</h2>
<p>Le vol se fait seul, à deux ou en groupe. L'équipe forme les duos selon la météo et le poids de chacun. L'âge et le poids admis se vérifient avant de réserver, au <strong>07 69 95 38 31</strong>.</p>

<h2>Et si vous avez le vertige ?</h2>
<p>Dites-le au téléphone et à l'équipe avant de partir. Si l'un de vous préfère rester sur l'eau, la <a href="/bouees-tractees/">bouée tractée</a> part du même secteur, en version douce ou sportive. Pour savoir à quoi vous attendre, lisez notre guide du <a href="/premier-vol-parachute-ascensionnel/">premier vol en parachute ascensionnel</a>.</p>

<h2>Offrir un vol</h2>
<p>Le bon n'a pas de date imposée. La personne choisit son jour, puis vole au départ de Sainte-Maxime.</p>`,
    faq: [
      { question: "À quelle hauteur monte-t-on ?", answer: "Jusqu'à 50 mètres au-dessus de la mer. La montée est progressive et la descente est contrôlée, avec un retour sur le bateau.", answered: true },
      { question: "Faut-il savoir nager pour le parachute ascensionnel ?", answer: "Non, ce n'est pas nécessaire. Le gilet de sauvetage est fourni et obligatoire.", answered: true },
      { question: "Comment réserver un vol en parachute ascensionnel ?", answer: "Par téléphone, au 07 69 95 38 31. On vous donne les créneaux, le lieu du rendez-vous et les conditions pour voler.", answered: true },
      { question: "Peut-on combiner le parachute avec d'autres activités ?", answer: "Oui. Un seul appel suffit pour prévoir le parachute ascensionnel et d'autres activités du réseau, pour une ou plusieurs personnes.", answered: true },
      { question: "Où vole-t-on avec le parachute ascensionnel ?", answer: "Au-dessus de la mer, dans le golfe de Saint-Tropez. Le départ se fait dans le secteur de La Nartelle, à Sainte-Maxime, à environ 19 km du centre de Fréjus.", answered: true },
      { question: "Peut-on offrir un vol en cadeau ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
      { question: "Quel est l'âge minimum et le poids requis pour voler ?", answer: "Cette information se confirme par téléphone, au 07 69 95 38 31.", answered: false },
      { question: "Peut-on voler à deux ?", answer: "Oui. Le vol se fait seul, à deux ou en groupe, selon la météo et le poids de chacun.", answered: true },
    ],
  },
  {
    slug: 'ski-nautique-wakeboard',
    name: 'Ski nautique, wakeboard et baby-ski',
    image: '/media/act-ski.webp',
    imageAlt: "Ski nautique et wakeboard tractés derrière un bateau dans l'Est-Var",
    title: "Ski nautique, wakeboard et baby-ski dans l'Est-Var",
    description: "Ski nautique et wakeboard dès 5 ans, baby-ski dès 3 ans, aux Issambres et à Sainte-Maxime. Séances encadrées, matériel fourni. Tél. 07 69 95 38 31.",
    h1: "Ski nautique, wakeboard et baby-ski dans l'Est-Var",
    contentHtml: `<h2>Ski nautique, wakeboard, baby-ski : c'est quoi ?</h2>
<p>Trois façons de glisser derrière un bateau, en mer, dans l'Est-Var. Vous êtes tracté. Un pilote conduit le bateau. Vous glissez sur l'eau.</p>
<p>Le <strong>ski nautique</strong> se pratique sur deux skis. Un pied sur chaque ski, vous filez sur la surface, dans le sillage du bateau.</p>
<p>Le <strong>wakeboard</strong>, c'est une planche unique. Les pieds sont placés en travers, comme sur un snowboard. La vague du bateau devient un tremplin pour sauter.</p>
<p>Le <strong>baby-ski</strong> est une première approche pensée pour les jeunes enfants. Une façon douce de découvrir la sensation, en toute simplicité.</p>

<h2>Pour qui ?</h2>
<p>Pour les débutants curieux comme pour ceux qui veulent progresser. Les sessions sont encadrées : vous n'êtes jamais seul, un pilote reste aux commandes du bateau.</p>
<p>Le baby-ski se découvre <strong>dès 3 ans</strong>. Le ski nautique et le wakeboard s'apprennent <strong>dès 5 ans</strong>, avec un moniteur.</p>

<h2>Où ça se passe ?</h2>
<p>Deux bases proposent le ski nautique et le wakeboard : <a href="/activites-nautiques/les-issambres/">Les Issambres</a> et La Nartelle, à <a href="/activites-nautiques/sainte-maxime/">Sainte-Maxime</a>. Le baby-ski se réserve auprès de la base des Issambres.</p>

<h2>Comment réserver une session</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. Dites votre niveau et l'âge des participants : on vous propose la base et le créneau.</p>
<p>Un proche aime les sensations ? Le bon est <strong>offrable</strong> et n'a pas de date imposée.</p>

<h2>Le matériel</h2>
<p>Tout est fourni : skis ou planche, gilet et combinaison. Vous venez avec un maillot et une serviette. Le nombre de séances pour tenir debout dépend de chacun : votre moniteur vous le dira mieux après un premier essai.</p>`,
    faq: [
      { question: "Quelle est la différence entre ski nautique et wakeboard ?", answer: "Le ski nautique se pratique sur deux skis, un pied sur chacun. Le wakeboard utilise une planche unique, les pieds placés en travers, pour sauter sur la vague du bateau.", answered: true },
      { question: "À partir de quel âge un enfant peut-il commencer ?", answer: "Dès 3 ans avec le baby-ski, et dès 5 ans pour le ski nautique et le wakeboard. Les séances sont encadrées par un moniteur.", answered: true },
      { question: "Combien de séances faut-il pour tenir debout ?", answer: "Cette information se confirme par téléphone, au 07 69 95 38 31.", answered: false },
      { question: "Le matériel est-il fourni ?", answer: "Oui. Les skis ou la planche, le gilet et la combinaison sont fournis.", answered: true },
      { question: "Comment réserver une session de ski nautique ou de wakeboard ?", answer: "Par téléphone, au 07 69 95 38 31. Donnez votre niveau et l'âge des participants, on vous propose une base et un créneau.", answered: true },
      { question: "Peut-on offrir une session en cadeau ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
    ],
  },
  {
    slug: 'bateau-sans-permis',
    name: 'Bateau sans permis et balade en bateau',
    image: '/media/act-bateau.webp',
    imageAlt: "Bateau sans permis en mer, sur la côte varoise",
    title: "Bateau sans permis à Agay et aux Issambres, près de Fréjus",
    description: "Location de bateau sans permis à Agay, près de Saint-Raphaël, et aux Issambres : 5 personnes, 4 heures ou la journée. Réservez au 07 69 95 38 31.",
    h1: "Location de bateau sans permis à Agay et aux Issambres",
    contentHtml: `<h2>Agay ou Les Issambres : d'où partir ?</h2>
<div class="tab"><table><thead><tr><th>Départ</th><th>Ce que vous voyez</th><th>Pratique si vous logez à</th></tr></thead><tbody>
<tr><td><a href="/activites-nautiques/agay/">Agay</a></td><td>Les roches rouges de l'Estérel et leurs criques</td><td>Saint-Raphaël (7 km du centre), Fréjus (13 km), Agay</td></tr>
<tr><td><a href="/activites-nautiques/les-issambres/">Les Issambres</a></td><td>Les petites plages et l'entrée du golfe de Saint-Tropez</td><td>Saint-Aygulf, Les Issambres, Sainte-Maxime</td></tr>
</tbody></table></div>
<p>Il n'y a pas de départ depuis les ports de Fréjus et de Saint-Raphaël : le plus proche est Agay.</p>

<h2>Le bateau sans permis, c'est vous le capitaine</h2>
<ul>
<li><strong>Permis</strong> : aucun.</li>
<li><strong>À bord</strong> : jusqu'à 5 personnes, avec un coin à l'ombre.</li>
<li><strong>Durée</strong> : 4 heures ou la journée.</li>
<li><strong>Avant de partir</strong> : on vous explique la conduite et les règles de navigation, et on vous remet l'équipement.</li>
</ul>
<p>Vous pouvez vous arrêter pour vous baigner ou pique-niquer. L'âge minimum pour piloter et la zone autorisée vous sont précisés au <strong>07 69 95 38 31</strong>.</p>

<h2>La balade avec skipper, vous ne pilotez rien</h2>
<p>Elle part des <strong>Issambres</strong>, avec deux programmes :</p>
<ul>
<li>le matin, vers la plage de Pampelonne et la baie des Canebiers ;</li>
<li>en fin d'après-midi, vers la pointe des Sardinaux, avec apéritif au coucher du soleil.</li>
</ul>
<p>Les gilets sont fournis, et les enfants sont les bienvenus.</p>

<h2>Lequel choisir ?</h2>
<p>Prenez le bateau sans permis si vous voulez décider de vos arrêts. Prenez le skipper si vous êtes en vacances jusqu'au bout des doigts, ou si personne ne se sent de tenir la barre.</p>

<h2>Un bateau à offrir</h2>
<p>Demandez un bon : il n'a pas de date imposée. Pratique pour attendre une mer calme.</p>`,
    faq: [
      { question: "Où louer un bateau sans permis près de Fréjus et Saint-Raphaël ?", answer: "À Agay, à environ 7 km du centre de Saint-Raphaël et 13 km de celui de Fréjus, face à l'Estérel. Un autre départ existe aux Issambres, côté golfe de Saint-Tropez.", answered: true },
      { question: "Combien de personnes et combien de temps ?", answer: "Jusqu'à 5 personnes à bord, pour 4 heures ou pour la journée.", answered: true },
      { question: "Faut-il un permis pour la location de bateau sans permis ?", answer: "Non. Pour cette catégorie de location, aucun permis n'est requis. Vous pilotez vous-même après un briefing donné au départ.", answered: true },
      { question: "Quelle est la différence entre le bateau sans permis et la balade avec skipper ?", answer: "Avec le bateau sans permis, vous pilotez vous-même. Avec la balade encadrée, un skipper tient la barre et vous êtes passager.", answered: true },
      { question: "Combien de personnes peuvent monter à bord de la balade avec skipper ?", answer: "Le nombre de places se confirme au 07 69 95 38 31. Sur le bateau sans permis, vous pouvez être jusqu'à 5.", answered: true },
      { question: "Comment réserver un bateau sans permis ?", answer: "Par téléphone, au 07 69 95 38 31. Dites si vous préférez partir d'Agay ou des Issambres : on vous donne les créneaux et le rendez-vous.", answered: true },
      { question: "Peut-on offrir une sortie en bateau ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
      { question: "Quel est l'âge minimum pour piloter et quelle est la zone de navigation ?", answer: "Cette information se confirme par téléphone, au 07 69 95 38 31.", answered: false },
    ],
  },
  {
    slug: 'bouees-tractees',
    name: 'Bouées tractées',
    image: '/media/act-bouees.webp',
    imageAlt: "Bouée tractée derrière un bateau, face aux collines du littoral varois",
    title: "Bouée tractée aux Issambres et à Sainte-Maxime | Var",
    description: "Bouée tractée dès 5 ans aux Issambres et à Sainte-Maxime, près de Fréjus : canapé, banane, Fly Fish, douce ou sportive. Réservez au 07 69 95 38 31.",
    h1: "Bouée tractée aux Issambres et à Sainte-Maxime",
    contentHtml: `<h2>Quatre bouées, quatre façons de tomber à l'eau</h2>
<div class="tab"><table><thead><tr><th>Bouée</th><th>Position</th><th>Places</th></tr></thead><tbody>
<tr><td>Canapé</td><td>Assis, bien calé</td><td>8 enfants ou 6 adultes</td></tr>
<tr><td>Banane</td><td>À califourchon</td><td>10 enfants ou 6 adultes</td></tr>
<tr><td>Air Stream</td><td>Allongé sur le ventre</td><td>8 enfants ou 6 adultes</td></tr>
<tr><td>Fly Fish</td><td>Elle décolle de l'eau, la plus forte en sensations</td><td>6 personnes</td></tr>
</tbody></table></div>

<h2>Dès quel âge ?</h2>
<p><strong>Dès 5 ans</strong>, sur toutes les bouées. Le gilet est fourni et les consignes sont expliquées avant de partir. Vous dites au pilote jusqu'où aller : allure tranquille avec les enfants, virages et vitesse entre amis.</p>

<h2>Où faire de la bouée tractée près de Fréjus ?</h2>
<p>Deux bases en proposent : <a href="/activites-nautiques/les-issambres/">Les Issambres</a>, entre Fréjus et Sainte-Maxime, et La Nartelle, à <a href="/activites-nautiques/sainte-maxime/">Sainte-Maxime</a>, à environ 19 km du centre de Fréjus. On vous oriente selon la mer et les places du jour.</p>

<h2>Comment réserver</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. Dites combien vous êtes et l'âge des enfants. À Sainte-Maxime, vous pouvez ajouter un vol en <a href="/parachute-ascensionnel/">parachute ascensionnel</a> le même jour.</p>
<p>Pour un cadeau, demandez un bon, sans date imposée.</p>`,
    faq: [
      { question: "Faut-il savoir nager pour la bouée tractée ?", answer: "Non, ce n'est pas nécessaire. Le gilet de sauvetage est fourni et obligatoire. Dites-le au pilote avant de partir.", answered: true },
      { question: "Comment réserver la bouée tractée ?", answer: "Par téléphone, au 07 69 95 38 31. On vous propose une base, un créneau et l'allure qui convient à votre groupe.", answered: true },
      { question: "Peut-on prévoir plusieurs activités en même temps ?", answer: "Oui. Un seul appel suffit pour prévoir plusieurs activités du réseau, pour plusieurs personnes.", answered: true },
      { question: "La bouée tractée est-elle adaptée aux enfants ?", answer: "Oui, dès 5 ans. Le pilote adapte l'allure : douce avec les enfants, plus sportive entre amis. Le gilet est fourni.", answered: true },
      { question: "Combien de personnes peuvent monter sur une bouée ?", answer: "De 6 à 10 selon la bouée. La banane prend jusqu'à 10 enfants ou 6 adultes, le canapé et l'Air Stream jusqu'à 8 enfants ou 6 adultes, et le Fly Fish jusqu'à 6 personnes.", answered: true },
      { question: "Peut-on offrir la bouée tractée en cadeau ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
      { question: "Sur quelles bases pratique-t-on la bouée tractée ?", answer: "Aux Issambres et à La Nartelle, à Sainte-Maxime. Au 07 69 95 38 31, on vous oriente vers la base adaptée le jour même.", answered: true },
    ],
  },
  {
    slug: 'kayak-paddle-pedalo',
    name: 'Kayak, paddle et pédalo',
    image: '/media/act-paddle.webp',
    imageAlt: "Cours de paddle au coucher du soleil, aux Issambres",
    title: "Kayak, paddle, pédalo : lac de l'Aréna et Les Issambres",
    description: "Louez kayak, paddle ou pédalo au lac de l'Aréna, à Roquebrune-sur-Argens, ou en mer aux Issambres. Départ du bord, sans moniteur. Tél. 07 69 95 38 31.",
    h1: "Kayak, paddle et pédalo au lac de l'Aréna et aux Issambres",
    contentHtml: `<h2>Sur le lac ou en mer, au départ du bord</h2>
<p>Envie de partir sur l'eau, à votre rythme, sans moniteur ? Vous avez le choix entre l'eau douce et la mer. Vous partez en autonomie, vous ramez, vous pédalez.</p>
<h3>Au lac de l'Aréna</h3>
<p>À Roquebrune-sur-Argens, le lac propose <strong>pédalos</strong>, <strong>kayaks</strong> et <strong>paddles</strong>, juste à côté du parc aquatique géant. Le parking est gratuit et la restauration est sur place.</p>
<h3>En mer, aux Issambres</h3>
<ul>
<li><strong>Pédalos</strong> pour une sortie tranquille en famille ou à deux.</li>
<li><strong>Kayaks</strong> à une, deux ou trois places pour longer la côte.</li>
<li><strong>Paddles</strong> et <strong>paddle géant</strong> à partager.</li>
<li><strong>Trottinettes des mers et paddles électriques</strong> pour glisser sans effort.</li>
</ul>
<h3>À Sainte-Maxime et à Pampelonne</h3>
<p>Le <strong>scooter sous-marin</strong> vous tire sous la surface, au départ de <a href="/activites-nautiques/sainte-maxime/">Sainte-Maxime</a> et de <a href="/activites-nautiques/ramatuelle-pampelonne/">Pampelonne</a>. Aucune expérience de plongée n'est demandée. Vous y trouverez aussi le paddle transparent, le paddle et le kayak.</p>

<h2>Comment réserver</h2>
<p>Appelez le <strong>07 69 95 38 31</strong>. On vous dit ce qui est disponible, au lac comme en mer, et on vous conseille selon l'âge des enfants.</p>
<h2>Bon à savoir</h2>
<ul>
<li>Le gilet est fourni et obligatoire. Il n'est pas nécessaire de savoir nager.</li>
<li>Le pédalo accueille jusqu'à 5 personnes. Il se loue à l'heure ou à la demi-journée.</li>
<li>La trottinette des mers se pratique dès 5 ans.</li>
</ul>
<p>Vous voulez faire plaisir ? Le bon est <strong>offrable</strong> et n'a pas de date imposée.</p>

<h2>Lac ou mer, comment choisir ?</h2>
<p>Au lac, vous combinez la location avec le parc aquatique, sur une journée complète. En mer, vous longez les criques des Issambres et vous avez plus de choix de matériel. Dans les deux cas, ce sont des <strong>sorties libres, en autonomie</strong>.</p>`,
    faq: [
      { question: "Où louer un kayak, un paddle ou un pédalo dans l'Est-Var ?", answer: "Au lac de l'Aréna, à Roquebrune-sur-Argens, et en mer aux Issambres, à Sainte-Maxime et à Pampelonne.", answered: true },
      { question: "Faut-il un moniteur pour partir en kayak ou en paddle ?", answer: "Non. Ces locations sont des sorties libres, en autonomie : vous partez du bord et vous gérez votre parcours à votre rythme.", answered: true },
      { question: "Comment réserver un kayak, un paddle ou un pédalo ?", answer: "Par téléphone, au 07 69 95 38 31. On vous dit ce qui est disponible, au lac de l'Aréna comme en mer.", answered: true },
      { question: "Peut-on offrir une location ?", answer: "Oui. Le bon est offrable et n'a pas de date imposée : la personne choisit son moment, puis l'utilise sur la base qui opère l'activité. Demandez-le au 07 69 95 38 31.", answered: true },
      { question: "Faut-il savoir nager ?", answer: "Non, ce n'est pas nécessaire. Le gilet de sauvetage est fourni et obligatoire. En colonie ou en centre de loisirs, le kayak et le paddle demandent une attestation ou un test d'aisance aquatique.", answered: true },
      { question: "Combien de temps dure une location ?", answer: "Le pédalo se loue à l'heure ou à la demi-journée. Pour le kayak et le paddle, la durée se choisit à la réservation, au 07 69 95 38 31.", answered: true },
    ],
  },
];
