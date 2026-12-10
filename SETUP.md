# Setup & Pre-Launch Guide — Rishipal Kashyap Plumbing Website

All editable business details, services, confirmed localities, WhatsApp settings, photos, My Works gallery items, client reviews, social URLs, and the live domain live in **`src/config/siteConfig.ts`**.

## 1. Update Contact Details & WhatsApp Availability
Open `src/config/siteConfig.ts`:
- **`business`**: Update `displayName`, `mobileDisplay`, `phoneHref`, `telephoneE164`, and `email` / `emailHref`.
- **`whatsapp`**:
  - The supplied mobile number (`918171763253`) is prefilled as the proposed WhatsApp number.
  - Set `numberConfirmedByOwner: true` once confirmed.
  - If WhatsApp is unavailable on that number, set `enabled: false`. All WhatsApp buttons and the WhatsApp form option will automatically hide or switch to email while keeping phone and email visible.
  - Edit `messageTemplate` if you want to adjust the prefilled WhatsApp message (keep `[service]`, `[locality]`, `[description]`, and `[name]`).

## 2. Confirm Services Offered & Client Reviews
In `src/config/siteConfig.ts`:
- **`services`**: Set `enabled: false` on any service Rishipal does not wish to offer, or adjust `title` and `description`.
- **`reviews`**: Update `reviews` with confirmed customer reviews (`customerName`, `locality`, `serviceLabel`, `rating`, `comment`).

## 3. Add Confirmed Bareilly Localities
In `src/config/siteConfig.ts` under `localities.confirmed`:
- Until confirmed localities are added, the Service Area section displays: *"Share your locality in Bareilly to check visit availability."*
- Add confirmed areas as strings, e.g. `['Civil Lines', 'Rajendra Nagar', 'DD Puram', 'Subhash Nagar', 'Izzatnagar']`.

## 4. Update Portrait & My Works Photos
In `src/config/siteConfig.ts` under `media`:
- **`ownerPortraitUrl`**: Replace with a genuine portrait photo of Rishipal Kashyap if desired.
- **`completedWorkGallery`**: Each entry powers the filterable **My Works** image grid and its big-size detail modal (`id`, `serviceId`, `categoryLabel`, `src`, `alt`, `title`, `locality`, `workSummary`, `partsUsed`, `outcome`).

## 5. Personalize Social Media & Google Business Profile Links
In `src/config/siteConfig.ts` under `socialProfiles`:
- Replace the default URLs (`googleBusinessProfile`, `instagram`, `facebook`, `youtube`, `linkedin`, `x`) with Rishipal's exact profile links.
- Any field set to `''` is automatically hidden from the Contact section and Footer.

## 6. Configure Live Domain & Optional Verified Business Schema Fields
1. Update `productionDomain` in `src/config/siteConfig.ts`.
2. Update the domain in `index.html` (`<link rel="canonical">` and `<meta property="og:url">`), `public/sitemap.xml`, and `public/robots.txt`.
3. Only add `business.streetAddress`, `business.postalCode`, or `business.openingHours` in `src/config/siteConfig.ts` once confirmed by the owner.
