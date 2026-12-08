# ABHYAST — ABLE™ Cyber Safety and Security Awareness for Schools

Static, English-language educational website for teacher-facilitated cyber safety awareness.

## What's included

- `index.html`: simplified home with three choices: Explore & Learn, TAKECARE™ Stories, and Learning Library.
- `about.html`: About the creator.
- `assets/`: supplied ABHYAST logo plus optional site-visit counter configuration.
- `activity-books/`: illustrated A4 PDFs for Classes I–V (8, 8, 6, 6, 6 pages).
- `cyber-safety-guides/`: topical A4 guides, teacher notes and printable puppet cards.

## Use the site

Open `index.html` in a browser after extracting this ZIP. Internet access is not needed for the main activities and PDFs when browsing the extracted files. External links, including the optional visitor counter and official cybercrime reporting portal, require internet access.

The two interactive pathways are:

1. **Explore & Learn (Classes VI–VIII)**: grade-specific fictional scenarios, safer-response discussion, true/false, simple active/passive-footprint examples, vocabulary sorting, and turning an unsafe habit into a safer one. The program does not assign a score or store learner responses.
2. **TAKECARE™ Story Studio (Classes VI–VIII)**: Think, Ask, Know, Engage, Confirm, Assess, Reflect, Evaluate, then back to Think. The cyber concept appears at Think, relationship at Know, and optional character prompts at Engage. Assessment concerns whether the audience understood the intended message, not fictional characters' moral scores. Teachers decide implementation and oversight.

**Students should not enter personal information into activities.** The website does not use student accounts or save activity responses. The optional external visitor-counter service may process web-visit information according to its own privacy terms; schools should assess that before enabling it.

## GitHub Pages and Google Sites

1. Create a repository and upload all files and folders from inside this ZIP at the repository root (so `index.html` is at the top level).
2. Open repository Settings → Pages and choose deployment from a branch (usually `main`, folder `/ (root)`).
3. Open the published HTTPS address to check that the PDFs and About page work.
4. To embed in Google Sites, choose Insert → Embed → By URL and paste the GitHub Pages URL. The browser and Google Sites must permit iframe embedding.

## Optional real visitor counter

The counter is hidden until configured. In `assets/site-config.js`, set the `goatCounterSiteCode` to your own GoatCounter site code; configure the relevant public counter permissions in GoatCounter. There is no invented starting total. The counter is **site visits**, not a count of unique children or evidence of learning.

## Pre-publication reminders

- Review school safeguarding protocols, curriculum appropriateness and accessibility before using with children.
- Confirm the legal status of trademark/registration claims in the footer, which are reproduced as supplied by ABHYAST.
- Test the hosted page and download links on devices used by the school.
- No analytics service, hosting account, or third-party configuration has been created by this package.


## Added awareness resources (December 2026)

- Oversharing: risks of visible school details, location tags and routines.
- Deepfakes: impersonation, edited video and verifying before forwarding.
- Photo / biometric privacy: realistic distinctions between face recognition and uncommon fingerprint/iris extraction from clear images.
- Expanded Class V workbook with two illustrated discussion pages.
- Original full-colour story illustrations replacing stick figures in several Class II–V pages.
- Teacher-facing legal context is not legal advice; not every unsafe practice is an offence.


## Additional digital safety topics (December 2026)
- New illustrated printable guides: `cyber-safety-guides/download-with-care.pdf` and `cyber-safety-guides/secure-payments.pdf`.
- Class VI-VIII case banks now include downloadable-file and digital-payment situations, differentiated by complexity.
- Optional Translate selector uses an external automatic translation service only when the website is served on HTTPS; English is the authoritative version. Machine translations must be checked by a teacher. Native browser translation is a fallback. The static site does not collect translation requests.
- Factual references: CERT-In download advisories, NPCI UPI fraud awareness, RBI good practices, India Code IT Act, and National Cyber Crime Reporting Portal.
- Legal notes in cyberbullying, digital footprints, and AI resilience guides now clarify the narrow scope of IT Act Section 66E and avoid treating broad categories as standalone offences.

## Translation fix (December 2026)

Choose a language in the toolbar and then **click Open translation**. The click opens Google Translate in a separate tab (instead of a pop-up triggered by the selection change, which was frequently blocked). A published HTTPS URL is required; `file://`/local previews cannot be translated as websites. Automatic translation happens on Google's service and cannot be guaranteed for every page; browser translation is an alternative. It does not translate the bundled PDFs, and teachers should review cyber safety and legal wording. Embedded Google Sites iframes cannot translate the parent Google Sites page; only the hosted ABLE page is targeted.
