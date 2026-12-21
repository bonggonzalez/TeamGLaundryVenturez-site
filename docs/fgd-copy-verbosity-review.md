# Client panel FGD, round 3: headlines, copy and verbosity

Date: 2026-12-21. Site as committed at `baf51a5`. Prompted by the owner's view that some headlines and copy are too verbose.

## Read this first

The panel is the same seven **composite personas** as before (P1 Tess, P2 Jek, P3 Ronald, P4 Grace, P5 Arlene, P6 Dr. Reyes, P7 Engr. Benjie). They are hypotheses I wrote, not research. The numbers below are real: I extracted every heading, paragraph, list item, FAQ question and caption inside `<main>` from the built pages and measured them. The counts exclude the header, footer, form labels and buttons, so they will not match my earlier word counts, which used a different method. Do not compare the two.

## What the measurements say

| Measure | Result |
|---|---|
| Average sentence | **10.1 words**. Only 13 of 425 sentences are 25 words or longer. |
| Average heading | h1 7.5 words, h2 5.4, h3 4.0 |
| Words per page (main content) | Home 346, About 189, Contact 273, Services 362, Products 471, Costs 423, Packages 550, Hotels **775**, FAQ **1,033** |
| Sentences repeated across pages | 16 sentences of 7+ words appear on 2 or more pages |
| Facts repeated across pages | "free site visit" 11 times on 7 pages, "written quote" 12 on 7, "LPG tank, supply and regulator" 7 on 5, "bank financing" 7 on 6, "no obligation" 7 on 5, "₱60,000" 6 on 5 |
| FAQ | 27 questions, 831 words of answers, and by my reading about 8 answers that restate content found on another page (a judgment, not a count) |

**So the owner is right, but not about sentences.** The sentences are already short. The verbosity comes from four places: a few long headlines, long "how we work this out" footnotes, the same content appearing on several pages, and two pages (Hotels, FAQ) that are much longer than the rest.

I also have to own one miss: the Home headline is 13 words, and I wrote it in the last simplification pass. It runs 4 lines on a phone and 6 at 1024 px wide.

---

## Round 1: Headlines

**P2 Jek** (skims on a phone): "Home first. 'Start or upgrade your laundry with Samsung machines and one team to call.' I counted four lines before I saw a button. My thumb was already moving."

**P1 Tess**: "It says three things: start or upgrade, Samsung, one team. I only need one. 'One team' is the part that makes me feel safe, so say that."

**P5 Arlene** (reads headings to pitch upward): "I can skim most of this site by headings alone, and that's good. Then I hit 'Our dryer runs on LPG, and we plan the setup with you.' Twelve words, and it's two headings joined with a comma."

**P7 Engr. Benjie**: "Same on Costs: 'What to budget for that is not in our price.' I had to read it twice. It's 'costs not in our price.'"

**P3 Ronald**: "Don't strip them all. 'Four steps from first message to contract. The site visit is free.' has two jobs and does both. Shorter is fine, but keep the free visit."

**Panel verdict:** most headings are fine (the average h2 is 5.4 words). Ten are too long, because they say two things or restate the page above them.

| Page | Now | Words | Suggested | Words |
|---|---|---|---|---|
| Home h1 | Start or upgrade your laundry with Samsung machines and one team to call | 13 | Start or upgrade your laundry with one team | 8 |
| Home h2 | Four steps from first message to contract. The site visit is free. | 12 | Four steps. The site visit is free. | 7 |
| Products h2 | Our dryer runs on LPG, and we plan the setup with you | 12 | The dryer runs on LPG | 5 |
| Products h2 | A washer and dryer, built to work as a pair | 10 | The washer and dryer | 4 |
| About h1 | A Samsung dealer that also designs, builds and services your laundry | 11 | Who we are, and how you can check us | 8 |
| About h2 | Who we are and where to find us | 8 | Visit us in Alfonso, Cavite | 5 |
| About h2 | What you get in writing, and how you pay | 9 | In writing, and how you pay | 6 |
| Costs h1 | What it costs to open a laundry with us | 9 | What it costs to open a laundry | 7 |
| Costs h2 | What to budget for that is not in our price | 10 | Costs that are not in our price | 7 |
| Contact h2 | Or leave your number and we will call you | 9 | Or leave your number | 4 |

On the Home headline: "Samsung" leaves the h1 but stays in the line directly under it, the logo beside the menu and the page title tag, so the search and trust signal is not lost.

## Round 2: Body copy

**P4 Grace**: "The sentences are fine. Short. My problem is I read 'free site visit, no obligation' on Home, Services, Contact, Packages, Costs, FAQ. By the fifth time I stop believing it's special."

**P1 Tess**: "Home hero has the price, utility work, warranty, financing and then 'Ready to plan?' All good facts. But the first screen is a paragraph, a price, a sub-price and a list. Pick the three I need."

**P2 Jek**: "Home has the four steps, and then Services has 'How an inquiry works' with the same four steps, and Contact has 'What happens next' with the same four steps. Three times."

