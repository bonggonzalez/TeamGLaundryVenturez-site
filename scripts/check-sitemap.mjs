// Build check for the sitemap. Run after `npm run build`; exits 1 on any problem.
// Every URL listed must be an indexable page that was really built, its canonical link
// must point back at the same URL, and robots.txt must point at the sitemap index.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const problems = [];
const fail = (msg) => problems.push(msg);
const read = (file) => (existsSync(join(dist, file)) ? readFileSync(join(dist, file), 'utf8') : null);
const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);

const indexXml = read('sitemap-index.xml');
if (!indexXml) {
	console.error(`FAIL ${dist}/sitemap-index.xml was not built`);
	process.exit(1);
}
const sitemapUrls = locs(indexXml);
if (!sitemapUrls.length) fail('sitemap-index.xml lists no sitemaps');
const origin = sitemapUrls.length ? new URL(sitemapUrls[0]).origin : '';

// Map a public URL to the built file that serves it.
const builtFile = (url) => {
	const { pathname } = new URL(url);
	const rel = decodeURIComponent(pathname).replace(/^\//, '');
	const candidates = [rel.endsWith('/') || rel === '' ? `${rel}index.html` : `${rel}/index.html`, `${rel}.html`, rel];
	return candidates.find((f) => f && existsSync(join(dist, f)) && statSync(join(dist, f)).isFile());
};

const pages = [];
for (const sm of sitemapUrls) {
	const u = new URL(sm);
	if (u.origin !== origin) fail(`${sm}: different origin from ${origin}`);
	const xml = read(u.pathname.replace(/^\//, ''));
	if (!xml) {
		fail(`${sm}: listed in the index but not built`);
		continue;
	}
	pages.push(...locs(xml));
}
if (!pages.length) fail('the sitemaps list no pages');

const seen = new Set();
for (const url of pages) {
	if (seen.has(url)) fail(`${url}: listed twice`);
	seen.add(url);
	if (new URL(url).origin !== origin) fail(`${url}: not on ${origin}`);
	const file = builtFile(url);
	if (!file) {
		fail(`${url}: no built file in ${dist}/`);
		continue;
	}
	if (!file.endsWith('.html')) continue;
	const html = readFileSync(join(dist, file), 'utf8');
	if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) fail(`${url}: marked noindex but listed in the sitemap`);
	const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1];
	if (canonical !== url) fail(`${url}: canonical is ${canonical ?? 'missing'}`);
}

const robots = read('robots.txt');
const indexUrl = `${origin}/sitemap-index.xml`;
if (!robots) fail('robots.txt was not built');
else if (!robots.split('\n').some((l) => l.trim() === `Sitemap: ${indexUrl}`)) fail(`robots.txt has no "Sitemap: ${indexUrl}" line`);

if (problems.length) {
	console.error(`Sitemap check failed (${problems.length}):`);
	for (const p of problems) console.error(`  - ${p}`);
	process.exit(1);
}
console.log(`Sitemap OK: ${pages.length} URLs on ${origin} all built, canonical and not noindex; robots.txt points to ${indexUrl}`);
