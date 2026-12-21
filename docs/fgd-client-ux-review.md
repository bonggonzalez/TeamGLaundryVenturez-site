# Client panel FGD: website experience from discovery to call to action

Date: 2026-12-21. Site reviewed: all pages in `src/pages`, plus the live render on a 375 px phone and a desktop window.

## Read this first: what this is and is not

The seven participants are **composite personas I wrote**, built from the three audiences in `PRODUCT.md` and from how Philippine small-business buyers generally research a big purchase. They are not real people, and nothing here is measured. Every reaction below is tied to something actually on the site (marked **[site]**) or is a hypothesis to test (marked **[hypothesis]**). Use this to decide what to test and fix first, then confirm it with 5 to 7 real prospects (script at the end). It also builds on `docs/copy-panel-findings.md`, which covered wording. This one covers the journey.

## The panel

| # | Persona | Segment | What they carry into the room |
|---|---|---|---|
| P1 | **Tess Dela Cruz**, 47, Calamba, Laguna | Aspiring entrepreneur | Returned OFW with ₱1.5M to 2M of savings and no business background. Phone only. Her question: "Will I lose my savings?" |
| P2 | **Jek Ramos**, 29, Dasmariñas, Cavite | Aspiring entrepreneur | BPO team lead, about ₱600K, wants one set as a side business. Compares on Facebook Marketplace and YouTube. Wants the price first. |
| P3 | **Ronald Villanueva**, 38, Batangas City | Existing operator | Two self-service laundromats on older machines that keep breaking. Thinks in uptime, parts and payback. |
| P4 | **Grace Lim**, 52, Biñan, Laguna | Existing operator | Three wash-and-fold shops. Worried about gas dryers, space and staff time. |
| P5 | **Arlene Santos**, 44, Tagaytay, Cavite | Hospitality | General manager of a 28-room inn that outsources linens. Not the owner: she has to pitch it upward. |
| P6 | **Dr. Paolo Reyes**, 41, Los Baños, Laguna | Hospitality | Owns a 10-room transient home. Unsure whether this is "for a place my size". |
| P7 | **Engr. Benjie Mercado**, 56, Antipolo, Rizal | Hospitality / procurement | Owns a 60-room hotel. Wants specs, documents, references and written terms before he talks to anyone. |

Moderator: Claude. Each participant had the site open on their own phone, except P7, who used a laptop.

---

## Round 1: Discovery. "How would you even find us?"

**P2:** "Facebook first, honestly. I'd see an ad or a post in a laundry-business group, then Google the name."
**P1:** "Someone has to recommend you. Or I see you on Facebook and ask in the comments if it's legit."
**P3:** "Google: 'laundry machine supplier Cavite'. Then I open three tabs and compare."
**P7:** "Samsung's own site, to see if you're listed as a dealer. Then the website."
**P5:** "My owner sends me a link and says 'check this.'"

**What it means.** The website is almost never the first touch. It is the **verification stop** after Facebook, Google or a referral. Visitors arrive already asking "is this real?" and are looking for proof, not persuasion.

**[site]** The Facebook link is `facebook.com/profile.php?id=61596817145519` (`src/config/site.ts`). That URL has no name in it. P1 and P2 both said a numeric URL "looks like a new or fake page". It appears only in the footer and on the contact page.

## Round 2: The first five seconds (home page, on a phone)

**P2:** "One team to plan, build and service. Okay, clear. And there's a price! ₱240,000 per set. Finally someone who says it."
**P4:** "Gas dryer, 18 kilo, installation included. I understood that without scrolling."
**P1:** "Authorized Samsung dealer... authorized by who? And where are the people? I see words, no faces, no machines yet."
**P7:** "'Authorized' is a claim. Show me the certificate or the Samsung listing."
**P3:** "I'm on the first screen and there is no machine, no showroom photo."

**[site]** Confirmed on a 375 px screen: the first screen is headline, price and two buttons. The showroom photo sits below the fold, so a phone visitor sees no real machine, place or person until they scroll. The home page also never mentions the 2-year warranty or bank financing. Both appear only on Packages and FAQ.

**Verdict:** The headline, visible price and single main action are strong, and the panel said so unprompted. The weak spot is proof in the first screen.

## Round 3: Finding my path

The three cards on the home page (start, upgrade, hotel or BnB) worked as a sorting step for most people.

