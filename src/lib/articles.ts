import { getCollection, type CollectionEntry } from 'astro:content';
import { hubs, type Hub } from '../data/site';

export type Article = CollectionEntry<'articles'>;

/** Published articles, newest check first. Drafts show only in `astro dev`. */
export async function getArticles(filter?: (a: Article) => boolean): Promise<Article[]> {
  const all = await getCollection('articles', (a) => import.meta.env.DEV || !a.data.draft);
  return all
    .filter((a) => (filter ? filter(a) : true))
    .sort((a, b) => b.data.lastChecked.valueOf() - a.data.lastChecked.valueOf());
}

/** Hubs with at least one published article, so a new hub stays hidden until its first page goes live */
export async function getActiveHubs(): Promise<Hub[]> {
  const used = new Set((await getArticles()).map((a) => a.data.hub));
  return hubs.filter((h) => used.has(h.id));
}

export const articleUrl = (a: Article) => `/${a.id}`;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** The page's public path without ".html" or a trailing slash (static builds report "/about.html") */
export const cleanPath = (pathname: string) => pathname.replace(/\.html$/, '').replace(/(.)\/$/, '$1').replace(/^\/index$/, '/');
