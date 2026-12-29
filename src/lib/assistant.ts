// Moteur de l'assistant : il choisit une réponse déjà publiée, il n'en écrit jamais.
// Question sans réponse validée = il le dit et donne le téléphone.
export interface Base { mel: string; tel: string; telIntl: string; horaires: string; carte: string; resa: string; adresse: string; faq: { s: string; q: string; a: string }[]; act: { n: string; u: string; b: string }[]; villes: { n: string; u: string; b: string }[]; groupes: { n: string; u: string }[]; }
export interface Reponse { t: string[]; l: [string, string][]; sur: boolean; }

export const norm = (t: string) => ` ${t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim().replace(/camping cars?\b/g, 'campingcar')} `;

// Activité dont on parle -> position dans `act` (-1 : pas de page dédiée)
const ACT: Record<string, [RegExp, number]> = {
  accro: [/ (accro ?branche|tyrolienne|arbres?)/, -1],
  para: [/ (para(chute|sail)\w*|voler|vol|vols)(?= )/, 1],
  bouee: [/ (bouees?|bouee? tract\w*|canape|banane)(?= )/, 4],
  ski: [/ (baby ?ski|ski|skis|skier|wake\w*)(?= )/, 2],
  bateau: [/ (bateaux?|balade|barque|skipper|capitaine|naviguer)(?= )/, 3],
  kayak: [/ (kayaks?|canoe|paddles?|padd?le|pedalos?|trottinettes?|scooters?)(?= )/, 5],
  parc: [/ (parc|arena|gonflables?|toboggans?|lac|xtrem|tour)(?= )/, 0],
};
const SUJ: Record<string, RegExp> = {
  prix: / (prix|tarifs?|cou(te|tent|ter|t)|cher|chers|euros?|payant|payante|payants|combien (ca|c est|pour|la|le|les|un|une)|reductions?|remises?|promos?)(?= )/,
  paiement: / (cartes?|cb|especes|cheques?|ancv|paiement|payer|paye|regler)(?= )/,
  rembours: / (rembours\w*|annul\w*)(?= )/,
  validite: / (valables?|validite|expir\w*|perime\w*)(?= )/,
  cadeau: / (cadeaux?|offrir|offre|offert)(?= )/,
  age: / (ages?|ans|bebes?|petits?|enfants?|fils|fille|jeunes?|minimum|ados?)(?= )/,
  ado: / (ados?|adolescents?)(?= )/,
  petit: / (bebes?|tout petits?|jeunes enfants|2 ans|3 ans|4 ans|5 ans|6 ans)(?= )/,
  poids: / (poids|kg|kilos?|pese|lourde?)(?= )/,
  taille: / (tailles?|mesure|metres?|cm|hauteur)(?= )/,
  nager: / (nager|nage|nageur|natation)(?= )/,
  duree: / (combien de temps|duree?s?|dure|longtemps|minutes)(?= )/,
  permis: / (permis)(?= )/,
  horaire: / (horaires?|ouvert\w*|ferme\w*|ouvrez|ouvre|heures?)(?= )/,
  parking: / (parking|garer|stationn\w*|voiture)(?= )/,
  meteo: / (meteo|pluie|pleut|mauvais|orage|annule)(?= )/,
  vent: / (vent|mistral|venteux)(?= )/,
  lieu: / (ou (est|se|sont|etes|vous)|adresse|situe\w*|venir|itineraire|trouver|trouve)(?= )/,
  groupe: / (groupes?|seminaires?|team ?building|cse|entreprises?|colonies?|colos?|campings?|mairies?|clubs?|associations?|centres? de loisirs|scolaires?|ecoles?|devis|privatis\w*)(?= )/,
  fete: / (evjf|evg|enterrement|mariage)(?= )/,
  anniv: / (anniversaires?)(?= )/,
  reserver: / (reserv\w*|acheter|achat|en ligne|internet|commander)(?= )/,
  avance: / (a l avance|aout|creneaux?)(?= )/,
  handicap: / (handicap\w*|fauteuil|pmr|mobilite reduite)(?= )/,
  tenue: / (tenue|vetements?|chaussures?|s habiller)(?= )/,
  materiel: / (materiel|gilets?|combinaisons?|fourni\w*|equipement)(?= )/,
  photo: / (telephone pour|photos?|filmer|gopro|video)(?= )/,
  peur: / (peur|vertige)(?= )/,
  mouille: / (mouill\w*)(?= )/,
  nombre: / (combien de personnes|combien on peut|a deux|a trois|a plusieurs)(?= )/,
  manger: / (manger|restaurants?|snack|bar|dejeuner|repas|restauration)(?= )/,
  pique: / (pique ?nique|glaciere|sandwichs?)(?= )/,
  casier: / (casiers?|consigne|vestiaires?)(?= )/,
  ombre: / (ombre|parasols?|transats?)(?= )/,
  sortir: / (entrer et sortir|ressortir|sortir)(?= )/,
  baigner: / (baigner|baignade)(?= )/,
  bon: / (bons?)(?= )/,
  pass: / (pass|demi journee)(?= )/,
  niveau: / (debutants?|niveau|apprendre)(?= )/,
  surv: / (surveill\w*|sauvet\w*|maitres? nageurs?|bnssa|securite|consignes)(?= )/,
  carbet: / (carbets?|paillotes?|transats?)(?= )/,
  chien: / (chiens?|animaux|animal)(?= )/,
  difference: / (differences?)(?= )/,
  famille: / (famille)(?= )/,
  roulotte: / (campingcar)(?= )/,
};
const VIDE = new Set('a au aux avec ce ces cet cette c d de des du elle en est et etre eux faire fait faut il ils je j jour l la le les leur lui m ma me mes moi mon n ne nos notre nous on ou par pas peut peux plus pour qu que quel quelle quelles quels qui quoi s sa se ses si son sont sur t ta te tu un une va vos votre vous y ai as avez avoir aller aime aimerait voudrais veux est'.split(' '));
const racines = (n: string) => [...new Set(n.trim().split(' ').filter((m) => m.length > 2 && !VIDE.has(m)).map((m) => m.slice(0, 6)))];
const sujets = (n: string) => Object.keys(SUJ).filter((k) => SUJ[k].test(n));
const activites = (n: string) => Object.keys(ACT).filter((k) => ACT[k][0].test(n));
const SECTION: [string, string][] = [['Parc', 'parc'], ['Accro', 'accro'], ['Parachute', 'para'], ['Bouées', 'bouee'], ['Ski', 'ski'], ['Bateau', 'bateau'], ['Kayak', 'kayak']];