**P6:** "'Hotel or BnB laundry'. Okay, that's me. But 'Size your hotel laundry' just drops me into a calculator down the Packages page. I don't know what it's telling me."
**P3:** "'Plan my upgrade' takes me to a form. I didn't want a form. I wanted to know: do you take my old machines? How fast do you fix a breakdown?"
**P5:** "Where's the hotel page? There are two sentences. I can't show my owner two sentences."

**[site]** The upgrade card goes straight to `/contact?for=upgrade`. There is no upgrade content: no trade-in answer, no service-response answer. Hospitality has one section inside Packages.

## Round 4: Price, packages and the calculators

**P2:** "I tried the calculator. It asks for 'your price per load.' I don't know my price per load, that's what I came to learn."
**P1:** "It says sales, not profit. Thank you for being honest. But I still can't tell: if I put in ₱1.2 million, how many months until I get it back?"
**P7:** "Where is the total? Machines, utility, LPG tank, permits, civil works. Half is in 'included', half in 'not included', in different sections. I'll make my own spreadsheet. Or I'll ask someone who gives me one."
**P4:** "Bank financing? Since when? It's in the FAQ. Put that where the price is."
**P1 and P7 (strongly):** "Pay in full before delivery, with no down payment, to a company whose showroom opened a month ago? That's the part that scares me."
**P3:** "For me it's fine if I can see the warranty and the parts. Parts in Alfonso, I'm in Batangas. How long if a machine stops?"

**[site]** The sales calculator's price-per-load field has no example or default (`packages.astro`). It cannot give payback because running costs are an open owner decision (`PRODUCT.md`). Bank financing (CHIB, AUB, BDO, BPI) appears in the FAQ, Packages and Contact, never on Home. The About page prints "Our showroom opened on 21 November 2026".

**What it means.** Publishing the price is a real strength. But the answer to "what will it cost me in total, and what do I get back?" is spread across three pages, and the strongest objection (pay everything up front to an unproven company) is answered nowhere.

## Round 5: Trust and proof. "What would make you believe us?"

This round had the most agreement. Unprompted answers:

- **P7:** DTI/SEC registration, BIR registration, a Samsung authorization letter, and "one customer I can call."
- **P1:** "A video of the owner. Show me who I'm giving ₱1 million to."
- **P3:** "A shop that already uses your machines. I'll visit them myself."
- **P5:** "Photos of a real installation, not 'for illustration.'"
- **P2:** "Reviews on the Facebook page. Real ones."
- **P6:** "A hotel my size that did it."

**[site]** No named client, testimonial, installation photo, team name, team photo, DTI/SEC/BIR number or Samsung authorization appears anywhere. Product and package images carry "Image shown for illustration" on Packages and Products. The About page headline says "Meet the team behind your laundry" and shows no team. `PRODUCT.md` correctly forbids inventing any of this, so the fix is to **produce** the proof, not to write copy around its absence.

## Round 6: The call to action and the contact page

**P2:** "'Book a free site visit.' I'm just asking prices. A site visit sounds like you'll pressure me. And 'Get a quote' goes to the same page anyway."
**P1:** "I'd rather just message on Viber."
**P6:** "Why is there a WhatsApp icon? Nobody I know uses WhatsApp. Messenger and Viber."
**P3:** "I'm not filling nine fields from my phone between customers. I'll send a message."
**P4:** "It says 'we will be in touch.' When? Today? Next week?"
**P5:** "If my owner says 'send me the details', what do I send? A link to a form?"

**[site]** Verified:
- The hero offers "Book a free site visit", "Compare packages" and "Get a quote". The first and third go to the same `/contact` page, so the choice is false.
- On a phone, the real form begins about **1.9 screens down** the contact page, below a list of five underlined text links. It has **9 fields** and is about 1,230 px tall.
- The sticky phone bar shows five icons with no visible text labels plus "Get a quote": call, Viber, WhatsApp, Messenger, email.
- The success message says "We will be in touch" with no time. The same gap was flagged in the earlier copy panel and is still open.
- Whole home page on a phone: about 6,500 px tall.

**What it means.** There is one conversion step and it is a big one (a site visit). A visitor who is not ready to commit, which is most first-time visitors, has no smaller step to take.

## Round 7: One change each