**P6 Dr. Reyes** (10-room home): "Hotels page. I came to size my laundry. The tool is at the top, good. Then there's 'What we do for your property', 'Machines that suit a property', 'What it costs', and four FAQs. It's the Services page, the Products page, the Costs page and the FAQ, glued under my tool."

**P7 Engr. Benjie**: "I want detail, and I'll scroll for it. What I won't do is read the LPG paragraph four times to be sure they match. I count it on Products, Hotels twice, and FAQ. If they ever differ, I stop trusting you."

**P5 Arlene**: "Those grey 'How we work this out' paragraphs. The Hotels one is 106 words. It's the most careful text on the site and nobody will read it. Cut it in half and I'd read it."

**P3 Ronald**: "I like the notes. I want to know why the numbers are what they are. But say it once, short."

**Where the panel split.** Benjie and Ronald want the detail to exist. Jek, Tess and Grace want to not meet it unless they ask. They agree on one thing: **say each fact in one place, and link to it from the others.**

### Repeated content

| Content | Where it appears now | Keep it on | Replace elsewhere with |
|---|---|---|---|
| Four-step process | Home, Services ("How an inquiry works"), Contact ("What happens next") | Home and Contact | Delete from Services, one link |
| What basic installation covers | Costs, Services, FAQ (55-word answer) | Services (full) and Costs (short list) | One-sentence FAQ answer with a link |
| LPG paragraph | Products, Hotels (list item and FAQ), FAQ | Products | One line and a link on Hotels and in the FAQ |
| Hotel services list (4 items) | Hotels, near-copy of Services | Services | One sentence on Hotels |
| Hotel machines list (4 items) | Hotels, near-copy of Products | Products | Keep the duvet line, link the rest |
| Hotel "What it costs" | Hotels, near-copy of Costs | Costs | One line and a link |
| Hotel FAQ (4 items, about 150 words) | Hotels, near-copy of FAQ | FAQ | Keep "Can we start with one set?", link the rest |
| "Ask about X →" on each of 6 service cards | Services | One button per group | Delete 6 near-identical links |
| Home "Design, construction, installation, maintenance, point-of-sale systems and business consultation, all from one team." | Home, repeats Services | Services | Delete |

### Footnotes ("How we work this out")

| Where | Now | Suggested |
|---|---|---|
| Hotels sizer note, 106 words | "How we work this out: your daily laundry is rooms × busy-night occupancy × kg per room, and we count each dry load as a full 14 kg. Loads that are not full need more cycles, so real use will run higher than these shares. We suggest the smallest package that would use three quarters of its dry cycles or less. We spread your laundry over a 12-hour day, but laundry often piles up after checkout. If most of yours is done in a few hours, you may need more sets than this. Your site visit confirms the number of sets, the layout and the utilities." | "How we work this out: rooms × busy-night occupancy × kg per room, counting each dry load as a full 14 kg. Real use runs higher, because loads are rarely full and laundry piles up after checkout. We suggest a package that stays at or under three quarters of its dry cycles. Your site visit confirms the number." (about 55 words) |
| Packages sales note, 71 words | "...one finished load counts as one dry cycle, because the dryer is the slower step. We show a quarter, half and three quarters of a package's daily dry cycles, or your own loads a day if you enter them. These are sales, not profit: LPG, water, electricity, rent, staff, detergent and permits come out of them, and your real results depend on your customers and site." | "One finished load counts as one dry cycle, because the dryer is the slower step. We show a quarter, half and three quarters of daily dry cycles, or your own loads a day. These are sales, not profit: LPG, water, electricity, rent, staff, detergent and permits come out of them." (about 47 words) |

### Home first screen

| Now | Suggested |
|---|---|
| "We are an authorized Samsung dealer. One team handles your layout, build, machines and service, from first plan to opening day." (21 words) | "Authorized Samsung dealer. We plan, build, equip and service your laundry." (11 words) |
| Audience card 1, 31 words: "Turn your idea into a laundry negosyo. Start with one set, a washer and a dryer, from ₱240,000. A 5-set package starts at ₱1,200,000." | "Turn your idea into a laundry negosyo. One set (washer and dryer) from ₱240,000. Five sets from ₱1,200,000." (about 20 words) |

## Round 3: FAQ

**P4 Grace**: "Twenty-seven questions. I read the first eight and gave up."

**P7 Engr. Benjie**: "I'll read all of it, but half of it is a different page. 'Do I need LPG?', 'Can I stack?', 'Which models?': that's Products. 'What does installation cover?': that's Services. A FAQ is for what a page doesn't say."

**P1 Tess**: "'How much does it cost?', 'Do I have to pay for the optional utility work?', 'How does payment work?', 'Can I pay through bank financing?'. That's one question, asked four ways."

**P6 Dr. Reyes**: "Show me the five I'd actually ask. Price. Payment. Warranty. How long. What if it breaks."

**Panel verdict:** 27 questions can become about 17 with no fact lost. Merge, then link.

