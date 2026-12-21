// Build check for image and icon text alternatives. Run after `npm run build`; exits 1 on any problem.
// Every <img> needs an alt attribute with a real description (or an empty one if decorative),
// inline SVGs must be hidden or labelled, links and buttons need an accessible name, and the
// social image needs its og:image:alt.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const ALT_MAX = 150;
const GENERIC = /^(image|images|img|photo|photos|picture|pictures|graphic|icon|logo|banner|untitled|placeholder|alt|thumbnail)$/i;

const walk = (dir) =>
	readdirSync(dir).flatMap((n) => {
		const f = join(dir, n);
		return statSync(f).isDirectory() ? walk(f) : f.endsWith('.html') ? [f] : [];
	});
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, 'i'))?.[1];
const hasAttr = (tag, name) => new RegExp(`\\s${name}(\\s|=|>|/)`, 'i').test(tag);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const urlPath = (file) => {
	const rel = relative(dist, file).split('\\').join('/');
	if (rel === 'index.html') return '/';
	return rel.endsWith('/index.html') ? `/${rel.slice(0, -'index.html'.length)}` : `/${rel.replace(/\.html$/, '')}`;
};

const files = walk(dist).sort();
const problems = [];
let imgCount = 0;
let svgCount = 0;
let controlCount = 0;

for (const file of files) {
	const path = urlPath(file);
	const html = readFileSync(file, 'utf8');
	const bodyStart = html.indexOf('<body');
	const head = html.slice(0, bodyStart);
	const body = html.slice(bodyStart);
	const bad = (msg) => problems.push(`${path}: ${msg}`);
	const src = (tag) => (attr(tag, 'src') ?? '').split('?')[0].split('/').pop() || 'image';

	// <img>: alt attribute present; if not empty, it describes the image.
	for (const m of body.matchAll(/<img\b[^>]*>/gi)) {
		imgCount++;
		const tag = m[0];
		const name = src(tag);
		if (!hasAttr(tag, 'alt')) {
			bad(`<img ${name}> has no alt attribute`);
			continue;
		}
		const alt = decode(attr(tag, 'alt') ?? '');
		if (alt === '') continue; // decorative
		if (/\.(png|jpe?g|webp|gif|svg|avif)\b/i.test(alt) || /^(img|dsc|image|photo)[-_ ]?\d+/i.test(alt)) bad(`<img ${name}> alt looks like a file name: "${alt}"`);
		else if (GENERIC.test(alt)) bad(`<img ${name}> alt is a placeholder word: "${alt}"`);
		else if (/^(image|picture|photo|graphic) of\b/i.test(alt)) bad(`<img ${name}> alt starts with "${alt.split(' ')[0]} of", which screen readers already announce: "${alt}"`);
		if (alt.length > ALT_MAX) bad(`<img ${name}> alt is ${alt.length} characters, over ${ALT_MAX}`);
	}

	// Inline <svg>: hidden from assistive tech, or a labelled image.
	for (const m of body.matchAll(/<svg\b[^>]*>([\s\S]*?)<\/svg>/gi)) {
		svgCount++;
		const open = m[0].slice(0, m[0].indexOf('>') + 1);
		const hidden = attr(open, 'aria-hidden') === 'true';
		const labelled = attr(open, 'role') === 'img' && (text(attr(open, 'aria-label')) || /<title>[^<]+<\/title>/i.test(m[1]));
		if (!hidden && !labelled) bad('an inline <svg> is neither aria-hidden="true" nor a role="img" with a label');
	}

	// Links and buttons must have an accessible name (text, aria-label, or an image alt).
	for (const m of body.matchAll(/<(a|button)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
		if (m[1].toLowerCase() === 'a' && !hasAttr(m[2], 'href')) continue;
		controlCount++;
		const own = ` ${m[2]}`;
		const inner = m[3].replace(/<svg\b[\s\S]*?<\/svg>/gi, '');
		const altText = [...inner.matchAll(/<img\b[^>]*>/gi)].map((i) => decode(attr(i[0], 'alt') ?? '')).join(' ');
		const plain = decode(inner.replace(/<img\b[^>]*>/gi, ' ').replace(/<[^>]+>/g, ' '));
		const name = decode(attr(own, 'aria-label') ?? '') || attr(own, 'aria-labelledby') || plain || altText;
		if (!name && attr(own, 'aria-hidden') !== 'true') bad(`a <${m[1]}> has no accessible name${attr(own, 'href') ? ` (href="${attr(own, 'href')}")` : ''}`);
	}

	// The social image's description.
	if (!/<meta[^>]+property="og:image:alt"[^>]+content="[^"]+"/i.test(head)) bad('og:image:alt is missing or empty');
}

function text(v) {
	return typeof v === 'string' && v.trim().length > 0;
}

if (!files.length) problems.push(`no HTML files found in ${dist}/`);
if (problems.length) {
	console.error(`Alt text check failed (${problems.length}):`);
	for (const p of problems) console.error(`  - ${p}`);
	process.exit(1);
}
console.log(`Alt text OK: ${files.length} pages, ${imgCount} images, ${svgCount} inline SVGs and ${controlCount} links and buttons all have text alternatives`);
