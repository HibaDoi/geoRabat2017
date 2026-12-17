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
    // Travel map: how to get from the airports and the stations to the campus. The drawing
    // (assets/img/venue-map.svg, made by versions/venue-map/render.py from OpenStreetMap) covers `bounds` and
    // already shows the tram lines, the airport bus and the railway; the pins below are placed over it.
    // `side` puts a label to the left, right (default) or below its pin. `query` is what "Open in Google Maps" searches for.
    map: {
      query: "Institut Agronomique et Vétérinaire Hassan II, Rabat",
      bounds: { west: -6.880, east: -6.735, south: 33.945, north: 34.062 },
      venue: { name: "IAV Hassan II", lat: 33.9772, lon: -6.8654 },
      places: [
        { id: "rba", kind: "airport", name: "Rabat-Salé airport", lat: 34.0356, lon: -6.7480, side: "below" },
        { id: "rabat-ville", kind: "station", name: "Rabat-Ville station", lat: 34.0160, lon: -6.8369 },
        { id: "rabat-agdal", kind: "station", name: "Rabat-Agdal station", lat: 34.0011, lon: -6.8574 },
        { id: "irfane", kind: "tram", name: "Madinat Al Irfane tram stop", lat: 33.98264, lon: -6.86427 }
      ],
      // Journeys: one card each in Travel. Choosing a card lights up its `lines` on the map (bus, tram1, tram2,
      // tram, rail), numbers its steps on the map and frames them. A step's `at` is a place id above or "venue";
      // a step without `at` happens off the map; a step's `options` are listed under it, in order.
      // `modes` are the chips under the title (bus, tram1, tram2, rail, taxi); `lead` is an optional first
      // sentence; `note` an optional last one. From the stations there are three ways to the campus, in this
      // order: tram line 1, a blue petit taxi, a city bus. From Rabat–Salé airport, the airport bus has no substitute.
      journeys: [
        { id: "rba", title: "From Rabat–Salé airport", modes: ["bus", "tram1", "taxi"], lines: ["bus", "tram1"], steps: [
          { at: "rba", text: "Land at Rabat–Salé airport (RBA)." },
          { at: "rabat-ville", text: "Take the airport bus 210 AE to Rabat-Ville station; it goes on to Rabat-Agdal station." },
          { at: "venue", text: "From the station to the campus:", options: [
            "tram line 1 from Rabat-Ville to Madinat Al Irfane, next to the campus",
            "a blue petit taxi, inexpensive and metered",
            "a city bus"
          ] }
        ], note: "The blue petits taxis do not serve the airport; cream grands taxis wait outside the terminal." },
        { id: "cmn", title: "From Casablanca airport", modes: ["rail", "tram1", "taxi"], lines: ["rail", "tram1"], steps: [
          { text: "Land at Casablanca Mohammed V (CMN) and take the train from the airport station to Casa Voyageurs." },
          { at: "rabat-agdal", text: "Change for Rabat-Agdal or Rabat-Ville, about one hour away; the Al Boraq high-speed trains stop at Rabat-Agdal." },
          { at: "venue", text: "From the station to the campus:", options: [
            "tram line 1 from Rabat-Ville to Madinat Al Irfane, next to the campus",
            "a blue petit taxi, inexpensive and metered, under 3 km from Rabat-Agdal",
            "a city bus"
          ] }
        ] },
        { id: "city", title: "Around Rabat", modes: ["tram1", "taxi", "tram2"], lines: ["tram1", "tram2", "tram"],
          lead: "Three ways to the campus: the tram, a blue petit taxi or a city bus.", steps: [
          { at: "rabat-ville", text: "Tram line 1 crosses the city centre and stops in front of Rabat-Ville station." },
          { at: "irfane", text: "It ends at Madinat Al Irfane, next to the campus." }
        ], note: "Tram line 2 also links Rabat and Salé. Petits taxis are inexpensive and metered." }
      ]
    }
  },

  /* ---------- Key deadlines (months only until the exact dates are set) ---------- */
  // true: the pages say once that the deadlines are provisional. false: only dates with tbc: true get a TBC tag.
  deadlinesProvisional: true,
  deadlines: [
    { label: "Abstract submission (extended abstracts)", date: "April 2027", tbc: true },
    { label: "Full paper submission (ISPRS Annals track)", date: "April 2027", tbc: true },
    { label: "Notification of acceptance", date: "June 2027", tbc: true },
    { label: "Early-bird registration closes", date: "July 2027", tbc: true },
    { label: "Camera-ready papers", date: "July 2027", tbc: true },
    { label: "Author registration deadline", date: "September 2027", tbc: true },
    { label: "Conference", date: "Monday 4 to Friday 8 October 2027" }
  ],

  /* ---------- Topics ---------- */
  // Topics: drawn as two overlapping circles (3D GeoInfo, Smart Data and Smart Cities; the shared topics in the
  // overlap). `short` is the name on the tag; `text` is the full wording shown when the tag is chosen.
  topics: {
    common: [
      { short: "3D/4D sensing", text: "3D/4D data acquisition and sensing technologies" },
      { short: "BIM–GIS", text: "BIM–GIS integration" },
      { short: "Urban digital twins", text: "Urban digital twins" },
      { short: "Data infrastructures", text: "Smart cities and geospatial data infrastructures" },
      { short: "GeoAI", text: "GeoAI: machine learning for urban and 3D data" },
      { short: "Standards and open data", text: "Standards, interoperability and open data (CityGML, CityJSON, IFC, OGC APIs)" }
    ],
    geoinfo: [
      { short: "3D/4D data collection", text: "3D/4D data collection: laser scanning, photogrammetry, UAV and mobile mapping" },
      { short: "Point clouds and reconstruction", text: "Point cloud processing, classification and 3D reconstruction" },
      { short: "Modelling and level of detail", text: "3D data modelling, generalisation and level of detail" },
      { short: "Data quality and provenance", text: "Data quality, validation, metadata and provenance" },
      { short: "3D data management", text: "3D data management, spatial databases and indexing" },
      { short: "Fusion of 3D, BIM and IoT", text: "Information fusion of 3D, BIM, IoT and remote-sensing data" },
      { short: "Semantics and knowledge graphs", text: "Semantic enrichment, ontologies and knowledge graphs" },
      { short: "Visualisation, VR and AR", text: "3D visualisation, virtual, augmented and mixed reality" },
      { short: "Indoor navigation", text: "Indoor modelling, indoor and multimodal navigation" },
      { short: "Underground and utilities", text: "Underground, utilities and infrastructure modelling" },
      { short: "3D cadastre", text: "3D cadastre, land administration and legal 3D objects" },
      { short: "Agriculture and water in 3D", text: "3D/4D modelling for agriculture, irrigation and water resource management" },
      { short: "Rural cadastre", text: "Rural cadastre and agricultural land administration" },
      { short: "Twins for urban planning", text: "Urban digital twins for urban planning, zoning and building regulation control" },
      { short: "Urban morphology", text: "3D urban morphology and spatial indicators for urban planning" },
      { short: "Applications", text: "Applications: urban planning, agriculture, water, energy, noise, flood and disaster management, facility management, cultural heritage" }
    ],
    sdsc: [
      { short: "Urban informatics", text: "GIS, urban informatics and ICT for smart cities" },
      { short: "City analytics", text: "Data science and city analytics" },
      { short: "Mobility and people flow", text: "Mobility, people-flow and transportation data" },
      { short: "Citizen participation", text: "Citizen participation, crowdsourcing and volunteered geographic information" },
      { short: "Privacy and ethics", text: "Privacy, security and ethics of urban data and digital twins" },
      { short: "Urban data platforms", text: "Open data, urban data platforms and city dashboards" },
      { short: "Sensors and IoT", text: "Sensor networks, IoT and real-time city monitoring" },
      { short: "Disaster and resilience", text: "Disaster, risk and resilience management" },
      { short: "AI for urban systems", text: "Artificial intelligence and machine learning for urban systems" },
      { short: "Drones over the city", text: "Drones and remote monitoring of the city" },
      { short: "Smart buildings and districts", text: "Smart homes, smart buildings and smart districts" },
      { short: "Net-zero cities", text: "Energy efficiency, net-zero and climate-neutral cities" },
      { short: "Circular economy", text: "Circular economy and sustainable urban development" },
      { short: "Smart transport and logistics", text: "Smart transportation, autonomous systems and smart logistics" },
      { short: "Spatio-temporal modelling", text: "Spatio-temporal analysis and urban modelling" },
      { short: "Urban health", text: "Urban health, wellbeing and the 15-minute city" },
      { short: "Water, heat and climate", text: "Water, solar energy and climate adaptation in cities: scarcity, urban heat and urban growth monitoring" },
      { short: "Data governance", text: "Data governance, participatory digital twins and smart city solutions in data-scarce environments" }
    ]
  },

  /* ---------- Committees ---------- */
  chairs: [
    { role: "General Chair", name: "To be announced", affiliation: "IAV Hassan II, Morocco", photo: "" },
    { role: "3D GeoInfo Co-Chair", name: "To be announced", affiliation: "ISPRS, 3D GeoInfo", photo: "" },
    { role: "SDSC Co-Chair", name: "To be announced", affiliation: "Urban Data Management Society (UDMS)", photo: "" }
  ],
  // A member with a role (for example "Chair") is shown first, set apart, above the list of the others.
  organisingCommittee: [
    { name: "Rafika Hajji", affiliation: "IAV Hassan II, Morocco", role: "Chair", photo: "assets/img/committee/rafika-hajji.jpg" },
    { name: "Sara Tetou", affiliation: "SIGMATOP, Morocco" },
    { name: "Imane Jeddoub", affiliation: "University of Liège, Belgium" },
    { name: "Khaoula Kanna", affiliation: "TUM, Germany" },
    { name: "Hiba Doi", affiliation: "TU Delft, Netherlands" },
    { name: "Chaimaa Delasse", affiliation: "CNRS, IRSTV (FR 2488), France" },
    { name: "Imane Meliana", affiliation: "IAV Hassan II, Morocco" },
    { name: "Nabil El Barhoumi", affiliation: "IAV Hassan II, Morocco" },
    { name: "Houda Harmouche", affiliation: "IAV Hassan II, Morocco" },
    { name: "Salma El Kachtouli", affiliation: "IAV Hassan II, Morocco" },
    { name: "Ayman El Jabari", affiliation: "IAV Hassan II, Morocco" },
    { name: "Hafsa Mesbah", affiliation: "IAV Hassan II, Morocco" },
    { name: "Yassir Amdini", affiliation: "IAV Hassan II, Morocco" },
    { name: "Badr Ouzougarh", affiliation: "Hamburg, Germany" },
    { name: "Anass Yarroudh", affiliation: "GIM, Belgium" },
    { name: "Mehdi Kanna", affiliation: "Hamburg, Germany" }
  ],
  // One alphabetical list (by first name), surnames in capitals: the GeoSofia 2026 committee plus the names added for Rabat.
  // Shown under the credits roll after the number of members.
  scientificReach: "from more than 50 countries",
  scientificCommittee: [
    { name: "Abbas RAJABIFARD", affiliation: "University of Melbourne, Australia" },
    { name: "Abderrazzaq KHARROUBI", affiliation: "University of Liège, Belgium" },
    { name: "Abdoulaye DIAKITE", affiliation: "UNSW, Sydney" },
    { name: "Abdullah ALATTAS", affiliation: "King Abdulaziz University, Saudi Arabia" },
    { name: "Abdullah KARA", affiliation: "Gebze Teknik Üniversitesi, Turkey" },
    { name: "Agung INDRAJIT", affiliation: "Nusantara Capital Authority, Indonesia" },
    { name: "Al-Doori MULHIM", affiliation: "Roads and Transport Authority, UAE" },
    { name: "Alenka POPLIN", affiliation: "Iowa State University, United States of America" },
    { name: "Alessandra DE BENEDICTIS", affiliation: "University of Naples Federico II, Italy" },
    { name: "Ali AIEN", affiliation: "University of Melbourne, Australia" },
    { name: "Alias Abdul RAHMAN", affiliation: "Universiti Teknologi, Malaysia" },
    { name: "Allison KEALY", affiliation: "RMIT, Australia" },
    { name: "Amalia VELASCO", affiliation: "Former Spanish cadastre, Spain" },
    { name: "Andre DA SILVA MANO", affiliation: "University of Twente, Netherlands" },
    { name: "Andrea F.T. CARNEIRO", affiliation: "Universidade Federal de Pernambuco, Brazil" },
    { name: "Andreas DONAUBAUER", affiliation: "Technical University of Munich, Germany" },
    { name: "Andreas GEORGOPOULOS", affiliation: "National Technical University of Athens, Greece" },
    { name: "Andres HERNANDEZ BOLAÑOS", affiliation: "Registro Nacional Costa Rica, Costa Rica" },
    { name: "Angel COLLADO", affiliation: "Colegio Oficial de Ingeniería Geomática y Topográfica, Spain" },
    { name: "Anh Vu VO", affiliation: "University College Dublin, Ireland" },
    { name: "Anka LISEC", affiliation: "University of Ljubljana, Slovenia" },
    { name: "Anthony BECK", affiliation: "Ordnance Survey, UK" },
    { name: "Antony COOPER", affiliation: "CSIR, India" },
    { name: "Aristotelis VARTHOLOMAIOS", affiliation: "University of Thessaly, Greece" },
    { name: "Artur Caldas BRANDÃO", affiliation: "Federal University of Bahia, Republic of El Salvador" },
    { name: "Arturo ARANGUREN", affiliation: "Deneb Latinoamericana, USA" },
    { name: "Asimina DIMARA", affiliation: "Democritus University of Thrace, Greece" },
    { name: "Aurobindo OGRA", affiliation: "University of Johannesburg, South Africa" },
    { name: "Azarakhsh RAFIEE", affiliation: "Delft University of Technology, The Netherlands" },
    { name: "Balamurugan SOUNDARARAJ", affiliation: "UNSW, Australia" },
    { name: "Baris KAZAR", affiliation: "Oracle America Inc, United States" },
    { name: "Bastiaan VAN LOENEN", affiliation: "Delft University of Technology, The Netherlands" },
    { name: "Behnam ATAZADEH", affiliation: "University of Melbourne, Australia" },
    { name: "Ben GORTE", affiliation: "UNSW, Australia" },
    { name: "Bheshem RAMLAL", affiliation: "University of the West Indies, Jamaica" },
    { name: "Binghao LI", affiliation: "UNSW, Australia" },
    { name: "Camilo LEÓN SÁNCHEZ", affiliation: "TU Delft, The Netherlands" },
    { name: "Carlos VIEIRA", affiliation: "Federal University of Santa Catarina, Brazil" },
    { name: "Carmen FEMENIA-RIBERA", affiliation: "Universitat Politècnica de València, Spain" },
    { name: "César CÁRDENAS", affiliation: "Tecnológico de Monterrey in Guadalajara, Mexico" },
    { name: "Chaimaa DELASSE", affiliation: "CNRS, IRSTV (FR 2488), France" },
    { name: "Charalabos IOANNIDIS", affiliation: "National Technical University of Athens, Greece" },
    { name: "Charisse GRIFFITH-CHARLES", affiliation: "The University of the West Indies, St. Augustine, Trinidad and Tobago" },
    { name: "Charl-Thom BAYER", affiliation: "Land Portal Foundation, The Netherlands" },
    { name: "Chiara GARAU", affiliation: "University of Cagliari, Italy" },
    { name: "Christiaan LEMMEN", affiliation: "University of Twente, The Netherlands" },
    { name: "Christina MICKRENSKA", affiliation: "UACEG, Bulgaria" },
    { name: "Christopher Pettit", affiliation: "UNSW, Australia" },
    { name: "Chryssy POTSIOU", affiliation: "NTUA, Greece" },
    { name: "Cidália Costa FONTE", affiliation: "University of Coimbra, Portugal" },
    { name: "Claire ELLUL", affiliation: "University College London, United Kingdom" },
    { name: "Claudia LINDNER", affiliation: "Kadaster, The Netherlands" },
    { name: "Claudine METRAL", affiliation: "University of Geneva, Switzerland" },
    { name: "Claudio PERSELLO", affiliation: "University of Twente, The Netherlands" },
    { name: "Cynthia Changxin WANG", affiliation: "UNSW, Australia" },
    { name: "Danail NEDYALKOV", affiliation: "UACEG, Bulgaria" },
    { name: "Daniel PAEZ", affiliation: "Land Equity International Pty Ltd, Australia" },
    { name: "Daniele TRECCANI", affiliation: "Politecnico di Milano, Italy" },
    { name: "David HESLOP", affiliation: "UNSW, Australia" },
    { name: "Davood SHOJAEI", affiliation: "The University of Melbourne, Australia" },
    { name: "Debaditya AACHARYA", affiliation: "RMIT, Australia" },
    { name: "Debra LAEFER", affiliation: "New York University, USA" },
    { name: "Dessislava PETROVA-ANTONOVA", affiliation: "GATE Institute, Bulgaria" },
    { name: "Dev Raj PAUDYAL", affiliation: "University of Southern Queensland, Australia" },
    { name: "Didier GRIMALDI", affiliation: "Ramon Llull University, Spain" },
    { name: "Diego ERBA", affiliation: "Universidad Nacional del Litoral, Argentina" },
    { name: "Dimitrios KITSAKIS", affiliation: "National Technical University of Athens, Greece" },
    { name: "Dimos PANTAZIS", affiliation: "University of West Attica, Greece" },
    { name: "Dinao TJIA", affiliation: "City of Ekurhuleni, South Africa" },
    { name: "Dionysia Georgia PERPERIDOU", affiliation: "University of West Attica, Greece" },
    { name: "Dong Keun YOON", affiliation: "Yonsei University, South Korea" },
    { name: "Dubravka SLADIĆ", affiliation: "University of Novi Sad, Serbia" },
    { name: "Edward VERBREE", affiliation: "Delft University of Technology, The Netherlands" },
    { name: "Efi DIMOPOULOU", affiliation: "NTUA" },
    { name: "Eftychia KALOGIANNI", affiliation: "Delft University of Technology, The Netherlands" },
    { name: "Ekaterina SENTOVA", affiliation: "UACEG, Bulgaria" },
    { name: "Elena PENEVA", affiliation: "UACEG, Bulgaria" },
    { name: "Elikkos ELIA", affiliation: "Cyprus Department of Lands and Surveys, Cyprus" },
    { name: "Eliseo CLEMENTINI", affiliation: "University of L'Aquila, Italy" },
    { name: "Emmanuel STEFANAKIS", affiliation: "University of Calgary, Canada" },
    { name: "Eric GUILBERT", affiliation: "Université Laval, Canada" },
    { name: "Erik STUBKJÆR", affiliation: "Aalborg University, Denmark" },
    { name: "Erwin FOLMER", affiliation: "University of Twente, The Netherlands" },
    { name: "Eva-Maria UNGER", affiliation: "Kadaster, The Netherlands" },
    { name: "Everton SILVA", affiliation: "UFSC, Brazil" },
    { name: "Farzaneh Dadrass JAVAN", affiliation: "University of Twente, The Netherlands" },
    { name: "Fatih DÖNER", affiliation: "Gümüşhane University, Turkey" },
    { name: "Filip BILJECKI", affiliation: "National University of Singapore, Singapore" },
    { name: "Francesca NOARDO", affiliation: "OGC, Italy" },
    { name: "Francis ROY", affiliation: "Laval University, Canada" },
    { name: "Francisco Henrique OLIVEIRA", affiliation: "Universidade do Estado de Santa Catarina, Brazil" },
    { name: "François BROCHU", affiliation: "Laval University, Canada" },
    { name: "Fredrik ZETTERQUIST", affiliation: "University of Gävle, Sweden" },
    { name: "Fuhu REN", affiliation: "Peking University, China" },
    { name: "Gamze DANE", affiliation: "Eindhoven University of Technology, The Netherlands" },
    { name: "Genoveva VARGAS-SOLAR", affiliation: "CNRS-LIG-LAFMIA, France" },
    { name: "Gerda SCHENNACH", affiliation: "FIG, Austria" },
    { name: "Gergana ANTOVA", affiliation: "UACEG, Bulgaria" },
    { name: "Gerhard NAVRATIL", affiliation: "Vienna University of Technology, Austria" },
    { name: "Gilberto CORSO PEREIRA", affiliation: "Universidade Federal da Bahia, Brazil" },
    { name: "Gilles FALQUET", affiliation: "University of Geneva, Switzerland" },
    { name: "Gilles GESQUIERE", affiliation: "Université Lyon, France" },
    { name: "Giorgio AGUGIARO", affiliation: "TU Delft, The Netherlands" },
    { name: "Giuseppina VACCA", affiliation: "University of Cagliari, Italy" },
    { name: "Gordon JOHNSTON", affiliation: "RICS, UK" },
    { name: "Guilherme LINHEIRA", affiliation: "UDESC, Brazil" },
    { name: "Gyula IVÁN", affiliation: "Lechner Nonprofit Ltd., Hungary" },
    { name: "Halil Ibrahim INAN", affiliation: "Gumushane University, Turkey" },
    { name: "Hans-Christoph GRULER", affiliation: "Leica-Geosystems AG, Switzerland" },
    { name: "Hao WU", affiliation: "UNSW, Australia" },
    { name: "Hélène MACHER", affiliation: "INSA Strasbourg, France" },
    { name: "Hendrik PLOEGER", affiliation: "Delft University of Technology, The Netherlands" },
    { name: "Hervé HALBOUT", affiliation: "HALBOUT Consultants, France" },
    { name: "Hoon HAN", affiliation: "UNSW, Australia" },
    { name: "Hugo LEDOUX", affiliation: "TU Delft, The Netherlands" },
    { name: "Huynh Duc An Son NGUYEN", affiliation: "HafenCity University Hamburg, Germany" },
    { name: "Ihab HIJAZI", affiliation: "Technical University of Munich, Germany" },
    { name: "Imane JEDDOUB", affiliation: "University of Liège, Belgium" },
    { name: "İsmail Rakip KARAŞ", affiliation: "Karabuk University, Turkey" },
    { name: "Israel TAIWO", affiliation: "The Federal Polytechnic Ado-Ekiti, Nigeria" },
    { name: "Ivan KUNCHEV", affiliation: "UACEG, Bulgaria" },
    { name: "Ivana IVANOVA", affiliation: "Curtin University, Australia" },
    { name: "Ivana RECETIN", affiliation: "FGAG, Croatia" },
    { name: "Ivin Amri MUSLIMAN", affiliation: "Universiti Teknologi Malaysia, Malaysia" },
    { name: "Jaap ZEVENBERGEN", affiliation: "University of Twente, The Netherlands" },
    { name: "Jack BARTON", affiliation: "UNSW, Australia" },
    { name: "Jacynthe POULIOT", affiliation: "Universite Laval, Canada" },
    { name: "Jamal JOKAR ARSANJANI", affiliation: "Aalborg University Copenhagen, Denmark" },
    { name: "James KAVANAGH", affiliation: "RICS, UK" },
    { name: "Jan BARES", affiliation: "Czech Republic" },
    { name: "Jan PETERS-ANDERS", affiliation: "Austrian Institute of Technology, Austria" },
    { name: "Jarosław BYDŁOSZ", affiliation: "AGH University of Krakow, Poland" },
    { name: "Javier MORALES", affiliation: "University of Twente, The Netherlands" },
    { name: "Jenny PAULSSON", affiliation: "KTH Royal Institute of Technology, Sweden" },
    { name: "Jernej TEKAVEC", affiliation: "University of Ljubljana, Slovenia" },
    { name: "Jesper PAASCH", affiliation: "University of Gävle, Sweden" },
    { name: "Jesús BALADO FRÍAS", affiliation: "University of Vigo, Spain" },
    { name: "Jian ZUO", affiliation: "The University of Adelaide, Australia" },
    { name: "Jie JIANG", affiliation: "Beijing University of Civil Engineering and Architecture, China" },
    { name: "Jinjin YAN", affiliation: "Harbin Engineering University, China" },
    { name: "Jiyeong LEE", affiliation: "University of Seoul, South Korea" },
    { name: "João Vitor M BRAVO", affiliation: "Federal University of Uberlândia, Brazil" },
    { name: "John GITAU", affiliation: "UN-Habitat" },
    { name: "John KAHIU", affiliation: "UN-Habitat, Kenya" },
    { name: "Johnson SHEN", affiliation: "UNSW Sydney, Australia" },
    { name: "Jörg BLANKENBACH", affiliation: "RWTH Aachen, Germany" },
    { name: "Jorge GIL", affiliation: "Chalmers University of Technology, Sweden" },
    { name: "Jose-Paulo DE ALMEIDA", affiliation: "Universidade de Coimbra, Portugal" },
    { name: "Josip KRIŽANOVIĆ", affiliation: "University of Zagreb, Croatia" },
    { name: "Jung Hoon LEE", affiliation: "Yonsei Uni, South Korea" },
    { name: "Jungsup UM", affiliation: "Kyungpook National University, South Korea" },
    { name: "Karel JANECKA", affiliation: "University of West Bohemia, Czech Republic" },
    { name: "Kate FAIRLIE", affiliation: "Land Equity International, Australia" },
    { name: "Katerina ATHANASIOU", affiliation: "National Technical University of Athens, Greece" },
    { name: "Kean Huat SOON", affiliation: "Singapore Land Authority, Singapore" },
    { name: "Kees DE ZEEUW", affiliation: "Esri, The Netherlands" },
    { name: "Ken ARROYO OHORI", affiliation: "TU Delft, Mexico" },
    { name: "Khalid ZINE-DINE", affiliation: "Faculty of Sciences Rabat, Morocco" },
    { name: "Ki-Joune LI", affiliation: "Pusan National University, Korea, Republic of" },
    { name: "Kirsikka RIEKKINEN", affiliation: "Aalto University, Finland" },
    { name: "Kourosh KHOSHELHAM", affiliation: "University of Melbourne, Australia" },
    { name: "Kwabena ASIAMA", affiliation: "University of Twente, The Netherlands" },
    { name: "Lars BODUM", affiliation: "Aalborg University, Denmark" },
    { name: "Lars HARRIE", affiliation: "Lund University, Sweden" },
    { name: "Lee ROBERTS", affiliation: "UNSW, Australia" },
    { name: "Lena HALOUNOVA", affiliation: "Czech Technical University in Prague, Czech Republic" },
    { name: "Léon OLDE SCHOLTENHUIS", affiliation: "University of Twente, Netherlands" },
    { name: "Liane RAMOS", affiliation: "UFSC, Brazil" },
    { name: "Lidia VITANOVA", affiliation: "GATE Institute, Bulgaria" },
    { name: "Linlin GE", affiliation: "UNSW, Australia" },
    { name: "Liu LIU", affiliation: "Tongji University, China" },
    { name: "Lucía Díaz VILARIÑO", affiliation: "Universidade de Vigo, Spain" },
    { name: "Magdalena ANDERSSON", affiliation: "Lantmäteriet, Sweden" },
    { name: "Mahmoud Reza DELAVAR", affiliation: "University of Tehran, Iran" },
    { name: "Marcello La GUARDIA", affiliation: "University of Palermo, Italy" },
    { name: "Marcin KARABIN", affiliation: "Warsaw University of Technology, Poland" },
    { name: "Marco MINGHINI", affiliation: "European Commission - Joint Research Centre, Italy" },
    { name: "Marcos ABREU", affiliation: "UFV, Brazil" },
    { name: "Margatira KOKLA", affiliation: "National Technical University of Athens, Greece" },
    { name: "Marguerite MADDEN", affiliation: "University of Georgia, United States" },
    { name: "Maria Antonia BROVELLI", affiliation: "Politecnico Di Milano, Italy" },
    { name: "Maria Sanchez APARICIO", affiliation: "University of Salamanca, Spain" },
    { name: "Marije LOUWSMA", affiliation: "Cadastre, Land Registry and Mapping Agency, The Netherlands" },
    { name: "Mario MATTHYS", affiliation: "Ghent University, Belgium" },
    { name: "Marisa BALAS", affiliation: "FIG - Commission 7, Mozambique" },
    { name: "Mariya PANTUSHEVA", affiliation: "GATE Institute, Bulgaria" },
    { name: "Markus SEIFERT", affiliation: "Bavarian Administration for Suveying and Cadastre, Germany" },
    { name: "Martijn MEIJERS", affiliation: "Delft University of Technology, Netherlands" },
    { name: "Martin BREUNIG", affiliation: "Karlsruhe Institute of Technology, Germany" },
    { name: "Martin KADA", affiliation: "Technische Universität Berlin, Germany" },
    { name: "Martina BAUCIC", affiliation: "FGAG, Croatia" },
    { name: "Maryam GHODSVALI", affiliation: "Wageningen University and Research, The Netherlands" },
    { name: "Massimo RUMOR", affiliation: "University of Padua, Italy" },
    { name: "Mateus MAGAROTTO", affiliation: "CICS.NOVA Interdisciplinary Centre of Social Science, Portugal" },
    { name: "Matt DUCKHAM", affiliation: "RMIT, Australia" },
    { name: "Matteo CAGLIONI", affiliation: "UMR 7300 ESPACE - Université Côte d'Azur, France" },
    { name: "Matthew NG", affiliation: "UNSW, Australia" },
    { name: "Michael CHOLETTE", affiliation: "QUT, Australia" },
    { name: "Michael SUTHERLAND", affiliation: "University of the West Indies, Jamaica" },
    { name: "Mike HORHAMMER", affiliation: "Oracle, United States" },
    { name: "Mila KOEVA", affiliation: "University of Twente, The Netherlands" },
    { name: "Miodrag ROIĆ", affiliation: "University of Zagreb, Croatia" },
    { name: "Mir MOSTAFAVI", affiliation: "Université Laval, Canada" },
    { name: "Miro GOVEDARICA", affiliation: "University of Novi Sad, Serbia" },
    { name: "Mitko ALEKSANDROV", affiliation: "Institute for Artificial intelligence, Serbia" },
    { name: "Mohamed ESSAAIDI", affiliation: "ENSIAS, Mohammed V University, Morocco" },
    { name: "Mohamed Ridda LAOUAR", affiliation: "TTT" },
    { name: "Mohammad MOJTAHEDI", affiliation: "The University of New South Wales, Australia" },
    { name: "Mohammad TALEAI", affiliation: "UNSW, Australia" },
    { name: "Mohsen KALANTARI", affiliation: "UNSW, Australia" },
    { name: "Moigan JADIDI", affiliation: "York University, Canada" },
    { name: "Monica SESTER", affiliation: "Leibniz university Hannover, Germany" },
    { name: "Monica WACHOWICZ", affiliation: "RMIT, Australia" },
    { name: "Morakot PILOUK", affiliation: "ESRI, USA" },
    { name: "Neeraj DIXIT", affiliation: "SLRB, Bahrain" },
    { name: "Nikola VUČIĆ", affiliation: "University of Zagreb, Croatia" },
    { name: "Nils WALRAVENS", affiliation: "iMinds, SMIT, Vrije Universiteit Brussel" },
    { name: "Ofelia CERVANTES", affiliation: "EDUPROTEC, A.C., Mexico" },
    { name: "Okan YILDIZ", affiliation: "Karadeniz Technical University, Turkey" },
    { name: "Parag WATE", affiliation: "The University of Sheffield, United Kingdom" },
    { name: "Paul Vincent KUPER", affiliation: "Karlsruhe Institute of Technology, Germany" },
    { name: "Pawel BOGUSLAWSKI", affiliation: "Wroclaw University of Environmental and Life Sciences, Poland" },
    { name: "Peter GMELCH", affiliation: "New York University, United States" },
    { name: "Peter van OOSTEROM", affiliation: "Delft University of Technology, The Netherlands" },
    { name: "Petra HELMHOLZ", affiliation: "Curtin University, Australia" },
    { name: "Preston RODRIGUES", affiliation: "HFT-Stuttgart, Germany" },
    { name: "Qing ZHU", affiliation: "Wuhan University, China" },
    { name: "Qishuo GAO", affiliation: "University of New South Wales, Australia" },
    { name: "Rabinra LAMSAL", affiliation: "UNSW, Australia" },
    { name: "Rafika HAJJI", affiliation: "Institut Agronomique et Vétérinaire Hassan II, Morocco" },
    { name: "Regina ORVANANOS", affiliation: "UN-Habitat, Kenya" },
    { name: "Renzhong GUO", affiliation: "Shenzhen China, China" },
    { name: "Riza SUNINDIJO", affiliation: "UNSW Sydney, Australia" },
    { name: "Robert LAURINI", affiliation: "University of Lyon, France" },
    { name: "Robert OLSZEWSKI", affiliation: "Warsaw University of Technology, Poland" },
    { name: "Rod THOMPSON", affiliation: "Delft University of Technology, The Netherlands" },
    { name: "Rohan BENNETT", affiliation: "Swinburne University, Australia" },
    { name: "Roland BILLEN", affiliation: "University of Liege, Belgium" },
    { name: "Rudi STOUFFS", affiliation: "University of Singapore, Singapore" },
    { name: "Rui Pedro JULIAO", affiliation: "NOVA FCSH, Portugal" },
    { name: "Ruihang XIE", affiliation: "Tokyo University, Japan" },
    { name: "Sagi DALYOT", affiliation: "The Technion, Israel" },
    { name: "Samsung LIM", affiliation: "UNSW, Australia" },
    { name: "Sander OUDE ELBERINK", affiliation: "University of Twente, Netherlands" },
    { name: "Sang Ho LEE", affiliation: "Hanbat Nat Uni, South Korea" },
    { name: "Sasa VRANIC", affiliation: "KAJO, Slovakia" },
    { name: "Serena COETZEE", affiliation: "UNU-FLORES, Germany" },
    { name: "Shawn LAFFAN", affiliation: "UNSW, Australia" },
    { name: "Shen YING", affiliation: "Wuhan University, China" },
    { name: "Shengjun TANG", affiliation: "Shenzhen University, China" },
    { name: "Simon HULL", affiliation: "University of Cape Town, South Africa" },
    { name: "Sisi ZLATANOVA", affiliation: "UNSW, Australia" },
    { name: "Siva RAVADA", affiliation: "Oracle" },
    { name: "Soheil SABRI", affiliation: "University of Central Florida, USA" },
    { name: "Solomon NJOGU", affiliation: "Alumni of Technical University of Munich, Germany" },
    { name: "Srinath PERERA", affiliation: "Western Sydney University" },
    { name: "Stela KRIZHOVSKA", affiliation: "UACEG, Bulgaria" },
    { name: "Stelios KRINIDIS", affiliation: "Democritus University of Thrace, Greece" },
    { name: "Stephan NEBIKER", affiliation: "University of Applied Sciences and Arts, Switzerland" },
    { name: "Stephan WINTER", affiliation: "The University of Melbourne, Australia" },
    { name: "Stephen HIRTLE", affiliation: "University of Pittsburgh, United States" },
    { name: "Sudarshan KARKI", affiliation: "Queensland Government, Australia" },
    { name: "Suelynn CHOY", affiliation: "RMIT, Australia" },
    { name: "Sugie LEE", affiliation: "Hanyang University, South Korea" },
    { name: "Sungsu JO", affiliation: "University of New South Wales, Australia" },
    { name: "Sunhyung YOO", affiliation: "University of New South Wales, Australia" },
    { name: "Sunni K. P. KUSHWAHA", affiliation: "Swiss Federal Research Institute, Switzerland" },
    { name: "Susanne BLEISCH", affiliation: "FHNW University of Applied Sciences and Arts, Switzerland" },
    { name: "Tania LANDES", affiliation: "INSA Strasbourg, France" },
    { name: "Tarja MYLLYMÄKI", affiliation: "National Land Survey of Finland, Finland" },
    { name: "Tarun GHAWANA", affiliation: "Integrated Spatial Analytics Consultants, India" },
    { name: "Thomas H. KOLBE", affiliation: "Technical University of Munich, Germany" },
    { name: "Tommy CHAN", affiliation: "QUT" },
    { name: "Trent GULLIVER", affiliation: "Land Information New Zealand, New Zealand" },
    { name: "Trias ADITYA", affiliation: "UGM, Indonesia" },
    { name: "Umit ISIKDAG", affiliation: "Mimar Sinan Fine Arts University, Turkey" },
    { name: "Victor OLONDE", affiliation: "UN-Habitat, Kenya" },
    { name: "Victoria RAUTENBACH", affiliation: "University of Pretoria, South Africa" },
    { name: "Vivian Oliveira FERNANDES", affiliation: "UFBA, Brasil" },
    { name: "Volkan ÇAĞDAŞ", affiliation: "Yildiz Technical University, Turkey" },
    { name: "Volker COORS", affiliation: "HFT Stuttgart, Germany" },
    { name: "Wei LI", affiliation: "Harbin Engineering University, China" },
    { name: "Wei TU", affiliation: "Shenzhen University, China" },
    { name: "Weixiao GAO", affiliation: "Wageningen University & Research, The Netherlands" },
    { name: "Willian Ney CASSOL", affiliation: "Université Laval, Canada" },
    { name: "Xiao Guang ZHOU", affiliation: "Central South University, China" },
    { name: "Yakup Emre CORUHLU", affiliation: "Karadeniz Technical University, Turkey" },
    { name: "Yang YUE", affiliation: "Shenzhen University, China" },
    { name: "Ye SHI", affiliation: "UNSW, Australia" },
    { name: "Yerach DOYTSHER", affiliation: "Technion - Israel Institute of Technology, Israel" },
    { name: "Yi LU", affiliation: "University of New South Wales, Australia" },
    { name: "Yongze SONG", affiliation: "Curtin University, Australia" },
    { name: "Yoshihide SEKIMOTO", affiliation: "Tokyo University, Japan" },
    { name: "Youness DEHBI", affiliation: "HafenCity University Hamburg, Germany" },
    { name: "Yountaik LEEM", affiliation: "Hanbat National University, South Korea" },
    { name: "Yusheng XU", affiliation: "Technical University Munich, Germany" },
    { name: "Zhiyong WANG", affiliation: "South China University of Technology, China" },
    { name: "Zhizhong KANG", affiliation: "China University of Geosciences, China" }
  ],

  /* ---------- Keynotes & workshops ---------- */
  keynotes: [
    { name: "Prof. Soheil Sabri", affiliation: "Director of the Urban Digital Twin Lab at SMST, University of Central Florida, USA", talk: "", photo: "assets/img/speakers/soheil-sabri.jpg?v=2" },
    { name: "Prof. Youness Dehbi", affiliation: "Professor of Computational Methods, Head of the Computational Methods Lab (CML), HafenCity University Hamburg, Germany", talk: "", photo: "assets/img/speakers/youness-dehbi.jpg" },
    { name: "Prof. Mohamed Essaaidi", affiliation: "Professor at ENSIAS, Mohammed V University in Rabat, Morocco", talk: "", photo: "assets/img/speakers/mohamed-essaaidi.jpg?v=2" },
    { name: "Prof. Fabio Remondino", affiliation: "Head of the 3D Optical Metrology (3DOM) unit, Fondazione Bruno Kessler (FBK), Trento, Italy", talk: "", photo: "assets/img/speakers/fabio-remondino.jpg", url: "https://3dom.fbk.eu/people/profile/remondino" }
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
  // Each hotel is a card in Accommodation and a numbered pin on its map (lat/lon from OpenStreetMap; the distance
  // to the venue is worked out from them). url: the hotel's own page. photo: a photo from the hotel's own website
  // (960 by 720), credited to the hotel with photoCredit; the card's Map button turns it into a Google map of
  // the hotel. Without a photo the card shows that Google map straight away.
  hotels: [
    { name: "Sofitel Rabat Jardin des Roses", area: "Souissi", stars: 5, lat: 33.9907, lon: -6.8369, url: "https://sofitel.accor.com/en/hotels/6813.html",
      photo: "assets/img/hotels/sofitel-rabat-jardin-des-roses.jpg", photoCredit: { author: "Sofitel Rabat Jardin des Roses", url: "https://sofitel.accor.com/en/hotels/6813.html" } },
    { name: "Rabat Marriott Hotel", area: "Agdal", stars: 5, lat: 34.0038, lon: -6.8441, url: "https://www.marriott.com/en-us/hotels/rbamc-rabat-marriott-hotel/overview/" },
    { name: "The View Rabat", area: "Hay Riad", stars: 5, lat: 33.955, lon: -6.8673, url: "https://theviewhotels.com/en/our-views/hotel-rabat",
      photo: "assets/img/hotels/the-view-rabat.jpg", photoCredit: { author: "The View Rabat", url: "https://theviewhotels.com/en/our-views/hotel-rabat" } },
    { name: "ibis Rabat Agdal", area: "Agdal", stars: 3, lat: 33.9987, lon: -6.8589, url: "https://all.accor.com/hotel/A0G2/index.en.shtml",
      photo: "assets/img/hotels/ibis-rabat-agdal.jpg", photoCredit: { author: "ibis Rabat Agdal", url: "https://all.accor.com/hotel/A0G2/index.en.shtml" } },
    { name: "Le Diwan Hotel Rabat, MGallery Collection", area: "Hassan, city centre", stars: 4, lat: 34.0176, lon: -6.8279, url: "https://all.accor.com/hotel/2820/index.en.shtml",
      photo: "assets/img/hotels/le-diwan-rabat.jpg", photoCredit: { author: "Le Diwan Hotel Rabat", url: "https://all.accor.com/hotel/2820/index.en.shtml" } },
    { name: "ONOMO Hotel Rabat Terminus", area: "Rabat-Ville station", stars: 4, lat: 34.016, lon: -6.8354, url: "https://www.onomohotels.com/en/hotel/onomo-hotel-rabat-terminus/",
      photo: "assets/img/hotels/onomo-rabat-terminus.jpg", photoCredit: { author: "ONOMO Hotel Rabat Terminus", url: "https://www.onomohotels.com/en/hotel/onomo-hotel-rabat-terminus/" } },
    { name: "Hôtel La Tour Hassan Palace", area: "Hassan, city centre", stars: 5, lat: 34.0196, lon: -6.8298, url: "https://tourhassanpalace.com/en/home/",
      photo: "assets/img/hotels/la-tour-hassan-palace.jpg", photoCredit: { author: "Hôtel La Tour Hassan Palace", url: "https://tourhassanpalace.com/en/home/" } },
    { name: "Riads in the Medina (various)", area: "Medina / Udayas", stars: 0, distance: "≈ 7 km", url: "" }
  ],

  /* ---------- Registration (prices to be announced) ---------- */
  fees: {
    // `track`: which conference the package covers, drawn as the two circles of Topics (both, geoinfo, sdsc)
    packages: [
      { name: "Joint event (all days)", days: "3D GeoInfo + SDSC", track: "both" },
      { name: "3D GeoInfo only", days: "Days 2–3", track: "geoinfo" },
      { name: "SDSC only", days: "Days 3–5", track: "sdsc" }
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
    // `color`: the tier's colour, taken from the logo (camel, the sage of the gardens, the gold of the arch, the
    // teal of the towers). White text sits on it: keep it dark enough (at least 3:1 against white).
    tiers: [
      { name: "Bronze",   price: "10,000",  color: "#8C6B4F" },
      { name: "Silver",   price: "30,000",  color: "#4E7A62" },
      { name: "Gold",     price: "60,000",  color: "#B88038" },
      { name: "Platinum", price: "100,000", color: "#24505E" }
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
    { name: "IAV Hassan II", full: "Institut Agronomique et Vétérinaire Hassan II", url: "https://www.iav.ac.ma/", logo: "" }
  ],
  sponsors: [
    // { name: "Company", tier: "Gold", url: "https://…", logo: "assets/img/sponsors/company.png" }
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