| Merge or cut | Into |
|---|---|
| How much does it cost? + Do I have to pay for the optional utility work? | **How much does it cost?** |
| How does payment work? + Can I pay through bank financing? | **How do I pay?** |
| Where is your showroom? + What areas do you cover? | **Where are you, and where do you work?** |
| What payment systems can I use? + Can I add my own auto-dosing detergent system? + Can the machines work with my existing management software? | **Can it work with my payment system, dosing and software?** |
| Who is TeamG Venturez? + Do you only sell machines? + Can I buy just the equipment? | **Who are you, and what do you do?** |
| Can I start small and expand later? | Fold into the cost answer (one set, add more later) |
| Can hotels and BnBs work with you? | One line and a link to Hotels |
| Which models are available? | One line and a link to Machines |
| What does basic installation cover? (55 words) | One sentence and a link to Services |
| Do I need LPG? Can I stack the dryer on the washer? | Keep as one-liners that link to Machines |

The timeline answer is the longest (81 words). Keep every figure (they are owner-confirmed), cut the wrapper: lead with the list, end with "We confirm your timeline at the site visit."

The FAQ structured data is generated from the same list, so the Google markup follows automatically.

## Round 4: Page length

| Page | Words | Panel's view |
|---|---|---|
| FAQ | 1,033 | Too long. Merge to about 17 questions. |
| Hotels | 775 | Too long. It repeats four other pages. Should be the tool, one paragraph, one FAQ and a contact link. |
| Packages | 550 | Fine, the footnote is the only fat. |
| Products | 471 | Fine after the last trim; two long headings. |
| Costs | 423 | Fine. |
| Services | 362 | Fine once the repeated steps and six links go. |
| Home | 346 | Fine except the first screen. |
| Contact | 273 | Fine. |
| About | 189 | Short while the proof sections are empty. This will grow once documents and photos exist. |

## What this would save

An estimate, not a measurement: Hotels about 300 words, FAQ about 280, Services about 120, Home about 70, Products about 40, Packages about 25, Costs, About and Contact about 40 together. That is roughly **875 words, about 20%** of the 4,422 on these nine pages, with no fact removed from the site, only repeated copies.

## Priority

1. **Home h1 and first-screen copy.** Everyone sees it.
2. **Hotels page.** Cut to the tool, one paragraph, one FAQ. Largest single saving.
3. **FAQ.** Merge 27 questions to about 17.
4. **Repeated steps and links.** Services process list and the six "Ask about X" links.
5. **The ten headings** in the table above.
6. **Two footnotes.**

## Limits

- The panel is invented. "Too long" is the owner's real view, and the measurements are real. The panel's agreement is plausible, not proof.
- The detail readers (Benjie, Ronald) are a real tension. The fix is one home per fact plus links, not deleting facts.
- Nothing here changes an owner-confirmed fact. Every price, timeline and warranty line stays; only duplicates and wrappers go.
- I did not test a shorter Home headline against the current one. GA4 already records which first-screen button gets tapped; compare before and after if the owner wants evidence.

## Status (2026-12-21): applied

All six priorities were applied and measured on the rebuilt pages with the same extraction method as the "before" numbers above. Build and all 7 CI checks pass.

| Page | Words before | After | Change |
|---|---|---|---|
| Hotels | 775 | 427 | -348 |
| FAQ | 1,033 | 848 | -185 |
| Services | 362 | 255 | -107 |
| Home | 346 | 272 | -74 |
| Packages | 550 | 529 | -21 |
| About | 189 | 175 | -14 |
| Products | 471 | 458 | -13 |
| Contact | 273 | 268 | -5 |
| Costs | 423 | 418 | -5 |
| **Total** | **4,422** | **3,650** | **-772 (-17.5%)** |

- Longest headings: h1 maximum 13 to 9 words, h2 maximum 12 to 7. No h2 is 9 words or more now (6 were).
- FAQ: 27 questions to 17. The FAQPage markup shows the same 17.
- Sentences 25 words or longer: 9 to 4. Sentences repeated on two or more pages: 16 to 9.
- Repeats, before to after: "LPG tank, supply and regulator" 7 to 4, "bank financing" 7 to 5, "free site visit" 11 to 9, "no obligation" 7 to 5.
- Home on a 375 px phone: headline 4 lines to 3, Messenger button 93 px higher, still above the sticky bar.

My estimate in the review was about 875 words (20%). The measured result is 772 (17.5%), a little under.

**Judgment calls and changes the review did not spell out**
- The Hotels FAQ is gone entirely, not cut to one question. "Start with one set and add more later" moved into the Hotels cost paragraph, and the page links to the main FAQ.
- Hotels kept three one-line machine facts (duvet, dryer time with stacking, LPG) rather than deleting the section, because hotel owners still need to know the dryer runs on LPG.
- Services now has one "Ask us about these" link per group. The per-service `interest` values for design, construction, installation, POS and consultation are no longer set from this page; the link carries `design` for the first group and `maintenance` for the second.
- The FAQ "How long does a project take?" answer now links to the four steps on Home, since Services no longer has that list.
- The About subhead was rewritten so it does not repeat the new "Who we are, and how you can check us" headline.
