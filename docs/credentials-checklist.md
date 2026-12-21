# About page proof: what to gather

The proof sections of the About page (registrations, people, clients) are built but empty. While `src/config/credentials.mjs` is empty they are not shown, and the trust strip on Home, Costs and Contact stays invisible. Add one real item below and the section and the strip switch on at the next build. The old `/credentials` address now redirects to `/about`.

Send each item to whoever updates the site, or add it to `src/config/credentials.mjs` yourself (the file explains each field). Never add anything that is not real and current.

## 1. Registrations and permits (highest impact)

Buyers asked for these first. Collect whichever you hold:

- [ ] DTI business name registration (or SEC registration if incorporated): number, issuer, expiry
- [ ] BIR certificate of registration
- [ ] Mayor's or business permit for the Alfonso showroom
- [ ] Samsung dealer authorization or appointment letter. **Ask Samsung (or whoever gave you the dealership) before publishing it.** Until you confirm "exclusive" in writing, the site says "authorized dealer".

For each one:
- Give a short badge phrase for the strip, such as "DTI-registered".
- If there is an official page where a buyer can check it, give the link.
- Scan it into `public/credentials/`, and **cover your home address, TIN, ID numbers and signatures** first. Publish only what proves the business exists.

## 2. People

- [ ] Owner's name, role and a clear photo
- [ ] Two or three sentences in the owner's own words: who you are and why you do this
- [ ] A 30 to 60 second video from the showroom (post it on Facebook or YouTube and send the link). A real person on camera is the fastest way to answer "who am I paying?"
- [ ] Any technician or sales contact a buyer will meet

## 3. Clients (needs their written OK)

For each client, get a message or note saying they agree to be named and quoted:

- [ ] Name (or business name) as they want it shown, town and province
- [ ] What you did and when
- [ ] A photo of the installed laundry, if they agree
- [ ] A quote, using exactly the words they approved

Clients with `consent: false` never appear on the page.

## 4. How a payment is handled

Write each statement only if it is true today:

- [ ] "We issue an official receipt for every payment."
- [ ] Which bank account payments go to, and in whose name
- [ ] What happens at delivery (inspection, handover, who signs)
- [ ] Warranty registration: who registers the machines with Samsung

## After it is filled in

1. Rebuild and deploy.
2. Check the About page, plus the strip on the Home page, near the form on Contact, and under "How you pay" on Costs.
3. Ask a friendly buyer: "Do you believe this? What is still missing?"
