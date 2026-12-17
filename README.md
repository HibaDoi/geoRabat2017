# GeoRabat 2027

Static website for GeoRabat 2027, Rabat, Morocco, 4–8 October 2027, hosted by IAV Hassan II.
It is one scrolling page (`index.html`) plus a 404 page, with no build step and no framework.

Naming: GeoRabat 2027 is the name of the whole event. It hosts two conferences, the 22nd International
3D GeoInfo Conference and the 11th International Smart Data and Smart Cities Conference (SDSC). Use
"GeoRabat 2027" for the event, in page titles, the header and the footer, and name the two conferences
only where the text is about one of them (the tracks, the topics, the proceedings).

## Design

The direction is editorial and academic, like the site of a university press or a journal. Typography
carries the pages: generous white space, hairline rules instead of boxes, left-aligned text, and an
asymmetric layout with each section heading in a narrow left rail and the content to its right. There are
no bordered cards, shadows, gradients, pill buttons, icons beside headings or entrance animations. The
top of the page shows one Rabat photo clipped to an arch shape. Three sections sit on a tinted band, so a
reader scrolling the long page can tell where they are: Important dates, Registration and Become a sponsor.

The palette comes from the official logo. The tokens are defined in `:root` at the top of `main.css`.

| Token | Value | Use |
|-------|-------|-----|
| `--color-navy` | `#172D49` | All text and headings, footer background. |
| `--color-steel` | `#4E7086` | Links and secondary text, only on paper or white. |
| `--color-gold` | `#B19A78` | Rules and list markers. As text only on navy. |
| `--color-camel` | `#8A6E4B` | Background of the primary button, with white text. |
| `--color-bronze` | `#8C6B4F` | Logo colour, not used as text. |
| `--color-sand` | `#D1C1A7` | Hairlines. |
| `--color-sand-light` | `#EDE3D2` | The tinted bands. |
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
| `index.html` | The whole site, one section after the other: top, About, Keynote speakers, Call for papers, Important dates, Topics, How to submit, Programme, Workshops, Committees, Registration, Payment, Venue, Accommodation, Travel, Visa, Sponsors, Contact. |
| `404.html` | Page shown by GitHub Pages for an unknown address. It uses absolute paths (`/assets/...`). |
| `assets/data/site.js` | All structured content: dates, deadlines, topics, people, programme, hotels, fees, sponsorship, organisations, past editions. Edit this first. |
| `assets/css/main.css` | Layout and styling for every page. |
| `assets/js/main.js` | Fills the page from `site.js`, opens the menu on small screens, makes the header compact after scrolling and marks the section being read in the menu. |
| `assets/img/logo-400.png`, `logo-400.webp`, `logo-800.webp` | Official logo shown in the header, at normal and double resolution. |
| `assets/img/logo-mark-512.png` | The mark alone, the source of the icons. |
| `assets/img/favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png` | Icons for the browser tab and for phone home screens. |
| `assets/img/og-image.png` | Preview image used when a page is shared. |
| `assets/img/speakers/` | Portraits of the keynote speakers, one square JPEG each, named `first-last.jpg`. |
| `assets/img/hero-mausoleum.jpg` | Rabat photo on the home page: a 960×1200 crop of `hero-bg.jpg` centred on the mausoleum, so its green roof sits under the tip of the arch. Alternates: `hero-alt-*.jpg`. |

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
twice, that the `?v=` values agree, that each page has one `<h1>` and every element
`main.js` fills, that the writing rules hold, and that the colour pairs keep enough contrast. It prints a
report and ends with an error code when something fails.

## Updating content

Open `assets/data/site.js`, change the values and reload. Keep the JavaScript syntax: strings in quotes,
items separated by commas. Every page reads this file, so a date or a name changed there changes everywhere.
The prose is in `index.html`.

After changing `main.css`, `main.js` or `site.js`, raise the `?v=` number on their links in all pages,
including `404.html` (for example `?v=2.0` to `?v=2.1`), so visitors' browsers fetch the new file instead
of a cached copy. The number must be the same everywhere, and the check script reports any difference.

The menu is a list of links to section ids (`#callforpapers`, `#schedule` and so on). To add a section to
the menu, give the section an id and add a link in the header and in the footer list, then run the check
script. The header stays at the top of the screen; `[id] { scroll-margin-top }` in `main.css` keeps a
section's heading from sliding under it after a jump. `404.html` repeats the header and footer with
paths that start at the site root (`/#venue`).

