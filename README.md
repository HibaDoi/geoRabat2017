# GeoRabat 2027

Static website for GeoRabat 2027, Rabat, Morocco, 4–8 October 2027, hosted by IAV Hassan II.
It has eight pages and a 404 page, no build step and no framework.

Naming: GeoRabat 2027 is the name of the whole event. It hosts two conferences, the 22nd International
3D GeoInfo Conference and the 11th International Smart Data and Smart Cities Conference (SDSC). Use
"GeoRabat 2027" for the event, in page titles, the header and the footer, and name the two conferences
only where the text is about one of them (the tracks, the topics, the proceedings).

## Design

The direction is editorial and academic, like the site of a university press or a journal. Typography
carries the pages: generous white space, hairline rules instead of boxes, left-aligned text, and an
asymmetric layout with each section heading in a narrow left rail and the content to its right. There are
no bordered cards, shadows, gradients, pill buttons, icons beside headings or entrance animations. The
home page shows one Rabat photo clipped to an arch shape. One section per page may sit on a tinted band.

The palette comes from the official logo. The tokens are defined in `:root` at the top of `main.css`.

| Token | Value | Use |
|-------|-------|-----|
| `--color-navy` | `#172D49` | All text and headings, footer background. |
| `--color-steel` | `#4E7086` | Links and secondary text, only on paper or white. |
| `--color-gold` | `#B19A78` | Rules and list markers. As text only on navy. |
| `--color-camel` | `#8A6E4B` | Background of the primary button, with white text. |
| `--color-bronze` | `#8C6B4F` | Logo colour, not used as text. |
| `--color-sand` | `#D1C1A7` | Hairlines. |
| `--color-sand-light` | `#EDE3D2` | The one tinted band per page. |
| `--color-paper` | `#F8F5F0` | Page background. |
| `--color-white` | `#FFFFFF` | Text on navy and on the primary button. |
| `--color-label` | `#6F543D` | Small labels, tags and the kicker above titles. |

The label tone is not one of the nine logo colours. It was added because gold, camel and bronze are too
pale to read as small text on the paper and sand backgrounds. `#6F543D` is a darker brown of the same
family and reaches a contrast of 6.4 to 1 on paper and 5.5 to 1 on the sand band, above the 4.5 to 1 that
WCAG AA asks for. `versions/check_site.py` recomputes these ratios.

Type is Source Serif 4 for headings and body text and Figtree for the menu, labels, tables and buttons,
both loaded from Google Fonts. Bootstrap is not used. All layout and styling is in `assets/css/main.css`.

Writing rules for the pages: no "·" separators, no dashes used as punctuation (en dashes only in ranges such
as 4–8 October or 09:00–12:30), no arrows, and no placeholder cards. While something is not
known yet, say so in one sentence.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Home: introduction, the next dates, keynote names, previous editions. |
| `call-for-papers.html` | Call for papers, important dates, topics, how to submit. |
| `programme.html` | Schedule by day, keynote speakers, workshops. |
| `committees.html` | Chairs, organising committee, scientific committee. |
| `venue.html` | Venue and map, hotels, travel, visa. |
| `sponsors.html` | Sponsorship packages, supporting organisations, sponsors, journal partners. |
| `registration.html` | Registration packages and payment. |
| `contact.html` | The four e-mail addresses. |
| `404.html` | Page shown by GitHub Pages for an unknown address. It uses absolute paths (`/assets/...`). |
| `assets/data/site.js` | All structured content: dates, deadlines, topics, people, programme, hotels, fees, sponsorship, organisations, past editions. Edit this first. |
| `assets/css/main.css` | Layout and styling for every page. |
| `assets/js/main.js` | Fills each page from `site.js`, opens the menu on small screens and marks the current page in the menu. |
| `assets/img/logo-400.png`, `logo-400.webp`, `logo-800.webp` | Official logo shown in the header, at normal and double resolution. |
| `assets/img/logo-mark-512.png` | The mark alone, the source of the icons. |
| `assets/img/favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png` | Icons for the browser tab and for phone home screens. |
| `assets/img/og-image.png` | Preview image used when a page is shared. |
| `assets/img/speakers/` | Portraits of the keynote speakers, one square JPEG each, named `first-last.jpg`. |
| `assets/img/hero-bg.jpg` | Rabat photo on the home page. Alternates: `hero-alt-*.jpg`. |

