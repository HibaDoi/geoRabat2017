/* =====================================================================
   GeoRabat 2027 (3D GeoInfo and SDSC), Rabat: page behaviour and content rendering
   Reads window.SITE (assets/data/site.js) and fills whichever targets
   the current page contains. Every renderer does nothing when its
   target element is absent, so the same file serves all pages.
   ===================================================================== */
(function () {
  "use strict";
  const S = window.SITE || {};
  const E = S.event || {};
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.prototype.slice.call(document.querySelectorAll(sel));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // fill(selector, fn): fn builds the HTML and runs only when the target exists
  const fill = (sel, build) => { const el = $(sel); if (el) el.innerHTML = build(); };
  const setText = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
  const tag = (flag) => (flag ? '<span class="tag">TBC</span>' : "");
  const ext = (url, html) => `<a href="${esc(url)}" target="_blank" rel="noopener">${html}</a>`;
  const notice = (msg) => `<p class="notice">${esc(msg)}</p>`;
  // A person counts as announced once the name is filled in and is not "To be announced"
  const announced = (arr) => (arr || []).filter((p) => p && p.name && !/^to be announced$/i.test(String(p.name).trim()));

  document.documentElement.classList.add("js");

  /* ---------- Navigation ---------- */
  const header = $(".site-header");
  const toggle = $(".nav-toggle");
  if (header && toggle) {
    const setOpen = (open) => {
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    };
    toggle.addEventListener("click", () => setOpen(!header.classList.contains("nav-open")));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && header.classList.contains("nav-open")) { setOpen(false); toggle.focus(); }
    });
  }
  const page = document.body ? document.body.dataset.page : "";
  if (page) $$(".site-nav a[data-nav]").forEach((a) => { if (a.dataset.nav === page) a.setAttribute("aria-current", "page"); });

  /* ---------- Event facts, e-mail and ConfTool links ---------- */
  $$("[data-event]").forEach((el) => { el.textContent = E[el.dataset.event] ?? ""; });
  // Until ConfTool is open (event.conftoolOpen), its buttons are removed and its text links become plain text
  $$("a[data-href='conftool']").forEach((a) => {
    if (E.conftoolOpen && E.conftool) { a.href = E.conftool; return; }
    if (a.classList.contains("btn")) {
      const box = a.parentElement;
      a.remove();
      if (box && box.classList.contains("actions") && !box.children.length) box.remove();
    } else a.replaceWith(document.createTextNode(a.textContent));
  });
  // <a data-email="sponsorship" href="#"></a> becomes a mailto link to that address (falls back to contact@)
  const mails = E.emails || {};
  $$("a[data-email]").forEach((a) => {
    const addr = mails[a.dataset.email] || mails.contact || "";
    if (!addr) return;
    a.href = "mailto:" + addr;
    if (!a.textContent.trim()) a.textContent = addr;
  });

  /* ---------- Map (venue) ---------- */
  if (E.map) {
    const d = 0.012;
    const bbox = [E.map.lon - d, E.map.lat - d * 0.7, E.map.lon + d, E.map.lat + d * 0.7].join("%2C");
    const mapFrame = $("#map");
    if (mapFrame) mapFrame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${E.map.lat}%2C${E.map.lon}`;
    $$("#map-link, .map-link").forEach((a) => { a.href = `https://www.openstreetmap.org/?mlat=${E.map.lat}&mlon=${E.map.lon}#map=${E.map.zoom || 15}/${E.map.lat}/${E.map.lon}`; });
  }

  /* ---------- Deadlines (call for papers table, home digest) ---------- */
  // While deadlinesProvisional is true one sentence says so; otherwise each date marked tbc gets a TBC tag
  const deadlines = S.deadlines || [];
  const dtag = (d) => (S.deadlinesProvisional ? "" : tag(d.tbc));
  fill("#deadlines-body", () => deadlines.map((d) =>
    `<tr><td>${esc(d.label)}</td><td class="date">${esc(d.date)}${dtag(d)}</td></tr>`).join(""));
  fill("#deadlines-digest", () => deadlines.slice(0, 4).map((d) =>
    `<li><span class="date">${esc(d.date)}</span><span>${esc(d.label)}${dtag(d)}</span></li>`).join(""));
  if (deadlines.length) setText("#next-deadline", deadlines[0].date);
  $$("[data-dates-note]").forEach((el) => {
    if (S.deadlinesProvisional) el.textContent = "Submission and registration deadlines are provisional.";
    else el.innerHTML = `Dates marked ${tag(true)} are provisional.`;
  });

  /* ---------- Topics ---------- */
  const topics = S.topics || {};
  const markerList = (items) => `<ul class="marker-list">${(items || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  fill("#topics-common", () => markerList(topics.common));
  fill("#topics-geoinfo", () => markerList(topics.geoinfo));
  fill("#topics-sdsc", () => markerList(topics.sdsc));

  /* ---------- Committees ---------- */
  // The Chairs section stays hidden until at least one chair is announced
  const chairsSection = $("#chairs");
  if (chairsSection && $("#chairs-list") && !announced(S.chairs).length) chairsSection.hidden = true;
  fill("#chairs-list", () => {
    const chairs = announced(S.chairs);
    if (!chairs.length) return notice("The chairs will be announced here.");
    return `<ul class="chairs">${chairs.map((p) =>
      `<li><span class="role">${esc(p.role)}</span><span><span class="name">${esc(p.name)}</span><span class="aff">${esc(p.affiliation)}</span></span></li>`).join("")}</ul>`;
  });
  const people = (arr, emptyMsg) => (!arr || !arr.length) ? notice(emptyMsg)
    : `<ul class="people">${arr.map((m) => `<li><span class="name">${esc(m.name)}</span><span class="aff">${esc(m.affiliation)}</span></li>`).join("")}</ul>`;
  fill("#organising-list", () => people(S.organisingCommittee, "The members of the local organising committee will be listed here."));
  fill("#scientific-list", () => people(S.scientificCommittee, "The scientific committee will be listed here in early 2027."));
  // Committee of the previous edition: a compact list, shown only when it has members
  const prev = (S.previousScientificCommittee || {}).members || [];
  if (prev.length && $("#previous-committee")) {
    fill("#previous-committee-list", () => `<ul class="people compact">${prev.map((m) => `<li><span class="name">${esc(m.name)}</span>${m.affiliation ? `, <span class="aff">${esc(m.affiliation)}</span>` : ""}</li>`).join("")}</ul>`);
    $("#previous-committee").hidden = false;
  }

  /* ---------- Keynotes ---------- */
  const keynoteNotice = "Keynote speakers will be announced in 2027.";
  fill("#keynotes-grid", () => {
    const keynotes = announced(S.keynotes);
    if (!keynotes.length) return notice(keynoteNotice);
    return keynotes.map((k) =>
      `<article class="keynote">${k.photo ? `<img src="${esc(k.photo)}" alt="">` : '<div class="avatar"></div>'}<h3>${esc(k.name)}</h3><p class="aff">${esc(k.affiliation)}</p>${k.talk ? `<p class="talk">${esc(k.talk)}</p>` : ""}</article>`).join("");
  });
  fill("#keynote-names", () => {
    const keynotes = announced(S.keynotes);
    if (!keynotes.length) return `<li class="notice">${esc(keynoteNotice)}</li>`;
    return keynotes.map((k) => `<li><span class="name">${esc(k.name)}</span><span class="aff">${esc(k.affiliation)}</span></li>`).join("");
  });

  /* ---------- Workshops ---------- */
  // An open call ("chairs" left as "Open call") has no organisers line; real workshops show their chairs
  fill("#workshops-grid", () => (S.workshops || []).map((w) =>
    `<div class="workshop"><h3>${esc(w.title)}</h3>${w.chairs && !/^open call$/i.test(String(w.chairs).trim()) ? `<p class="note">${esc(w.chairs)}</p>` : ""}<p>${esc(w.description).replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, (m) => `<a href="mailto:${m}">${m}</a>`)}</p></div>`).join(""));

  /* ---------- Programme: all days stacked, with a row of links to each day ---------- */
  const days = S.programme || [];
  fill("#day-nav", () => days.map((d, i) =>
    `<a href="#day-${i + 1}">${esc(d.day)} <span>${esc(d.date)}</span></a>`).join(""));
  fill("#schedule-days", () => days.map((d, i) =>
    `<section class="day" id="day-${i + 1}"><header class="day-head"><p class="label">${esc(d.day)}</p><h3>${esc(d.date)}</h3>${d.label ? `<p class="note">${esc(d.label)}</p>` : ""}</header>` +
    `<table class="table sessions"><tbody>${(d.items || []).map((it) => {
      const where = it.where || (it.rooms || []).join(", ");
      return `<tr><td class="time">${esc(it.time)}</td><td>${esc(it.title)}${where ? `<span class="where">${esc(where)}</span>` : ""}</td></tr>`;
    }).join("")}</tbody></table></section>`).join(""));
  // The day sections are written after the browser first looked for the anchor, so go to it now
  if ($("#schedule-days") && /^#day-\d+$/.test(location.hash)) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }

  /* ---------- Hotels ---------- */
  const category = (n) => (n > 0 ? `${n} ${n === 1 ? "star" : "stars"}` : "");
  fill("#hotels-body", () => (S.hotels || []).map((h) =>
    `<tr><td>${h.url ? ext(h.url, esc(h.name)) : esc(h.name)}</td><td data-label="District">${esc(h.area)}</td><td data-label="Category">${esc(category(Number(h.stars) || 0))}</td><td data-label="Distance">${esc(h.distance)}</td></tr>`).join(""));

  /* ---------- Registration ---------- */
  const F = S.fees || {};
  fill("#fees-grid", () => (F.packages || []).map((p) => `<li>${esc(p.name)}${p.days ? ` (${esc(p.days)})` : ""}</li>`).join(""));
  fill("#fees-extras", () => (F.extras || []).map((x) => `<li>${esc(x.label)}</li>`).join(""));
  fill("#fees-includes", () => (F.includes || []).map((x) => `<li>${esc(x)}</li>`).join(""));

  /* ---------- Sponsorship packages ---------- */
  const SP = S.sponsorship || {};
  const tiers = SP.tiers || [];
  const benefits = SP.benefits || [];
  const price = (t) => `<span class="price">${esc(t.price)} ${esc(SP.currency)}</span>`;
  fill("#tiers-head", () => `<tr><th scope="col">Benefit</th>${tiers.map((t) =>
    `<th scope="col" class="tier-col">${esc(t.name)}${price(t)}</th>`).join("")}</tr>`);
  fill("#tiers-body", () => benefits.map((b) => `<tr><th scope="row">${esc(b.label)}</th>${(b.values || []).map((v) =>
    v ? `<td>${esc(v)}</td>` : '<td class="none"><span aria-hidden="true">–</span><span class="visually-hidden">Not included</span></td>').join("")}</tr>`).join(""));
  // Phones: one block per package listing only what it includes ("Yes" is implied, other values are shown)
  fill("#tiers-stack", () => tiers.map((t, i) =>
    `<div class="tier-block"><h3>${esc(t.name)} ${price(t)}</h3><ul class="plain-list">${benefits.filter((b) => (b.values || [])[i]).map((b) => {
      const v = String(b.values[i]);
      return `<li>${esc(b.label)}${v === "Yes" ? "" : v.startsWith("Yes, ") ? `, ${esc(v.slice(5))}` : `: ${esc(v)}`}</li>`;
    }).join("")}</ul></div>`).join(""));
  const joinList = (arr) => arr.length < 2 ? (arr[0] || "") : `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}`;
  if (SP.highlights) setText("#sp-highlights", joinList(SP.highlights));
  if (SP.contactName) setText("#sp-contact-name", SP.contactName);

  /* ---------- Supporters, sponsors, journal partners ---------- */
  // Organisations with a logo file go in a row of logos; the others are listed by name
  const orgs = (arr) => {
    const linked = (o, inner) => o.url ? ext(o.url, inner) : inner;
    const logos = arr.filter((o) => o.logo);
    const names = arr.filter((o) => !o.logo);
    return (logos.length ? `<div class="logo-row">${logos.map((o) => linked(o, `<img src="${esc(o.logo)}" alt="${esc(o.name)}">`)).join("")}</div>` : "") +
      (names.length ? `<ul class="name-list">${names.map((o) =>
        `<li>${linked(o, `<span class="abbr">${esc(o.name)}</span><span class="full">${esc(o.full || o.tier || "")}</span>`)}</li>`).join("")}</ul>` : "");
  };
  fill("#supporters-grid", () => orgs(S.supporters || []));
  // The Sponsors section stays hidden until the first sponsor is listed
  const sponsorsSection = $("#sponsors");
  if (sponsorsSection && $("#sponsors-grid") && !(S.sponsors || []).length) sponsorsSection.hidden = true;
  fill("#sponsors-grid", () => {
    const sponsors = S.sponsors || [];
    return sponsors.length ? orgs(sponsors) : notice("Sponsors will be listed here as agreements are signed.");
  });
  fill("#journals-list", () => (S.journalPartners || []).map((j) =>
    `<li>${j.url ? ext(j.url, esc(j.name)) : esc(j.name)}${j.note ? `, ${esc(j.note)}` : ""}</li>`).join(""));

  /* ---------- Past editions (Previous editions table and footer list) ---------- */
  // A label "City, Country: conferences" is split at the colon for the table.
  const editions = S.pastEditions || [];
  fill("#editions-body", () => editions.map((p) => {
    const label = String(p.label || "");
    const cut = label.indexOf(": ");
    const place = cut < 0 ? label : label.slice(0, cut);
    const confs = cut < 0 ? "" : label.slice(cut + 2);
    const procs = (p.proceedings || []).map((x) => `<li>${ext(x.url, esc(x.label))}</li>`).join("");
    return `<tr><td><span class="date">${esc(p.year)}</span><br>${esc(place)}</td><td>${esc(confs)}</td>` +
      `<td>${p.url ? ext(p.url, `${esc(p.year)} website`) : ""}</td><td data-label="Proceedings">${procs ? `<ul class="plain-list">${procs}</ul>` : esc(p.proceedingsNote || "")}</td></tr>`;
  }).join(""));
  fill("#past-editions", () => editions.map((p) => {
    const inner = `<span class="yr">${esc(p.year)}</span>${esc(p.label)}`;
    return `<li>${p.url ? ext(p.url, inner) : inner}</li>`;
  }).join(""));

  setText("#year", new Date().getFullYear());
})();
