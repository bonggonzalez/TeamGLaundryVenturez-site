// Single source of truth for site navigation (header + footer).
// `footerOnly` entries stay out of the header: the logo is already the Home link, and About is one tap away
// from the trust strip, the footer and the home page. Seven header items is the limit.
export const navLinks: { href: string; label: string; footerOnly?: boolean }[] = [
	{ href: '/', label: 'Home', footerOnly: true },
	{ href: '/about', label: 'About', footerOnly: true },
	{ href: '/packages', label: 'Packages' },
	{ href: '/costs', label: 'Costs' },
	{ href: '/hotels', label: 'Hotels' },
	{ href: '/services', label: 'Services' },
	{ href: '/products', label: 'Machines' },
	{ href: '/faq', label: 'FAQ' },
	{ href: '/contact', label: 'Contact' },
];

export const serviceLinks = [
	'Design',
	'Construction',
	'Equipment installation',
	'Maintenance',
	'Point-of-sale systems',
	'Business and marketing consultation',
];
