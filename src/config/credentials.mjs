// Proof that TeamG Venturez is real, in one place. This is the ONLY file to edit to fill the proof sections of the About page.
//
// How it works
// - Everything below starts empty. The page only shows what you add, so nothing is ever invented.
// - These lists fill the "Registrations", "people" and "clients" sections of the About page. While they are empty
//   those sections are simply not shown, and the trust strip on the other pages stays hidden. Add one real item
//   and the section and the strip switch on by themselves the next time the site is built.
// - Put scans and photos in the folder `public/credentials/` and refer to them as `/credentials/<file name>`.
//
// Rules for what you publish
// - Documents (registrations, permits, Samsung authorization): cover personal details before you scan
//   them: home address, TIN, signatures, ID numbers. Publish only what a buyer needs to verify the business.
// - Samsung authorization: show it only after Samsung, or the person who gave you the dealership, agrees.
//   The site's public wording stays "authorized Samsung dealer" unless you confirm "exclusive" in writing.
// - Clients: a client appears only when `consent: true`, meaning they agreed to be named and quoted.
// - Never add a number, name, quote or document that is not real and current.

/**
 * @typedef {{ src: string, alt: string, width: number, height: number }} Img
 *
 * A registration, permit or authorization a buyer can check.
 * @typedef {{
 *   label: string,        // e.g. "DTI business name registration"
 *   badge?: string,       // optional short phrase for the trust strip, e.g. "DTI-registered"
 *   number?: string,      // the registration number, exactly as printed
 *   issuer?: string,      // who issued it, e.g. "Department of Trade and Industry"
 *   validUntil?: string,  // e.g. "December 2027", when it has an expiry
 *   note?: string,        // one plain sentence, if the label alone is not enough
 *   verifyUrl?: string,   // official page where a buyer can check it themselves (https only)
 *   image?: Img,          // a scan or photo, with personal details covered
 * }} Document
 *
 * @typedef {{ name: string, role: string, bio?: string, photo?: Img }} Person
 *
 * A client who agreed to be shown. `consent` must be exactly true or the entry is ignored.
 * @typedef {{
 *   name: string,         // person or business name, as they agreed to be shown
 *   place: string,        // town and province
 *   project: string,      // what you did, e.g. "2 sets, installed with layout and build-out"
 *   when?: string,        // e.g. "March 2027"
 *   quote?: string,       // their words, only if they approved the exact wording
 *   photo?: Img,
 *   consent: boolean,
 * }} Client
 */

/** @type {Document[]} Registrations, permits and the Samsung dealer authorization. */
export const documents = [];

/** @type {Person[]} The people a buyer will deal with. The owner first. */
export const team = [];

/** @type {{ title: string, url: string } | null} A short owner or showroom video, linked out (Facebook or YouTube). */
export const video = null;

/** @type {Client[]} */
export const clients = [];

/** @type {string[]} Plain statements about how a payment is handled, each one true today. e.g. "We issue an official receipt for every payment." */
export const paymentHandling = [];

// ---- Derived. Do not edit below this line. ----

const https = (u) => typeof u === 'string' && /^https:\/\//.test(u);

export const publishableDocuments = documents.map((d) => ({ ...d, verifyUrl: https(d.verifyUrl) ? d.verifyUrl : undefined }));
export const publishableClients = clients.filter((c) => c.consent === true);
export const publishableVideo = video && https(video.url) ? video : null;
export const trustBadges = publishableDocuments.map((d) => d.badge).filter(Boolean);

/** True once at least one real item exists. Turns the trust strip on. */
export const hasProof =
	publishableDocuments.length > 0 ||
	team.length > 0 ||
	publishableClients.length > 0 ||
	paymentHandling.length > 0 ||
	publishableVideo !== null;
