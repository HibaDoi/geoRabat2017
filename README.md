# 3D GeoInfo and SDSC 2027, Rabat

Static one-page website for the 22nd International 3D GeoInfo Conference and the 11th International
Smart Data and Smart Cities Conference (SDSC), Rabat, Morocco, 4–8 October 2027, hosted by IAV Hassan II.

## Design

This is version 1, "Kasbah blue": a full-width Rabat photo hero with a centred title and 21 sections
modelled on GeoSofia 2026. The page opens with About, Previous editions and the Call for papers block
(Call for papers, Important dates, Topics, How to submit), then Committees, Programme, Information,
Partners, Registration and Contact. Section headings are left-aligned, cards have a hairline border and no shadow,
and buttons have small square corners. Colours are Kasbah blue, terracotta and gold; type is Raleway and
Roboto. Other design versions are kept locally in `versions/` and are not published.

Writing rules for the page: no "·" separators, no dashes used as punctuation (en dashes only in ranges such
as 4–8 October or 09:00–12:30), no arrows in headings, and no placeholder cards. While something is not
known yet, say so in one sentence.

## Files

| File | Purpose |
|------|---------|
| `index.html` | The page and its prose. |
| `assets/data/site.js` | All structured content: dates, deadlines, topics, people, programme, hotels, fees, sponsorship, organisations, past editions. Edit this first. |
| `assets/css/main.css` | Layout and styling. |
| `assets/js/main.js` | Fills the page from `site.js`, day tabs and header behaviour. |
| `assets/img/logo.svg`, `logo-dark.svg` | Official logo for pale and dark backgrounds. The lettering is converted to outlines, so no font is needed. |
| `assets/img/favicon.svg` | The mark alone, for the browser tab. |
| `assets/img/speakers/` | Portraits of the keynote speakers, one square JPEG each, named `first-last.jpg`. |
| `assets/img/hero-bg.jpg` | Venue photo shown in the Rabat sheet. Alternates: `hero-alt-*.jpg`. |
| `assets/vendor/` | Bootstrap 5.3.3, served locally. |

## Preview

Double-click `index.html`, or run `python -m http.server 8080` in this folder and open http://localhost:8080.

## Updating content

Open `assets/data/site.js`, change the values and reload. Keep the JavaScript syntax: strings in quotes,
items separated by commas.

After changing `main.css`, `main.js` or `site.js`, raise the `?v=` number on their links in `index.html`
(for example `?v=1.1` to `?v=1.2`) so visitors' browsers fetch the new file instead of a cached copy.

- Chairs and keynotes: while every name is "To be announced" (or the list is empty), the page
  shows one sentence instead of empty cards. Add real names and they appear as a list, with an optional
  `photo`. The three keynote speakers were confirmed by Prof. Rafika Hajji in December 2026; `talk` is
  empty until the titles are known.
- Committees: fill `organisingCommittee` and `scientificCommittee` with `{ name, affiliation }`. A draft
  scientific committee based on the Sofia 2026 list is kept locally in `versions/scientific-committee-draft.md`
  and is published only after the general chair approves the names.
- Previous editions: each entry of `pastEditions` has `year`, `label` ("City, Country: conferences"), `url`
  and a `proceedings` list of `{ label, url }`. It feeds both the Previous editions table and the footer.
  Use `proceedingsNote` for a sentence when there is no link yet.
- Programme: one object per day; an item can have `where` or a `rooms` list.
- ConfTool and e-mail: `event.conftool` feeds every ConfTool button. `event.emails` holds the four addresses;
  a link written as `<a data-email="sponsorship" href="#"></a>` is filled with that address.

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

Deadlines were seeded from the Sofia 2026 edition shifted by one year and are marked TBC. Registration fees
are not published yet. The ConfTool address is a placeholder. Hotel distances are approximate.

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
