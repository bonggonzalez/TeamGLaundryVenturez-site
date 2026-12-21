# Client panel FGD: the three calculators

Date: 2026-12-21. Tools reviewed as built, on a 375 px phone: the **sales calculator** (`/packages#sales`), the **budget tool** (`/costs#budget`) and the **hotel sizer** (`/hotels`).

## Read this first

The participants are the same **composite personas** as in `fgd-client-ux-review.md` (P1 to P7). They are hypotheses I wrote, not real people and not research. What is real here is the observed behavior of the tools: every number below was produced by running the page in the browser with the inputs shown. The prices per load, rooms and kg are **persona guesses**, not market data. Do not quote them as facts.

## What the tools do today

| Tool | Where | Asks for | Shows |
|---|---|---|---|
| Sales calculator | Packages, about 3.5 screens down | Package, price per load, days open | Finished loads, sales a day and sales a month for a quiet, steady and busy day (a quarter, half and three quarters of dry cycles) |
| Budget tool | Costs, about 3.5 screens down | Package, utility work yes/no, 4 of the visitor's own estimates | One planning total, "At least" while any field is blank |
| Hotel sizer | Hotels, about 1 screen down | Rooms, busy-night occupancy, kg per room | Dry loads a day, and the share of each package's dry cycles that would use, for all five sizes |

Nothing on the site links straight to the sales calculator or the budget tool. A visitor only finds them by scrolling.

---

## Round 1: Sales calculator

**P2 Jek** (side business, one set, price-first): "I typed ₱60 because that's what my barangay charges, I think. One set, steady day: 8 loads, ₱480 a day, ₱14,400 a month. Okay. So the set is ₱240,000. I divided it myself: about 17 months. And that's *sales*, before gas, water, electricity, anything. Is that good or bad? The page doesn't say."

**P1 Tess** (₱1.5M to 2M, fear of losing it): "It helps that it says sales, not profit. But now I have a number that looks small next to my savings and no one to tell me what a normal month is. If I'd guessed ₱100 a load I'd feel great. If I'd guessed ₱40 I'd walk away. The page lets *me* decide whether this is a good business, and I don't know."

**P3 Ronald** (two shops, thinks in payback): "A quarter, half and three quarters of the dry cycles. Where does a real shop sit? My Saturday is nowhere near three quarters. Give me a way to put in my own loads a day."

**P4 Grace** (wash-and-fold): "I charge by the kilo, not by the load. 'Price per load' doesn't match how I sell. I'd stop here."

**Moderator probe: what if the input is wrong?** Observed: `abc`, `0` and negative numbers hide the results and show "Enter your price per load to see the figures." Days open above 31 or blank also hides them, with a specific message. This works. It does not say *why* a 0 was rejected.

**What the panel took from it**
- The tool answers "what could I sell" but stops one step before the question every first-time buyer asks, which is "when do I get my money back". They did the division in their heads. That is a strength (the numbers are traceable) and a risk (they land on a payback figure we did not choose and cannot qualify).
- "Price per load" is a blank, with no example. Jek and Tess did not know what to type. Grace sells by the kilo.
- The three scenarios are fixed shares of capacity. Existing operators (P3, P4) want their own loads a day.

## Round 2: Budget tool

**P7 Engr. Benjie** (60-room hotel, procurement mindset): "This is what I asked for last time: one total. Package, utility, then my own estimates. I like that it says 'At least' while fields are blank, because that is honest. My complaint: it opens at 'At least ₱240,000', in large type, before I have entered anything. A skimming owner reads ₱240,000 as the cost to open."

**P1 Tess**: "Four boxes: civil works and permits, LPG, payment system and POS, and rent deposit plus working capital. I don't know any of those. I'd leave all four blank and it would tell me 'At least ₱240,000'. That is the *least* helpful number you could give me. Can you tell me what people usually spend?"

**P2 Jek**: "I put the utility box on because I'm renting. Fine. But 'working capital for your first months' in the same box as 'rent deposit'... I can't put one number there."

**P5 Arlene** (GM, must pitch upward): "I can't send this to my owner. There is a Print button at the top of the page, but not next to the total, and the total disappears when I close the page. I'd screenshot it."

**What the panel took from it**
- The structure is right and the honesty is appreciated. The weak point is that the visitor does the hard part: four estimates they mostly do not have. Blank fields produce a low, flattering total.
- The default headline number can be misread as the cost to open.
- The tool does not link into the share/print bar or the contact form beyond a package number, so the visitor's estimates do not reach us.

## Round 3: Hotel sizer

**P5 Arlene** (28 rooms, 70% on a busy night, 4 kg per room, run earlier): "About 78 kg a day, 6 dry loads, 38% of one set. That's a clear answer, and I like 'Not sure of your kg per room?' with the bathroom scale tip. That's what I'd actually do."

**P6 Dr. Reyes** (10 rooms, 100% on a peak night, 4 kg): "About 40 kg, 3 loads, 19% of one set. So one set is plenty. But the tool still shows me five rows, 1 set through 5 sets. Why do I read five rows to learn 'one'? Say it."

