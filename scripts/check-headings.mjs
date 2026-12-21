// Build check for heading structure and ids. Run after `npm run build`; exits 1 on any problem.
// Each page needs exactly one non-empty <h1> (unique across the site) that comes first, no skipped
// heading levels, no duplicate ids, and every aria-labelledby, aria-controls or label target must exist.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const walk = (dir) =>
	readdirSync(dir).flatMap((n) => {
		const f = join(dir, n);
		return statSync(f).isDirectory() ? walk(f) : f.endsWith('.html') ? [f] : [];
	});
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, 'i'))?.[1];
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const urlPath = (file) => {
	const rel = relative(dist, file).split('\\').join('/');
	if (rel === 'index.html') return '/';
	return rel.endsWith('/index.html') ? `/${rel.slice(0, -'index.html'.length)}` : `/${rel.replace(/\.html$/, '')}`;
};

const files = walk(dist).sort();
const problems = [];
const h1s = new Map();
let headingCount = 0;

for (const file of files) {
	const path = urlPath(file);
	const bad = (msg) => problems.push(`${path}: ${msg}`);
	const body = readFileSync(file, 'utf8');
	const html = body.slice(body.indexOf('<body'));
	// Ignore text inside <script> and <style> when looking at the page's structure.
	const content = html.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '');

	// Headings in document order.
	const headings = [...content.matchAll(/<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/gi)].map((m) => ({
		level: Number(m[1]),
		id: attr(m[2], 'id'),
		hidden: attr(m[2], 'hidden') !== undefined || attr(m[2], 'aria-hidden') === 'true',
		text: decode(m[3].replace(/<[^>]+>/g, ' ')),
	}));
	headingCount += headings.length;

	const tops = headings.filter((h) => h.level === 1);
	if (tops.length !== 1) bad(`${tops.length} <h1> elements, expected 1`);
	if (tops[0]) {
		if (!tops[0].text) bad('the <h1> is empty');
		else h1s.set(tops[0].text, [...(h1s.get(tops[0].text) ?? []), path]);
		if (headings[0] !== tops[0]) bad(`the first heading is an <h${headings[0].level}> ("${headings[0].text.slice(0, 40)}"), but the <h1> should come first`);
	}
	let prev = 0;
	for (const h of headings) {
		if (!h.text && !h.hidden) bad(`an empty <h${h.level}>${h.id ? ` (id="${h.id}")` : ''}`);
		if (prev && h.level > prev + 1) bad(`heading level jumps from h${prev} to h${h.level}: "${h.text.slice(0, 50)}"`);
		prev = h.level;
	}

	// Duplicate ids make anchors and aria references ambiguous.
	const ids = [...content.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
	const counts = new Map();
	for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);
	for (const [id, n] of counts) if (n > 1) bad(`id="${id}" is used ${n} times`);

	// Every referenced id must exist.
	const idSet = new Set(ids);
	for (const m of content.matchAll(/\s(aria-labelledby|aria-describedby|aria-controls|for)="([^"]*)"/g)) {
		for (const ref of m[2].split(/\s+/).filter(Boolean)) if (!idSet.has(ref)) bad(`${m[1]}="${ref}" points to an id that does not exist`);
	}
}

for (const [text, paths] of h1s) if (paths.length > 1) problems.push(`${paths.join(' and ')}: share the same <h1>: "${text.slice(0, 60)}"`);
if (!files.length) problems.push(`no HTML files found in ${dist}/`);
if (problems.length) {
	console.error(`Heading check failed (${problems.length}):`);
	for (const p of problems) console.error(`  - ${p}`);
	process.exit(1);
}
console.log(`Headings OK: ${files.length} pages, ${headingCount} headings; one h1 each, no skipped levels, no duplicate ids, all aria references resolve`);
