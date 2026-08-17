// ============================================================
// DATA.JS – Centralized data for Filip Dusil's personal website
// ============================================================

const DATA = {
  // --- Personal Info ---
  name: "Filip Dusil",
  photo: "images/filip-dusil.jpg", // portrét do sekce "Kdo jsem" (9:16)
  subtitle: {
    cs: "Business Development & Marketing Strategies",
    en: "Business Development & Marketing Strategies",
  },

  // --- Hero Stats (replaces the earnings counter) ---
  heroStats: [
    {
      value: 6,
      suffix: "",
      label: {
        cs: "let se pohybuji v oboru IT & marketingu",
        en: "years in IT & marketing",
      },
    },
    {
      value: 2,
      suffix: "+",
      label: {
        cs: "roky se aktivně věnuji B2B obchodu a tvorbě marketingových strategií",
        en: "years of active B2B sales and marketing strategy",
      },
    },
    {
      value: 15,
      suffix: "+",
      label: {
        cs: "realizovaných projektů",
        en: "delivered projects",
      },
    },
  ],

  // --- Contact ---
  contact: {
    phone: "+420 702 542 677",
    email: "filip.dusil.office@gmail.com",
    calendlyUrl: "https://calendly.com/filip-dusil-office/30min",
    socials: [
      { name: "LinkedIn", url: "https://www.linkedin.com/in/filip-dusil-18099133b/", icon: "linkedin" },
      { name: "Facebook", url: "https://www.facebook.com/filip.dusil.3", icon: "facebook" },
      { name: "Instagram", url: "https://www.instagram.com/_.phillip._d/", icon: "instagram" },
      { name: "TikTok", url: "https://www.tiktok.com/@phillip_dusil", icon: "tiktok" },
    ],
  },

  // --- About Me ---
  about: {
    cs: `Ahoj, jsem Filip. Už při studiích jsem byl vždy člověk, co se snažil dělat něco navíc a chtěl se posouvat. Vždy mě to táhlo ke komunikaci a kreativitě a díky tomu jsem si vybudoval zkušenosti jak v oblasti technologií, tak v obchodu a marketingu. Dokážu přesně to, co dnešní doba s nástupem AI vyžaduje – přizpůsobit se. A navíc mě upřímně baví, když mohu propojovat technologie s lidmi.

PS: Pokud zrovna neřeším business nebo nevytvářím nějakou cool marketingovou strategii, nejspíš mě najdete běhat po horách, sportovat nebo si užívat nějaké super dobrodružství v přírodě.`,
    en: `Hi, I'm Filip. Even back in school, I was always the person trying to do something extra and push myself further. I've always been drawn to communication and creativity, and that's how I built up experience in technology as well as in sales and marketing. I can do exactly what today's world with the rise of AI demands – adapt. And honestly, I love it when I get to connect technology with people.

PS: When I'm not working on business or crafting some cool marketing strategy, you'll probably find me running in the mountains, doing sports, or enjoying a great adventure out in nature.`,
  },

  // --- Focus Areas (cards in "About Me" section) ---
  focusAreas: {
    cs: [
      {
        icon: "🚀",
        title: "Strategie",
        description:
          "Bez jasného plánu nevíte, kam směřujete. Doba, kdy k úspěchu stačilo být dobrý klikač do kampaní, je pryč. Dnes potřebujete komplexní systém, který vaší značce zajistí udržitelný růst – a přesně ten vám pomůžu vybudovat.",
      },
      {
        icon: "🤝",
        title: "Partnerství & Networking",
        description:
          "Baví mě propojovat se se zajímavými lidmi a budovat vztahy. Jedním z mých talentů je schopnost vidět příležitosti a naplno se jich chopit.",
      },
      {
        icon: "📊",
        title: "Analýza & Data",
        description:
          "Data jsou dnes to nejcennější. Bez nich nevidíme, jak si reálně vedeme, ani na koho cílit. Využívám data-driven přístup a na základě přesných dat pak optimalizuji kampaně i procesy.",
      },
      {
        icon: "🌍",
        title: "Expanze na nové trhy",
        description:
          "Baví mě zahraniční trhy a ani v mladém věku jsem se nebál projektů, které jsem vedl na Blízkém východě i napříč celou Evropou. Každá země má svou vlastní kulturu, proto ke každému trhu i člověku přistupuji vždy individuálně.",
      },
    ],
    en: [
      {
        icon: "🚀",
        title: "Strategy",
        description:
          "Without a clear plan, you don't know where you're heading. The days when being good at clicking campaigns together was enough are long gone. Today you need a complete system that gives your brand sustainable growth – and that's exactly what I'll help you build.",
      },
      {
        icon: "🤝",
        title: "Partnerships & Networking",
        description:
          "I love connecting with interesting people and building relationships. One of my talents is spotting opportunities and seizing them fully.",
      },
      {
        icon: "📊",
        title: "Analysis & Data",
        description:
          "Data is the most valuable asset today. Without it, we can't see how we're really doing or who to target. I use a data-driven approach and optimize campaigns and processes based on precise data.",
      },
      {
        icon: "🌍",
        title: "New Market Expansion",
        description:
          "I enjoy foreign markets, and even at a young age I wasn't afraid of the projects I led in the Middle East and across Europe. Every country has its own culture, so I always approach each market – and each person – individually.",
      },
    ],
  },

  // --- Work Experience (chronological – oldest first) ---
  work: [
    {
      title: { cs: "Technik IT", en: "IT Technician" },
      company: "I&C Energo a.s.",
      type: { cs: "Na částečný úvazek", en: "Part-time" },
      start: "2023-01", end: "2024-09",
      location: { cs: "Třebíč · Hybridně", en: "Třebíč · Hybrid" },
      description: {
        cs: "Práce během studia na projektu pro společnost ČEZ. Manipulace s databázemi, tvorba složkových struktur, digitalizace výkresů, tvorba DWG výkresů a programování. V této firmě jsem se především naučil analyticky myslet a pracovat s daty.",
        en: "Part-time work during studies on a project for ČEZ. Database management, folder structure creation, drawing digitalization, DWG drawing creation, and programming. Above all, this role taught me to think analytically and work with data.",
      },
    },
    {
      title: { cs: "Design and Graphic Developer", en: "Design and Graphic Developer" },
      company: "Accord Skylt & Reklam AB",
      type: { cs: "Stáž", en: "Internship" },
      start: "2023-07", end: "2023-08",
      location: { cs: "Švédsko · Na místě", en: "Sweden · On-site" },
      description: {
        cs: "Vývoj grafiky a designu. Práce s Photoshopem, tvorba a tisk log a designů pro různé projekty, editace a vylepšování vizuálního obsahu. Stáž ve Švédsku mi už v mladém věku dala praxi z anglicky mluvící firmy – procvičil jsem si aktivní angličtinu a získal nadhled, jak funguje pracovní prostředí v jiné zemi.",
        en: "Graphics and design development. Working with Photoshop, creating and printing logos and designs for various projects, editing and enhancing visual content. The internship in Sweden gave me early experience in an English-speaking company – I practised active English and gained perspective on how work culture differs abroad.",
      },
    },
    {
      title: { cs: "Programátor junior", en: "Junior Developer" },
      company: "Industrial Engineering Group s.r.o.",
      type: { cs: "Brigádně", en: "Part-time job" },
      start: "2024-09", end: "2024-11",
      location: { cs: "Třebíč · Na místě", en: "Třebíč · On-site" },
      description: {
        cs: "Začínal jsem brigádně jako programátor na vývoji mobilní aplikace v jazyce Java pro velký retailový řetězec Belitex. Díky mé proaktivitě, kdy jsem samostatně vyhledával obchodní příležitosti, mi bylo nabídnuto působit ve firmě jako obchodní manažer.",
        en: "I started as a part-time developer working on a Java mobile app for Belitex, a large retail chain. Thanks to my proactivity – independently spotting business opportunities – I was offered the role of sales manager.",
      },
    },
    {
      title: { cs: "Obchodní manažer", en: "Sales Manager" },
      company: "Industrial Engineering Group s.r.o.",
      type: { cs: "Na smlouvu", en: "Contract" },
      start: "2024-11", end: "2025-03",
      location: { cs: "Třebíč, Brno · Na místě", en: "Třebíč, Brno · On-site" },
      description: {
        cs: "Dostal jsem nelehký úkol – byl jsem rovnou hozen do vody a musel se naučit plavat. S menší databází kontaktů jsem samostatně navolával nové klienty pomocí cold callingu, přestože jsem s obchodem teprve začínal. Řešil jsem zajímavé dotační projekty v hodnotě až desítek milionů korun a už v mladém věku jsem se nebál jednat s CEO a jednateli firem, kteří byli dvakrát starší než já. Následně mi byla do kompetencí svěřena i projektová část.",
        en: "I was thrown straight into deep water and had to learn to swim. Starting with a small contact database, I independently acquired new clients through cold calling – even though I was just starting out in sales. I worked on grant-funded projects worth up to tens of millions of CZK and, despite my young age, wasn't afraid to negotiate with CEOs and company executives twice my age. I was subsequently entrusted with project management responsibilities as well.",
      },
    },
    {
      title: { cs: "Obchodní a projektový manažer", en: "Business & Project Manager" },
      company: "Industrial Engineering Group s.r.o.",
      type: { cs: "Na smlouvu", en: "Contract" },
      start: "2025-03", end: "2025-08",
      location: { cs: "Třebíč, Brno · Na místě", en: "Třebíč, Brno · On-site" },
      description: {
        cs: "Vyhledávání nových klientů, plánování a realizace obchodních schůzek. Hluboké porozumění projektům v oblasti strojírenství, automatizace, digitalizace a IoT. Samostatně jsem vyhledával zahraniční partnery, dále s nimi komunikoval a vyjednával o cenách. Staral jsem se o to, aby menší projekty napříč celou Evropou i na Blízkém východě vůbec mohly proběhnout, včetně organizace instalací IoT zařízení. Byl jsem přitom ve velmi startupovém prostředí rychle rostoucí firmy, kde se každý měsíc něco měnilo. Zároveň jsem byl u zrodu startupu Buylo – dnes už česko-americké firmy, do které zainvestoval Google a která výrazně mění podobu retailového trhu, jak ho známe dnes.",
        en: "New client acquisition, planning and executing business meetings. Deep understanding of engineering, automation, digitalization, and IoT projects. I independently sourced international partners, handled ongoing communication and price negotiations, and made sure smaller projects across Europe and the Middle East could happen at all – including organizing IoT device installations. All of this happened in a very startup-like environment of a fast-growing company where something changed every month. I was also there at the birth of the Buylo startup – today a Czech-American company backed by an investment from Google that is significantly reshaping the retail market as we know it.",
      },
    },
    {
      title: {
        cs: "CSO – strategický marketing & business development",
        en: "CSO – Strategic Marketing & Business Development",
      },
      company: "Cosmoframe",
      companyUrl: "https://www.cosmoframe.com",
      type: { cs: "Na plný úvazek", en: "Full-time" },
      start: "2025-08", end: null,
      location: { cs: "Brno · Hybridně", en: "Brno · Hybrid" },
      description: {
        cs: "V srpnu 2025 jsem se rozhodl položit se do podnikání naplno a společně s kolegy jsme založili studio Cosmoframe. Osobně zastávám největší roli ve strategickém marketingu a business developmentu. Cosmoframe se věnuje kreativnější části tvorby – brand designu a budování značkové identity, kreativě a video editingu.",
        en: "In August 2025, I decided to go all in on business and, together with colleagues, we founded the studio Cosmoframe. I personally take the biggest role in strategic marketing and business development. Cosmoframe focuses on the more creative side of the work – brand design and brand identity, creative work, and video editing.",
      },
    },
    {
      title: { cs: "CEO & zakladatel", en: "CEO & Founder" },
      company: "Roosteo",
      companyUrl: "https://www.roosteo.cz",
      type: { cs: "Na plný úvazek", en: "Full-time" },
      start: "2025-12", end: null,
      location: { cs: "Brno · Hybridně", en: "Brno · Hybrid" },
      description: {
        cs: "V prosinci 2025 jsem založil své druhé studio – Roosteo, které se na rozdíl od kreativního Cosmoframe zaměřuje čistě na výkon. Jako CEO aktivně a samostatně jednám s malými a středně velkými firmami a sám si získávám zakázky. Větší projekty deleguji na tým – celkově spolupracuji s více než 5 lidmi. Řeším celý obchodní i projektový cyklus: od cold callingu přes prezentace, jednání a closing klienta, přes vývoj a vedení projektů až po finální předání, obhájení odvedené práce, udržování vztahů a follow-upy. To vše mě naučilo tvrdou realitu businessu.",
        en: "In December 2025, I founded my second studio – Roosteo, which, unlike the creative Cosmoframe, focuses purely on performance. As CEO, I actively and independently negotiate with small and medium-sized companies and win contracts myself. I delegate larger projects to the team – in total, I collaborate with more than 5 people. I handle the entire sales and project cycle: from cold calling through presentations, negotiations and closing, to development and project leadership, final handover, defending the delivered work, maintaining relationships and follow-ups. All of that taught me the hard reality of business.",
      },
    },
  ],

  // --- Education (chronological – oldest first) ---
  education: [
    {
      title: { cs: "Střední průmyslová škola Třebíč", en: "Technical High School Třebíč" },
      degree: { cs: "Maturitní zkouška, Informatika", en: "High School Diploma, Computer Science" },
      startYear: "2020",
      endYear: "2024",
      startLabel: { cs: "Začátek studia", en: "Started studies" },
      endLabel: { cs: "Maturitní zkouška", en: "Graduation" },
      isCurrent: false,
      description: {
        cs: "Studium na technické škole mi dalo solidní základ v programování, sítích a kyberbezpečnosti. U společných projektů jsem se automaticky ujímal role vedoucího. Kompletně jsem zastřešil maturitní ples – od financování a pronájmu prostor až po security.",
        en: "Technical school gave me a solid foundation in programming, networking, and cybersecurity. I naturally took on leadership roles in group projects. I fully organized the prom – from financing and venue rental to security.",
      },
      milestones: [
        {
          period: { cs: "2023", en: "2023" },
          title: { cs: "Strategický marketing", en: "Strategic Marketing" },
          subtitle: { cs: "Nové zaměření vedle IT", en: "A new focus alongside IT" },
          description: {
            cs: "Od roku 2023 se aktivně věnuji strategickému marketingu – positioningu značky, práci s cílovými skupinami a stavbě kampaní, které dávají smysl v širším obchodním kontextu, ne jen jako jednotlivé výstupy.",
            en: "Since 2023, I have been actively working in strategic marketing – brand positioning, working with target audiences, and building campaigns that make sense in a wider business context, not just as isolated outputs.",
          },
        },
      ],
    },
    {
      title: { cs: "Vysoká škola polytechnická Jihlava", en: "Polytechnic University Jihlava" },
      degree: { cs: "Bakalář (Bc.), Počítačové systémy", en: "Bachelor's (Bc.), Computer Systems Technology" },
      startYear: "2024",
      endYear: "2027",
      startLabel: { cs: "Začátek studia", en: "Started studies" },
      endLabel: { cs: "Očekávané ukončení", en: "Expected graduation" },
      isCurrent: true,
      description: {
        cs: "Během studia informatiky jsem si potvrdil, že čistě vývojářská cesta pro mě není to pravé. Zaměřuji se na podnikové IT a projektové řízení. Studium si doplňuji o znalosti z ekonomiky a obchodu, aktivně se věnuji business developmentu a managementu.",
        en: "During my CS studies, I confirmed that a purely developer path isn't for me. I focus on enterprise IT and project management, complementing my studies with economics and business knowledge, actively pursuing business development and management.",
      },
      // Milestones during studies – rendered between start and end
      milestones: [
        {
          period: { cs: "březen 2026", en: "March 2026" },
          title: { cs: "Business International Week", en: "Business International Week" },
          subtitle: { cs: "IBA Kolding, Dánsko · Erasmus+", en: "IBA Kolding, Denmark · Erasmus+" },
          description: {
            cs: "Díky programu Erasmus+ jsem se samostatně přidal do projektu s partnerskou školou v Dánsku, kde jsem společně s mezinárodními studenty pracoval na zajímavém projektu – jak uvést novou značku produktu na čínský trh. Získal jsem tak nadhled a znalosti o tom, jak funguje business v Asii a jak se liší tamní obchodní chování od toho evropského.",
            en: "Through Erasmus+, I independently joined a project with a partner school in Denmark, where I worked with international students on an interesting challenge – how to launch a new product brand on the Chinese market. It gave me perspective and knowledge of how business works in Asia and how business behaviour there differs from Europe.",
          },
        },
      ],
    },
  ],

  // --- Portfolio Projects ---
  // initials → shown on the card preview (falls back to the name's initials)
  // year     → shown next to the status badge and in the detail modal
  // hasWeb   → set to true together with webUrl to show the "Visit website" button
  projects: [
    {
      name: "LOEWE",
      initials: "LO",
      year: 2025,
      date: "2025-04", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Mezinárodní obchod", "Projektové řízení", "IoT"],
        en: ["International Business", "Project Management", "IoT"],
      },
      detail: {
        cs: "V roli projektově-obchodního manažera jsem přijal náročnou výzvu zajistit kompletní realizaci IoT projektů na Blízkém východě pro klienta Smart-Impulse. Zcela samostatně a s minimem vstupních dat jsem vybudoval síť spolehlivých lokálních partnerů a vyjednal optimální cenové podmínky. Následně jsem na dálku úspěšně zkoordinoval a odřídil end-to-end instalaci chytrých zařízení do butiků LOEWE napříč Saúdskou Arábií, primárně v Rijádu a Džiddě. Projekt byl i přes geografické a logistické výzvy dodán bezchybně a v termínu.",
        en: "As the project and business manager, I took on the demanding challenge of delivering IoT projects in the Middle East for the client Smart-Impulse. Entirely on my own and with minimal input data, I built a network of reliable local partners and negotiated optimal pricing terms. I then remotely coordinated and managed the end-to-end installation of smart devices in LOEWE boutiques across Saudi Arabia, primarily in Riyadh and Jeddah. Despite the geographical and logistical challenges, the project was delivered flawlessly and on time.",
      },
    },
    {
      name: "Dior culture",
      initials: "DC",
      year: 2025,
      date: "2025-05", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Mezinárodní obchod", "Projektové řízení", "IoT"],
        en: ["International Business", "Project Management", "IoT"],
      },
      detail: {
        cs: "Na základě prokazatelné rychlosti, mých exekutivních schopností a úspěšné realizace prodejen v Saúdské Arábii nám klient Smart-Impulse s plnou důvěrou svěřil další prestižní zakázku. Mou rolí bylo zajistit bezproblémový chod implementace IoT technologií do luxusních butiků Dior v Dubaji. Navázal jsem na osvědčené postupy z předchozích fází, úspěšně nasmlouval místní partnery a zajistil precizní vzdálený management celé instalace. Projekt proběhl naprosto hladce a splnil ty nejpřísnější standardy.",
        en: "Based on my proven speed, executive skills, and the successful rollout of the stores in Saudi Arabia, the client Smart-Impulse entrusted us with another prestigious contract. My role was to ensure the smooth implementation of IoT technology in the luxury Dior boutiques in Dubai. I built on the proven procedures from the previous phases, successfully contracted local partners, and ensured precise remote management of the entire installation. The project ran perfectly smoothly and met the strictest standards.",
      },
    },
    {
      name: "Bellitex",
      initials: "BE",
      year: 2025,
      date: "2025-02", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["IT", "UX/UI", "Design"],
        en: ["IT", "UX/UI", "Design"],
      },
      detail: {
        cs: "Pro retailový řetězec Bellitex jsem samostatně navrhl a vyvinul mobilní aplikaci pro platformu Android. Klíčovým prvkem celého projektu byla hluboká integrace zákaznické psychologie do samotného návrhu. Striktně jsem se zaměřil na precizní UX/UI a kreativní design s jasným cílem – dodat produkt, který není pouze vizuálně atraktivní, ale především maximálně intuitivní pro koncové uživatele. Výsledkem je funkční a moderní aplikace, která poskytuje bezproblémový uživatelský zážitek a usnadňuje interakci se značkou.",
        en: "For the retail chain Bellitex, I independently designed and developed a mobile application for the Android platform. A key element of the whole project was deeply integrating customer psychology into the design itself. I focused strictly on precise UX/UI and creative design with one clear goal – to deliver a product that is not only visually attractive, but above all maximally intuitive for end users. The result is a functional, modern app that provides a seamless user experience and makes interacting with the brand easier.",
      },
    },
    {
      name: "Scotland IoT",
      initials: "SI",
      year: 2025,
      date: "2025-06", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Projektové řízení", "Cestování", "IoT"],
        en: ["Project Management", "Travel", "IoT"],
      },
      detail: {
        cs: "V roli projektového manažera jsem kompletně zastřešil realizaci dvou technologických IoT projektů ve Skotsku pro klienta Squaresense. Mým úkolem bylo zajistit nasazení chytrých zařízení do moderní kancelářské budovy v centru Edinburghu a do dalšího komerčního objektu v Aberdeenu. Pro garanci naprosto plynulého průběhu jsem osobně odcestoval do Velké Británie a provedl detailní fyzickou obhlídku obou lokací (site survey). Na základě těchto dat z terénu jsem vybral a zasmluvnil dva spolehlivé lokální partnery. Díky této precizní přípravě na místě proběhla o několik týdnů později samotná instalace technologií rychle a zcela bezchybně.",
        en: "As project manager, I fully oversaw the delivery of two IoT technology projects in Scotland for the client Squaresense. My task was to ensure the deployment of smart devices in a modern office building in central Edinburgh and in another commercial property in Aberdeen. To guarantee a completely smooth process, I personally travelled to the UK and carried out a detailed physical site survey of both locations. Based on this field data, I selected and contracted two reliable local partners. Thanks to this precise on-site preparation, the installation itself went quickly and entirely flawlessly a few weeks later.",
      },
    },
    {
      name: "Portugal IoT",
      initials: "PI",
      year: 2025,
      date: "2025-07", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Projektové řízení", "Mezinárodní obchod", "IoT"],
        en: ["Project Management", "International Business", "IoT"],
      },
      detail: {
        cs: "V návaznosti na předchozí realizace jsem převzal řízení dalšího technologického IoT projektu, tentokrát v Portugalsku. Zcela samostatně jsem provedl rešerši lokálního trhu a úspěšně nasmlouval spolehlivého zahraničního partnera přímo v oblasti Lisabonu. Abychom eliminovali jakákoliv rizika před samotnou realizací, vyjednal jsem s ním a na dálku precizně zkoordinoval provedení detailní obhlídky lokace (site survey). Získaná data nám umožnila perfektně připravit půdu pro finální instalaci.",
        en: "Building on the previous deliveries, I took over the management of another IoT technology project, this time in Portugal. Entirely on my own, I researched the local market and successfully contracted a reliable foreign partner right in the Lisbon area. To eliminate any risks ahead of the delivery itself, I negotiated with them and remotely coordinated a detailed site survey. The data we gathered let us perfectly prepare the ground for the final installation.",
      },
    },
    {
      name: "Iwau - hra reality",
      initials: "IW",
      year: 2026,
      date: "2026-01", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["UX/UI", "Grafika", "Obchod"],
        en: ["UX/UI", "Graphics", "Business"],
      },
      detail: {
        cs: "Jako business developer jsem proaktivně oslovil a úspěšně uzavřel obchodní spolupráci s dynamicky se rozvíjejícím startupem Iwau. Pro jejich nový produkt „hra reality“ jsem následně od základu navrhl kompletní pre-launch webovou prezentaci. Strategicky jsem se zaměřil na úderný prodejní copywriting v kombinaci s vizuálně atraktivním a vysoce intuitivním UX/UI designem. Výsledkem je moderní a přesvědčivá platforma, která efektivně buduje očekávání a připravuje ideální půdu pro úspěšný vstup produktu na trh.",
        en: "As a business developer, I proactively reached out to and successfully closed a partnership with the fast-growing startup Iwau. For their new product “hra reality” (Reality Game), I then designed a complete pre-launch website presentation from the ground up. Strategically, I focused on punchy sales copywriting combined with a visually attractive and highly intuitive UX/UI design. The result is a modern, persuasive platform that effectively builds anticipation and lays the ideal ground for a successful market entry.",
      },
    },
    {
      name: "House 4 Life",
      initials: "HL",
      year: 2026,
      date: "2026-02", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Obchod", "Marketing", "UX/UI"],
        en: ["Business", "Marketing", "UX/UI"],
      },
      detail: {
        cs: "V rámci aktivního B2B developmentu jsem napřímo oslovil společnost House 4 Life, patřící do silného investičního holdingu JK74-hold. Díky pečlivému zmapování jejich obchodních potřeb jsem připravil přesvědčivou strategickou nabídku a úspěšně odřídil cenové vyjednávání, které vedlo k zisku zakázky. Pro klienta jsme následně realizovali kompletní digitální řešení. Navrhli jsme zcela novou brand identitu a vyvinuli moderní webovou platformu s integrovaným administračním panelem na míru pro realitní makléře. Tento projekt položil pevné technologické i vizuální základy pro úspěšný start jejich nové realitní kanceláře na trhu.",
        en: "As part of active B2B development, I directly approached House 4 Life, a company belonging to the strong investment holding JK74-hold. By carefully mapping their business needs, I prepared a persuasive strategic offer and successfully led the price negotiations that won us the contract. We then delivered a complete digital solution for the client. We designed an entirely new brand identity and developed a modern web platform with a custom-built admin panel for real estate agents. The project laid solid technological and visual foundations for the successful market launch of their new real estate agency.",
      },
    },
    {
      name: "P2J - motor-sport",
      initials: "PJ",
      year: 2026,
      date: "2026-04", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: true,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["UX/UI", "Marketing", "Obchod"],
        en: ["UX/UI", "Marketing", "Business"],
      },
      detail: {
        cs: "Na základě prokazatelného úspěchu projektu House 4 Life jsme prohloubili spolupráci s investičním holdingem JK74-hold a získali další strategickou zakázku. Pro značku P2J v současnosti vyvíjíme komplexní digitální ekosystém. Jeho vizuálním jádrem je nový prémiový web s integrovaným e-shopem a online katalogem motocyklů, který je plně provázaný s robustním back-office systémem. Ten jsme navrhli na míru pro mechaniky, prodejce a management s cílem digitalizovat a maximálně zefektivnit řízení servisních zakázek i celého prodejního procesu. Kromě obchodního řízení projektu jsem kompletně zpracoval marketingovou strategii a zajistil precizní přípravu pro blížící se spuštění výkonnostních kampaní.",
        en: "Building on the proven success of the House 4 Life project, we deepened our cooperation with the investment holding JK74-hold and won another strategic contract. For the P2J brand, we are currently developing a comprehensive digital ecosystem. Its visual core is a new premium website with an integrated e-shop and an online motorcycle catalogue, fully connected to a robust back-office system. We designed that system specifically for mechanics, sales staff, and management, with the goal of digitalizing and maximizing the efficiency of service order management and the entire sales process. Besides the commercial management of the project, I fully developed the marketing strategy and ensured precise preparation for the upcoming launch of performance campaigns.",
      },
    },
    {
      name: "Nano-fusion",
      initials: "NF",
      year: 2026,
      date: "2026-03", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Obchod", "Vyjednávání", "Closing"],
        en: ["Business", "Negotiation", "Closing"],
      },
      detail: {
        cs: "Prostřednictvím strategického cold callingu jsem napřímo oslovil společnost Nano-fusion. Na základě detailní analýzy jejich aktuálních obchodních potřeb jsem úspěšně vyjednal a uzavřel prodej komplexního rebrandingu a vývoje nového e-shopu. Po úspěšném podpisu smlouvy jsem exekutivu a technologický vývoj efektivně delegoval na obchodního partnera. Tento případ je čistou ukázkou mých akvizičních, vyjednávacích a komunikačních kompetencí v B2B prodeji, od prvního kontaktu až po úspěšný closing.",
        en: "Through strategic cold calling, I directly approached the company Nano-fusion. Based on a detailed analysis of their current business needs, I successfully negotiated and closed the sale of a complete rebranding and the development of a new e-shop. After signing the contract, I effectively delegated the execution and technical development to a business partner. This case is a pure demonstration of my acquisition, negotiation, and communication skills in B2B sales – from the first contact all the way to a successful closing.",
      },
    },
    {
      name: "Clean & Play",
      initials: "CP",
      year: 2026,
      date: "2026-06", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: true,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Obchod", "Marketing", "UX/UI"],
        en: ["Business", "Marketing", "UX/UI"],
      },
      detail: {
        cs: "Díky cílené B2B akvizici jsem úspěšně oslovil a uzavřel obchodní spolupráci se společností Clean & Play. V současné době pro klienta navrhujeme a vyvíjíme vysoce konverzní prodejní web, který je úzce provázán s komplexní marketingovou strategií. Projekt se aktuálně nachází ve fázi intenzivních příprav, kdy nastavujeme výkonnostní a prodejní trychtýře tak, abychom v nadcházejících měsících maximalizovali konverze a zajistili klientovi mimořádně silný nástup do nové hlavní sezóny.",
        en: "Through targeted B2B acquisition, I successfully approached and closed a partnership with the company Clean & Play. We are currently designing and developing a high-converting sales website for the client, closely tied to a comprehensive marketing strategy. The project is in a phase of intensive preparation, where we are setting up performance and sales funnels so that in the coming months we can maximize conversions and give the client an exceptionally strong start to the new main season.",
      },
    },
    {
      name: "AquaCare",
      initials: "AC",
      year: 2026,
      date: "2026-08", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: true,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Branding", "Video produkce", "Social Media"],
        en: ["Branding", "Video Production", "Social Media"],
      },
      // Structured case study – rendered as blocks in the detail modal
      sections: {
        cs: [
          {
            heading: "Cíl projektu",
            body: "AquaCare jsme nezačali stavět na výkonu, ale na značce. Cílem je vybudovat nejsilnější brand v oboru moderní cestou — přes obsah, který si lidé zapamatují, ne přes výkonnostní kampaně.",
          },
          {
            heading: "Moje role",
            body: [
              "Kreativní koncept a scénáře jednotlivých videí",
              "Plánování natáčecích dnů a režie na place",
              "Střih, postprodukce a finální zpracování",
              "Správa sociálních sítí a obsahová strategie",
            ],
          },
          {
            heading: "Očekávaný výsledek",
            body: "Výrazný růst dosahů a sledovanosti — a především značka, která v konzervativním oboru působí moderně a odlišuje se. Mladé rostoucí firmě stavíme povědomí, o které se dá opřít další růst.",
          },
        ],
        en: [
          {
            heading: "Project goal",
            body: "With AquaCare, we did not start from performance, but from the brand. The goal is to build the strongest brand in the field the modern way — through content people remember, not through performance campaigns.",
          },
          {
            heading: "My role",
            body: [
              "Creative concept and scripts for individual videos",
              "Planning shooting days and directing on set",
              "Editing, post-production, and final delivery",
              "Social media management and content strategy",
            ],
          },
          {
            heading: "Expected outcome",
            body: "A significant rise in reach and following — and above all a brand that feels modern and stands out in a conservative field. We are building awareness for a young, growing company that its further growth can rest on.",
          },
        ],
      },
    },
    {
      name: "Next Level Gems",
      initials: "NLG",
      year: 2026,
      date: "2026-05", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: true,
      hasWeb: true,
      webUrl: "https://cosmoframe.com/next-level-gems.html",
      ogImage: "",
      tags: {
        cs: ["Marketing", "PPC", "UX/UI"],
        en: ["Marketing", "PPC", "UX/UI"],
      },
      detail: {
        cs: "Oslovil nás ambiciózní startup zaměřený na zpracování a mezinárodní prodej drahých kamenů, včetně diamantů, s cílem akcelerovat stagnující prodeje. V rámci strategické transformace jsme kompletně přestavěli jejich původní webovou prezentaci na vysoce konverzní e-shop s důrazem na prémiové UX/UI, který nyní funguje jako výkonný prodejní nástroj. Souběžně jsme převzali komunikaci na sociálních sítích, kde jsme hned v prvních měsících dosáhli statisícových organických dosahů a začali systematicky budovat komunitu v tomto úzce specializovaném B2C i B2B segmentu. Díky efektivní synergii organického marketingu a výkonnostních PPC kampaní se nám podařilo vytvořit plně škálovatelný systém. Ten nejen posiluje prestiž značky na trhu, ale především kontinuálně generuje bonitní poptávky a reálné prodeje.",
        en: "An ambitious startup focused on processing and internationally selling precious stones, including diamonds, approached us with the goal of accelerating stagnating sales. As part of a strategic transformation, we completely rebuilt their original website into a high-converting e-shop with an emphasis on premium UX/UI, which now works as a powerful sales tool. In parallel, we took over their social media communication, where in the very first months we reached organic reach in the hundreds of thousands and began systematically building a community in this narrowly specialized B2C and B2B segment. Thanks to the effective synergy of organic marketing and performance PPC campaigns, we managed to build a fully scalable system. It not only strengthens the brand's prestige on the market but, above all, continuously generates high-quality leads and real sales.",
      },
    },
  ],

  // --- UI Labels ---
  labels: {
    cs: {
      nav: {
        home: "Domů",
        about: "O mně",
        experience: "Zkušenosti",
        portfolio: "Portfolio",
        contact: "Kontakt",
      },
      about: {
        sectionTitle: "KDO",
        sectionTitleSpan: "JSEM",
        sectionBg: "About",
      },
      experience: {
        sectionTitle: "ABOUT",
        sectionTitleSpan: "ME",
        sectionBg: "Resume",
        work: "Pracovní zkušenosti",
        education: "Vzdělání",
      },
      portfolio: {
        sectionTitle: "MOJE",
        sectionTitleSpan: "PRÁCE",
        sectionBg: "Portfolio",
        activeClient: "Aktivní klient",
        inactiveClient: "Dokončený projekt",
        year: "Rok realizace",
        delivered: "Realizace",
        status: "Status",
        visitWeb: "Navštívit web",
        showDetails: "Zobrazit detaily",
        close: "Zavřít",
      },
      contact: {
        sectionTitle: "KONTAKT",
        sectionTitleSpan: "",
        sectionBg: "Contact",
        heading: "Líbí se Vám má práce a chcete se dozvědět, jakým způsobem pracuji?",
        cta: "Pokud ANO – zarezervujte si termín na 30minutovou schůzku, nebo mě kontaktujte přímo.",
        phone: "Telefon",
        email: "E-mail",
      },
      footer: {
        copy: `© ${new Date().getFullYear()} Filip Dusil. Všechna práva vyhrazena.`,
      },
    },
    en: {
      nav: {
        home: "Home",
        about: "About",
        experience: "Experience",
        portfolio: "Portfolio",
        contact: "Contact",
      },
      about: {
        sectionTitle: "WHO",
        sectionTitleSpan: "AM I",
        sectionBg: "About",
      },
      experience: {
        sectionTitle: "ABOUT",
        sectionTitleSpan: "ME",
        sectionBg: "Resume",
        work: "Work Experience",
        education: "Education",
      },
      portfolio: {
        sectionTitle: "MY",
        sectionTitleSpan: "WORK",
        sectionBg: "Portfolio",
        activeClient: "Active Client",
        inactiveClient: "Completed Project",
        year: "Year of delivery",
        delivered: "Delivered",
        status: "Status",
        visitWeb: "Visit Website",
        showDetails: "Show Details",
        close: "Close",
      },
      contact: {
        sectionTitle: "CONTACT",
        sectionTitleSpan: "",
        sectionBg: "Contact",
        heading: "Do you like my work and want to learn how I operate?",
        cta: "If YES – book a 30-minute meeting or contact me directly.",
        phone: "Phone",
        email: "Email",
      },
      footer: {
        copy: `© ${new Date().getFullYear()} Filip Dusil. All rights reserved.`,
      },
    },
  },
};
