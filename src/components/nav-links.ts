import { hasProof } from '../config/credentials.mjs';

// Single source of truth for site navigation (header + footer).
// `footerOnly` entries stay out of the header, which is already full.
export const navLinks: { href: string; label: string; footerOnly?: boolean }[] = [
	{ href: '/', label: 'Home' },
	{ href: '/about', label: 'About' },
	{ href: '/packages', label: 'Packages' },
	{ href: '/costs', label: 'Costs' },
	{ href: '/hotels', label: 'Hotels' },
	{ href: '/services', label: 'Services' },
	{ href: '/products', label: 'Products' },
	{ href: '/faq', label: 'FAQ' },
	{ href: '/contact', label: 'Contact' },
	...(hasProof ? [{ href: '/credentials', label: 'Credentials', footerOnly: true }] : []),
];

export const serviceLinks = [
	'Design',
	'Construction',
	'Equipment installation',
	'Maintenance',
	'Point-of-sale systems',
	'Business and marketing consultation',
];