The `versions/` folder is local only. It is listed in `.gitignore` and is not published. It holds:

| File | Purpose |
|------|---------|
| `versions/brand/` | Brand source files for the logo and the palette. |
| `versions/redesign-contract.md` | The design contract: tokens, page skeleton, class names, and the list of elements that `main.js` fills. |
| `versions/check_site.py` | Consistency checks for the whole site (see below). |
| `versions/shots.html` | Harness for screenshots at a given width, with the Chrome command in its first lines. |
| `versions/scientific-committee-draft.md` | Draft scientific committee, waiting for approval. |

## Preview

Double-click `index.html`, or run `python -m http.server 8080` in this folder and open http://localhost:8080.
The 404 page only looks right through the local server, because its paths start at the site root.

To check the site after a change, run this from the repository root:

    python -I versions/check_site.py

It verifies that every page exists, that local links, images and `#anchors` resolve, that no id is used
twice, that the old one-page anchors still redirect to a real section, that the header and footer are
identical in all pages, that the `?v=` values agree, that each page has one `<h1>` and every element
`main.js` fills, that the writing rules hold, and that the colour pairs keep enough contrast. It prints a
report and ends with an error code when something fails.

## Updating content

Open `assets/data/site.js`, change the values and reload. Keep the JavaScript syntax: strings in quotes,
items separated by commas. Every page reads this file, so a date or a name changed there changes everywhere.
The prose of each page is in its own HTML file.

After changing `main.css`, `main.js` or `site.js`, raise the `?v=` number on their links in all pages,
including `404.html` (for example `?v=2.0` to `?v=2.1`), so visitors' browsers fetch the new file instead
of a cached copy. The number must be the same everywhere, and the check script reports any difference.

The header and the footer are repeated in every page and must stay identical. When adding a page or changing
the menu, edit the header and footer in every page, then run the check script. A new page also needs a
`data-page` value on its `<body>` and a matching `data-nav` on its menu link, so the menu can mark it as
the current page.

- Chairs and keynotes: while every name is "To be announced" (or the list is empty), the page
  shows one sentence instead of empty entries. Add real names and they appear as a list, with an optional
  `photo`. The three keynote speakers were confirmed by Prof. Rafika Hajji in December 2026; `talk` is
  empty until the titles are known.
- Committees: fill `organisingCommittee` and `scientificCommittee` with `{ name, affiliation }`. A draft
  scientific committee based on the Sofia 2026 list is kept locally in `versions/scientific-committee-draft.md`.
  Those names move into `scientificCommittee` only after the general chair approves them and the people
  have agreed to serve. Until then `previousScientificCommittee.members` shows the Sofia 2026 committee
  under its own heading, "Scientific committee of the previous edition". Empty that list to remove it.
- Previous editions: each entry of `pastEditions` has `year`, `label` ("City, Country: conferences"), `url`
  and a `proceedings` list of `{ label, url }`. It feeds the Previous editions table on the home page.
  Use `proceedingsNote` for a sentence when there is no link yet.
- Programme: one object per day; an item can have `where` or a `rooms` list. All days are shown one after
  the other on the Programme page.
- Chairs: the Chairs section of the Committees page stays hidden until a chair has a real name.
- Supporters and sponsors: an entry with a `logo` file is shown as a logo, the others by name. The Sponsors
  section stays hidden while `sponsors` is empty.
- ConfTool: `event.conftool` holds the address. While `event.conftoolOpen` is `false` the ConfTool buttons are
  removed and ConfTool links become plain text, so no visitor lands on a page that does not exist. Set it to
  `true` once the ConfTool instance is open.
