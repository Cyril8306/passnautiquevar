// La FAQ telle qu'elle est publiée. Quand `site.regiondo` est rempli, la réponse sur la réservation en ligne change toute seule.
import brut from './faq.json';
import { site } from './site';
export interface Item { question: string; status: string; lead?: string; dev?: string; leadEnLigne?: string; }
const sections = (brut as { sections: { title: string; items: Item[] }[] }).sections;
export const faq = { sections: sections.map((s) => ({ ...s, items: s.items.map((i) => (site.regiondo && i.leadEnLigne ? { ...i, lead: i.leadEnLigne } : i)) })) };