| Who | "If you could change one thing" |
|---|---|
| P1 | "Put a real video of the owner and the showroom at the top." |
| P2 | "A button that just says 'Message us on Messenger', with the price sheet sent back automatically." |
| P3 | "Tell me service response time per province, on the home page." |
| P4 | "One page with everything I'd spend, from machines to permits." |
| P5 | "A hotel page and a PDF I can forward to my owner." |
| P6 | "Tell me the smallest property you serve. Is 10 rooms okay?" |
| P7 | "Credentials page: registrations, Samsung authorization, one reference." |

---

## What the panel agreed on

Ranked by how many participants raised it and how directly it blocks an inquiry.

| Rank | Finding | Raised by | Evidence |
|---|---|---|---|
| 1 | **No proof that TeamG is real and trustworthy.** No faces, clients, registrations or Samsung authorization. | All 7 | Site, rounds 2 and 5 |
| 2 | **"Pay in full before delivery" with no payment protection shown** is the biggest objection to a ₱240K to ₱1.2M purchase. | P1, P7, P4 | Packages, FAQ |
| 3 | **Only one conversion step, and it is high commitment.** No low-friction way to ask, browse or get the price sheet. | P1, P2, P3, P6 | Hero, contact page |
| 4 | **Contact page is long and slow on a phone.** The form starts about 1.9 screens down and has 9 fields. No reply time. | P2, P3, P4 | Measured |
| 5 | **Wrong channel mix.** Five icons with no visible labels, with WhatsApp and email taking space from Messenger and Viber. [hypothesis: confirm with your inbox data] | P1, P6 | `ContactBar`, `site.ts` |
| 6 | **Total cost and payback are scattered or missing.** Calculator can't give a payback and needs a number the visitor doesn't have. | P1, P2, P7 | Packages |
| 7 | **Hospitality and upgrade paths end in a form, not in content.** No page a GM can forward. | P3, P5, P6, P7 | Home, Packages |
| 8 | **Key trust facts are buried.** Warranty and bank financing are off the home page. First screen has no real photo on a phone. | P3, P4, P1 | Home |

**What the panel liked, so we don't break it:** published starting prices, the plain headline, the "included / if needed / not included" breakdown, the honest "sales, not profit" note, the sticky tap-to-call bar, the FAQ depth, and the free site visit as a real offer once someone trusts you.

**Where the panel disagreed.** P7 wants more documents and detail up front, while P2 wants less and a faster answer. Both are right for different people: lead with a short path, put the documents one click away.

---

## How to make this 50x more effective

### First, an honest word on "50x"

I can't promise 50x, and I can't measure the current baseline from here. What I can say: qualified inquiries equal traffic × visit-to-inquiry rate × inquiry-to-site-visit rate × site-visit-to-sale rate. The site changes below mostly improve the middle two. They cannot create demand on their own. If the site gets little traffic today, 50x is reachable, but most of it comes from **sending real buyers to the site**, not from the design.

Planning assumptions below are mine, not measured, and they are the numbers to replace once GA4 gives you a baseline.

| Lever | Assumed multiplier | Basis |
|---|---|---|
| Proof and trust layer | 1.5x to 2.5x on visit→inquiry | Rounds 2 and 5, finding 1 and 2 |
| Low-friction chat and a shorter form | 1.5x to 2x on visit→inquiry | Findings 3 to 5 |
| Fast, templated follow-up (minutes, not days) | 1.5x to 2x on inquiry→site visit | Speed to lead |
| Paid and organic traffic from near zero | 5x to 10x on visitors | Meta, Google, groups, Samsung, referrals |
| Measure, test, repeat | 1.2x to 1.5x | Compounding |

Site and follow-up fixes alone: roughly **3x to 10x**. Adding real traffic: roughly **20x to 150x** from a very small base. **Capacity check:** every inquiry needs a site visit. At 50x the team could be buried, so add a qualification step (province, space, budget, timeline) before you scale traffic. Use "qualified site visits booked per month" as the number you track, not raw inquiries.

### This week: no new facts needed, mostly code

**Status (2026-12-21): items 1 to 4 are built, not yet committed or deployed. Item 5 is yours (a Facebook setting). Item 6 is yours to check (see the end of the list).**