- Chairs and keynotes: while every name is "To be announced" (or the list is empty), the page
  shows one sentence instead of empty entries. Add real names and they appear as a list, with an optional
  `photo`. The first three keynote speakers were confirmed by Prof. Rafika Hajji in December 2026, and Prof. Fabio
  Remondino was added on 17 December 2026 (photo and title from his FBK 3DOM profile page). With four speakers
  the grid runs full width, four across; `talk` is
  empty until the titles are known.
- Call for papers: the submission types are two routes to publication (ISPRS Annals, ISPRS Archives), each four
  stops on a hairline with the gold diamond of the footer ornament (filled where there is a deadline, its month in
  italic above). The applied and industry session was removed on 17 December 2026 until the chairs confirm it
  (the old text is in git history). The text is in `index.html`; the
  months on the stops come from `deadlines` in `site.js` (`data-deadline` is the row's position in that list).
  Awards and the number of reviewers are "announced later" until decided.
- Topics: two overlapping circles, 3D GeoInfo and Smart Data and Smart Cities, with the shared topics in the
  overlap. Each topic in `topics` (`common`, `geoinfo`, `sdsc`) is `{ short, text }`: `short` is the name on
  the tag, `text` the full wording shown under the circles when the tag is pointed at or chosen. Choosing a
  conference lights up its topics and the shared ones. On phones the circles become three boxes and the
  full wording appears under the box of the chosen topic.
- Committees: fill `organisingCommittee` and `scientificCommittee` with `{ name, affiliation }`. A draft
  scientific committee based on the Sofia 2026 list is kept locally in `versions/scientific-committee-draft.md`.
  It is now published in `scientificCommittee`, together with the names added for Rabat, as one list sorted
  by first name with surnames in capitals. On the page it rolls slowly upward like film credits (three
  columns, two on phones); it stops on hover, on focus or with the Pause button, and "Show the full list"
  opens the plain list; while it is open, the bar with "Back to the rolling credits" stays pinned under
  the header. The line under the roll is the count plus `scientificReach` ("from more than 50
  countries"). With reduced motion the roll is a still box you scroll by hand.
- Venue: the GeoRabat 2027 film (`assets/video/georabat-2027.mp4`, 32 seconds, with its still
  `assets/img/venue-video-poster.jpg`) plays muted and looping while it is on screen; "Pause" stops it and
  "Sound on" adds the music. It starts paused for visitors who ask for reduced motion, and shows the
  browser's own controls without JavaScript. Under the text, a small Google map of the campus with the
  address and "Open in Google Maps". To replace the film, keep the same file name, or change it in `index.html`.
- Travel: three journey cards from `SITE.event.map.journeys` (Rabat–Salé airport, Casablanca airport,
  around Rabat) sit over the travel map. Choosing a card lights up its lines, pops up its numbered steps
  on the map and frames them; choosing it again, or "Back to the start", shows the whole map. A step
  without `at` happens off the map and has a hollow number.
- Travel map: how to get to the campus, as our own drawing of Rabat and Salé in the site's colours,
  `assets/img/venue-map.svg` (the figure keeps the id `venue-map`). It is made from OpenStreetMap data by `versions/venue-map/render.py` (local
  only, with `fetch.py`/`fetch2.py` and the downloaded `osm3.json`/`routes.json`) and already shows tram
  lines 1 and 2, the airport bus 210 AE (ALSA) and the railway. The pins (venue, airport, stations, the
  Madinat Al Irfane tram stop) come from `SITE.event.map`; the key sits inside the map (folded on phones).
  Pointing at, focusing or tapping an item in the key highlights its pins or lines. The
  transport lines are an inline SVG in `index.html` between the `venue-lines` markers (so they can be
  highlighted); `render.py` writes both the image and those lines: run
  `python -I versions/venue-map/render.py versions/venue-map/osm3.json versions/venue-map/routes.json assets/img/venue-map.svg index.html`.
  If you change `bounds`, change them in `render.py` too and run it again. Zoom with + and −, a double click, a pinch or
  Ctrl and the mouse wheel; drag to move; "Back to the start" shows the whole map again. The scale bar beside the zoom
  buttons is worked out from `bounds` and follows the zoom. The credit
  "Map data © OpenStreetMap contributors" must stay under it (ODbL licence).
- Hotels (Accommodation): each entry in `hotels` is a card in a row that moves slowly on its own, round and
  round, and a numbered pin on a second copy of the travel map, which opens framed on the hotels and the campus.
  On wide screens the row (left, three fifths) and the map (right) share one full-width line, like the film and
  the Google map in Venue (`.media-pair`); on phones they stack.
  The row stops while it is pointed at or has the focus, while a card's map is open, and for a few seconds
  after the visitor moves it; the Pause button stops it for good, and it starts paused for visitors who ask
  for reduced motion. Pointing at a card lights up its pin; clicking a card flies the map to it; clicking a
  pin brings its card into view. The distance is worked out in a straight line from `lat`/`lon`.
  `url` is the hotel's own page (checked in December 2026). `photo` is a photo taken from the hotel's own
  website, as GeoSofia 2026 did, credited to the hotel with `photoCredit`; replace it if a hotel objects or
  sends a press photo. Only ONOMO's site shows its building; The View, Le Diwan and ibis show their restaurant
  or lobby. The Marriott has no photo yet. A card's Map button slides the photo away to a Google map of the
  hotel (loaded only then), which can be zoomed; without a photo the card shows that map straight away.
  Photos are 960×720 JPEGs in `assets/img/hotels/`. Stars for The View, ONOMO and La Tour Hassan come from
  booking sites, not the hotels.
- Previous editions: the section was removed in December 2026 (GeoSofia 2026 has none either). The
  `pastEditions` list stays in `site.js` with the verified links; to show it again, add back a section
  with a `<tbody id="editions-body">` and `main.js` fills it.
  Use `proceedingsNote` for a sentence when there is no link yet.
- Workshops: the section says only "Will be announced." (there is no open call). The draft call stays in
  `workshops` in `site.js`; to show it again, put back `<div id="workshops-grid"></div>` in the Workshops section
  and add `workshops-grid` back to `TARGETS` in `versions/check_site.py`.
- Programme: the section says only "To be announced." The draft days stay in `programme` in `site.js`
  (one object per day; an item can have `where` or a `rooms` list). To show them again, put back
  `<nav id="day-nav" class="day-nav" aria-label="Days"></nav>` and `<div id="schedule-days"></div>` in the
  Programme section of `index.html`, and add both ids back to `TARGETS` in `versions/check_site.py`.
- Chairs: the Chairs section stays hidden until a chair has a real name.
- Supporters and sponsors: an entry with a `logo` file is shown as a logo, the others by name. The Sponsors
  section stays hidden while `sponsors` is empty.
- Registration: each entry in `fees.packages` is a white card; its `track` (`both`, `geoinfo`, `sdsc`) draws
  the two circles of Topics as an emblem, with only its own conference's circle filled. The cards say "Fee to be
  announced" until fees are published. `fees.includes` and `fees.extras` are lists marked with gold diamonds.
- Become a sponsor: the logo sits above the heading, and each package in `sponsorship.tiers` is a card under the
  logo's arch in its own `color` (taken from the logo: camel, sage, the arch's gold, the towers' teal), with the
  logo on a white seal, the name and the price, then what the package includes. A colour must keep white text
  readable (3:1 or more against white). Four across from 1100px, two on tablets, one on phones.
- ConfTool: `event.conftool` holds the address. While `event.conftoolOpen` is `false` the ConfTool buttons are
  removed and ConfTool links become plain text, so no visitor lands on a page that does not exist. Set it to
  `true` once the ConfTool instance is open.
- Deadlines: shown as months only (for example "April 2027") until the exact dates are set. While
  `deadlinesProvisional` is `true` the pages say once that exact dates will be announced in late January or
  early February 2027. When the dates are set, write them in full and set it to `false`; then only the dates
  that still have `tbc: true` carry a TBC tag.
- E-mail: `event.emails` holds the four addresses; a link with `data-email="sponsorship"` is filled with
  that address.

Some values are also written directly in the HTML, so that the pages are complete before the script runs
and for visitors without JavaScript. `main.js` overwrites them from `site.js`, but keep both in step. When
you change one of these in `site.js`, change it in the pages too:

- the Important dates table;
- the e-mail addresses in the text and in the footer (also in `404.html`);
- the postal address and the hashtag in Contact.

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
is not linked (`conftoolOpen`). Hotel distances are in a straight line.

Final: the sponsorship packages, prices and benefits come from the sponsorship dossier of 29 November 2026
(in French). The dossier itself and the tailored
proposals for individual partners are not published; the dossier is sent on request.

## Photo credits (Wikimedia Commons)

| File | Subject | Author | Licence |
|------|---------|--------|---------|
| `hero-bg.jpg`, `hero-mausoleum.jpg` (crop) | Mausoleum of Mohammed V with the Mohammed VI Tower (the crop leaves the tower out) | Petar Milošević | CC BY-SA 4.0 |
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
