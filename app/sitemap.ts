import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { ARTICLES } from '@/lib/data/articles';
import { TERRAINS } from '@/lib/data/terrains';
import { LOCALES } from '@/lib/data/locales';
import { LOCALES_EXTENSION } from '@/lib/data/locales-extension';

/**
 * Plan du site, pour Google.
 *
 * Sans ce fichier, Google doit découvrir chaque page en suivant les liens un
 * par un — ça marche, mais lentement, et rien ne garantit qu'il les visite
 * toutes. Le plan lui donne la liste complète d'un coup : les douze pages
 * fixes, plus les pages locales, chaque article de blog et chaque fiche
 * terrain, générées à partir des mêmes données que le reste du site pour
 * qu'une fiche ajoutée quelque part n'ait pas besoin d'être répétée ici.
 *
 * Pas de date `lastmod` : elle était recalculée à chaque mise en ligne, donc
 * fausse pour les pages qui n'avaient pas changé, et Google ignore une date
 * qui n'est pas fiable. Mieux vaut aucune date qu'une date trompeuse.
 *
 * `changeFrequency` et `priority` sont des indications, pas des ordres :
 * Google explore à son rythme quoi qu'il arrive. Elles restent posées parce
 * qu'elles ne coûtent rien et qu'elles peuvent influencer l'ordre de passage.
 */
export const dynamic = 'force-static';

const PAGES_FIXES: { chemin: string; priorite: number; frequence: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { chemin: '/', priorite: 1, frequence: 'weekly' },
  { chemin: '/nos-modeles', priorite: 0.9, frequence: 'weekly' },
  { chemin: '/realisations', priorite: 0.8, frequence: 'monthly' },
  { chemin: '/entreprise', priorite: 0.8, frequence: 'monthly' },
  { chemin: '/terrains', priorite: 0.8, frequence: 'weekly' },
  { chemin: '/contact', priorite: 0.7, frequence: 'yearly' },
  { chemin: '/zone-intervention', priorite: 0.6, frequence: 'monthly' },
  { chemin: '/investisseurs', priorite: 0.6, frequence: 'monthly' },
  { chemin: '/renovation-extension', priorite: 0.8, frequence: 'monthly' },
  { chemin: '/blog', priorite: 0.6, frequence: 'weekly' },
  { chemin: '/mentions-legales', priorite: 0.2, frequence: 'yearly' },
  { chemin: '/politique-confidentialite', priorite: 0.2, frequence: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const fixes = PAGES_FIXES.map(({ chemin, priorite, frequence }) => ({
    url: `${SITE_URL}${chemin}`,
    changeFrequency: frequence,
    priority: priorite,
  }));

  const articles = ARTICLES.map((a) => ({
    url: `${SITE_URL}/blog/${a.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  // Les pages locales viennent des données, et non d'une liste recopiée :
  // une commune ajoutée dans lib/data/locales.ts entre d'elle-même au plan du
  // site. Les trois pôles passent avant les communes qu'ils couvrent.
  const locales = LOCALES.map((l) => ({
    url: `${SITE_URL}/${l.slug}`,
    changeFrequency: 'monthly' as const,
    priority: l.pole ? 0.6 : 0.7,
  }));

  const extensions = LOCALES_EXTENSION.map((l) => ({
    url: `${SITE_URL}/${l.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const terrains = TERRAINS.map((t) => ({
    url: `${SITE_URL}/terrains/${t.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }));

  return [...fixes, ...locales, ...extensions, ...articles, ...terrains];
}