1. **Make chat the front door.** Hero and sticky bar: "Message us on Messenger" and "Viber" as the first actions. Drop WhatsApp and email icons from the phone bar (keep them in the footer and on Contact). Add a visible word under each icon.
2. **Split the hero CTA by readiness.** "See prices" (browsing), "Message us" (asking), "Book a free site visit" (ready). Stop having two buttons go to the same page.
3. **Shorten the form to three fields** (first name, mobile, what are you planning?). Collect province, space and timing in a second step after they submit, framed as "help us prepare your visit". Put the form above the channel list on phones.
4. **Add a showroom photo above the fold on phones** and the 2-year warranty and bank financing to the home page, near the price.
5. **Claim a Facebook username** so the link reads like a real business, and make sure the page has recent real posts.
6. **Verify the pipes.** Confirm the FormSubmit address is activated and a test lead really arrives. Confirm GA4 `generate_lead` fires. `metaPixelId`, `gadsId` and the Ads labels are empty in code, so check whether they are set in Cloudflare. If they are not, you can't retarget visitors or optimize ads.

### Weeks 2 to 4: needs your facts and a little production

7. **Proof wall.** DTI/SEC/BIR numbers, Samsung authorization (with Samsung's permission to show it), a 60-second owner video, a showroom walk-through, real installation photos. Replace "for illustration" images with real ones. Offer a founding-client arrangement for the first few customers, with their consent to be featured (terms are your decision).
8. **Payment-protection panel** beside "pay in full before delivery": official receipt, signed contract and scope, what happens at delivery, warranty registration, and the bank-financing route (banks do their own checks, which is itself a trust signal).
9. **"Total cost to open" page** for 1, 3 and 5 sets: machines, utility work, LPG, permits, POS, working capital. Pair it with a calculator that shows an example price per load and a payback range. This needs your real running costs and a local price-per-load range.
10. **Hotels and BnBs page and an upgrade page.** For hospitality: linen math by room count, smallest property you serve, a forwardable PDF. For upgrades: trade-in answer, response time per province, parts stock.
11. **Service promise on the home page** (response time per province) and a **reply promise** on the form ("We reply within X"). Both need your numbers.

### Month 2 onward: growth

12. **Traffic.** Meta ads and Facebook-group presence for aspiring owners and hospitality managers, Google Search for equipment and "start a laundry business" terms in the five provinces, Samsung co-marketing, referrals. Retarget visitors through the pixel.
13. **Speed to lead.** Auto-reply on Viber or Messenger within minutes with the price sheet, a named person who follows up the same day, and a simple lead sheet with a status for every inquiry.
14. **Showroom days.** Publish days of the week (still unknown, per `PRODUCT.md`) and add a booking link for a showroom visit or a call. Far provinces (Quezon, Batangas) need a video-call option.
15. **After-sale proof loop.** Ask each installed client for a photo, a short quote and permission.

**Status (2026-12-21), weeks 2 to 4:** item 9 is built as `/costs` (price table, what to budget separately, and a budget tool where the visitor enters their own estimates for costs we have not priced; payback is still waiting on your running costs). Item 10 is built as `/hotels` (room sizer moved off Packages, forwardable via Share, Copy link and Print or save as PDF; the Costs page has the same bar). Items 7, 8 and 11 still need your facts.

**Status (2026-12-21), proof wall (item 7):** the `/credentials` page is built but dormant, because nothing real has been supplied yet. It is driven by `src/config/credentials.mjs`; what to gather is in `docs/credentials-checklist.md`.

### Owner decisions this plan is waiting on

Showroom days. Reply time and service response time per province. Running costs and a typical price per load. Whether Samsung allows showing the authorization. Which client may be featured. The smallest hospitality property you serve. Payment-protection wording you can stand behind.

---

## Validate with real people (do this before building a lot)

Five to seven 20-minute calls: two aspiring owners, two existing operators, two hospitality owners or managers. Same script:

1. "Walk me through how you'd look for a laundry equipment supplier." (No site yet.)
2. Show the home page on their phone for five seconds. "What do we sell, and would you trust us?"
3. "Show me how you'd ask for a price." Watch where they tap. Do not help.
4. "What would you need to see before paying ₱X before delivery?"
5. "What would make you message us today?"

Measure alongside: GA4 funnel (home view → `quote_cta_click` or `contact_click` → `generate_lead`), phone vs desktop split, and which channel replies actually come through. Those numbers replace the assumptions above.

## Not covered

No real users, no analytics baseline, no check of the live Cloudflare environment variables, and I did not test form delivery end to end.
