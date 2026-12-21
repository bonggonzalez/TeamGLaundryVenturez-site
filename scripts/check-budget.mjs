// Performance budget check. Run after `npm run build`; exits 1 when a page or file goes over budget.
// Budgets live in performance-budget.json. Each page is measured as the browser would load it:
// the HTML, the stylesheets and scripts it links, the fonts those stylesheets declare, and the
// <img> files it uses. Text is measured gzipped (Cloudflare serves brotli, which is smaller, so
// this is the cautious figure). Third-party requests must come from an allowed origin.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const dist = process.argv[2] ?? 'dist';
const budget = JSON.parse(readFileSync(new URL('../performance-budget.json', import.meta.url), 'utf8'));
const KB = 1024;
const kb = (bytes) => `${(bytes / KB).toFixed(1)} KB`;

const walk = (dir) =>
	readdirSync(dir).flatMap((n) => {
		const f = join(dir, n);
		return statSync(f).isDirectory() ? walk(f) : [f];
	});
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, 'i'))?.[1];
const decode = (s) => s.replace(/&amp;/g, '&');
const urlPath = (file) => {
	const rel = relative(dist, file).split('\\').join('/');
	if (rel === 'index.html') return '/';
	return rel.endsWith('/index.html') ? `/${rel.slice(0, -'index.html'.length)}` : `/${rel.replace(/\.html$/, '')}`;
};
const gz = (buf) => gzipSync(buf, { level: 9 }).length;
// The site's own origin, read from the home page canonical, so absolute links to itself count as local.
const homeFile = join(dist, 'index.html');
const siteOrigin = existsSync(homeFile) ? (readFileSync(homeFile, 'utf8').match(/<link[^>]+rel="canonical"[^>]*href="([^"]+)"/i)?.[1] ?? '') : '';
const SELF = siteOrigin ? new URL(siteOrigin).origin : 'https://site.invalid';
const local = (ref, from = '/') => {
	if (!ref || /^(data|blob|mailto|tel|viber|javascript):/i.test(ref)) return null;
	let u;
	try {
		u = new URL(decode(ref), `${SELF}${from}`);
	} catch {
		return null;
	}
	if (u.origin !== SELF) return { external: u.origin };
	const file = join(dist, decodeURIComponent(u.pathname));
	return existsSync(file) && statSync(file).isFile() ? { file } : null;
};

const problems = [];
const over = (msg) => problems.push(msg);
const limit = (what, actual, max) => {
	if (actual > max * KB) over(`${what}: ${kb(actual)} is over the ${max} KB budget`);
};

// Per-file budgets: every image, font, stylesheet and script in the build.
for (const f of walk(dist)) {
	const rel = relative(dist, f).split('\\').join('/');
	const size = statSync(f).size;
	if (/\.(png|jpe?g|webp|gif|avif|svg)$/i.test(f)) limit(`image /${rel}`, size, budget.perFile.imageKB);
	else if (/\.(woff2?|ttf|otf)$/i.test(f)) limit(`font /${rel}`, size, budget.perFile.fontKB);
	else if (f.endsWith('.css')) limit(`stylesheet /${rel} (gzipped)`, gz(readFileSync(f)), budget.perFile.cssGzipKB);
	else if (/\.m?js$/.test(f)) limit(`script /${rel} (gzipped)`, gz(readFileSync(f)), budget.perFile.jsGzipKB);
}

