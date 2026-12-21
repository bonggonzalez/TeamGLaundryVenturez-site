// Build check for JSON-LD structured data. Run after `npm run build`; exits 1 on any problem.
// Every page must carry exactly one valid WebSite and one valid Organization, FAQPage may appear
// only on /faq/ and must match the questions and answers visible on that page, and no other
// schema type may appear until it has rules of its own here.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const ALLOWED = new Set(['WebSite', 'Organization', 'FAQPage']);

const walk = (dir) =>
	readdirSync(dir).flatMap((n) => {
		const f = join(dir, n);
		return statSync(f).isDirectory() ? walk(f) : f.endsWith('.html') ? [f] : [];
	});
const decode = (s) =>
	s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const urlPath = (file) => {
	const rel = relative(dist, file).split('\\').join('/');
	if (rel === 'index.html') return '/';
	return rel.endsWith('/index.html') ? `/${rel.slice(0, -'index.html'.length)}` : `/${rel.replace(/\.html$/, '')}`;
};
const text = (v) => typeof v === 'string' && v.trim().length > 0;
const isHttps = (v) => {
	try {
		return new URL(v).protocol === 'https:';
	} catch {
		return false;
	}
};
// Any blank or placeholder-looking value anywhere in the object.
const junk = (v, at = '') => {
	if (typeof v === 'string') return v.trim() === '' || /undefined|\[object|^null$|NaN/.test(v) ? [`${at} has the value "${v}"`] : [];
	if (v === null || v === undefined) return [`${at} is ${v}`];
	if (Array.isArray(v)) return v.flatMap((x, i) => junk(x, `${at}[${i}]`));
	if (typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => junk(x, at ? `${at}.${k}` : k));
	return [];
};

const files = walk(dist).sort();
const problems = [];
const homeFile = join(dist, 'index.html');
const homeCanonical = existsSync(homeFile) ? readFileSync(homeFile, 'utf8').match(/<link[^>]+rel="canonical"[^>]*href="([^"]+)"/i)?.[1] : '';
if (!homeCanonical) problems.push('/: could not read the site origin from the home page canonical');
const origin = homeCanonical ? new URL(homeCanonical).origin : '';

for (const file of files) {
	const path = urlPath(file);
	const bad = (msg) => problems.push(`${path}: ${msg}`);
	const html = readFileSync(file, 'utf8');

	const nodes = [];
	for (const m of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
		try {
			nodes.push(JSON.parse(m[1]));
		} catch (e) {
			bad(`a JSON-LD block is not valid JSON (${e.message})`);
		}
	}
	for (const n of nodes) {
		if (n['@context'] !== 'https://schema.org') bad(`${n['@type'] ?? 'a JSON-LD block'}: @context should be https://schema.org`);
		if (!text(n['@type'])) bad('a JSON-LD block has no @type');
		else if (!ALLOWED.has(n['@type'])) bad(`unexpected @type ${n['@type']}: add rules for it in check-structured-data.mjs first`);
		for (const j of junk(n, n['@type'] ?? 'block')) bad(j);
	}
	const ofType = (t) => nodes.filter((n) => n['@type'] === t);

	// WebSite: one per page.
	const sites = ofType('WebSite');
	if (sites.length !== 1) bad(`${sites.length} WebSite objects, expected 1`);
	const ws = sites[0];
	if (ws) {
		if (!text(ws.name)) bad('WebSite.name is missing');
		if (ws.url !== `${origin}/`) bad(`WebSite.url is ${ws.url}, expected ${origin}/`);
		if (!text(ws.inLanguage)) bad('WebSite.inLanguage is missing');
	}

	// Organization: one per page.
	const orgs = ofType('Organization');
	if (orgs.length !== 1) bad(`${orgs.length} Organization objects, expected 1`);
	const org = orgs[0];
	if (org) {
		if (!text(org.name)) bad('Organization.name is missing');
		if (ws && org.name !== ws.name) bad('Organization.name differs from WebSite.name');
		if (org.url !== `${origin}/`) bad(`Organization.url is ${org.url}, expected ${origin}/`);
		if (!isHttps(org.logo) || new URL(org.logo).origin !== origin) bad(`Organization.logo is not an absolute URL on ${origin}: ${org.logo}`);
		else if (!existsSync(join(dist, new URL(org.logo).pathname))) bad(`Organization.logo file is missing from the build: ${new URL(org.logo).pathname}`);
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(org.email ?? '')) bad(`Organization.email is not an email address: ${org.email}`);
		if (!/^\+\d{8,15}$/.test(org.telephone ?? '')) bad(`Organization.telephone should be international like +639171234567: ${org.telephone}`);
		if (!text(org.description)) bad('Organization.description is missing');
		const a = org.address;
		if (a?.['@type'] !== 'PostalAddress') bad('Organization.address should be a PostalAddress');
		for (const k of ['streetAddress', 'addressLocality', 'addressRegion', 'postalCode', 'addressCountry']) if (!text(a?.[k])) bad(`Organization.address.${k} is missing`);
		if (!Array.isArray(org.areaServed) || !org.areaServed.length) bad('Organization.areaServed should list at least one area');
		else if (org.areaServed.some((x) => x['@type'] !== 'AdministrativeArea' || !text(x.name))) bad('Organization.areaServed entries should be AdministrativeArea with a name');
		if (org.sameAs !== undefined && (!Array.isArray(org.sameAs) || !org.sameAs.length || !org.sameAs.every(isHttps))) bad('Organization.sameAs should be a list of https URLs');
	}

	// FAQPage: only on /faq/, and it must match what the visitor can read.
	const faqs = ofType('FAQPage');
	if (path !== '/faq/') {
		if (faqs.length) bad('FAQPage found; it belongs only on /faq/');
	} else {
		if (faqs.length !== 1) bad(`${faqs.length} FAQPage objects, expected 1`);
		const entities = faqs[0]?.mainEntity;
		if (faqs[0] && (!Array.isArray(entities) || !entities.length)) bad('FAQPage.mainEntity is empty');
		else if (faqs[0]) {
			const shown = [...html.matchAll(/<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => [decode(m[1].replace(/<[^>]+>/g, '')), decode(m[2].replace(/<[^>]+>/g, ''))]);
			if (shown.length !== entities.length) bad(`FAQPage lists ${entities.length} questions but the page shows ${shown.length}`);
			entities.forEach((q, i) => {
				if (q['@type'] !== 'Question' || q.acceptedAnswer?.['@type'] !== 'Answer') bad(`FAQ item ${i + 1} should be a Question with an Answer`);
				if (shown[i] && decode(q.name ?? '') !== shown[i][0]) bad(`FAQ question ${i + 1} differs from the visible one: "${(q.name ?? '').slice(0, 50)}"`);
				if (shown[i] && decode(q.acceptedAnswer?.text ?? '') !== shown[i][1]) bad(`FAQ answer ${i + 1} differs from the visible one: "${(q.name ?? '').slice(0, 50)}"`);
			});
		}
	}
}

if (!files.length) problems.push(`no HTML files found in ${dist}/`);
if (problems.length) {
	console.error(`Structured data check failed (${problems.length}):`);
	for (const p of problems) console.error(`  - ${p}`);
	process.exit(1);
}
console.log(`Structured data OK: ${files.length} pages each have one valid WebSite and Organization; the FAQPage matches the visible FAQ`);
