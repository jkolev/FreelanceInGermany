/**
 * Notify IndexNow search engines (Bing, Yandex and others; not Google) about new or changed pages.
 *
 *   npm run indexnow                       -> submits every URL in dist/sitemap-0.xml (run `npm run build` first)
 *   npm run indexnow -- /taxes/tax-software /insurance/pension   -> submits only these paths
 *
 * Run it after a deploy is live, not before: the search engines fetch the pages right away.
 * The key file public/<key>.txt must be deployed too; that is how they verify the site.
 */
import { readFile } from 'node:fs/promises';

const HOST = 'freelancegermany.com';
const KEY = '5496d36614ad4e5b9b252a241e697d6f';
const SITE = `https://${HOST}`;

const args = process.argv.slice(2);
let urls;
if (args.length) {
  urls = args.map((p) => new URL(p, SITE).toString());
} else {
  const xml = await readFile(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8').catch(() => {
    console.error('dist/sitemap-0.xml not found. Run `npm run build` first, or pass paths as arguments.');
    process.exit(1);
  });
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const foreign = urls.filter((u) => new URL(u).host !== HOST);
if (foreign.length) {
  console.error(`These URLs are not on ${HOST}:\n${foreign.join('\n')}`);
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});

// 200 = accepted, 202 = accepted, key check pending; 403 = key file not found; 422 = URLs don't match the host
console.log(`IndexNow: HTTP ${res.status} for ${urls.length} URL(s)`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
