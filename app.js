(function () {
  "use strict";

  const sites = [
    { id: 1, type: "industrial", area: "airport", acres: 42, building: 0, x: 72, y: 38,
      en: { name: "Airport Industrial Tract", area: "Airport area", type: "Industrial land", utilities: "Water, wastewater, electric nearby", access: "Near Del Rio International Airport", note: "Sample listing for a large industrial tract suited to aviation-adjacent or light manufacturing users." },
      es: { name: "Terreno industrial del aeropuerto", area: "Zona del aeropuerto", type: "Terreno industrial", utilities: "Agua, drenaje y electricidad cercanos", access: "Cerca del Aeropuerto Internacional de Del Rio", note: "Listado de muestra para un terreno industrial amplio, adecuado para usuarios cercanos a la aviación o manufactura ligera." } },
    { id: 2, type: "park", area: "north", acres: 28, building: 0, x: 46, y: 28,
      en: { name: "North Corridor Business Park", area: "North US-90 / US-277", type: "Business park", utilities: "Water, wastewater, electric, fiber", access: "US-90 and US-277", note: "Sample business park with divisible lots for suppliers serving cross-border manufacturing." },
      es: { name: "Parque empresarial del corredor norte", area: "Norte US-90 / US-277", type: "Parque empresarial", utilities: "Agua, drenaje, electricidad y fibra", access: "US-90 y US-277", note: "Parque empresarial de muestra con lotes divisibles para proveedores de la manufactura transfronteriza." } },
    { id: 3, type: "building", area: "bridge", acres: 6, building: 48000, x: 30, y: 62,
      en: { name: "Bridge Corridor Warehouse", area: "International bridge corridor", type: "Existing building", utilities: "Water, wastewater, electric", access: "Route toward the Del Rio International Bridge", note: "Sample 48,000 sq ft warehouse for distribution tied to bridge traffic." },
      es: { name: "Bodega del corredor del puente", area: "Corredor del puente internacional", type: "Edificio existente", utilities: "Agua, drenaje y electricidad", access: "Ruta hacia el Puente Internacional de Del Rio", note: "Bodega de muestra de 48,000 pies cuadrados para distribución ligada al tráfico del puente." } },
    { id: 4, type: "industrial", area: "north", acres: 65, building: 0, x: 58, y: 18,
      en: { name: "North Industrial Acreage", area: "North US-90 / US-277", type: "Industrial land", utilities: "Electric and water at the road", access: "US-277", note: "Sample large tract for a build-to-suit industrial project." },
      es: { name: "Terreno industrial norte", area: "Norte US-90 / US-277", type: "Terreno industrial", utilities: "Electricidad y agua en la carretera", access: "US-277", note: "Terreno amplio de muestra para un proyecto industrial a la medida." } },
    { id: 5, type: "commercial", area: "downtown", acres: 1.2, building: 8500, x: 38, y: 48,
      en: { name: "Downtown Commercial Building", area: "Downtown", type: "Commercial", utilities: "Full city utilities", access: "Downtown Del Rio", note: "Sample commercial building for office, retail or a local business expansion." },
      es: { name: "Edificio comercial del centro", area: "Centro", type: "Comercial", utilities: "Servicios municipales completos", access: "Centro de Del Rio", note: "Edificio comercial de muestra para oficinas, comercio o la expansión de un negocio local." } },
    { id: 6, type: "building", area: "airport", acres: 9, building: 22000, x: 80, y: 52,
      en: { name: "Airport Flex Building", area: "Airport area", type: "Existing building", utilities: "Water, wastewater, electric, fiber", access: "Airport area", note: "Sample flex building for light assembly, training or aviation support." },
      es: { name: "Edificio flexible del aeropuerto", area: "Zona del aeropuerto", type: "Edificio existente", utilities: "Agua, drenaje, electricidad y fibra", access: "Zona del aeropuerto", note: "Edificio flexible de muestra para ensamble ligero, capacitación o apoyo a la aviación." } },
    { id: 7, type: "commercial", area: "bridge", acres: 3.5, building: 0, x: 22, y: 72,
      en: { name: "Bridge Commercial Pad", area: "International bridge corridor", type: "Commercial", utilities: "Water, wastewater, electric", access: "International bridge corridor", note: "Sample commercial site for services that support cross-border trade." },
      es: { name: "Predio comercial del puente", area: "Corredor del puente internacional", type: "Comercial", utilities: "Agua, drenaje y electricidad", access: "Corredor del puente internacional", note: "Sitio comercial de muestra para servicios que apoyan el comercio transfronterizo." } },
    { id: 8, type: "park", area: "airport", acres: 18, building: 0, x: 66, y: 58,
      en: { name: "Eastside Business Park Lots", area: "Airport area", type: "Business park", utilities: "Water, wastewater, electric", access: "East Del Rio", note: "Sample smaller business-park lots for suppliers and local employers." },
      es: { name: "Lotes del parque empresarial este", area: "Zona del aeropuerto", type: "Parque empresarial", utilities: "Agua, drenaje y electricidad", access: "Este de Del Rio", note: "Lotes pequeños de muestra para proveedores y empleadores locales." } }
  ];

  const t = {
    en: {
      skip: "Skip to main content", protoStrong: "Concept prototype",
      protoText: "prepared by DynamicDuo LLC for the Del Rio Economic Development Corporation, RFQ R:2026-107. Not an official DREDC website. Property listings are illustrative samples.",
      brandSub: "Economic Development Corporation", menu: "Menu",
      navSites: "Sites & buildings", navCorridor: "Binational corridor", navData: "Data center", navIncentives: "Incentives", navBusiness: "Local business", navContact: "Talk to DREDC",
      heroEyebrow: "Val Verde County · U.S.–Mexico border · Texas", heroTitle: "Build where the border works for you.",
      heroLead: "Del Rio sits across the Rio Grande from Ciudad Acuña, beside Laughlin Air Force Base and Lake Amistad. Find sites, workforce and incentive information in one place, in English or Spanish.",
      heroCta1: "Find a site or building", heroCta2: "See community data", heroNote: "For site selection consultants, corporate executives, brokers, and local entrepreneurs.",
      heroPanelTitle: "Del Rio at a glance", g1k: "City population, 2020 Census", g2k: "Laughlin AFB direct employees, 2025", g3k: "Manufacturing plants in Ciudad Acuña", g4k: "Two-way trade via the Del Rio bridge", g4v: "$6B+",
      glanceSource: "Sources: U.S. Census Bureau; Texas Comptroller, Texas Military Installations 2025; Texas A&M International University figures reported at the 2026 Ports-to-Plains conference.",
      sitesEyebrow: "Property & site selector", sitesTitle: "Available sites, buildings and business parks",
      sitesLead: "Filter the sample inventory, compare listings side by side, and open a printable sheet for any property. In the production site, DREDC staff manage listings in the CMS, or the selector connects to the property database DREDC already uses.",
      fType: "Property type", optAll: "All types", optIndustrial: "Industrial land", optBuilding: "Existing building", optCommercial: "Commercial", optPark: "Business park",
      fSize: "Minimum size", optAnySize: "Any size", opt5: "5+ acres", opt20: "20+ acres", opt50: "50+ acres",
      fArea: "Area", optAllAreas: "All areas", areaAirport: "Airport area", areaNorth: "North US-90 / US-277", areaBridge: "International bridge corridor", areaDowntown: "Downtown",
      fSearch: "Keyword", searchPh: "Rail, highway, warehouse…", reset: "Reset filters",
      mapTitle: "Schematic map", mapNote: "Illustrative positions only. The production map would use DREDC's GIS or parcel data.",
      compareTitle: "Compare selected properties", compareEmpty: "Select up to three properties to compare them.",
      sample: "Sample listing", acres: "acres", sqft: "sq ft building", details: "View sheet", compare: "Compare",
      results: (n) => n === 1 ? "1 sample property matches" : n + " sample properties match",
      none: "No sample properties match these filters.",
      thName: "Property", thType: "Type", thAcres: "Acres", thBldg: "Building", thArea: "Area",
      corEyebrow: "Binational trade", corTitle: "One economy on two sides of the Rio Grande",
      corLead: "Del Rio and Ciudad Acuña operate as a shared manufacturing and logistics corridor. The Del Rio International Bridge is the commercial crossing, and the Ports-to-Plains corridor links the border north toward Canada.",
      cor1t: "Ciudad Acuña manufacturing", cor1d: "52 manufacturing plants in Ciudad Acuña employ more than 35,000 people. The Del Rio Chamber lists more than 50 maquiladora plants in the Del Rio/Ciudad Acuña area.",
      cor2t: "Del Rio International Bridge", cor2d: "Commercial truck crossings rose 25.47% in September 2026 compared with September 2025, and more than 93,000 trucks crossed between July 2025 and July 2026.",
      cor3t: "Ports-to-Plains corridor", cor3d: "Del Rio is a gateway on the Ports-to-Plains trade corridor, the planned route of future Interstate 27 from the Texas–Mexico border north toward Canada.",
      cor4t: "Laughlin Air Force Base", cor4d: "Laughlin AFB, home of the 47th Flying Training Wing, had 3,231 direct employees in 2025 and an estimated $2.3 billion contribution to the Texas economy.",
      corSource: "Sources: 830 Times, Nov. 10, 2026 (bridge board report); KTSM reporting from the 2026 Ports-to-Plains conference; Del Rio Chamber of Commerce; Texas Comptroller, 2025.",
      dataEyebrow: "Demographics & data center", dataTitle: "Community data site selectors ask for first",
      dataLead: "Each figure shows its source and year. Staff update the numbers in a simple table, and visitors can download a community profile.",
      d1: "Val Verde County population, 2020", d2: "Local labor force, June 2018", d3: "Workers in Ciudad Acuña manufacturing plants", d4: "Average high school graduates per year", d5: "Del Rio International Airport runway, a designated port of entry", d6: "Laughlin AFB contribution to the Texas economy, 2025",
      srcCensus: "U.S. Census Bureau, 2020 Census", srcChamber: "Del Rio Chamber of Commerce", srcKtsm: "2026 Ports-to-Plains conference reporting", srcComp: "Texas Comptroller, 2025",
      profileTitle: "Community profile", profileText: "A downloadable profile collects labor force, employers, utilities, transportation and quality-of-life facts for site selectors.",
      profileBtn: "Download community profile (sample)", profileDone: "Sample profile downloaded. The production file would be maintained by DREDC staff.",
      incEyebrow: "Incentives & financing", incTitle: "Clear answers on programs, eligibility and who to call",
      tabLocal: "Local incentives", tabLoan: "Revolving loan fund", tabState: "State programs", tabTypeb: "Type B projects",
      localText: "DREDC reviews incentive requests from companies that locate, expand or retain jobs in Del Rio. Each request is considered by the DREDC Board and the City Council. Use the application for economic development incentives, then talk with DREDC staff about the project.",
      local1: "Who qualifies: new, expanding and relocating employers, case by case", local2: "How to apply: Application for Economic Development Incentives", local3: "Who to contact: DREDC staff",
      loanText: "The City of Del Rio accepts applications for its USDA Revolving Loan Fund Program, which supports local businesses, entrepreneurs and expansion efforts. Applications are reviewed on a rolling basis.",
      loan1: "Who qualifies: local businesses, entrepreneurs and expanding firms", loan2: "How to apply: USDA RLF business loan application", loan3: "Review: rolling basis",
      stateText: "Texas offers state programs for qualified industries, including grants and financing administered by the state. DREDC can help a company identify which programs fit a project and prepare the request.",
      state1: "Who qualifies: depends on each program", state2: "How to apply: with DREDC guidance",
      typebText: "On May 7, 2022, Del Rio voters approved converting DREDC from a Type A to a Type B economic development corporation. Type B status allows the projects permitted under Type A rules plus others, including quality-of-life improvements. DREDC is funded by a 0.125% local sales and use tax.",
      bizEyebrow: "Local business & entrepreneurs", bizTitle: "Growing a business already in Del Rio",
      bizLead: "Retention, expansion and small-business development are part of DREDC's mission. This section gives local owners a short path to financing, workforce training partners and DREDC staff.",
      biz1: "Start or expand: revolving loan fund and local incentive applications", biz2: "Hire and train: workforce partners including Southwest Texas College career programs",
      biz3: "Quality of life: Lake Amistad National Recreation Area, the historic downtown and Val Verde Winery, the oldest continuously operating winery in Texas",
      lifeTitle: "Why companies stay", life1k: "Laughlin AFB", life1v: "Largest pilot-training base in the Air Force; largest area employer",
      life2k: "Lake Amistad", life2v: "National recreation area on the Rio Grande and Devils River", life3k: "Bilingual community", life3v: "A border community where English and Spanish are everyday languages",
      contactEyebrow: "Site selection request", contactTitle: "Tell DREDC what your project needs",
      contactLead: "Share the basics and DREDC staff can respond with matching sites, data and incentive information. This prototype form does not send anything.",
      qName: "Name", qEmail: "Email", qOrg: "Company or organization", qNeed: "What are you looking for?",
      needSite: "An industrial site or building", needData: "Community or workforce data", needInc: "Incentive or financing information", needLocal: "Help for a local business",
      qMsg: "Project details", qSend: "Send request",
      errTitle: "Please fix the following:", errName: "Enter your name.", errEmail: "Enter a valid email address.",
      sent: "Thank you. This prototype does not send the request. On the live site it would route to DREDC staff.",
      footerNote: "Concept prototype by DynamicDuo LLC for RFQ R:2026-107. Not the official DREDC website.",
      footerA11y: "Built to WCAG 2.1 Level AA: keyboard access, visible focus, labeled controls, and English/Spanish content.",
      printSheet: "Print property sheet", askAbout: "Ask about this property", close: "Close",
      utilities: "Utilities", access: "Access", size: "Size", building: "Building",
      protoLabel: "Prototype notice", navLabel: "Primary", resultsLabel: "Property results", mapLabel: "Schematic map of sample properties", tabsLabel: "Incentive programs",
      mapRiver: "Rio Grande", mapAirport: "Airport", mapDowntown: "Downtown", mapBridge: "Bridge"
    },
    es: {
      skip: "Saltar al contenido principal", protoStrong: "Prototipo conceptual",
      protoText: "preparado por DynamicDuo LLC para la Corporación de Desarrollo Económico de Del Rio, RFQ R:2026-107. No es un sitio oficial de DREDC. Los listados de propiedades son muestras ilustrativas.",
      brandSub: "Corporación de Desarrollo Económico", menu: "Menú",
      navSites: "Sitios y edificios", navCorridor: "Corredor binacional", navData: "Datos", navIncentives: "Incentivos", navBusiness: "Negocios locales", navContact: "Contactar a DREDC",
      heroEyebrow: "Condado de Val Verde · Frontera EE. UU.–México · Texas", heroTitle: "Construya donde la frontera trabaja a su favor.",
      heroLead: "Del Rio está frente a Ciudad Acuña, al otro lado del Río Grande, junto a la Base Aérea Laughlin y el Lago Amistad. Encuentre sitios, fuerza laboral e incentivos en un solo lugar, en inglés o español.",
      heroCta1: "Buscar un sitio o edificio", heroCta2: "Ver datos de la comunidad", heroNote: "Para consultores de selección de sitios, ejecutivos, corredores y emprendedores locales.",
      heroPanelTitle: "Del Rio en cifras", g1k: "Población de la ciudad, Censo 2020", g2k: "Empleos directos en la Base Aérea Laughlin, 2025", g3k: "Plantas manufactureras en Ciudad Acuña", g4k: "Comercio bilateral por el puente de Del Rio", g4v: "Más de $6 mil millones",
      glanceSource: "Fuentes: Oficina del Censo de EE. UU.; Contralor de Texas, instalaciones militares 2025; cifras de Texas A&M International University presentadas en la conferencia Ports-to-Plains 2026.",
      sitesEyebrow: "Selector de propiedades y sitios", sitesTitle: "Sitios, edificios y parques empresariales disponibles",
      sitesLead: "Filtre el inventario de muestra, compare listados y abra una ficha imprimible de cualquier propiedad. En el sitio final, el personal de DREDC administra los listados en el CMS, o el selector se conecta a la base de datos que DREDC ya usa.",
      fType: "Tipo de propiedad", optAll: "Todos los tipos", optIndustrial: "Terreno industrial", optBuilding: "Edificio existente", optCommercial: "Comercial", optPark: "Parque empresarial",
      fSize: "Tamaño mínimo", optAnySize: "Cualquier tamaño", opt5: "5+ acres", opt20: "20+ acres", opt50: "50+ acres",
      fArea: "Zona", optAllAreas: "Todas las zonas", areaAirport: "Zona del aeropuerto", areaNorth: "Norte US-90 / US-277", areaBridge: "Corredor del puente internacional", areaDowntown: "Centro",
      fSearch: "Palabra clave", searchPh: "Carretera, bodega…", reset: "Restablecer filtros",
      mapTitle: "Mapa esquemático", mapNote: "Posiciones ilustrativas. El mapa final usaría el GIS o los datos de parcelas de DREDC.",
      compareTitle: "Comparar propiedades seleccionadas", compareEmpty: "Seleccione hasta tres propiedades para compararlas.",
      sample: "Listado de muestra", acres: "acres", sqft: "pies² de edificio", details: "Ver ficha", compare: "Comparar",
      results: (n) => n === 1 ? "1 propiedad de muestra coincide" : n + " propiedades de muestra coinciden",
      none: "Ninguna propiedad de muestra coincide con estos filtros.",
      thName: "Propiedad", thType: "Tipo", thAcres: "Acres", thBldg: "Edificio", thArea: "Zona",
      corEyebrow: "Comercio binacional", corTitle: "Una economía a ambos lados del Río Grande",
      corLead: "Del Rio y Ciudad Acuña funcionan como un corredor compartido de manufactura y logística. El Puente Internacional de Del Rio es el cruce comercial, y el corredor Ports-to-Plains conecta la frontera hacia el norte con Canadá.",
      cor1t: "Manufactura en Ciudad Acuña", cor1d: "52 plantas manufactureras en Ciudad Acuña emplean a más de 35,000 personas. La Cámara de Comercio de Del Rio registra más de 50 plantas maquiladoras en el área Del Rio/Ciudad Acuña.",
      cor2t: "Puente Internacional de Del Rio", cor2d: "Los cruces de camiones comerciales aumentaron 25.47% en septiembre de 2026 frente a septiembre de 2025, y más de 93,000 camiones cruzaron entre julio de 2025 y julio de 2026.",
      cor3t: "Corredor Ports-to-Plains", cor3d: "Del Rio es una puerta de entrada del corredor comercial Ports-to-Plains, la ruta prevista de la futura Interestatal 27 desde la frontera Texas–México hacia Canadá.",
      cor4t: "Base Aérea Laughlin", cor4d: "La Base Aérea Laughlin, sede del Ala 47 de Entrenamiento de Vuelo, tuvo 3,231 empleos directos en 2025 y una contribución estimada de $2.3 mil millones a la economía de Texas.",
      corSource: "Fuentes: 830 Times, 10 de noviembre de 2026 (informe de la junta del puente); reportaje de KTSM de la conferencia Ports-to-Plains 2026; Cámara de Comercio de Del Rio; Contralor de Texas, 2025.",
      dataEyebrow: "Demografía y centro de datos", dataTitle: "Los datos que los selectores de sitios piden primero",
      dataLead: "Cada cifra muestra su fuente y año. El personal actualiza los números en una tabla sencilla, y los visitantes pueden descargar un perfil de la comunidad.",
      d1: "Población del condado de Val Verde, 2020", d2: "Fuerza laboral local, junio de 2018", d3: "Trabajadores en plantas manufactureras de Ciudad Acuña", d4: "Promedio de graduados de preparatoria por año", d5: "Pista del Aeropuerto Internacional de Del Rio, puerto de entrada designado", d6: "Contribución de la Base Aérea Laughlin a la economía de Texas, 2025",
      srcCensus: "Oficina del Censo de EE. UU., Censo 2020", srcChamber: "Cámara de Comercio de Del Rio", srcKtsm: "Reportaje de la conferencia Ports-to-Plains 2026", srcComp: "Contralor de Texas, 2025",
      profileTitle: "Perfil de la comunidad", profileText: "Un perfil descargable reúne fuerza laboral, empleadores, servicios públicos, transporte y calidad de vida para los selectores de sitios.",
      profileBtn: "Descargar perfil de la comunidad (muestra)", profileDone: "Se descargó el perfil de muestra. El archivo final lo mantendría el personal de DREDC.",
      incEyebrow: "Incentivos y financiamiento", incTitle: "Respuestas claras sobre programas, requisitos y a quién llamar",
      tabLocal: "Incentivos locales", tabLoan: "Fondo de préstamos revolvente", tabState: "Programas estatales", tabTypeb: "Proyectos Tipo B",
      localText: "DREDC revisa solicitudes de incentivos de empresas que se ubican, expanden o conservan empleos en Del Rio. Cada solicitud la consideran la Junta de DREDC y el Concejo Municipal. Use la solicitud de incentivos de desarrollo económico y luego hable con el personal de DREDC sobre el proyecto.",
      local1: "Quién califica: empleadores nuevos, en expansión o que se reubican, caso por caso", local2: "Cómo solicitar: Solicitud de Incentivos de Desarrollo Económico", local3: "A quién contactar: personal de DREDC",
      loanText: "La Ciudad de Del Rio acepta solicitudes para su Programa de Fondo de Préstamos Revolvente del USDA, que apoya a negocios locales, emprendedores y expansiones. Las solicitudes se revisan de forma continua.",
      loan1: "Quién califica: negocios locales, emprendedores y empresas en expansión", loan2: "Cómo solicitar: solicitud de préstamo comercial USDA RLF", loan3: "Revisión: continua",
      stateText: "Texas ofrece programas estatales para industrias calificadas, incluidos subsidios y financiamiento administrados por el estado. DREDC puede ayudar a identificar qué programas corresponden a un proyecto y a preparar la solicitud.",
      state1: "Quién califica: depende de cada programa", state2: "Cómo solicitar: con la orientación de DREDC",
      typebText: "El 7 de mayo de 2022, los votantes de Del Rio aprobaron convertir DREDC de una corporación de desarrollo económico Tipo A a una Tipo B. El estatus Tipo B permite los proyectos autorizados bajo las reglas Tipo A y otros, incluidas mejoras de calidad de vida. DREDC se financia con un impuesto local sobre ventas y uso de 0.125%.",
      bizEyebrow: "Negocios locales y emprendedores", bizTitle: "Hacer crecer un negocio que ya está en Del Rio",
      bizLead: "La retención, la expansión y el desarrollo de pequeñas empresas son parte de la misión de DREDC. Esta sección da a los dueños locales un camino corto hacia financiamiento, aliados de capacitación y el personal de DREDC.",
      biz1: "Iniciar o expandir: fondo de préstamos revolvente y solicitudes de incentivos locales", biz2: "Contratar y capacitar: aliados de fuerza laboral, incluidos los programas de carrera de Southwest Texas College",
      biz3: "Calidad de vida: el Área Nacional de Recreación Lago Amistad, el centro histórico y Val Verde Winery, la bodega en operación continua más antigua de Texas",
      lifeTitle: "Por qué se quedan las empresas", life1k: "Base Aérea Laughlin", life1v: "La base de entrenamiento de pilotos más grande de la Fuerza Aérea; el mayor empleador del área",
      life2k: "Lago Amistad", life2v: "Área nacional de recreación en el Río Grande y el Río Devils", life3k: "Comunidad bilingüe", life3v: "Una comunidad fronteriza donde el inglés y el español son idiomas cotidianos",
      contactEyebrow: "Solicitud de selección de sitio", contactTitle: "Cuéntele a DREDC qué necesita su proyecto",
      contactLead: "Comparta lo básico y el personal de DREDC puede responder con sitios, datos e incentivos. Este formulario de prototipo no envía nada.",
      qName: "Nombre", qEmail: "Correo electrónico", qOrg: "Empresa u organización", qNeed: "¿Qué está buscando?",
      needSite: "Un sitio o edificio industrial", needData: "Datos de la comunidad o de la fuerza laboral", needInc: "Información de incentivos o financiamiento", needLocal: "Ayuda para un negocio local",
      qMsg: "Detalles del proyecto", qSend: "Enviar solicitud",
      errTitle: "Corrija lo siguiente:", errName: "Escriba su nombre.", errEmail: "Escriba un correo electrónico válido.",
      sent: "Gracias. Este prototipo no envía la solicitud. En el sitio real llegaría al personal de DREDC.",
      footerNote: "Prototipo conceptual de DynamicDuo LLC para la RFQ R:2026-107. No es el sitio oficial de DREDC.",
      footerA11y: "Construido conforme a WCAG 2.1 nivel AA: acceso por teclado, foco visible, controles etiquetados y contenido en inglés y español.",
      printSheet: "Imprimir ficha de la propiedad", askAbout: "Preguntar por esta propiedad", close: "Cerrar",
      utilities: "Servicios", access: "Acceso", size: "Tamaño", building: "Edificio",
      protoLabel: "Aviso de prototipo", navLabel: "Principal", resultsLabel: "Resultados de propiedades", mapLabel: "Mapa esquemático de propiedades de muestra", tabsLabel: "Programas de incentivos",
      mapRiver: "Río Grande", mapAirport: "Aeropuerto", mapDowntown: "Centro", mapBridge: "Puente"
    }
  };

  let lang = "en";
  const compared = new Set();
  let activeId = null;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function L(site) { return site[lang]; }

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    const dict = t[lang];
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof dict[key] === "string") el.textContent = dict[key];
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key]) el.setAttribute("aria-label", dict[key]);
    });
    $$(".lang__btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.title = lang === "es"
      ? "Corporación de Desarrollo Económico de Del Rio — Concepto de selección de sitios | DynamicDuo LLC"
      : "Del Rio Economic Development Corporation — Site Selection Concept | DynamicDuo LLC";
    render();
    try { localStorage.setItem("dredc-lang", lang); } catch (e) {}
  }

  function matches(site) {
    const type = $("#fType").value;
    const size = Number($("#fSize").value);
    const area = $("#fArea").value;
    const q = $("#fSearch").value.trim().toLowerCase();
    if (type !== "all" && site.type !== type) return false;
    if (site.acres < size) return false;
    if (area !== "all" && site.area !== area) return false;
    if (q) {
      const blob = [site.en.name, site.es.name, site.en.note, site.es.note, site.en.access, site.es.access, site.en.type, site.es.type, site.en.area].join(" ").toLowerCase();
      if (!blob.includes(q)) return false;
    }
    return true;
  }

  function fmtBuilding(site) {
    if (!site.building) return "—";
    return site.building.toLocaleString(lang === "es" ? "es-MX" : "en-US") + " " + t[lang].sqft;
  }

  function renderCards(list) {
    const ul = $("#siteCards");
    ul.innerHTML = "";
    if (!list.length) {
      const li = document.createElement("li");
      li.className = "card";
      li.textContent = t[lang].none;
      ul.appendChild(li);
      return;
    }
    list.forEach((site) => {
      const d = L(site);
      const li = document.createElement("li");
      li.className = "card" + (activeId === site.id ? " is-active" : "");
      li.id = "card-" + site.id;
      li.innerHTML =
        '<div class="card__top"><div><p class="sample">' + t[lang].sample + '</p><h3></h3></div><span class="tag"></span></div>' +
        '<p class="meta"><span class="m-acres"></span><span class="m-bldg"></span><span class="m-area"></span></p>' +
        '<p class="m-note"></p>' +
        '<div class="card__actions"><button type="button" class="btn btn--ghost btn--small js-open"></button>' +
        '<label class="check"><input type="checkbox" class="js-compare"> <span></span></label></div>';
      li.querySelector("h3").textContent = d.name;
      li.querySelector(".tag").textContent = d.type;
      li.querySelector(".m-acres").textContent = site.acres + " " + t[lang].acres;
      li.querySelector(".m-bldg").textContent = site.building ? fmtBuilding(site) : "";
      li.querySelector(".m-area").textContent = d.area;
      li.querySelector(".m-note").textContent = d.note;
      const open = li.querySelector(".js-open");
      open.textContent = t[lang].details;
      open.setAttribute("aria-label", t[lang].details + ": " + d.name);
      open.addEventListener("click", () => openDialog(site.id));
      const cb = li.querySelector(".js-compare");
      cb.checked = compared.has(site.id);
      cb.setAttribute("aria-label", t[lang].compare + ": " + d.name);
      li.querySelector(".check span").textContent = t[lang].compare;
      cb.addEventListener("change", () => {
        if (cb.checked) {
          if (compared.size >= 3) { cb.checked = false; return; }
          compared.add(site.id);
        } else compared.delete(site.id);
        renderCompare();
      });
      ul.appendChild(li);
    });
  }

  function renderMap(list) {
    const map = $("#siteMap");
    map.innerHTML = "";
    const river = document.createElement("div");
    river.className = "map__river";
    river.setAttribute("aria-hidden", "true");
    map.appendChild(river);
    const labels = [
      [t[lang].mapRiver, "8%", "84%"],
      [t[lang].mapAirport, "78%", "8%"],
      [t[lang].mapDowntown, "34%", "40%"],
      [t[lang].mapBridge, "6%", "70%"]
    ];
    labels.forEach(([text, left, top]) => {
      const s = document.createElement("span");
      s.className = "map__label";
      s.style.left = left; s.style.top = top;
      s.textContent = text;
      s.setAttribute("aria-hidden", "true");
      map.appendChild(s);
    });
    const visible = new Set(list.map((s) => s.id));
    sites.forEach((site) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pin" + (activeId === site.id ? " is-active" : "");
      b.style.left = site.x + "%";
      b.style.top = site.y + "%";
      b.hidden = !visible.has(site.id);
      b.setAttribute("aria-pressed", String(activeId === site.id));
      b.setAttribute("aria-label", site.id + " " + L(site).name);
      b.innerHTML = "<span>" + site.id + "</span>";
      b.addEventListener("click", () => {
        activeId = site.id;
        render();
        const card = document.getElementById("card-" + site.id);
        if (card) card.scrollIntoView({ block: "nearest", behavior: "smooth" });
        openDialog(site.id);
      });
      map.appendChild(b);
    });
  }

  function renderCompare() {
    const box = $("#compareTable");
    const chosen = sites.filter((s) => compared.has(s.id));
    if (!chosen.length) {
      box.innerHTML = "<p>" + t[lang].compareEmpty + "</p>";
      return;
    }
    const rows = chosen.map((s) => {
      const d = L(s);
      return "<tr><th scope=\"row\">" + escapeHtml(d.name) + "</th><td>" + escapeHtml(d.type) + "</td><td>" + s.acres + "</td><td>" + escapeHtml(s.building ? fmtBuilding(s) : "—") + "</td><td>" + escapeHtml(d.area) + "</td></tr>";
    }).join("");
    box.innerHTML = '<div class="table-scroll" tabindex="0" role="region" aria-label=\" + t[lang].compareTitle + \"><table><thead><tr><th scope="col">' + t[lang].thName + '</th><th scope="col">' + t[lang].thType + '</th><th scope="col">' + t[lang].thAcres + '</th><th scope="col">' + t[lang].thBldg + '</th><th scope="col">' + t[lang].thArea + '</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function render() {
    const list = sites.filter(matches);
    $("#resultsCount").textContent = list.length ? t[lang].results(list.length) : t[lang].none;
    renderCards(list);
    renderMap(list);
    renderCompare();
  }

  let lastFocus = null;
  function openDialog(id) {
    const site = sites.find((s) => s.id === id);
    if (!site) return;
    activeId = id;
    const d = L(site);
    $("#dialogTitle").textContent = d.name;
    $("#dialogBody").innerHTML =
      '<p class="sample">' + t[lang].sample + "</p><p>" + escapeHtml(d.note) + "</p>" +
      '<dl class="spec">' +
      "<div><dt>" + t[lang].thType + "</dt><dd>" + escapeHtml(d.type) + "</dd></div>" +
      "<div><dt>" + t[lang].thArea + "</dt><dd>" + escapeHtml(d.area) + "</dd></div>" +
      "<div><dt>" + t[lang].size + "</dt><dd>" + site.acres + " " + t[lang].acres + "</dd></div>" +
      "<div><dt>" + t[lang].building + "</dt><dd>" + escapeHtml(site.building ? fmtBuilding(site) : "—") + "</dd></div>" +
      "<div><dt>" + t[lang].utilities + "</dt><dd>" + escapeHtml(d.utilities) + "</dd></div>" +
      "<div><dt>" + t[lang].access + "</dt><dd>" + escapeHtml(d.access) + "</dd></div>" +
      "</dl>";
    const dlg = $("#siteDialog");
    lastFocus = document.activeElement;
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
    $("#dialogClose").focus();
  }
  function closeDialog() {
    const dlg = $("#siteDialog");
    if (dlg.open) dlg.close();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // Menu
  const menuBtn = $("#menuBtn");
  const nav = $("#primaryNav");
  menuBtn.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      menuBtn.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.focus();
    }
  });

  $$(".lang__btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));

  ["fType", "fSize", "fArea"].forEach((id) => $("#" + id).addEventListener("change", render));
  $("#fSearch").addEventListener("input", render);
  $("#resetFilters").addEventListener("click", () => {
    $("#filters").reset();
    render();
    $("#fType").focus();
  });

  // Tabs
  const tabs = $$('[role="tab"]');
  function selectTab(tab) {
    tabs.forEach((tb) => {
      const on = tb === tab;
      tb.setAttribute("aria-selected", String(on));
      tb.tabIndex = on ? 0 : -1;
      $("#" + tb.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      let n = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") n = tabs[0];
      if (e.key === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n); n.focus(); }
    });
  });

  $("#dialogClose").addEventListener("click", closeDialog);
  $("#siteDialog").addEventListener("close", () => { if (lastFocus && lastFocus.focus) lastFocus.focus(); });
  $("#dialogAsk").addEventListener("click", () => closeDialog());
  $("#printSheet").addEventListener("click", () => window.print());

  $("#profileBtn").addEventListener("click", () => {
    const lines = lang === "es"
      ? ["Perfil de la comunidad de Del Rio (muestra)", "Prototipo conceptual de DynamicDuo LLC", "", "Poblacion de Del Rio, Censo 2020: 34,673", "Condado de Val Verde, Censo 2020: 47,586", "Base Aerea Laughlin, empleos directos 2025: 3,231", "Plantas manufactureras en Ciudad Acuna: 52"]
      : ["Del Rio Community Profile (sample)", "Concept prototype by DynamicDuo LLC", "", "Del Rio population, 2020 Census: 34,673", "Val Verde County, 2020 Census: 47,586", "Laughlin AFB direct employees, 2025: 3,231", "Manufacturing plants in Ciudad Acuna: 52"];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = lang === "es" ? "perfil-del-rio-muestra.txt" : "del-rio-community-profile-sample.txt";
    a.click();
    URL.revokeObjectURL(a.href);
    $("#profileStatus").textContent = t[lang].profileDone;
  });

  $("#inquiry").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#qName");
    const email = $("#qEmail");
    const errors = [];
    name.removeAttribute("aria-invalid");
    email.removeAttribute("aria-invalid");
    if (!name.value.trim()) { errors.push({ el: name, msg: t[lang].errName }); name.setAttribute("aria-invalid", "true"); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { errors.push({ el: email, msg: t[lang].errEmail }); email.setAttribute("aria-invalid", "true"); }
    const box = $("#errorSummary");
    const status = $("#formStatus");
    status.textContent = "";
    if (errors.length) {
      box.hidden = false;
      box.innerHTML = "<strong>" + t[lang].errTitle + "</strong><ul>" + errors.map((er) => '<li><a href="#' + er.el.id + '">' + er.msg + "</a></li>").join("") + "</ul>";
      box.focus();
      return;
    }
    box.hidden = true;
    box.innerHTML = "";
    status.textContent = t[lang].sent;
  });

  let saved = "en";
  try { saved = localStorage.getItem("dredc-lang") || "en"; } catch (e) {}
  applyLang(saved === "es" ? "es" : "en");
})();

// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