**P7 Engr. Benjie** (60 rooms, 85%, 5 kg): "About 255 kg, 19 loads. One set shows 119%, over capacity, two sets 59%. Clear. But I have checkout between 11 and 2. You've spread my laundry over a 12-hour day. My real peak is a few hours."

**P5 Arlene**: "And the thing my owner will ask: what do we pay the outside laundry now, and what does this save? The tool never asks. It tells me the *size* but not whether it is worth it."

**What the panel took from it**
- Best of the three: the inputs are things the visitor knows or can measure, and the output is a clear size.
- It shows all five packages and never picks one. The panel wants one sentence: "Most hotels your size need 1 set."
- It sizes for capacity over a 12-hour day. Hotels peak at checkout, so the share is optimistic. This is a stated assumption in the small print, and the panel reads it as a risk.
- It does not connect to cost, and does not ask what the hotel pays for outsourced laundry today, which is the hotel's real decision.

---

## Findings, ranked

| # | Finding | Who | Needs you? |
|---|---|---|---|
| 1 | **No payback or "what is normal".** Sales calculator ends one step short. Visitors compute payback themselves. | P1, P2, P3 | **Yes.** Typical price per load in Calabarzon and monthly running costs. |
| 2 | **Price per load has no example**, and some operators sell by the kilo. | P2, P1, P4 | Partly. An example value is a claim; mark it as the owner's. |
| 3 | **Budget tool opens on "At least ₱240,000" in large type.** Easy to misread as cost to open. | P7, P1 | No. Copy and layout. |
| 4 | **Budget tool asks for estimates the visitor does not have**, so blanks give a flattering low total. | P1, P2 | Yes, for ranges. |
| 5 | **Hotel sizer never recommends.** Five rows when one answer is obvious. | P6 | No. |
| 6 | **Hotel sizer assumes a 12-hour day**, not a checkout peak. | P7 | No, but copy must say so plainly. |
| 7 | **No "what do you pay for outside laundry now"** in the hotel sizer. | P5 | No. The visitor enters their own figure. |
| 8 | **Tools are buried** (3.5 screens down on Packages and Costs) and no page links to them. | All | No. |
| 9 | **Results do not travel.** The page-level print and share bar is at the top, not next to the result, and the estimates do not reach the contact form. | P5, P7 | No. |
| 10 | **Existing operators cannot enter their own loads a day.** | P3, P4 | No. |

## What I would build, in order

1. **Hotel sizer: add a recommendation line** ("1 set is enough for your numbers") above the five rows, and a one-line peak-hours caveat. Small, no owner data needed.
2. **Budget tool: change the opening state.** Show "Enter your estimates to see a planning total" until at least one field is filled, instead of "At least ₱240,000". Keep "At least" after that.
3. **Link the tools.** Put a visible "Size it" or "Plan your total" link near the top of Packages, Costs and the hero, so they are findable without 3.5 screens of scrolling.
4. **Sales calculator: add an optional "loads a day" field** so existing operators can enter their own, and a "per kilo" note for wash-and-fold.
5. **Hotel sizer: ask what the hotel pays for outsourced laundry now** (visitor-entered, like the budget tool) and show the comparison against the set's price. No figure of ours is involved.
6. **Payback sentence, once the owner confirms price per load and running costs.** Without those two inputs I would not add a payback line. A made-up one is the fastest way to lose Tess.

Items 1 to 5 can be done now. Item 6 waits on the owner.

## Limits of this exercise

- The panel is invented. Its reactions are plausible, not measured.
- I did not test with a screen reader or on a slow connection.
- I tested on a 375 px viewport only. I did not review the desktop layout of the tools in this pass.
- Real evidence would be GA4 `calculator_use` and `calculator_cta_click` events, which are already tracked. After a few weeks of traffic they will show how many visitors start each tool and how many go on to contact us.

## Status (2026-12-21)

Items 1 to 5 of "What I would build" are built and tested in the browser on a 375 px phone, with column layouts spot-checked at 1024 px. Item 6 (payback) is still waiting on the owner.

- **Hotel sizer:** suggests the smallest package at or under three quarters of its dry cycles, tags it "Suggested", and adds a checkout-peak caveat. An optional monthly outside-laundry bill field shows the package price as months of that bill, with a plain note that it is not a payback figure. Tested: 28 rooms gives 1 set, 60 rooms gives 2 sets (the 1-set row shows 119%, over capacity), 300 rooms says to message us.
- **Budget tool:** the total shows "Add your estimates" until the visitor enters something or ticks utility work, then "At least" as before.
- **Sales calculator:** optional "Your own loads a day" row (flags when it is above the package's dry cycles) and a per-kilo hint under price per load.
- **Links:** Packages and Costs now link to their tools from the top of the page.
- Not done: a link from the Home hero (it must keep the Messenger button above the phone bar), and a print or share control next to each result.

