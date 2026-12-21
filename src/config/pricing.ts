// Single source of truth for package prices and capacity, shared by Packages, Costs and Hotels.
// Every figure here is owner-confirmed (see PRODUCT.md). Do not add a number that has not been confirmed.

/** Price of one set: one 18 kg washer and one 14 kg gas dryer, with basic installation. */
export const perSet = 240000;

/** Optional utility work (electrical, plumbing, ducting) if the site needs it. A "from about" figure. */
export const utility = 60000;

export const peso = (n: number) => `₱${n.toLocaleString('en-PH')}`;

// Per-set maths: 762 mm of width per set; in a 12-hour day a set runs 20 washes (36 min) and 16 dries (45 min);
// a dry load is 14 kg. Cycles are theoretical, with no gaps between loads.
const WIDTH_PER_SET_M = 0.762;
const WASH_PER_SET = 20;
const DRY_PER_SET = 16;
const KG_PER_DRY_LOAD = 14;

export const makeSize = (sets: number) => ({
	sets,
	wall: `${(sets * WIDTH_PER_SET_M).toFixed(2)} m`,
	wash: sets * WASH_PER_SET,
	dry: sets * DRY_PER_SET,
	kg: sets * DRY_PER_SET * KG_PER_DRY_LOAD,
});

/** A single set, sold on its own (confirmed 2026-11-27). */
export const oneSet = makeSize(1);

/** The multi-set packages: 2 to 5 sets. */
export const sizes = [2, 3, 4, 5].map(makeSize);

/** Every size from 1 to 5 sets, for tools that offer the single set too. */
export const toolSizes = [oneSet, ...sizes];

export const setsLabel = (n: number) => (n === 1 ? '1 set' : `${n} sets`);
