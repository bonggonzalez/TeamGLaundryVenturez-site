// Build check for the <head> of every built page. Run after `npm run build`; exits 1 on any problem.
// Covers the title, description, canonical, Open Graph, Twitter and theme-color tags, and that
// titles and descriptions are not repeated between pages.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const TITLE_MAX = 65;
const DESC_MIN = 50;
const DESC_MAX = 160;

const walk = (dir) =>
	readdirSync(dir).flatMap((n) => {
		const f = join(dir, n);
		return statSync(f).isDirectory() ? walk(f) : f.endsWith('.html') ? [f] : [];
	});

const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)].map((m) => [m[1].toLowerCase(), m[2]]));
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
// All <meta> or <link> tags whose `key` attribute equals `value`.
const find = (head, tagName, key, value) =>
	[...head.matchAll(new RegExp(`<${tagName}\\s[^>]*>`, 'gi'))].map((m) => attrs(m[0])).filter((a) => a[key] === value);

// URL path a built file is served at.
const urlPath = (file) => {
	const rel = relative(dist, file).split('\\').join('/');
	if (rel === 'index.html') return '/';
	if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
	return `/${rel.replace(/\.html$/, '')}`;
};

const files = walk(dist).sort();
const problems = [];
const titles = new Map();
const descriptions = new Map();
// The site's origin, read from the home page's canonical link.
const homeFile = join(dist, 'index.html');
const origin = existsSync(homeFile) ? (readFileSync(homeFile, 'utf8').match(/<link[^>]+rel="canonical"[^>]*href="([^"]+)"/i)?.[1] ?? '') : '';
if (!origin) problems.push('/: could not read the site origin from the home page canonical');
const siteOrigin = origin ? new URL(origin).origin : '';
// The 404 page has no URL of its own: it must have no canonical link and no og:url.
const NO_URL_PAGE = '/404';

for (const file of files) {
	const path = urlPath(file);
	const bad = (msg) => problems.push(`${path}: ${msg}`);
	const html = readFileSync(file, 'utf8');
	const head = html.slice(0, html.indexOf('</head>'));

	// One title, with text, not too long, unique.
	const titleTags = [...head.matchAll(/<title>([\s\S]*?)<\/title>/g)];
	if (titleTags.length !== 1) bad(`${titleTags.length} <title> tags, expected 1`);
	const title = titleTags[0] ? decode(titleTags[0][1].trim()) : '';
	if (!title) bad('empty title');
	if (title.length > TITLE_MAX) bad(`title is ${title.length} characters, over ${TITLE_MAX}`);
	if (title) titles.set(title, [...(titles.get(title) ?? []), path]);

	// One description, within length, unique.
	const desc = find(head, 'meta', 'name', 'description');
	if (desc.length !== 1) bad(`${desc.length} meta descriptions, expected 1`);
	const description = desc[0] ? decode(desc[0].content ?? '').trim() : '';
	if (desc[0] && description.length < DESC_MIN) bad(`description is ${description.length} characters, under ${DESC_MIN}`);
	if (description.length > DESC_MAX) bad(`description is ${description.length} characters, over ${DESC_MAX}`);
	if (description) descriptions.set(description, [...(descriptions.get(description) ?? []), path]);

	// One absolute https canonical on the site's origin, matching the page. The 404 page has none.
	const canon = find(head, 'link', 'rel', 'canonical');
	const noUrl = path === NO_URL_PAGE;
	if (noUrl) {
		if (canon.length) bad('the 404 page should have no canonical link');
		if (find(head, 'meta', 'property', 'og:url').length) bad('the 404 page should have no og:url');
	} else if (canon.length !== 1) bad(`${canon.length} canonical links, expected 1`);
	const canonical = canon[0]?.href ?? '';
	let canonicalUrl;
	if (!noUrl) {
		try {
			canonicalUrl = new URL(canonical);
		} catch {
			bad(`canonical is not an absolute URL: "${canonical}"`);
		}
	}
	if (canonicalUrl) {
		if (canonicalUrl.protocol !== 'https:') bad(`canonical is not https: ${canonical}`);
		if (canonicalUrl.origin !== siteOrigin) bad(`canonical origin ${canonicalUrl.origin} differs from ${siteOrigin}`);
		if (canonicalUrl.search || canonicalUrl.hash) bad(`canonical has a query or fragment: ${canonical}`);
		if (canonicalUrl.pathname !== path) bad(`canonical path ${canonicalUrl.pathname} does not match this page`);
	}

	// Open Graph.
	const og = (name) => find(head, 'meta', 'property', `og:${name}`);
	for (const name of ['type', 'title', 'description', ...(noUrl ? [] : ['url']), 'image', 'site_name', 'locale']) {
		const tags = og(name);
		if (tags.length !== 1 || !tags[0].content) bad(`og:${name} should appear once with a value (found ${tags.length})`);
	}
	if (og('title')[0] && decode(og('title')[0].content) !== title) bad('og:title differs from <title>');
	if (og('description')[0] && decode(og('description')[0].content).trim() !== description) bad('og:description differs from the meta description');
	if (!noUrl && og('url')[0] && og('url')[0].content !== canonical) bad(`og:url ${og('url')[0].content} differs from the canonical`);
	const ogImage = og('image')[0]?.content;
	if (ogImage) {
		try {
			const u = new URL(ogImage);
			if (u.origin !== siteOrigin) bad(`og:image is not on ${siteOrigin}: ${ogImage}`);
			const local = join(dist, decodeURIComponent(u.pathname));
			if (!existsSync(local) || !statSync(local).isFile()) bad(`og:image file is missing from the build: ${u.pathname}`);
		} catch {
			bad(`og:image is not an absolute URL: "${ogImage}"`);
		}
	}

	// Twitter card.
	const tw = (name) => find(head, 'meta', 'name', `twitter:${name}`);
	if (tw('card')[0]?.content !== 'summary_large_image') bad('twitter:card should be summary_large_image');
	for (const name of ['title', 'description', 'image']) {
		if (tw(name).length !== 1 || !tw(name)[0].content) bad(`twitter:${name} should appear once with a value`);
	}
	if (tw('image')[0] && ogImage && tw('image')[0].content !== ogImage) bad('twitter:image differs from og:image');

	// Theme colour.
	const theme = find(head, 'meta', 'name', 'theme-color');
	if (theme.length !== 1 || !/^#[0-9a-f]{3,8}$/i.test(theme[0].content ?? '')) bad('theme-color should appear once as a hex colour');
}

for (const [label, map] of [['title', titles], ['description', descriptions]]) {
	for (const [text, paths] of map) if (paths.length > 1) problems.push(`${paths.join(' and ')}: share the same ${label}: "${text.slice(0, 60)}"`);
}

if (!files.length) problems.push(`no HTML files found in ${dist}/`);
if (problems.length) {
	console.error(`Meta check failed (${problems.length}):`);
	for (const p of problems) console.error(`  - ${p}`);
	process.exit(1);
}
console.log(`Meta OK: ${files.length} pages have one title, description, canonical, Open Graph and Twitter set, and no repeated titles or descriptions`);
