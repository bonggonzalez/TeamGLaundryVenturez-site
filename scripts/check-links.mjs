// Build check for links. Run after `npm run build`; exits 1 on any problem.
// Internal links must reach a built page (and #anchors must exist on it), local assets must exist,
// external links must be https and safe to open in a new tab, and contact links must be well formed.
// External sites are not fetched: that would make CI fail whenever someone else's server is down.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const walk = (dir) =>
	readdirSync(dir).flatMap((n) => {
		const f = join(dir, n);
		return statSync(f).isDirectory() ? walk(f) : f.endsWith('.html') ? [f] : [];
	});
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, 'i'))?.[1];
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const urlPath = (file) => {
	const rel = relative(dist, file).split('\\').join('/');
	if (rel === 'index.html') return '/';
	return rel.endsWith('/index.html') ? `/${rel.slice(0, -'index.html'.length)}` : `/${rel.replace(/\.html$/, '')}`;
};
const isFile = (f) => existsSync(f) && statSync(f).isFile();
// The built file that serves a pathname, or undefined.
const served = (pathname) => {
	const rel = decodeURIComponent(pathname).replace(/^\//, '');
	return [rel.endsWith('/') || rel === '' ? `${rel}index.html` : `${rel}/index.html`, `${rel}.html`, rel].map((f) => join(dist, f)).find(isFile);
};

const files = walk(dist).sort();
const home = join(dist, 'index.html');
const origin = isFile(home) ? new URL(readFileSync(home, 'utf8').match(/<link[^>]+rel="canonical"[^>]*href="([^"]+)"/i)?.[1] ?? 'https://invalid.invalid/').origin : '';
const problems = [];
if (!origin || origin.includes('invalid')) problems.push('/: could not read the site origin from the home page canonical');

// ids (and legacy anchor names) on each built page, for #fragment checks.
const idsOf = new Map();
const idsFor = (file) => {
	if (!idsOf.has(file)) {
		const html = readFileSync(file, 'utf8');
		idsOf.set(file, new Set([...html.matchAll(/\s(?:id|name)="([^"]+)"/g)].map((m) => decodeURIComponent(m[1]))));
	}
	return idsOf.get(file);
};

const PHONE = /^tel:\+?[0-9]{7,15}$/;
const EMAIL = /^mailto:[^\s@?]+@[^\s@?]+\.[^\s@?]+(\?.*)?$/;
const VIBER = /^viber:\/\/chat\?number=%2B?\d{7,15}$|^viber:\/\/chat\?number=\+?\d{7,15}$/;
let linkCount = 0;
let assetCount = 0;

for (const file of files) {
	const path = urlPath(file);
	const here = new URL(path, origin || 'https://invalid.invalid');
	const html = readFileSync(file, 'utf8');
	const bad = (msg) => problems.push(`${path}: ${msg}`);

	// Check one URL reference. `kind` is "link" for <a href>, "asset" for src, srcset and <link href>.
	const check = (raw, kind, tag = '') => {
		const href = decode(raw).trim();
		if (kind === 'link') linkCount++;
		else assetCount++;
		if (href === '' || href === '#') return bad(`empty link target (href="${href}")`);
		if (/^javascript:/i.test(href)) return bad(`javascript: link: ${href.slice(0, 40)}`);
		if (/^(data|blob):/i.test(href)) return;
		if (/^tel:/i.test(href)) return PHONE.test(href) || bad(`malformed phone link: ${href}`);
		if (/^mailto:/i.test(href)) return EMAIL.test(href) || bad(`malformed email link: ${href}`);
		if (/^viber:/i.test(href)) return VIBER.test(href) || bad(`malformed Viber link: ${href}`);
		let url;
		try {
			url = new URL(href, here);
		} catch {
			return bad(`unparseable link: ${href}`);
		}
		if (!/^https?:$/.test(url.protocol)) return bad(`unsupported link scheme: ${href}`);
		if (url.origin !== origin) {
			// External.
			if (url.protocol !== 'https:') bad(`external link is not https: ${href}`);
			if (/^(localhost|127\.|0\.0\.0\.0)|\.(local|test|invalid)$|^example\.(com|org|net)$/i.test(url.hostname)) bad(`link to a placeholder or local host: ${href}`);
			if (kind === 'link' && /\starget="_blank"/i.test(tag) && !/\srel="[^"]*\bnoopener\b/i.test(tag)) bad(`target="_blank" link without rel="noopener": ${href}`);
			return;
		}
		if (/^http:/i.test(href)) bad(`internal link uses http: ${href}`);
		const target = served(url.pathname);
		if (!target) return bad(`${kind === 'link' ? 'link' : 'asset'} to a file that was not built: ${url.pathname}`);
		if (kind === 'link' && url.hash.length > 1 && target.endsWith('.html')) {
			const id = decodeURIComponent(url.hash.slice(1));
			if (!idsFor(target).has(id)) bad(`link to #${id} on ${url.pathname}, but no element has that id`);
		}
	};

	for (const m of html.matchAll(/<a\b[^>]*>/gi)) {
		const href = attr(m[0], 'href');
		if (href === undefined) {
			bad('an <a> has no href');
			continue;
		}
		check(href, 'link', m[0]);
	}
	for (const m of html.matchAll(/<(?:img|script|source|video|audio|iframe)\b[^>]*>/gi)) {
		const src = attr(m[0], 'src');
		if (src !== undefined) check(src, 'asset');
		const srcset = attr(m[0], 'srcset');
		if (srcset) for (const part of decode(srcset).split(',')) if (part.trim()) check(part.trim().split(/\s+/)[0], 'asset');
	}
	for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
		const href = attr(m[0], 'href');
		if (href !== undefined) check(href, 'asset');
	}
}

if (!files.length) problems.push(`no HTML files found in ${dist}/`);
if (problems.length) {
	console.error(`Link check failed (${problems.length}):`);
	for (const p of [...new Set(problems)]) console.error(`  - ${p}`);
	process.exit(1);
}
console.log(`Links OK: ${files.length} pages, ${linkCount} links and ${assetCount} asset references all resolve; external links are https and safe`);
