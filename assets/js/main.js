/* =====================================================================
   3D GeoInfo | SDSC 2027, Rabat: page behaviour and content rendering
   Reads window.SITE (assets/data/site.js) and fills the page.
   ===================================================================== */
(function () {
  "use strict";
  const S = window.SITE || {};
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tbc = (flag) => (flag ? ' <span class="badge-tbc">TBC</span>' : "");
  const avatar = (photo, cls) => photo ? `<img src="${esc(photo)}" alt="">` : `<div class="${cls || "avatar"}" aria-hidden="true"><img src="assets/img/avatar.svg" alt=""></div>`;
  const setText = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
  const setHTML = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };

  /* ---------- Header behaviour ---------- */
  const header = $(".site-header");
  const scrollTop = $("#scroll-top");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
    scrollTop.classList.toggle("show", window.scrollY > 500);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  scrollTop.addEventListener("click", (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });

  // Collapse the mobile menu after choosing a link
  document.querySelectorAll(".navbar-collapse a[href^='#']").forEach((a) => {
    a.addEventListener("click", () => {
      const nav = $("#navmenu");
      if (nav.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(nav).hide();
    });
  });

  /* ---------- Event facts ---------- */
  const E = S.event || {};
  document.querySelectorAll("[data-event]").forEach((el) => { el.textContent = E[el.dataset.event] ?? ""; });
  document.querySelectorAll("a[data-href='conftool']").forEach((a) => { a.href = E.conftool || "#"; });
  // <a data-email="sponsorship"></a> becomes a mailto link to that address (falls back to contact@)
  const mails = E.emails || {};
  document.querySelectorAll("a[data-email]").forEach((a) => {
    const addr = mails[a.dataset.email] || mails.contact || "";
    a.href = "mailto:" + addr;
    if (!a.textContent.trim()) a.textContent = addr;
  });
  document.title = `${E.shortTitle || "3D GeoInfo | SDSC 2027"}, ${(E.city || "Rabat").split(",")[0]}`;
  if (E.map) {
    const d = 0.012;
    const bbox = [E.map.lon - d, E.map.lat - d * 0.7, E.map.lon + d, E.map.lat + d * 0.7].join("%2C");
    const mapFrame = $("#map");
    if (mapFrame) mapFrame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${E.map.lat}%2C${E.map.lon}`;
    document.querySelectorAll("#map-link, .map-link").forEach((a) => { a.href = `https://www.openstreetmap.org/?mlat=${E.map.lat}&mlon=${E.map.lon}#map=${E.map.zoom || 15}/${E.map.lat}/${E.map.lon}`; });
  }

  /* ---------- Deadlines ---------- */
  setHTML("#deadlines-body", (S.deadlines || []).map((d) =>
    `<tr><td>${esc(d.label)}</td><td class="date">${esc(d.date)}${tbc(d.tbc)}</td></tr>`).join(""));

  /* ---------- Topics ---------- */
  const list = (items) => `<ul class="topic-list">${(items || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  setHTML("#topics-common", list(S.topics?.common));
  setHTML("#topics-geoinfo", list(S.topics?.geoinfo));
  setHTML("#topics-sdsc", list(S.topics?.sdsc));

  // A person counts as announced once the name is filled in and is not "To be announced"
  const announced = (arr) => (arr || []).filter((p) => p.name && !/^to be announced$/i.test(p.name.trim()));
  const notice = (msg) => `<div class="col-12"><p class="notice">${msg}</p></div>`;

  /* ---------- Committees ---------- */
  const chairs = announced(S.chairs);
  setHTML("#chairs-grid", !chairs.length ? notice("The chairs will be announced here.") : chairs.map((p) => `
    <div class="col-sm-6 col-lg-4"><div class="person">
      ${avatar(p.photo)}
      <div class="role">${esc(p.role)}</div>
      <h3 class="h5">${esc(p.name)}</h3><p>${esc(p.affiliation)}</p>
    </div></div>`).join(""));

  const members = (sel, arr, emptyMsg) => {
    if (!arr || !arr.length) { setHTML(sel, `<p class="notice">${emptyMsg}</p>`); return; }
    setHTML(sel, `<div class="member-grid">${arr.map((m) => `<div><strong>${esc(m.name)}</strong><span>${esc(m.affiliation)}</span></div>`).join("")}</div>`);
  };
  members("#organising-list", S.organisingCommittee, "The members of the local organising committee will be listed here.");
  members("#scientific-list", S.scientificCommittee, "The scientific committee will be listed here in early 2027.");

  /* ---------- Keynotes & workshops ---------- */
  const keynotes = announced(S.keynotes);
  setHTML("#keynotes-grid", !keynotes.length ? notice("Keynote speakers will be announced in 2027.") : keynotes.map((k) => `
    <div class="col-md-6 col-xl-4"><div class="card-soft"><div class="card-body keynote">
      ${avatar(k.photo)}
      <div><h3 class="h5">${esc(k.name)}</h3><div class="aff">${esc(k.affiliation)}</div>${k.talk ? `<div class="talk">${esc(k.talk)}</div>` : ""}</div>
    </div></div></div>`).join(""));

  // An open call ("chairs" left as "Open call") is shown as plain text; real workshops get a title and organisers
  setHTML("#workshops-grid", (S.workshops || []).map((w) => `
    <div class="workshop">
      <h3 class="h5">${esc(w.title)}</h3>
      ${w.chairs && !/^open call$/i.test(w.chairs) ? `<div class="text-muted small mb-2">${esc(w.chairs)}</div>` : ""}
      <p class="mb-0">${esc(w.description)}</p>
    </div>`).join(""));

  /* ---------- Programme ---------- */
  const days = S.programme || [];
  setHTML("#schedule-tabs", days.map((d, i) => `
    <li class="nav-item" role="presentation">
      <button class="nav-link${i === 0 ? " active" : ""}" data-bs-toggle="pill" data-bs-target="#day-${i}" type="button" role="tab">
        ${esc(d.day)}<small>${esc(d.date)}</small><small>${esc(d.label)}</small></button></li>`).join(""));
  setHTML("#schedule-panes", days.map((d, i) => `
    <div class="tab-pane fade${i === 0 ? " show active" : ""}" id="day-${i}" role="tabpanel">
      <ul class="timeline">${d.items.map((it) => `
        <li><div class="time">${esc(it.time)}</div><div><div>${esc(it.title)}</div>${it.where ? `<div class="where"><i class="bi bi-geo-alt"></i> ${esc(it.where)}</div>` : ""}</div></li>`).join("")}
      </ul></div>`).join(""));

  /* ---------- Hotels ---------- */
  setHTML("#hotels-body", (S.hotels || []).map((h) => `
    <tr><td>${h.url ? `<a href="${esc(h.url)}" target="_blank" rel="noopener">${esc(h.name)}</a>` : esc(h.name)}</td>
        <td>${esc(h.area)}</td><td class="stars">${h.stars ? "★".repeat(h.stars) : "—"}</td><td>${esc(h.distance)}</td></tr>`).join(""));

  /* ---------- Fees ---------- */
  const F = S.fees || { packages: [], extras: [], includes: [] };
  setHTML("#fees-grid", (F.packages || []).map((p) =>
    `<li>${esc(p.name)}${p.days ? ` <span class="text-muted">(${esc(p.days)})</span>` : ""}</li>`).join(""));
  setHTML("#fees-extras", (F.extras || []).map((x) => `<li>${esc(x.label)}</li>`).join(""));
  setHTML("#fees-includes", (F.includes || []).map((x) => `<li>${esc(x)}</li>`).join(""));

  /* ---------- Sponsorship packages ---------- */
  const SP = S.sponsorship || { tiers: [], benefits: [] };
  const joinList = (arr) => arr.length < 2 ? (arr[0] || "") : `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}`;
  setHTML("#tiers-head", `<tr><th scope="col">Benefit</th>${SP.tiers.map((t) => `
    <th scope="col" class="tier-col" style="border-top-color:${esc(t.colour)}">${esc(t.name)}<span class="price">${esc(t.price)} ${esc(SP.currency)}</span></th>`).join("")}</tr>`);
  setHTML("#tiers-body", SP.benefits.map((b) => `<tr><th scope="row">${esc(b.label)}</th>${b.values.map((v) =>
    v ? `<td>${esc(v)}</td>` : `<td class="none"><span aria-hidden="true">–</span><span class="visually-hidden">Not included</span></td>`).join("")}</tr>`).join(""));
  // Phones: one block per package listing only what it includes ("Yes" is implied, other values are shown)
  setHTML("#tiers-stack", SP.tiers.map((t, i) => `
    <div class="tier-block" style="border-left-color:${esc(t.colour)}">
      <h3 class="h5">${esc(t.name)} <span class="price">${esc(t.price)} ${esc(SP.currency)}</span></h3>
      <ul class="plain-list">${SP.benefits.filter((b) => b.values[i]).map((b) =>
        `<li>${esc(b.label)}${b.values[i] === "Yes" ? "" : b.values[i].startsWith("Yes, ") ? `, ${esc(b.values[i].slice(5))}` : `: ${esc(b.values[i])}`}</li>`).join("")}</ul>
    </div>`).join(""));
  setText("#sp-highlights", joinList(SP.highlights || []));
  setText("#sp-contact-name", SP.contactName || "");

  /* ---------- Logos ---------- */
  const tile = (o) => `<a class="logo-tile" href="${esc(o.url || "#")}" target="_blank" rel="noopener">
      ${o.logo ? `<img src="${esc(o.logo)}" alt="${esc(o.name)}">` : `<div class="name">${esc(o.name)}</div>`}
      <div class="full">${esc(o.full || o.tier || "")}</div></a>`;
  setHTML("#supporters-grid", (S.supporters || []).map(tile).join(""));
  const sponsors = S.sponsors || [];
  setHTML("#sponsors-grid", sponsors.length ? sponsors.map(tile).join("")
    : `<p class="text-muted mb-0">Sponsors will be listed here as agreements are signed. See <a href="#besponsor">Become a sponsor</a>.</p>`);
  setHTML("#journals-list", (S.journalPartners || []).map((j) =>
    `<li><a href="${esc(j.url)}" target="_blank" rel="noopener">${esc(j.name)}</a>${j.note ? `<span class="text-muted">, ${esc(j.note)}</span>` : ""}</li>`).join(""));

  /* ---------- Past editions ---------- */
  // Table in the "Previous editions" section. A label "City, Country: conferences" is split at the colon.
  const ext = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
  setHTML("#editions-body", (S.pastEditions || []).map((p) => {
    const cut = p.label.indexOf(": ");
    const place = cut < 0 ? p.label : p.label.slice(0, cut);
    const confs = cut < 0 ? "" : p.label.slice(cut + 2);
    const procs = (p.proceedings || []).map((x) => ext(x.url, x.label)).join("<br>");
    return `<tr><td class="date">${esc(p.year)}</td><td>${esc(place)}</td><td>${esc(confs)}</td>
        <td>${p.url ? ext(p.url, "Website") : ""}</td><td>${procs || esc(p.proceedingsNote || "")}</td></tr>`;
  }).join(""));
  setHTML("#past-editions", (S.pastEditions || []).map((p) =>
    `<li><a href="${esc(p.url)}" target="_blank" rel="noopener"><span class="yr">${esc(p.year)}</span>${esc(p.label)}</a></li>`).join(""));

  setText("#year", new Date().getFullYear());

  /* ---------- Scroll-spy on the nav ---------- */
  if (window.bootstrap && bootstrap.ScrollSpy) {
    new bootstrap.ScrollSpy(document.body, { target: "#navmenu", offset: 100, threshold: [0.1, 0.5] });
  }
})();