export function creer(b: Base) {
  const F = b.faq.map((f) => {
    const n = norm(f.q); const sec = SECTION.find(([d]) => f.s.startsWith(d))?.[1];
    return { ...f, r: racines(n), s2: sujets(n), act: sec ? [sec] : activites(n), general: !sec };
  });
  const df: Record<string, number> = {};
  F.forEach((f) => f.r.forEach((x) => (df[x] = (df[x] ?? 0) + 1)));
  const idf = (x: string) => Math.log(1 + F.length / (df[x] ?? 0.5));
  const appel: [string, string] = [`Appeler le ${b.tel}`, `tel:${b.telIntl}`];
  const V = b.villes.map((v) => ({ ...v, k: norm(v.n.replace(/\(.*/, '')).trim() }));

  return (question: string): Reponse => {
    const n = norm(question); let s = sujets(n);
    if (s.includes('permis') && s.length > 1 && n.includes(' sans permis ')) s = s.filter((x) => x !== 'permis');
    if (s.includes('carbet')) s = [s.includes('prix') ? 'prix' : 'carbet'];
    if (s.some((x) => ['casier', 'ombre', 'parking'].includes(x))) s = s.filter((x) => x !== 'prix');
    if (s.includes('famille') && !s.includes('prix')) s = [...s.filter((x) => x !== 'famille'), 'petit', 'age'];
    if (s.includes('surv')) s = ['surv'];
    const a = activites(n); if (s[0] === 'surv' && !a.length) a.push('parc'); const r = racines(n);
    const lienA = (k?: string): [string, string][] => (k && ACT[k][1] >= 0 ? [[b.act[ACT[k][1]].n, b.act[ACT[k][1]].u]] : []);
    const ignore = (q?: string): Reponse => ({ sur: false, t: [q ? `«\u00a0${q}\u00a0?\u00a0» La réponse se confirme par téléphone.` : "Je n'ai pas de réponse sûre à cette question.", `Appelez le ${b.tel}, on vous répond directement.`], l: [appel, ...lienA(a[0])] });
    if (!n.trim()) return { sur: true, t: ['Posez-moi votre question en quelques mots.'], l: [] };
    if (/ (urgence|noyade|secours|accident|noie)(?= )/.test(n)) return { sur: true, t: ["Urgence en mer : appelez le 196, le sauvetage en mer, ou le 112."], l: [["Appeler le 196", 'tel:196'], ['Appeler le 112', 'tel:112']] };
    if (/^ (bonjour|salut|coucou|bonsoir|hello|hey|slt|bjr)( \w+)? $/.test(n)) return { sur: true, t: ['Bonjour ! Dites-moi ce que vous cherchez : une activité, une ville, un groupe, les horaires…'], l: [] };
    if (/^ (merci|ok|super|parfait|top|d accord)( \w+){0,3} $/.test(n)) return { sur: true, t: ['Avec plaisir. À bientôt au lac de l\'Aréna !'], l: [] };
    if (/ (humain|conseiller|quelqu un|contact\w*|joindre|numero|appeler|mail|email)(?= )/.test(n) && !s.includes('cadeau')) return { sur: true, t: [`On vous répond au ${b.tel}, ou par email à ${b.mel}.`], l: [appel, ['Écrire un email', `mailto:${b.mel}`]] };
    if (s.includes('prix')) return { sur: true, t: ['Je ne donne pas de prix ici : les tarifs se demandent par téléphone.', `Le ${b.tel} vous répond tout de suite${s.includes('groupe') ? ', et un groupe reçoit un devis sur mesure' : ''}.`], l: [appel, ...(s.includes('groupe') ? [['Programme de groupe', '/groupes/#programme'] as [string, string]] : lienA(a[0]))] };
    if (/ scooters? /.test(n) && !s.some((x) => ['age', 'duree', 'nager'].includes(x))) return { sur: true, t: ['Le scooter sous-marin se pratique à Sainte-Maxime, aux Sardinaux, et sur la plage de Pampelonne, à Ramatuelle.', `Pour les créneaux, appelez le ${b.tel}.`], l: [appel, [b.act[5].n, b.act[5].u]] };
    if (/ jet /.test(n)) return ignore();
    if (/ (do|you|the|what|how|where|when|open|price|english|hello|please)(?= ).* (do|you|the|is|are|much|open|speak|english|can|your|to)(?= )/.test(n)) return { sur: true, t: ['Sorry, I only answer in French.', `Please call us: +33 ${b.tel.slice(1)}.`], l: [['Call us', `tel:${b.telIntl}`]] };
    if (a.includes('accro') && !s.some((x) => x !== 'lieu' && x !== 'famille')) return { sur: true, t: ["L'accrobranche et la tyrolienne géante sont au lac de l'Aréna, à Roquebrune-sur-Argens.", `Il faut mesurer au moins 1,10 m. Le baudrier et le casque sont fournis.`], l: [[b.act[0].n, b.act[0].u], appel] };

    const nb = +(n.match(/ (?:a|sommes|pour|etes) (\d{2,4})(?= )(?! ans)/)?.[1] ?? 0);
    if ((s.includes('groupe') || nb >= 10) && !s.includes('fete') && !s.includes('anniv')) {
      const G: [RegExp, string][] = [[/ colo/, 'colonie'], [/ (camping|village)/, 'camping'], [/ (seminaire|team)/, 'seminaire'], [/ (cse|comite|entreprise)/, 'cse'], [/ (mairie|centre|scolaire|ecole)/, 'mairie'], [/ (club|association)/, 'club']];
      const cle = G.find(([x]) => x.test(n))?.[1]; const g = cle ? b.groupes.find((x) => x.u.includes(cle)) : undefined;
      return { sur: true, t: ["Oui, le réseau reçoit les groupes, en mer et au lac de l'Aréna, qui accueille jusqu'à 1\u00a0500 personnes et se privatise.", 'Composez votre programme en une minute, puis demandez votre devis.'], l: [['Créer mon programme', '/groupes/#programme'], ...(g ? [[g.n, g.u] as [string, string]] : []), appel] };
    }

    // Meilleure question de la FAQ, avec ou sans réponse validée
    let m: (typeof F)[number] | undefined, top = 0;
    for (const f of F) {
      if (a.length && f.act.length && !f.act.some((x) => a.includes(x))) continue;
      const communs = s.filter((x) => f.s2.includes(x)).length;
      const mots = f.r.filter((x) => r.includes(x)).reduce((t, x) => t + idf(x), 0);
      let p = mots / Math.sqrt(4 + f.r.length) + communs * 2.2 + (a.length && f.act.some((x) => a.includes(x)) ? 1.6 : 0);
      if (!a.length && f.act.length && !f.general) p -= 1.2;
      p -= s.filter((x) => !f.s2.includes(x) && x !== 'famille').length * 0.9;
      if (p > top) { top = p; m = f; }
    }
    const v = V.find((x) => n.includes(` ${x.k} `) || (x.k === 'ramatuelle' && n.includes(' pampelonne ')) || (x.k === 'les issambres' && n.includes(' issambres ')));
    if (v && !a.length && !s.filter((x) => x !== 'lieu' && x !== 'famille').length) return { sur: true, t: [v.b], l: [[v.n, v.u]] };
    if (s.includes('lieu') && !a.length && s.every((x) => ['lieu', 'horaire', 'reserver', 'bon'].includes(x))) return { sur: true, t: [`La base principale est le lac de l'Aréna\u00a0: ${b.adresse}, dans le Var.`, `${b.horaires}.`, "Les autres bases vont d'Agay à Pampelonne : dites-moi votre ville."], l: [["Ouvrir l'itinéraire", b.carte], ['Nous trouver', '/nous-trouver/']] };
    const precis = s.filter((x) => !['lieu', 'famille', 'bon', 'difference', 'niveau'].includes(x));
    // Une activité, sans question précise : sa réponse directe
    if (a.length && !precis.length && !(m && top >= 5.2 && m.a)) { const k = ACT[a[0]][1]; if (k >= 0) return { sur: true, t: [b.act[k].b], l: [[b.act[k].n, b.act[k].u], appel] }; }
    // La question précise doit porter sur le même sujet, sinon on ne devine pas
    if (m && top >= (precis.length ? 1.6 : 2.6) && (!precis.length || precis.some((x) => m!.s2.includes(x)))) return m.a ? { sur: true, t: [m.a], l: [...(b.resa && s.includes('reserver') ? [['Réserver en ligne', b.resa] as [string, string]] : []), ...(s.includes('reserver') ? [appel] : []), ...lienA(m.act[0]), ['Toutes les questions', '/faq/']] } : ignore(m.q.replace(/\s*\?$/, ''));
    return ignore();
  };
}
