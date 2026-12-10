/* =====================================================================
   3D GeoInfo | SDSC 2027, Rabat
   ---------------------------------------------------------------------
   ALL EDITABLE CONTENT LIVES HERE.
   The site has several pages (home, call for papers, programme,
   committees, venue, sponsors, registration, contact) and they all read
   this file. Organisers: edit the values below, save, and reload the
   page you are looking at. No build step is needed. Items marked "TBC"
   are provisional and were seeded from the Sofia 2026 edition shifted
   by one year.
   ===================================================================== */

window.SITE = {

  /* ---------- Basic event facts ---------- */
  event: {
    shortTitle: "GeoRabat 2027", // the joint event; it hosts the two conferences named in `title`
    title: "22nd International 3D GeoInfo Conference and 11th International Smart Data and Smart Cities Conference",
    dates: "4–8 October 2027",
    datesNote: "Monday 4 to Friday 8 October",
    city: "Rabat, Morocco",
    hostShort: "IAV Hassan II",
    host: "Institut Agronomique et Vétérinaire Hassan II (IAV Hassan II)",
    address: "Madinat Al Irfane, B.P. 6202, Rabat-Instituts, 10101 Rabat, Morocco",
    // Zoho Mail: contact@ is the mailbox, the other three are aliases delivered to it
    emails: {
      contact: "contact@georabat2027.com",          // general questions
      sponsorship: "sponsorship@georabat2027.com",  // sponsors and exhibitors
      program: "program@georabat2027.com",          // papers, ConfTool, workshops, programme
      registration: "registration@georabat2027.com" // registration, payment, invoices, invitation letters
    },
    conftool: "https://www.conftool.org/3dgeoinfo-sdsc2027/", // TBC – create the ConfTool instance
    conftoolOpen: false, // set to true once the ConfTool instance exists: the ConfTool buttons and links then appear
    hashtag: "#GeoRabat2027",
    // Map centre for the venue (approximate – adjust if needed)
    map: { lat: 33.9784, lon: -6.8639, zoom: 15 }
  },

  /* ---------- Key deadlines (TBC – seeded from Sofia 2026 + 1 year) ---------- */
  // true: the pages say once that the deadlines are provisional. false: only dates with tbc: true get a TBC tag.
  deadlinesProvisional: true,
  deadlines: [
    { label: "Abstract submission (extended abstracts)", date: "9 April 2027", tbc: true },
    { label: "Full paper submission (ISPRS Annals track)", date: "9 April 2027", tbc: true },
    { label: "Notification of acceptance", date: "18 June 2027", tbc: true },
    { label: "Early-bird registration closes", date: "20 July 2027", tbc: true },
    { label: "Camera-ready papers", date: "23 July 2027", tbc: true },
    { label: "Author registration deadline", date: "6 September 2027", tbc: true },
    { label: "Workshops & tutorials (Day 1)", date: "Monday 4 October 2027" },
    { label: "Conference", date: "Monday 4 to Friday 8 October 2027" }
  ],

  /* ---------- Topics ---------- */
  topics: {
    common: [
      "3D/4D data acquisition and sensing technologies",
      "BIM–GIS integration",
      "Urban digital twins",
      "Smart cities and geospatial data infrastructures",
      "GeoAI: machine learning for urban and 3D data",
      "Standards, interoperability and open data (CityGML, CityJSON, IFC, OGC APIs)"
    ],
    geoinfo: [
      "3D/4D data collection: laser scanning, photogrammetry, UAV and mobile mapping",
      "Point cloud processing, classification and 3D reconstruction",
      "3D data modelling, generalisation and level of detail",
      "Data quality, validation, metadata and provenance",
      "3D data management, spatial databases and indexing",
      "Information fusion of 3D, BIM, IoT and remote-sensing data",
      "Semantic enrichment, ontologies and knowledge graphs",
      "3D visualisation, virtual, augmented and mixed reality",
      "Indoor modelling, indoor and multimodal navigation",
      "Underground, utilities and infrastructure modelling",
      "3D cadastre, land administration and legal 3D objects",
      "3D/4D modelling for agriculture, irrigation and water resource management",
      "Rural cadastre and agricultural land administration",
      "Urban digital twins for urban planning, zoning and building regulation control",
      "3D urban morphology and spatial indicators for urban planning",
      "Applications: urban planning, agriculture, water, energy, noise, flood and disaster management, facility management, cultural heritage"
    ],
    sdsc: [
      "GIS, urban informatics and ICT for smart cities",
      "Data science and city analytics",
      "Mobility, people-flow and transportation data",
      "Citizen participation, crowdsourcing and volunteered geographic information",
      "Privacy, security and ethics of urban data and digital twins",
      "Open data, urban data platforms and city dashboards",
      "Sensor networks, IoT and real-time city monitoring",
      "Disaster, risk and resilience management",
      "Artificial intelligence and machine learning for urban systems",
      "Drones and remote monitoring of the city",
      "Smart homes, smart buildings and smart districts",
      "Energy efficiency, net-zero and climate-neutral cities",
      "Circular economy and sustainable urban development",
      "Smart transportation, autonomous systems and smart logistics",
      "Spatio-temporal analysis and urban modelling",
      "Urban health, wellbeing and the 15-minute city",
      "Water, solar energy and climate adaptation in cities: scarcity, urban heat and urban growth monitoring",
      "Data governance, participatory digital twins and smart city solutions in data-scarce environments"
    ]
  },

  /* ---------- Committees ---------- */
  chairs: [
    { role: "General Chair", name: "To be announced", affiliation: "IAV Hassan II, Morocco", photo: "" },
    { role: "3D GeoInfo Co-Chair", name: "To be announced", affiliation: "ISPRS, 3D GeoInfo", photo: "" },
    { role: "SDSC Co-Chair", name: "To be announced", affiliation: "Urban Data Management Society (UDMS)", photo: "" }
  ],
  organisingCommittee: [
    { name: "Rafika Hajji", affiliation: "IAV Hassan II, Morocco" },
    { name: "Imane Meliana", affiliation: "IAV Hassan II, Morocco" },
    { name: "Nabil El Barhoumi", affiliation: "IAV Hassan II, Morocco" },
    { name: "Houda Harmouche", affiliation: "IAV Hassan II, Morocco" },
    { name: "Salma El Kachtouli", affiliation: "IAV Hassan II, Morocco" },
    { name: "Ayman El Jabari", affiliation: "IAV Hassan II, Morocco" },
    { name: "Hafsa Mesbah", affiliation: "IAV Hassan II, Morocco" },
    { name: "Yassir Amdini", affiliation: "IAV Hassan II, Morocco" },
    { name: "Imane Jeddoub", affiliation: "University of Liège, Belgium" },
    { name: "Hiba Doi", affiliation: "TU Delft, Netherlands" },
    { name: "Chaimaa Delasse", affiliation: "Nantes, France" },
    { name: "Khaoula Kanna", affiliation: "TUM, Germany" },
    { name: "Sara Tetou", affiliation: "SIGMATOP, Morocco" },
    { name: "Badr Ouzougarh", affiliation: "Hamburg, Germany" },
    { name: "Anass Yarroudh", affiliation: "GIM, Belgium" },
    { name: "Mehdi Kanna", affiliation: "Hamburg, Germany" }
  ],
  scientificCommittee: [
    { name: "Soheil Sabri", affiliation: "University of Central Florida, USA" },
    { name: "Mohamed Essaaidi", affiliation: "ENSIAS, Mohammed V University, Morocco" },
    { name: "Imane Jeddoub", affiliation: "University of Liège, Belgium" },
    { name: "Khalid Zine-Dine", affiliation: "Faculty of Sciences Rabat, Morocco" },
    { name: "Tania Landes", affiliation: "INSA Strasbourg, France" },
    { name: "Abderrazzaq Kharroubi", affiliation: "University of Liège, Belgium" },
    { name: "Hélène Macher", affiliation: "INSA Strasbourg, France" }
  ],

  /* ---------- Keynotes & workshops ---------- */
  keynotes: [
    { name: "Prof. Soheil Sabri", affiliation: "Director of the Urban Digital Twin Lab at SMST, University of Central Florida, USA", talk: "", photo: "assets/img/speakers/soheil-sabri.jpg" },
    { name: "Prof. Youness Dehbi", affiliation: "Professor of Computational Methods, Head of the Computational Methods Lab (CML), HafenCity University Hamburg, Germany", talk: "", photo: "assets/img/speakers/youness-dehbi.jpg" },
    { name: "Prof. Mohamed Essaaidi", affiliation: "Professor at ENSIAS, Mohammed V University in Rabat, Morocco", talk: "", photo: "assets/img/speakers/mohamed-essaaidi.jpg" }
  ],
  workshops: [
    {
      title: "Call for workshops and tutorials",
      chairs: "Open call",
      description: "Proposals for half-day or full-day workshops and hands-on tutorials on Day 1 (Monday 4 October) are welcome. Send a one-page proposal (title, organisers, format, expected audience) to program@georabat2027.com.",
      tbc: true
    }
  ],

  /* ---------- Draft programme (structure only – TBC) ---------- */
  programme: [
    {
      day: "Day 1", date: "Mon 4 Oct", label: "Workshops & tutorials",
      items: [
        { time: "09:00–12:30", title: "Workshops and tutorials (morning)", where: "IAV Hassan II" },
        { time: "12:30–14:00", title: "Lunch", where: "" },
        { time: "14:00–17:30", title: "Workshops and tutorials (afternoon)", where: "IAV Hassan II" },
        { time: "17:30–19:00", title: "Early registration", where: "Registration desk" }
      ]
    },
    {
      day: "Day 2", date: "Tue 5 Oct", label: "3D GeoInfo",
      items: [
        { time: "08:30–09:30", title: "Registration", where: "Registration desk" },
        { time: "09:30–10:00", title: "Opening ceremony", where: "Main auditorium" },
        { time: "10:00–11:00", title: "Keynote 1", where: "Main auditorium" },
        { time: "11:30–13:00", title: "Parallel sessions: 3D data acquisition & reconstruction; 3D data management", where: "Rooms A & B" },
        { time: "14:00–15:30", title: "Parallel sessions: BIM–GIS integration; Semantic enrichment & GeoAI", where: "Rooms A & B" },
        { time: "16:00–17:30", title: "Parallel sessions: 3D visualisation & XR; Applications", where: "Rooms A & B" },
        { time: "19:00", title: "Welcome reception", where: "TBC" }
      ]
    },
    {
      day: "Day 3", date: "Wed 6 Oct", label: "Joint day",
      items: [
        { time: "09:00–10:00", title: "Keynote 2", where: "Main auditorium" },
        { time: "10:30–12:30", title: "Common session: Urban digital twins for African and Mediterranean cities", where: "Main auditorium" },
        { time: "14:00–15:30", title: "Panel: GeoAI-ready smart cities", where: "Main auditorium" },
        { time: "16:00–17:30", title: "Government, industry & sponsor session", where: "Main auditorium" },
        { time: "20:00", title: "Gala dinner", where: "TBC" }
      ]
    },
    {
      day: "Day 4", date: "Thu 7 Oct", label: "SDSC",
      items: [
        { time: "09:00–10:00", title: "Keynote 3", where: "Main auditorium" },
        { time: "10:30–12:30", title: "Parallel sessions: City analytics; Mobility & transportation", where: "Rooms A & B" },
        { time: "13:30–14:30", title: "Poster session", where: "Foyer" },
        { time: "14:30–16:00", title: "Parallel sessions: IoT & monitoring; Energy & net-zero cities", where: "Rooms A & B" },
        { time: "16:30–17:30", title: "Keynote 4", where: "Main auditorium" }
      ]
    },
    {
      day: "Day 5", date: "Fri 8 Oct", label: "SDSC & closing",
      items: [
        { time: "09:00–10:30", title: "Parallel sessions: Citizen participation & open data; Resilience & disaster management", where: "Rooms A & B" },
        { time: "11:00–12:00", title: "Best paper awards & closing ceremony", where: "Main auditorium" }
      ]
    }
  ],

  /* ---------- Accommodation (distances approximate, from IAV Hassan II) ---------- */
  hotels: [
    { name: "Sofitel Rabat Jardin des Roses", area: "Souissi", stars: 5, distance: "≈ 3 km", url: "https://all.accor.com/" },
    { name: "Rabat Marriott Hotel", area: "Souissi", stars: 5, distance: "≈ 3 km", url: "https://www.marriott.com/" },
    { name: "The View Hotel Rabat", area: "Hay Riad", stars: 5, distance: "≈ 3 km", url: "" },
    { name: "Ibis Rabat Agdal", area: "Agdal", stars: 3, distance: "≈ 3 km", url: "https://all.accor.com/" },
    { name: "Le Diwan Rabat MGallery", area: "City centre", stars: 4, distance: "≈ 5 km", url: "https://all.accor.com/" },
    { name: "ONOMO Hotel Rabat Terminus", area: "Rabat Ville station", stars: 4, distance: "≈ 5 km", url: "" },
    { name: "Hôtel Tour Hassan Palace", area: "City centre", stars: 5, distance: "≈ 6 km", url: "" },
    { name: "Riads in the Medina (various)", area: "Medina / Udayas", stars: 0, distance: "≈ 7 km", url: "" }
  ],

  /* ---------- Registration (prices to be announced) ---------- */
  fees: {
    packages: [
      { name: "Joint event (all days)", days: "3D GeoInfo + SDSC" },
      { name: "3D GeoInfo only", days: "Days 2–3" },
      { name: "SDSC only", days: "Days 3–5" }
    ],
    extras: [
      { label: "Accompanying person (social events only)" },
      { label: "Each additional paper (beyond the first)" },
      { label: "Workshop or tutorial on Day 1 (Monday)" }
    ],
    includes: [
      "Access to all sessions of the selected package",
      "Publication of one accepted paper in ISPRS Annals or Archives",
      "Coffee breaks and lunches",
      "Welcome reception (Day 2) and gala dinner (Day 3) for joint and multi-day packages",
      "Conference materials"
    ]
  },

  /* ---------- Sponsorship (final, from the sponsorship dossier of 29 November 2026) ----------
     `values` in each benefit row follow the order of `tiers`. Use "" for "not included". */
  sponsorship: {
    currency: "MAD",
    tiers: [
      { name: "Bronze",   price: "10,000" },
      { name: "Silver",   price: "30,000" },
      { name: "Gold",     price: "60,000" },
      { name: "Platinum", price: "100,000" }
    ],
    benefits: [
      { label: "Full registrations",                      values: ["1", "1", "2", "3"] },
      { label: "Logo on the website",                     values: ["Yes", "Yes", "Yes", "Yes"] },
      { label: "Media and social media",                  values: ["Yes", "Yes", "Yes, plus press", "Yes, plus press"] },
      { label: "Acknowledgement at the opening ceremony", values: ["", "Yes", "Yes", "Yes"] },
      { label: "On-site signage",                         values: ["", "Yes", "Yes", "Yes"] },
      { label: "Promotional screening",                   values: ["", "", "Yes", "Yes"] },
      { label: "Exhibition space",                        values: ["", "", "Yes", "Priority"] },
      { label: "Professional presentation",               values: ["", "", "Yes", "Yes"] },
      { label: "Workshop proposal",                       values: ["", "", "", "Yes"] }
    ],
    // Moments that can be sponsored on their own, outside the four packages
    highlights: ["the gala dinner", "the coffee breaks", "the demonstration spaces", "the welcome desk"],
    contactName: "Prof. Rafika Hajji"
  },

  /* ---------- Logos (put files in assets/img/ and set `logo`) ---------- */
  supporters: [
    { name: "ISPRS", full: "International Society for Photogrammetry and Remote Sensing", url: "https://www.isprs.org/", logo: "" },
    { name: "UDMS", full: "Urban Data Management Society", url: "https://udms.net/", logo: "" },
    { name: "IAV Hassan II", full: "Institut Agronomique et Vétérinaire Hassan II", url: "https://www.iav.ac.ma/", logo: "" },
    { name: "OGC", full: "Open Geospatial Consortium", url: "https://www.ogc.org/", logo: "" }
  ],
  sponsors: [
    // { name: "Company", tier: "Gold", url: "https://…", logo: "assets/img/sponsors/company.png" }
  ],
  journalPartners: [
    { name: "ISPRS International Journal of Geo-Information (MDPI)", note: "special issue to be confirmed", url: "https://www.mdpi.com/journal/ijgi" },
    { name: "Geomatics (MDPI)", note: "special issue to be confirmed", url: "https://www.mdpi.com/journal/geomatics" }
  ],

  /* ---------- Past editions (Previous editions table and footer) ----------
     label is "City, Country: conferences". Every proceedings link was opened and checked on 10 December 2026. */
  pastEditions: [
    { year: 2026, label: "Sofia, Bulgaria: 21st 3D GeoInfo, 10th SDSC and 14th LADM/3D LA", url: "https://conference.gate-ai.eu/GeoSofia2026/",
      proceedings: [
        { label: "3D GeoInfo, ISPRS Annals XII-4/W1-2026", url: "https://isprs-annals.copernicus.org/articles/XII-4-W1-2026/" },
        { label: "3D GeoInfo, ISPRS Archives L-4/W2-2026", url: "https://isprs-archives.copernicus.org/articles/L-4-W2-2026/" },
        { label: "SDSC, ISPRS Annals XII-4/W2-2026", url: "https://isprs-annals.copernicus.org/articles/XII-4-W2-2026/" },
        { label: "SDSC, ISPRS Archives L-4/W3-2026", url: "https://isprs-archives.copernicus.org/articles/L-4-W3-2026/" }
      ] },
    { year: 2025, label: "Kashiwa, Japan: 20th 3D GeoInfo and 9th SDSC", url: "https://www.csis.u-tokyo.ac.jp/3d_geoinfo_sdsc_2025/overview.html",
      proceedings: [
        { label: "3D GeoInfo, ISPRS Annals X-4/W6-2025", url: "https://isprs-annals.copernicus.org/articles/X-4-W6-2025/" },
        { label: "3D GeoInfo, ISPRS Archives XLVIII-4/W15-2025", url: "https://isprs-archives.copernicus.org/articles/XLVIII-4-W15-2025/" },
        { label: "SDSC, ISPRS Annals X-4/W7-2025", url: "https://isprs-annals.copernicus.org/articles/X-4-W7-2025/" },
        { label: "SDSC, ISPRS Archives XLVIII-4/W16-2025", url: "https://isprs-archives.copernicus.org/articles/XLVIII-4-W16-2025/" }
      ] },
    // The Vigo site is offline; the link goes to its archived copy at the Internet Archive
    { year: 2024, label: "Vigo, Spain: 19th 3D GeoInfo (with EG-ICE)", url: "https://web.archive.org/web/20250815010740/https://3dgeoinfoeg-ice.webs.uvigo.es/",
      proceedings: [
        { label: "ISPRS Annals X-4/W5-2024", url: "https://isprs-annals.copernicus.org/articles/X-4-W5-2024/" },
        { label: "ISPRS Archives XLVIII-4/W11-2024", url: "https://isprs-archives.copernicus.org/articles/XLVIII-4-W11-2024/" }
      ] },
    { year: 2024, label: "Athens, Greece: 8th SDSC", url: "https://tudelft3d.github.io/sdsc2024/",
      proceedings: [
        { label: "ISPRS Annals X-4/W4-2024", url: "https://isprs-annals.copernicus.org/articles/X-4-W4-2024/" },
        { label: "ISPRS Archives XLVIII-4/W10-2024", url: "https://isprs-archives.copernicus.org/articles/XLVIII-4-W10-2024/" }
      ] },
    { year: 2023, label: "Munich, Germany: 18th 3D GeoInfo", url: "https://www.3dgeoinfo.org/3dgeoinfo/",
      proceedings: [
        { label: "Springer, Recent Advances in 3D Geoinformation Science", url: "https://link.springer.com/book/10.1007/978-3-031-43699-4" }
      ] },
    { year: 2022, label: "Sydney, Australia: 17th 3D GeoInfo and 7th SDSC", url: "https://www.sdsc3dgeoinfo.unsw.edu.au/",
      proceedings: [
        { label: "3D GeoInfo, ISPRS Annals X-4/W2-2022", url: "https://isprs-annals.copernicus.org/articles/X-4-W2-2022/" },
        { label: "3D GeoInfo, ISPRS Archives XLVIII-4/W4-2022", url: "https://isprs-archives.copernicus.org/articles/XLVIII-4-W4-2022/" },
        { label: "SDSC, ISPRS Annals X-4/W3-2022", url: "https://isprs-annals.copernicus.org/articles/X-4-W3-2022/" },
        { label: "SDSC, ISPRS Archives XLVIII-4/W5-2022", url: "https://isprs-archives.copernicus.org/articles/XLVIII-4-W5-2022/" }
      ] }
  ]
};