- Deadlines: while `deadlinesProvisional` is `true` the pages say once that the deadlines are provisional.
  Set it to `false` when they are confirmed; then only the dates that still have `tbc: true` carry a TBC tag.
- E-mail: `event.emails` holds the four addresses; a link with `data-email="sponsorship"` is filled with
  that address.

Some values are also written directly in the HTML, so that the pages are complete before the script runs
and for visitors without JavaScript. `main.js` overwrites them from `site.js`, but keep both in step. When
you change one of these in `site.js`, change it in the pages too:

- the deadlines table in `call-for-papers.html`, the short dates list and the "Papers due" date in `index.html`;
- the e-mail addresses in the text and in the footer of every page;
- the postal address and the hashtag in `contact.html`.

## E-mail

Mail for georabat2027.com is hosted on Zoho Mail (free plan, EU data centre). DNS is on Cloudflare.

| Address | Used for | Shown in |
|---------|----------|----------|
| contact@georabat2027.com | General questions (the mailbox) | Contact, footer |
| program@georabat2027.com | Papers, ConfTool, workshops (alias) | How to submit, Contact |
| registration@georabat2027.com | Registration, payment, invitation letters (alias) | Visa, Payment, Contact |
| sponsorship@georabat2027.com | Sponsors and exhibitors (alias) | Become a sponsor, Contact |

DNS records at Cloudflare, all "DNS only": MX `mx.zoho.eu` (10), `mx2.zoho.eu` (20), `mx3.zoho.eu` (50);
TXT `v=spf1 include:zohomail.eu ~all`; TXT `zmail._domainkey` (DKIM key from the Zoho admin console);
TXT `_dmarc` `v=DMARC1; p=none; rua=mailto:contact@georabat2027.com`; and the Zoho verification TXT.
Keep Cloudflare Email Routing switched off, since it replaces the MX records.

In Zoho there are two users: the super administrator, with a personal mailbox, and the shared committee
mailbox "GeoRABAT 2027 Organising Committee", whose mailbox address is contact@ and which carries program@,
registration@ and sponsorship@ as aliases. Committee members sign in to that mailbox at mail.zoho.eu.

## Provisional values

Deadlines were seeded from the Sofia 2026 edition shifted by one year and are announced as provisional
(`deadlinesProvisional`). Registration fees are not published yet. The ConfTool address is a placeholder and
is not linked (`conftoolOpen`). Hotel distances are approximate.

Final: the sponsorship packages, prices and benefits come from the sponsorship dossier of 29 November 2026
(in French). The dossier itself and the tailored
proposals for individual partners are not published; the dossier is sent on request.

## Photo credits (Wikimedia Commons)

| File | Subject | Author | Licence |
|------|---------|--------|---------|
| `hero-bg.jpg` | Mausoleum of Mohammed V with the Mohammed VI Tower | Petar Milošević | CC BY-SA 4.0 |
| `hero-alt-hassan-tower.jpg` | Hassan Tower | Grace Tankard | CC BY 2.0 |
| `hero-alt-kasbah.jpg` | Kasbah of the Udayas and the Bouregreg estuary | Seth767 | CC BY-SA 4.0 |

## Deployment

Any static host works: the university web server, or GitHub Pages from the root folder. There is no
server-side code.

## Previous editions consulted

- Sofia 2026: https://conference.gate-ai.eu/GeoSofia2026/
- Kashiwa 2025: https://www.csis.u-tokyo.ac.jp/3d_geoinfo_sdsc_2025/overview.html
- Vigo 2024: https://3dgeoinfoeg-ice.webs.uvigo.es/
- Athens 2024: https://tudelft3d.github.io/sdsc2024/
- Munich 2023: https://www.3dgeoinfo.org/3dgeoinfo/
- Sydney 2022: https://www.sdsc3dgeoinfo.unsw.edu.au/