// Per-page budgets.
const rows = [];
for (const file of walk(dist).filter((f) => f.endsWith('.html')).sort()) {
	const path = urlPath(file);
	const raw = readFileSync(file);
	const html = raw.toString('utf8');
	const used = new Map(); // URL -> { bytes, kind }
	const add = (kind, hit, label) => {
		if (!hit?.file || used.has(hit.file)) return;
		const buf = readFileSync(hit.file);
		used.set(hit.file, { kind, bytes: kind === 'css' || kind === 'js' ? gz(buf) : buf.length, label });
	};
	const externals = new Set();
	const note = (hit) => hit?.external && externals.add(hit.external);

	for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
		const rel = attr(m[0], 'rel') ?? '';
		// Only links that make the browser fetch something count (not canonical, sitemap or preconnect).
		if (!/\b(stylesheet|icon|apple-touch-icon|manifest|preload|modulepreload|prefetch)\b/.test(rel)) continue;
		const hit = local(attr(m[0], 'href'), path);
		note(hit);
		if (/\bstylesheet\b/.test(rel)) {
			add('css', hit);
			// Fonts declared by that stylesheet.
			if (hit?.file) {
				for (const f of readFileSync(hit.file, 'utf8').matchAll(/url\(\s*["']?([^"')]+\.woff2?)(?:\?[^"')]*)?["']?\s*\)/gi)) {
					const dir = '/' + relative(dist, join(hit.file, '..')).split('\\').join('/') + '/';
					add('font', local(f[1], dir));
				}
			}
		}
	}
	for (const m of html.matchAll(/<script\b[^>]*\ssrc="([^"]+)"[^>]*>/gi)) {
		const hit = local(m[1], path);
		note(hit);
		add('js', hit);
	}
	for (const m of html.matchAll(/<img\b[^>]*>/gi)) add('img', local(attr(m[0], 'src'), path));

	const sum = (kind) => [...used.values()].filter((u) => u.kind === kind).reduce((n, u) => n + u.bytes, 0);
	const inlineJs = [...html.matchAll(/<script\b(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi)].filter((m) => !/type="application\/ld\+json"/i.test(m[0])).reduce((n, m) => n + Buffer.byteLength(m[1]), 0);
	const m = {
		htmlGz: gz(raw),
		css: sum('css'),
		js: sum('js'),
		fonts: sum('font'),
		images: sum('img'),
		inlineJs,
		requests: used.size + externals.size,
	};
	const total = m.htmlGz + m.css + m.js + m.fonts + m.images + m.inlineJs * 0; // inline JS is already inside the HTML
	rows.push({ path, total, ...m });

	limit(`${path} total weight`, total, budget.perPage.totalKB);
	limit(`${path} HTML (gzipped)`, m.htmlGz, budget.perPage.htmlGzipKB);
	limit(`${path} CSS (gzipped)`, m.css, budget.perPage.cssGzipKB);
	limit(`${path} linked JS (gzipped)`, m.js, budget.perPage.localJsGzipKB);
	limit(`${path} inline JS`, m.inlineJs, budget.perPage.inlineJsKB);
	limit(`${path} fonts`, m.fonts, budget.perPage.fontsKB);
	limit(`${path} images`, m.images, budget.perPage.imagesKB);
	if (m.requests > budget.perPage.requests) over(`${path}: ${m.requests} requests, over the ${budget.perPage.requests} budget`);
	for (const origin of externals) {
		if (!budget.thirdPartyOrigins.includes(origin)) over(`${path}: loads from ${origin}, which is not in thirdPartyOrigins`);
	}
}

console.log(`${'page'.padEnd(14)}${'total'.padStart(10)}${'html.gz'.padStart(10)}${'css.gz'.padStart(9)}${'js'.padStart(8)}${'fonts'.padStart(9)}${'images'.padStart(10)}${'reqs'.padStart(6)}`);
for (const r of rows) {
	console.log(`${r.path.padEnd(14)}${kb(r.total).padStart(10)}${kb(r.htmlGz).padStart(10)}${kb(r.css).padStart(9)}${kb(r.js + r.inlineJs).padStart(8)}${kb(r.fonts).padStart(9)}${kb(r.images).padStart(10)}${String(r.requests).padStart(6)}`);
}
if (!rows.length) problems.push(`no HTML files found in ${dist}/`);
if (problems.length) {
	console.error(`\nPerformance budget failed (${problems.length}):`);
	for (const p of problems) console.error(`  - ${p}`);
	process.exit(1);
}
const worst = rows.reduce((a, b) => (b.total > a.total ? b : a));
console.log(`\nBudget OK: ${rows.length} pages within budget. Heaviest is ${worst.path} at ${kb(worst.total)} of ${budget.perPage.totalKB} KB.`);
