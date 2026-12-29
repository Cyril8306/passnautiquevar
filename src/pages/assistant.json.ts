// Base de connaissances de l'assistant : uniquement des textes déjà publiés sur le site.
import { faq } from '../data/faq';
import { mer } from '../data/mer';
import { villes } from '../data/villes';
import { groupes } from '../data/groupes';
import { site } from '../data/site';
export const GET = () => new Response(JSON.stringify({
  mel: site.email, tel: site.phone, telIntl: site.phoneIntl, horaires: site.hoursHuman, resa: site.regiondo, adresse: `${site.street}, ${site.postal} ${site.town}`, carte: site.mapsUrl,
  faq: faq.sections.flatMap((s: any) => s.items.map((i: any) => ({ s: s.title, q: i.question, a: i.status === 'answered' ? i.lead : '' }))),
  act: mer.map((m) => ({ n: m.carte, u: `/${m.slug}/`, b: m.bref })),
  villes: villes.map((v) => ({ n: v.name, u: `/activites-nautiques/${v.slug}/`, b: v.bref })),
  groupes: groupes.map((g) => ({ n: g.menu, u: `/groupes/${g.slug}/` })),
}), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
