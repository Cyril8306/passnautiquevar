// Base de connaissances de l'assistant : uniquement des textes déjà publiés sur le site.
import faq from '../data/faq.json';
import { mer } from '../data/mer';
import { villes } from '../data/villes';
import { groupes } from '../data/groupes';
import { site } from '../data/site';
export const GET = () => new Response(JSON.stringify({
  tel: site.phone, telIntl: site.phoneIntl, horaires: site.hoursHuman, carte: site.mapsUrl,
  faq: (faq as any).sections.flatMap((s: any) => s.items.map((i: any) => ({ s: s.title, q: i.question, a: i.status === 'answered' ? i.lead : '' }))),
  act: mer.map((m) => ({ n: m.carte, u: `/${m.slug}/`, b: m.bref })),
  villes: villes.map((v) => ({ n: v.name, u: `/activites-nautiques/${v.slug}/`, b: v.bref })),
  groupes: groupes.map((g) => ({ n: g.menu, u: `/groupes/${g.slug}/` })),
}), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
