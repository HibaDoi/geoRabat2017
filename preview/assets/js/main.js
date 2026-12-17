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
    $$(".site-nav a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && header.classList.contains("nav-open")) { setOpen(false); toggle.focus(); }
    });
  }
  // One page: the header stays at the top and turns compact after scrolling. Two thresholds, so that the
  // change of height (which moves the page) cannot switch it back and forth.
  // The menu marks the section being read: the last menu target whose top has passed under the header.
  const targets = $$(".site-nav > ul > li > a[href^='#']").map((a) => [a, document.getElementById(a.getAttribute("href").slice(1))]).filter((t) => t[1]);
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    if (header) {
      const y = window.scrollY;
      if (y > 140) header.classList.add("is-compact");
      else if (y < 10) header.classList.remove("is-compact");
    }
    const headH = header ? header.offsetHeight : 0;
    // the scientific committee's sticky bar sits right under the header, whatever its height
    document.documentElement.style.setProperty("--header-h", headH + "px");
    const line = headH + 120;
    let current = null;
    targets.forEach((t) => { if (t[1].getBoundingClientRect().top <= line) current = t[0]; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && targets.length) current = targets[targets.length - 1][0];
    targets.forEach((t) => { if (t[0] === current) t[0].setAttribute("aria-current", "true"); else t[0].removeAttribute("aria-current"); });
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("load", onScroll);
  onScroll();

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

  /* ---------- Drawn maps (travel, hotels) ---------- */
  // One drawing of Rabat and Salé (assets/img/venue-map.svg, made from OpenStreetMap by versions/venue-map/render.py)
  // serves both maps. Each map is a figure with a .vmap window; its .vmap-layer holds the image, the transport
  // lines (inline SVG, so they can light up) and the pins, placed in percent from site.js. The layer is scaled and
  // moved with a CSS transform; the pins are scaled back by --s so they keep their size. Anything carrying a
  // data-k lights up (class is-on) when its item in the key, or its hotel card, is pointed at.
  const VM = E.map || {};
  if (VM.query) $$("#map-link, .map-link").forEach((a) => { a.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VM.query)}`; });
  const B = VM.bounds;
  const pos = (lat, lon) => [(lon - B.west) / (B.east - B.west) * 100, (B.north - lat) / (B.north - B.south) * 100];
  const kmBetween = (a, b) => Math.hypot((a.lat - b.lat) * 111.2, (a.lon - b.lon) * 111.2 * Math.cos(a.lat * Math.PI / 180));
  const label = (t, side) => `<span class="vlabel${side === "left" || side === "below" ? ` is-${side}` : ""}">${esc(t)}</span>`;
  const pin = (kind, p, inner, k = kind) => `<span class="vpin vpin-${kind}" data-k="${esc(k)}" style="left:${p[0].toFixed(2)}%;top:${p[1].toFixed(2)}%">${inner}</span>`;
  const venuePin = () => (VM.venue ? pin("venue", pos(VM.venue.lat, VM.venue.lon), `<i></i>${label(VM.venue.name)}`) : "");

  // lights up everything inside scope whose data-k is k (or one of the keys in k); k null switches all off
  const lighter = (scope) => (k) => {
    const ks = k == null ? [] : [].concat(k);
    scope.querySelectorAll("[data-k]").forEach((el) => el.classList.toggle("is-on", ks.includes(el.getAttribute("data-k"))));
  };

  const drawnMap = (fig, opts) => {
    const vmap = fig.querySelector(".vmap");
    const layer = fig.querySelector(".vmap-layer");
    const img = layer && layer.querySelector("img");
    if (!vmap || !layer || !img || !B) return null;
    const R = Number(img.getAttribute("height")) / Number(img.getAttribute("width")); // drawing height per width
    if (opts.lines) layer.appendChild(opts.lines.cloneNode(true));
    layer.insertAdjacentHTML("beforeend", opts.pins || "");

    // scale bar: the longest round distance that fits in about 120 pixels at the current zoom
    const kmWide = (B.east - B.west) * 111.32 * Math.cos(((B.north + B.south) / 2) * Math.PI / 180);
    const scaleBar = fig.querySelector(".vmap-scale-bar");
    const scaleLabel = fig.querySelector(".vmap-scale-label");
    let s = 1, x = 0, y = 0;
    const MAX = 8;
    const scale = () => {
      if (!scaleBar || !scaleLabel) return;
      const pxPerKm = vmap.clientWidth * s / kmWide;
      let d = 0.1;
      [0.1, 0.2, 0.25, 0.5, 1, 2, 3, 5].forEach((v) => { if (v * pxPerKm <= 120) d = v; });
      scaleBar.style.width = `${Math.round(d * pxPerKm)}px`;
      scaleLabel.textContent = d < 1 ? `${Math.round(d * 1000)} m` : `${d} km`;
    };
    // the window may be wider than the drawing is tall: the drawing never leaves a gap at an edge
    const minScale = () => Math.max(1, vmap.clientHeight / (vmap.clientWidth * R));
    const apply = (anim) => {
      const w = vmap.clientWidth, h = vmap.clientHeight;
      s = Math.min(MAX, Math.max(minScale(), s));
      x = Math.min(0, Math.max(w - w * s, x));
      y = Math.min(0, Math.max(h - w * R * s, y));
      layer.classList.toggle("is-anim", !!anim);
      layer.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
      layer.style.setProperty("--s", s);
      vmap.classList.toggle("is-zoomed", s > minScale() + 0.01);
      scale();
    };
    // the starting view frames the given places with some room around them
    const frame = (places) => {
      const w = vmap.clientWidth, h = vmap.clientHeight;
      const ps = (places || []).map((p) => pos(p.lat, p.lon)).map(([px, py]) => [px / 100 * w, py / 100 * w * R]);
      if (!ps.length) { s = minScale(); x = 0; y = 0; return; }
      const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]);
      const spanX = (Math.max(...xs) - Math.min(...xs)) * 1.25 + 80, spanY = (Math.max(...ys) - Math.min(...ys)) * 1.25 + 80;
      s = Math.min(MAX, Math.max(minScale(), Math.min(w / spanX, h / spanY)));
      x = w / 2 - (Math.max(...xs) + Math.min(...xs)) / 2 * s;
      y = h / 2 - (Math.max(...ys) + Math.min(...ys)) / 2 * s;
    };
    let framed = null; // places framed by fitTo, until Back to the start
    const startView = () => frame(framed || opts.fit);
    const zoomAt = (f, cx, cy, anim) => {
      const ns = Math.min(MAX, Math.max(minScale(), s * f));
      x = cx - (cx - x) * ns / s; y = cy - (cy - y) * ns / s; s = ns; apply(anim);
    };
    const centre = () => [vmap.clientWidth / 2, vmap.clientHeight / 2];
    const local = (e) => { const r = vmap.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const reset = () => { startView(); apply(true); };
    const home = () => { framed = null; reset(); };
    const btn = (name) => fig.querySelector(`[data-map="${name}"]`);
    if (btn("in")) btn("in").addEventListener("click", () => zoomAt(1.6, ...centre(), true));
    if (btn("out")) btn("out").addEventListener("click", () => zoomAt(1 / 1.6, ...centre(), true));
    if (btn("start")) btn("start").addEventListener("click", () => { home(); if (opts.onStart) opts.onStart(); });
    const skip = "button, .vmap-key, .vpin-hotel";
    vmap.addEventListener("dblclick", (e) => { if (!e.target.closest(skip)) zoomAt(1.8, ...local(e), true); });
    vmap.addEventListener("wheel", (e) => { if (!e.ctrlKey) return; e.preventDefault(); zoomAt(Math.exp(-e.deltaY * 0.01), ...local(e)); }, { passive: false });
    vmap.addEventListener("keydown", (e) => {
      const step = 60;
      const keys = { ArrowLeft: () => { x += step; apply(true); }, ArrowRight: () => { x -= step; apply(true); }, ArrowUp: () => { y += step; apply(true); }, ArrowDown: () => { y -= step; apply(true); },
        "+": () => zoomAt(1.6, ...centre(), true), "=": () => zoomAt(1.6, ...centre(), true), "-": () => zoomAt(1 / 1.6, ...centre(), true), "0": reset };
      if (keys[e.key] && e.target === vmap) { e.preventDefault(); keys[e.key](); }
    });
    // drag with a mouse or one finger (once zoomed), pinch with two
    const pts = new Map();
    vmap.addEventListener("pointerdown", (e) => {
      if (e.target.closest(skip) || (e.pointerType === "touch" && s <= minScale() + 0.01 && !pts.size)) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      vmap.setPointerCapture(e.pointerId);
      vmap.classList.add("is-dragging");
    });
    vmap.addEventListener("pointermove", (e) => {
      const prev = pts.get(e.pointerId);
      if (!prev) return;
      const cur = [e.clientX, e.clientY];
      pts.set(e.pointerId, cur);
      if (pts.size === 1) { x += cur[0] - prev[0]; y += cur[1] - prev[1]; apply(); return; }
      const other = [...pts].find(([id]) => id !== e.pointerId)[1];
      const d0 = Math.hypot(prev[0] - other[0], prev[1] - other[1]) || 1;
      const d1 = Math.hypot(cur[0] - other[0], cur[1] - other[1]);
      const r = vmap.getBoundingClientRect();
      zoomAt(d1 / d0, (cur[0] + other[0]) / 2 - r.left, (cur[1] + other[1]) / 2 - r.top);
    });
    const up = (e) => { pts.delete(e.pointerId); if (!pts.size) vmap.classList.remove("is-dragging"); };
    vmap.addEventListener("pointerup", up);
    vmap.addEventListener("pointercancel", up);
    window.addEventListener("resize", () => apply());
    startView(); apply();

    // full screen: the map and its bar fill the screen
    const fullBtn = btn("full");
    if (fullBtn) {
      if (!document.fullscreenEnabled) fullBtn.hidden = true;
      fullBtn.addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else fig.requestFullscreen().catch(() => {});
      });
      document.addEventListener("fullscreenchange", () => {
        fullBtn.textContent = document.fullscreenElement === fig ? "Exit full screen" : "Full screen";
        if (!document.fullscreenElement || document.fullscreenElement === fig) reset();
      });
    }
    // fly to a place: centre it at the given zoom (the clamps keep the drawing filling the window)
    const flyTo = (lat, lon, zoom) => {
      const w = vmap.clientWidth, h = vmap.clientHeight, [px, py] = pos(lat, lon);
      s = Math.min(MAX, Math.max(minScale(), zoom));
      x = w / 2 - px / 100 * w * s; y = h / 2 - py / 100 * w * R * s;
      apply(true);
    };
    // frame a group of places (null: the starting view)
    const fitTo = (places) => { framed = places; reset(); };
    return { vmap, flyTo, fitTo };
  };

  /* Venue film: plays muted and looping while it is on screen; Pause stops it for good, Sound on adds the
     music. Visitors who ask for reduced motion get it paused. Without the script the browser's own controls show. */
  const film = $("#venue-film");
  const video = film && film.querySelector("video");
  if (video) {
    const playBtn = film.querySelector("[data-film='play']"), soundBtn = film.querySelector("[data-film='sound']");
    let stopped = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches), seen = false;
    video.controls = false;
    video.muted = true;
    film.classList.add("is-custom");
    const sync = () => {
      if (playBtn) { playBtn.textContent = video.paused ? "Play" : "Pause"; playBtn.setAttribute("aria-label", video.paused ? "Play the film" : "Pause the film"); }
      if (soundBtn) { soundBtn.textContent = video.muted ? "Sound on" : "Sound off"; soundBtn.setAttribute("aria-pressed", String(!video.muted)); }
    };
    const go = () => { if (seen && !stopped) video.play().catch(() => {}); else video.pause(); };
    ["play", "pause", "volumechange"].forEach((ev) => video.addEventListener(ev, sync));
    if (playBtn) playBtn.addEventListener("click", () => { stopped = !video.paused; go(); });
    if (soundBtn) soundBtn.addEventListener("click", () => { video.muted = !video.muted; if (!video.muted) { stopped = false; go(); } });
    video.addEventListener("click", () => { stopped = !video.paused; go(); });
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => { seen = es[0].isIntersecting; go(); }, { threshold: 0.35 }).observe(video);
    else { seen = true; go(); }
    sync();
  }

  /* Travel map: the airports, stations and tram lines on our drawing, with journey cards above it */
  const placeById = (id) => (id === "venue" ? VM.venue : (VM.places || []).find((p) => p.id === id));
  const journeys = (VM.journeys || []).map((j) => ({ ...j, steps: (j.steps || []).map((st) => ({ ...st, place: st.at && placeById(st.at) })) }));
  // each journey's steps that happen on the map get a numbered badge there, shown while the journey is chosen
  const stepPins = journeys.map((j) => j.steps.map((st, i) => (st.place
    ? pin("step", pos(st.place.lat, st.place.lon), `<b style="--i:${i}">${i + 1}</b>`, `step-${j.id}`) : "")).join("")).join("");
  const venueFig = $("#venue-map");
  let journeyHeld = null, pickJourney = () => {};
  const venueMap = venueFig && drawnMap(venueFig, {
    pins: (VM.places || []).map((p) => pin(p.kind, pos(p.lat, p.lon), `<i></i>${label(p.name, p.side)}`)).join("") + venuePin() + stepPins,
    fit: (VM.places || []).concat(VM.venue ? [VM.venue] : []),
    onStart: () => pickJourney(null)
  });
  if (venueMap) {
    // the key explains the symbols (the names are on the map); it starts folded on phones. Pointing at,
    // focusing or tapping an item lights up its pins or lines, on top of the chosen journey.
    const modeName = { bus: "Airport bus 210 AE", tram1: "Tram line 1", tram2: "Tram line 2", rail: "Railway", taxi: "Petit taxi" };
    fill("#vmap-legend", () => [["venue", "Venue"], ["airport", "Airport"], ["station", "Train station"], ["tram", "Tram stop"],
      ["bus", modeName.bus], ["tram1", modeName.tram1], ["tram2", modeName.tram2], ["rail", modeName.rail]]
      .map(([k, t]) => `<li class="lg-${k}" data-k="${k}" tabindex="0"><i></i>${t}</li>`).join(""));
    const key = $("#vmap-key");
    if (key && window.innerWidth < 600) key.open = false;
    const raw = lighter(venueMap.vmap);
    const base = () => { const j = journeys.find((x) => x.id === journeyHeld); return j ? j.lines.concat(`step-${j.id}`) : []; };
    let held = null;
    const hl = (k) => raw(base().concat(k == null ? [] : k));
    const legend = $("#vmap-legend");
    if (legend) {
      const item = (e) => e.target.closest && e.target.closest("li[data-k]");
      legend.addEventListener("pointerover", (e) => { const li = item(e); if (li) hl(li.dataset.k); });
      legend.addEventListener("pointerleave", () => hl(held));
      legend.addEventListener("focusin", (e) => { const li = item(e); if (li) hl(li.dataset.k); });
      legend.addEventListener("focusout", () => hl(held));
      legend.addEventListener("click", (e) => { const li = item(e); if (!li) return; held = held === li.dataset.k ? null : li.dataset.k; hl(held); });
      legend.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && item(e)) { e.preventDefault(); item(e).click(); } });
    }

    // journey cards: the title is a button (its click area covers the card); choosing one lights its lines,
    // pops up its numbered steps on the map and frames them; choosing it again goes back to the whole map
    const list = $("#journeys");
    fill("#journeys", () => journeys.map((j) =>
      `<li class="journey" data-j="${esc(j.id)}">` +
        `<h3><button class="journey-btn" type="button" aria-pressed="false" aria-controls="venue-map">${esc(j.title)}</button></h3>` +
        `<p class="journey-modes">${(j.modes || []).map((m) => `<span class="jmode lg-${esc(m)}"><i></i>${esc(modeName[m] || m)}</span>`).join("")}</p>` +
        (j.lead ? `<p class="journey-lead">${esc(j.lead)}</p>` : "") +
        `<ol class="journey-steps">${j.steps.map((st) => `<li${st.place ? "" : ' class="is-off"'}>${esc(st.text)}` +
          (st.options ? `<ol class="journey-options">${st.options.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>` : "") + `</li>`).join("")}</ol>` +
        (j.note ? `<p class="journey-note">${esc(j.note)}</p>` : "") +
      `</li>`).join(""));
    pickJourney = (id) => {
      journeyHeld = id;
      if (id && key) key.open = false; // the key folds away so the route shows
      if (list) list.querySelectorAll(".journey").forEach((li) => {
        const on = li.dataset.j === id;
        li.classList.toggle("is-on", on);
        li.querySelector(".journey-btn").setAttribute("aria-pressed", String(on));
      });
      hl(held);
    };
    if (list) {
      const jOf = (e) => e.target.closest && e.target.closest(".journey");
      list.addEventListener("pointerover", (e) => { const li = jOf(e); if (li && journeyHeld === null) raw(journeys.find((x) => x.id === li.dataset.j).lines); });
      list.addEventListener("pointerleave", () => hl(held));
      list.addEventListener("click", (e) => {
        const li = jOf(e);
        if (!li) return;
        const j = journeys.find((x) => x.id === li.dataset.j);
        const id = journeyHeld === j.id ? null : j.id;
        pickJourney(id);
        const spots = j.steps.map((st) => st.place).filter(Boolean);
        venueMap.fitTo(id && spots.length ? spots.concat(VM.venue ? [VM.venue] : []) : null);
        const r = venueFig.getBoundingClientRect();
        if (id && (r.top < 0 || r.bottom > window.innerHeight)) venueFig.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  }

  /* Hotels: cards in a row that keeps moving slowly, and the same drawn map with a numbered pin per hotel.
     Pointing at a card lights up its pin; clicking a card flies the map to it; clicking a pin brings its card
     into view. Each card's Map button turns its photo into a Google map of the hotel, which can be zoomed and
     moved; a card without a photo shows that Google map straight away. */
  const category = (n) => (n > 0 ? `${n} ${n === 1 ? "star" : "stars"}` : "");
  const hotels = (S.hotels || []).map((h, i) => ({ ...h, k: `h${i + 1}`, n: i + 1 }));
  const distance = (h) => (h.lat && VM.venue ? `${kmBetween(h, VM.venue).toFixed(1)} km from the venue` : h.distance ? `${h.distance} from the venue` : "");
  const gq = (h) => encodeURIComponent(`${h.lat ? h.name : h.area}, Rabat, Morocco`);
  const gmaps = (h) => `https://www.google.com/maps/search/?api=1&query=${gq(h)}`;
  const gembed = (h) => `https://maps.google.com/maps?q=${gq(h)}&z=15&hl=en&output=embed`;
  const gframe = (h, src) => `<iframe class="hotel-gmap" ${src ? `src="${esc(gembed(h))}"` : `data-src="${esc(gembed(h))}"`} title="${esc(h.name)} on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  // a photo lies over the (not yet loaded) map; the Map button slides it away and loads the map the first time
  const media = (h) => (h.photo
    ? `<span class="hotel-flip"><img class="hotel-photo" src="${esc(h.photo)}" alt="" loading="lazy"><span class="hotel-gwrap">${gframe(h, false)}</span></span>` +
      `<button class="hotel-swap" type="button" aria-pressed="false" aria-label="Show ${esc(h.name)} on Google Maps">Map</button>`
    : gframe(h, true));
  const photoCredit = (c) => (c ? `<p class="credit hotel-credit">Photo © ${c.url ? ext(c.url, esc(c.author)) : esc(c.author)}${c.licence ? `, ${c.licenceUrl ? ext(c.licenceUrl, esc(c.licence)) : esc(c.licence)}` : ""}</p>` : "");
  fill("#hotels-track", () => hotels.map((h) =>
    `<li class="hotel" data-k="${h.k}" tabindex="0" aria-label="${esc(h.name)}${h.lat ? ", show on the map" : ""}">` +
      `<div class="hotel-media${h.photo ? " has-flip" : ""}">${media(h)}</div>` +
      `<div class="hotel-body"><h3><span class="hotel-num" aria-hidden="true">${h.lat ? h.n : ""}</span>${esc(h.name)}</h3>` +
      `<p class="hotel-meta">${[category(Number(h.stars) || 0), esc(h.area)].filter(Boolean).join(", ")}</p>` +
      `<p class="hotel-dist">${esc(distance(h))}</p>` +
      `<p class="hotel-link">${h.url ? ext(h.url, "Hotel website") : ""}${ext(gmaps(h), "Google Maps")}</p>` +
      photoCredit(h.photoCredit) + `</div></li>`).join(""));

  const hotelsFig = $("#hotels-map");
  const lines = $("#venue-map .vlines");
  const hotelMap = hotelsFig && drawnMap(hotelsFig, {
    lines,
    pins: venuePin() + hotels.filter((h) => h.lat).map((h) => pin("hotel", pos(h.lat, h.lon), String(h.n), h.k)).join(""),
    fit: hotels.filter((h) => h.lat).concat(VM.venue ? [VM.venue] : [])
  });
  const hotelSection = $("#hotels");
  const track = $("#hotels-track");
  if (hotelSection && track && track.children.length) {
    const hl = lighter(hotelSection);
    let held = null;
    const card = (e) => e.target.closest && e.target.closest(".hotel[data-k]");
    const originals = [...track.children];

    // the row loops: a copy of the cards follows them, hidden from screen readers and the keyboard, and the
    // row jumps back by one set when it reaches the copy, which looks the same
    originals.forEach((li) => {
      const c = li.cloneNode(true);
      c.classList.add("is-copy");
      c.setAttribute("aria-hidden", "true");
      c.removeAttribute("tabindex");
      c.querySelectorAll("a, button, iframe").forEach((el) => el.setAttribute("tabindex", "-1"));
      track.appendChild(c);
    });
    const loopW = () => track.children[originals.length].offsetLeft - originals[0].offsetLeft;
    const wrap = () => {
      const w = loopW();
      if (w > 0 && track.scrollLeft >= w) track.scrollLeft -= w;
    };

    // the photo/map swap; showing a map stops the row so the map can be used
    const swap = (m, show) => {
      const on = show === undefined ? !m.classList.contains("show-map") : show;
      m.classList.toggle("show-map", on);
      const f = m.querySelector("iframe[data-src]");
      if (on && f) { f.src = f.dataset.src; f.removeAttribute("data-src"); }
      const b = m.querySelector(".hotel-swap");
      if (b) { b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "Photo" : "Map"; }
      tick();
    };

    track.addEventListener("pointerover", (e) => { const c = card(e); if (c) hl(c.dataset.k); });
    track.addEventListener("pointerleave", () => hl(held));
    track.addEventListener("focusin", (e) => { const c = card(e); if (c) hl(c.dataset.k); });
    track.addEventListener("focusout", () => hl(held));
    track.addEventListener("click", (e) => {
      const m = e.target.closest(".hotel-media.has-flip");
      if (m && (e.target.closest(".hotel-swap") || !m.classList.contains("show-map"))) { swap(m); return; }
      // a click anywhere else on a card (but its links) flies the drawn map to the hotel and keeps it lit
      const c = card(e);
      if (!c || e.target.closest("a") || !hotelMap) return;
      const h = hotels.find((x) => x.k === c.dataset.k);
      if (!h || !h.lat) return;
      held = c.dataset.k; hl(held);
      hotelMap.flyTo(h.lat, h.lon, 3.2);
      const r = hotelsFig.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) hotelsFig.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    track.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.classList.contains("hotel")) e.target.click(); });

    // the row moves on its own, about 28 pixels a second. It waits while it is pointed at, while something in it
    // has the focus, while a map is open, for a few seconds after the visitor moves it, while it is off screen,
    // and for good once Pause is pressed. It starts paused when the visitor asks for reduced motion.
    const pauseBtn = $("[data-hotels='pause']");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let playing = !reduce, inside = false, focused = false, seen = false, quietUntil = 0, x = track.scrollLeft, last = 0, raf = 0;
    const quiet = (ms) => { quietUntil = performance.now() + ms; };
    const setPlaying = (on) => {
      playing = on;
      track.classList.toggle("is-auto", on);
      if (pauseBtn) {
        pauseBtn.setAttribute("aria-pressed", String(!on));
        pauseBtn.setAttribute("aria-label", on ? "Pause the hotels" : "Play the hotels");
      }
      tick();
    };
    const frame = (t) => {
      raf = 0;
      if (!running()) return;
      const dt = last ? Math.min(t - last, 100) : 0;
      last = t;
      if (t >= quietUntil) {
        if (Math.abs(track.scrollLeft - x) > 2) x = track.scrollLeft; // the visitor moved it
        x += dt * 0.028;
        const w = loopW();
        if (w > 0 && x >= w) x -= w;
        track.scrollLeft = x;
      } else x = track.scrollLeft;
      raf = requestAnimationFrame(frame);
    };
    function running() { return playing && seen && !inside && !focused && !document.hidden && !track.querySelector(".show-map"); }
    function tick() { if (running()) { if (!raf) { last = 0; x = track.scrollLeft; raf = requestAnimationFrame(frame); } } }
    const carousel = track.closest(".hotels-carousel") || track;
    carousel.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { inside = true; } });
    carousel.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { inside = false; tick(); } });
    track.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") quiet(5000); });
    track.addEventListener("touchmove", () => quiet(5000), { passive: true });
    track.addEventListener("wheel", () => quiet(5000), { passive: true });
    carousel.addEventListener("focusin", (e) => { if (e.target !== pauseBtn) focused = true; });
    carousel.addEventListener("focusout", () => { focused = false; setTimeout(tick, 0); });
    document.addEventListener("visibilitychange", tick);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => { seen = es[0].isIntersecting; tick(); }).observe(track);
    } else seen = true;
    if (pauseBtn) pauseBtn.addEventListener("click", () => setPlaying(!playing));
    track.addEventListener("scroll", wrap, { passive: true });

    if (hotelMap) hotelMap.vmap.addEventListener("click", (e) => {
      const p = e.target.closest(".vpin-hotel");
      if (!p) return;
      held = held === p.dataset.k ? null : p.dataset.k;
      hl(held);
      const c = held && track.querySelector(`.hotel[data-k="${held}"]`);
      if (c) { quiet(8000); track.scrollTo({ left: c.offsetLeft - originals[0].offsetLeft, behavior: "smooth" }); }
    });
    // previous and next move the row by one card, round and round
    const stepBy = (dir) => {
      const first = originals[0];
      const w = first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
      quiet(6000);
      if (dir < 0 && track.scrollLeft < w) track.scrollTo({ left: track.scrollLeft + loopW(), behavior: "instant" });
      track.scrollBy({ left: dir * w, behavior: "smooth" });
    };
    const prev = $("[data-hotels='prev']"), next = $("[data-hotels='next']");
    if (prev) prev.addEventListener("click", () => stepBy(-1));
    if (next) next.addEventListener("click", () => stepBy(1));
    setPlaying(playing);
  }

  /* ---------- Deadlines (call for papers table, home digest) ---------- */
  // While deadlinesProvisional is true one sentence says so; otherwise each date marked tbc gets a TBC tag
  const deadlines = S.deadlines || [];
  const dtag = (d) => (S.deadlinesProvisional ? "" : tag(d.tbc));
  fill("#deadlines-body", () => deadlines.map((d) =>
    `<tr><td>${esc(d.label)}</td><td class="date">${esc(d.date)}${dtag(d)}</td></tr>`).join(""));
  fill("#deadlines-digest", () => deadlines.slice(0, 4).map((d) =>
    `<li><span class="date">${esc(d.date)}</span><span>${esc(d.label)}${dtag(d)}</span></li>`).join(""));
  // The months on the Call for papers routes come from the same list (data-deadline = its position)
  $$("[data-deadline]").forEach((el) => {
    const d = deadlines[+el.dataset.deadline];
    if (d) el.textContent = d.date;
  });
  $$("[data-dates-note]").forEach((el) => {
    if (S.deadlinesProvisional) el.textContent = "Exact dates will be announced in late January or early February 2027.";
    else el.innerHTML = `Dates marked ${tag(true)} are provisional.`;
  });

  /* ---------- Topics ---------- */
  const topics = S.topics || {};
  const markerList = (items) => `<ul class="marker-list">${(items || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  /* Topics: two overlapping circles, 3D GeoInfo and Smart Data and Smart Cities, with the shared topics in the
     overlap. Pointing at or choosing a conference lights up its topics (its own and the shared ones); pointing
     at or choosing a topic shows its full wording under the circles, with its track. On phones the circles
     give way to three groups. */
  const topicItems = (t) => (topics[t] || []).map((x) => (typeof x === "string" ? { short: x, text: x } : { short: x.short || x.text, text: x.text }));
  const trackOf = { geoinfo: "3D GeoInfo track", common: "Both tracks", sdsc: "Smart Data and Smart Cities track" };
  fill("#topics-venn", () => `<span class="venn-c is-left" aria-hidden="true"></span><span class="venn-c is-right" aria-hidden="true"></span>` +
    [["geoinfo", "3D GeoInfo"], ["common", "Both tracks"], ["sdsc", "Smart Data and Smart Cities"]].map(([t, name]) =>
      `<div class="venn-g venn-${t}"><h3 class="venn-head">${t === "common" ? `<span class="venn-name">${name}</span>`
        : `<button class="venn-name venn-track" type="button" data-track="${t}" aria-pressed="false">${name}</button>`}</h3>` +
      `<ul class="venn-tags">${topicItems(t).map((x) => `<li><button class="topic-tag" type="button" data-t="${t}" data-full="${esc(x.text)}" aria-pressed="false"` +
        `${x.short !== x.text ? ` aria-label="${esc(`${x.short}: ${x.text}`)}"` : ""}>${esc(x.short)}</button></li>`).join("")}</ul></div>`).join(""));
  const venn = $("#topics-venn");
  if (venn) venn.insertAdjacentHTML("beforeend", '<p class="topic-pop" id="topic-detail" role="status" hidden></p>');
  const topicDetail = $("#topic-detail");
  if (venn && topicDetail) {
    const tags = $$(".topic-tag", venn), tracks = $$(".venn-track", venn);
    let heldTag = null, heldTrack = null;
    // the full wording pops up in a small card right by the topic: under it, or above it when the topic
    // is low on the screen, so it is always in view
    const showTag = (b) => {
      tags.forEach((x) => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-pressed", String(x === heldTag)); });
      if (!b) { topicDetail.hidden = true; return; }
      topicDetail.innerHTML = `<strong>${esc(b.dataset.full)}</strong><span class="topic-where">${trackOf[b.dataset.t]}</span>`;
      topicDetail.dataset.t = b.dataset.t;
      // start the grow again for each new topic
      if (topicDetail.dataset.k !== b.dataset.full) { topicDetail.dataset.k = b.dataset.full; topicDetail.hidden = true; void topicDetail.offsetWidth; }
      topicDetail.hidden = false;
      const vr = venn.getBoundingClientRect(), r = b.getBoundingClientRect();
      const w = topicDetail.offsetWidth, h = topicDetail.offsetHeight;
      const left = Math.max(8, Math.min(vr.width - w - 8, r.left - vr.left + r.width / 2 - w / 2));
      const below = r.bottom + h + 24 < window.innerHeight;
      topicDetail.style.left = `${left}px`;
      topicDetail.style.top = `${below ? r.bottom - vr.top + 12 : r.top - vr.top - h - 12}px`;
      topicDetail.style.setProperty("--ax", `${r.left - vr.left + r.width / 2 - left}px`);
      topicDetail.classList.toggle("is-above", !below);
    };
    // the two shapes lean a little towards the pointer
    const motionOK = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (motionOK) venn.addEventListener("pointermove", (e) => {
      const vr = venn.getBoundingClientRect();
      venn.style.setProperty("--px", (((e.clientX - vr.left) / vr.width) * 2 - 1).toFixed(3));
      venn.style.setProperty("--py", (((e.clientY - vr.top) / vr.height) * 2 - 1).toFixed(3));
    });
    window.addEventListener("resize", () => showTag(heldTag));
    const lightTrack = (t) => {
      if (t) venn.dataset.lit = t; else delete venn.dataset.lit;
      tracks.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.track === heldTrack)));
    };
    const rest = () => { lightTrack(heldTrack); showTag(heldTag); venn.style.setProperty("--px", 0); venn.style.setProperty("--py", 0); };
    venn.addEventListener("pointerover", (e) => {
      const tag = e.target.closest(".topic-tag"), tr = e.target.closest(".venn-track");
      if (tag) showTag(tag);
      if (tr) lightTrack(tr.dataset.track);
    });
    venn.addEventListener("pointerleave", rest);
    venn.addEventListener("focusin", (e) => {
      const tag = e.target.closest(".topic-tag"), tr = e.target.closest(".venn-track");
      if (tag) showTag(tag);
      if (tr) lightTrack(tr.dataset.track);
    });
    venn.addEventListener("focusout", (e) => { if (!venn.contains(e.relatedTarget)) rest(); });
    venn.addEventListener("click", (e) => {
      const tag = e.target.closest(".topic-tag"), tr = e.target.closest(".venn-track");
      if (tag) { heldTag = heldTag === tag ? null : tag; showTag(heldTag || tag); tag.setAttribute("aria-pressed", String(heldTag === tag)); }
      if (tr) { heldTrack = heldTrack === tr.dataset.track ? null : tr.dataset.track; lightTrack(heldTrack); }
    });
    showTag(null);
  }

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
  // Members with a role (the chair) come first, in larger type, then the list of the others
  fill("#organising-list", () => {
    const all = S.organisingCommittee || [];
    const leads = all.filter((m) => m.role);
    const lead = leads.map((m) => `<div class="committee-lead${m.photo ? " has-photo" : ""}">` +
      (m.photo ? `<span class="lead-photo"><img src="${esc(m.photo)}" alt="${esc(m.name)}" width="480" height="480" loading="lazy"></span>` : "") +
      `<div><span class="name">${esc(m.name)}</span><em class="lead-role">${esc(m.role)}</em><span class="aff">${esc(m.affiliation)}</span></div></div>`).join("");
    return lead + people(all.filter((m) => !m.role), "The members of the local organising committee will be listed here.");
  });
  // The scientific committee is long, so it is set as a compact list: name, affiliation on one line
  fill("#scientific-list", () => (S.scientificCommittee || []).length
    ? `<ul class="people compact">${S.scientificCommittee.map((m) => `<li><span class="name">${esc(m.name)}</span>${m.affiliation ? `, <span class="aff">${esc(m.affiliation)}</span>` : ""}</li>`).join("")}</ul>`
    : notice("The scientific committee will be listed here in early 2027."));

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


  /* ---------- Registration ---------- */
  const F = S.fees || {};
  // One card per package, with the two circles of Topics as its emblem: both lit, or only its own conference's
  fill("#fees-grid", () => (F.packages || []).map((p) => {
    const track = ["both", "geoinfo", "sdsc"].includes(p.track) ? p.track : "both";
    return `<li class="fee-card is-${track}"><span class="fee-mark" aria-hidden="true"><i></i><i></i></span>` +
      `<h3 class="fee-name">${esc(p.name)}</h3>${p.days ? `<p class="fee-days">${esc(p.days)}</p>` : ""}` +
      `<p class="fee-price">Fee to be announced</p></li>`;
  }).join(""));
  fill("#fees-extras", () => (F.extras || []).map((x) => `<li>${esc(x.label)}</li>`).join(""));
  fill("#fees-includes", () => (F.includes || []).map((x) => `<li>${esc(x)}</li>`).join(""));

  /* ---------- Sponsorship packages ---------- */
  const SP = S.sponsorship || {};
  const tiers = SP.tiers || [];
  const benefits = SP.benefits || [];
  const price = (t) => `<span class="price">${esc(t.price)} ${esc(SP.currency)}</span>`;
  // One card per package: the logo's arch in the tier's colour, then what the package includes.
  // "Yes" needs no word; any other value ("3", "Priority", "Yes, plus press") is shown on the right.
  fill("#tiers-cards", () => tiers.map((t, i) => {
    const rows = benefits.filter((b) => (b.values || [])[i]).map((b) => {
      const v = String(b.values[i]);
      const extra = v === "Yes" ? "" : v.startsWith("Yes, ") ? v.slice(5) : v;
      return `<li><span>${esc(b.label)}</span>${extra ? `<b>${esc(extra)}</b>` : ""}</li>`;
    }).join("");
    const tone = /^#[0-9a-f]{6}$/i.test(t.color || "") ? ` style="--tier:${t.color}"` : "";
    return `<li class="tier"${tone}><div class="tier-arch">` +
      `<span class="tier-seal"><img src="assets/img/logo-mark-512.png" alt="" width="66" height="66"></span>` +
      `<h3 class="tier-name">${esc(t.name)}</h3><p class="tier-price">${esc(t.price)} <span>${esc(SP.currency)}</span></p>` +
      `</div><ul class="tier-list">${rows}</ul></li>`;
  }).join(""));
  const joinList = (arr) => arr.length < 2 ? (arr[0] || "") : `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}`;
  if (SP.highlights) setText("#sp-highlights", joinList(SP.highlights));
  if (SP.contactName) setText("#sp-contact-name", SP.contactName);

  /* ---------- Supporters and sponsors ---------- */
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

  /* ---------- Scientific committee: credits roll ---------- */
  // The names glide upward in columns, like the credits of a film. Each column holds its share of the
  // names twice, so moving it up by half loops without a seam; columns run at slightly different speeds.
  // The roll is decorative (aria-hidden): the full list below it stays in the page for screen readers
  // and is shown on request. Hover, keyboard focus or the Pause button stop the motion.
  const sci = S.scientificCommittee || [];
  const credits = $("#sci-credits");
  const wrapC = credits ? credits.closest(".credits-wrap") : null;
  if (credits && wrapC && sci.length) {
    setText("#sci-count", `${sci.length} members${S.scientificReach ? " " + S.scientificReach : ""}`);
    const item = (m) => `<div class="roll-item"><span class="credit-name">${esc(m.name)}</span>${m.affiliation ? `<span class="credit-aff">${esc(m.affiliation)}</span>` : ""}</div>`;
    let built = 0;
    const build = () => {
      const n = window.innerWidth < 600 ? 2 : 3;
      if (n === built) return;
      built = n;
      const cols = Array.from({ length: n }, () => []);
      sci.forEach((m, i) => cols[i % n].push(m));
      credits.innerHTML = cols.map((col, k) => {
        const html = col.map(item).join("");
        const seconds = Math.round(col.length * 2.6 * (1 + k * 0.07));
        return `<div class="credits-col"><div class="credits-track" style="animation-duration:${seconds}s">${html}${html}</div></div>`;
      }).join("");
    };
    build();
    window.addEventListener("resize", build);
    const pause = $("#sci-pause");
    if (pause) pause.addEventListener("click", () => {
      const p = !wrapC.classList.contains("is-paused");
      wrapC.classList.toggle("is-paused", p);
      pause.setAttribute("aria-pressed", p ? "true" : "false");
      pause.textContent = p ? "Play" : "Pause";
    });
    // While the full list is open, its bar sticks under the header (--header-h, kept by the scroll handler
    // and again once the logo has finished shrinking), so the way back to the roll stays in reach.
    const head = $(".site-header");
    if (head) head.addEventListener("transitionend", () => document.documentElement.style.setProperty("--header-h", head.offsetHeight + "px"));
    const full = $("#sci-full");
    if (full) full.addEventListener("click", () => {
      const open = !wrapC.classList.contains("show-full");
      wrapC.classList.toggle("show-full", open);
      full.setAttribute("aria-expanded", open ? "true" : "false");
      full.textContent = open ? "Back to the rolling credits" : "Show the full list";
      if (!open && wrapC.getBoundingClientRect().top < 0) (wrapC.closest("[id]") || wrapC).scrollIntoView({ block: "start" });
    });
  }

  /* ---------- Fade-out teasers (About columns) ---------- */
  // The block unfolds to its full height, then lets go of the limit so the text can reflow freely;
  // folding goes back from the measured height to the CSS limit. Button labels come from
  // data-more / data-less when set. A block that already fits is shown whole, without a button.
  $$(".teaser").forEach((box) => {
    const body = box.querySelector(".teaser-body");
    const btn = box.querySelector(".teaser-toggle");
    if (!body || !btn) return;
    if (body.scrollHeight <= body.clientHeight + 4) { box.classList.add("is-open"); body.style.maxHeight = "none"; btn.hidden = true; return; }
    const more = btn.dataset.more || "Read more";
    const less = btn.dataset.less || "Show less";
    const setOpen = (open) => {
      box.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? less : more;
      body.style.maxHeight = body.scrollHeight + "px";
      if (open) {
        const done = () => {
          if (box.classList.contains("is-open")) body.style.maxHeight = "none";
          body.removeEventListener("transitionend", done);
        };
        body.addEventListener("transitionend", done);
      } else {
        body.getBoundingClientRect();
        body.style.maxHeight = "";
        // after folding a long list, bring its start back into view
        if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" });
      }
    };
    btn.addEventListener("click", () => setOpen(!box.classList.contains("is-open")));
    body.addEventListener("click", () => { if (!box.classList.contains("is-open")) setOpen(true); });
  });

  /* ---------- Sub-menus ---------- */
  // Each menu item lists its sections. On a wide screen the list opens when the item is pointed at or has
  // the focus, or with its small arrow (for touch screens); in the phone menu the arrow unfolds it.
  // Links to sections hidden for now (no chairs yet, no sponsors yet) are left out.
  $$(".site-nav .sub a[href*='#']").forEach((a) => {
    const t = document.getElementById(a.getAttribute("href").split("#")[1]);
    if (t && t.hidden) a.parentElement.hidden = true;
  });
  const subs = $$(".site-nav .has-sub");
  const closeSubs = (except) => subs.forEach((li) => {
    if (li === except) return;
    li.classList.remove("is-open");
    const b = li.querySelector(".sub-toggle");
    if (b) b.setAttribute("aria-expanded", "false");
  });
  subs.forEach((li) => {
    const b = li.querySelector(".sub-toggle");
    if (!b) return;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = !li.classList.contains("is-open");
      closeSubs(li);
      li.classList.toggle("is-open", open);
      b.setAttribute("aria-expanded", String(open));
    });
  });
  // after a click the list closes (it would otherwise stay open while its link keeps the focus)
  $$(".site-nav a").forEach((a) => a.addEventListener("click", () => { closeSubs(); a.blur(); }));
  document.addEventListener("click", (e) => { if (!e.target.closest(".site-nav .has-sub")) closeSubs(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSubs(); });

  /* ---------- Opening the page at a #section ---------- */
  // The browser jumps to the section before the lists above it are filled and the photos load,
  // which pushes the section down. Jump again once the content is in, unless the reader has scrolled.
  const hashTarget = () => { const id = decodeURIComponent(location.hash.slice(1)); return id ? document.getElementById(id) : null; };
  let userScrolled = false;
  ["wheel", "touchmove", "keydown"].forEach((ev) => window.addEventListener(ev, () => { userScrolled = true; }, { once: true, passive: true }));
  const rejump = () => { const t = hashTarget(); if (t && !userScrolled) t.scrollIntoView({ behavior: "instant", block: "start" }); };
  rejump();
  window.addEventListener("load", rejump);
})();
