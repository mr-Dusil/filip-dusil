// ============================================================
// DATA.JS – Centralized data for Filip Dusil's personal website
// ============================================================

const DATA = {
  // --- Personal Info ---
  name: "Filip Dusil",
  photo: "images/filip-dusil.jpg", // hlavní fotka v úvodu (3:4)
  subtitle: {
    cs: "CSO & Co-founder Cosmoframe · Business development & marketingové strategie",
    en: "CSO & Co-founder at Cosmoframe · Business development & marketing strategy",
  },

  // --- Pás klientů pod úvodem (běží dokola) ---
  clients: ["Spider", "Next-level Gems", "House 4 Life", "LOEWE", "Dior", "Garden Parts", "Chcistín", "Clean & Play", "VAVAP", "Hydrocore", "AquaCare", "P2J", "ANJA servis", "Smart Impulse", "Square Sense", "JK74 HOLD"],

  // --- Hero Stats (replaces the earnings counter) ---
  heroStats: [
    {
      value: 6,
      suffix: "+",
      label: {
        cs: "let v IT",
        en: "years in IT",
      },
    },
    {
      value: 2, // desetinná čísla fungují, např. 3.5 → "3,5" / "3.5"
      suffix: "+",
      label: {
        cs: "roky se věnuji B2B obchodu a strategickému marketingu",
        en: "years in B2B sales and strategic marketing",
      },
    },
    {
      value: 100,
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
    cs: `Ahoj, jsem Filip. Baví mě propojovat obchod, marketing a technologie s lidmi. Za sebou mám přes 6 let v IT a přes 2 roky se věnuji B2B obchodu a strategickému marketingu.

Typická moje práce: rozvíjím business development v Česku i v zahraničí a firmám samostatně, od A do Z, vydělávám peníze. Díky technické praxi si navíc umím postavit i nástroje, které obchodu pomáhají. Pro obchodníky jsem například sám vyvinul hlasové CRM: po schůzce stačí nadiktovat poznámku a systém z ní vytvoří záznam u klienta i další follow-up, takže žádná domluva nezapadne.`,
    en: `Hi, I am Filip. I love connecting sales, marketing and technology with people. I have more than 6 years in IT and more than 2 years in B2B sales and strategic marketing.

What I typically do: I drive business development in Czechia and abroad and, on my own from A to Z, make money for companies. Thanks to my technical background I can also build the tools that help sales. For example, I built a voice-first CRM for salespeople myself: after a meeting you just dictate a note and the system turns it into a client record and the next follow-up, so no agreement slips through the cracks.`,
  },

  // --- Za kulisami: postupné bloky pod sebou (text + fotky jako důkaz) ---
  life: [
    {
      title: { cs: "Obchod dělám osobně", en: "I do business in person" },
      text: { cs: "Za klienty rád jezdím, v Česku i v zahraničí. Osobní setkání buduje důvěru, kterou e-mail nenahradí. Tak vznikla i spolupráce se Spiderem, i když naše komunikace začala skrze e-mail.", en: "I like to visit clients, in Czechia and abroad. Meeting in person builds trust that no e-mail can replace. That is how the partnership with Spider grew, even though our first contact was by e-mail." },
      photos: [
          { src: "images/work-spider.jpg", caption: { cs: "Za klientem: Spider", en: "Visiting a client: Spider" } },
          { src: "images/work-client.jpg", caption: { cs: "Mezi jednáními u klienta", en: "Between client meetings" } },
      ],
    },
    {
      title: { cs: "Předávám, co umím", en: "Passing on what I know" },
      text: { cs: "Vzdělávám a školím lidi ve svém okolí a chodím přednášet do škol. Ukazuji na skutečných příbězích, jak funguje obchod a marketing v praxi. Naposledy v listopadu 2026 na SPŠ Třebíč, kde jsem sám studoval. Za naši firmu Cosmoframe jsme tam měli dvě přednášky „Jak propojit techniku s byznysem – weby, značka, reklama“ pro třetí ročník oboru IT. První jsme vedli společně s kolegy, druhou pro další třídu IT stejného ročníku jsem už vedl sám.", en: "I train and mentor people around me and give talks at schools, using real stories to show how sales and marketing work in practice. Most recently in November 2026 at SPŠ Třebíč, the school I studied at, where we gave two talks for Cosmoframe on connecting technology with business (websites, brand, advertising) for third-year IT students. We gave the first one together with colleagues, and I led the second one, for another IT class of the same year, on my own." },
      // Reference k bloku (skutečné citace, zkrácené beze změny smyslu)
      quotes: [
        {
          text: { cs: "Své vystoupení připravil na velmi profesionální úrovni. Dokázal srozumitelně, poutavě a na konkrétních příkladech předat své zkušenosti z praxe. Studenty zaujal natolik, že diskuse a individuální dotazy pokračovaly i po skončení oficiální části přednášky.", en: "He prepared his talk at a very professional level. He passed on his practical experience clearly, engagingly and with concrete examples. The students were so interested that the discussion and individual questions went on even after the official part of the talk had ended." },
          author: "Ing. Radka Matějková",
          role: { cs: "kariérová koordinátorka a učitelka, SPŠ Třebíč", en: "Career coordinator and teacher, SPŠ Třebíč" },
        },
        {
          text: { cs: "To, co jsem se dozvěděl, je skvělý a hrozně cenný.", en: "What I learned was great and really valuable." },
          author: { cs: "Student 3. ročníku IT", en: "3rd-year IT student" },
          role: { cs: "SPŠ Třebíč", en: "SPŠ Třebíč" },
        },
        {
          text: { cs: "Kámo, top! A to jako fakt. I spolužáci říkali.", en: "Mate, top! Seriously. My classmates said so too." },
          author: { cs: "Student 3. ročníku IT", en: "3rd-year IT student" },
          role: { cs: "SPŠ Třebíč", en: "SPŠ Třebíč" },
        },
      ],
      photos: [
          { src: "images/work-lecture.jpg", caption: { cs: "Přednáška ve škole", en: "Talk at a school" } },
          { src: "images/work-class.jpg", caption: { cs: "Se studenty po přednášce", en: "With students after the talk" } },
      ],
    },
    {
      title: { cs: "Co mě baví mimo práci", en: "What I enjoy outside work" },
      text: { cs: "Hory, cestování a sport. Pět let jsem trénoval thajský box a dodnes mě oslovuje filozofie japonských bojových umění: úcta k soupeři, disciplína a pokora.", en: "Mountains, travel and sport. I trained Thai boxing for five years, and the philosophy of Japanese martial arts still speaks to me: respect for your opponent, discipline and humility." },
      photos: [
          { src: "images/life-mountains.jpg", caption: { cs: "Na ferratě", en: "On a via ferrata" } },
          { src: "images/life-london.jpg", caption: { cs: "Na cestách: Londýn", en: "Travelling: London" } },
          { src: "images/life-hike.jpg", caption: { cs: "Na túře v Alpách", en: "Hiking in the Alps" } },
      ],
    },
  ],

  // --- Focus Areas (cards in "About Me" section) ---
  // --- 3 pillars of a successful business (section "Jak pomáhám") ---
  // filter → which Portfolio filter the "examples" link switches to
  pillars: {
    cs: {
      intro:
        "Každý úspěšný byznys stojí na třech pilířích. Pomáhám firmám postavit všechny tři tak, aby do sebe zapadaly a jeden posiloval druhý.",
      items: [
        {
          title: "Místo, kde vzniká konverze",
          body: "Konverzní web, e-shop nebo aplikace. Místo, kde má zákazník udělat akci: poptat, koupit nebo se zaregistrovat. Hlídám, aby to pro něj bylo co nejsnazší a s minimem tření.",
          points: ["Konverzní weby", "E-shopy", "Aplikace"],
          filter: "product",
        },
        {
          title: "Cesta, jak k vám zákazníci přijdou",
          body: "Výkonnostní marketing, který na toto místo přivádí ty správné lidi. Nejčastěji přes Metu, Google a Sklik, podle potřeby i jinými kanály.",
          points: ["Meta Ads", "Google Ads", "Sklik"],
          filter: "marketing",
        },
        {
          title: "Dlouhodobé budování značky",
          body: "Značka, která je vidět, i když firma vypne výkonnostní kampaně. Obsahem a silnou identitou budujeme firmě dlouhodobou pozici na trhu.",
          points: ["Brand identita", "Obsah a video", "Sociální sítě"],
          filter: "brand",
        },
      ],
    },
    en: {
      intro:
        "Every successful business stands on three pillars. I help companies build all three so they fit together and each one makes the others stronger.",
      items: [
        {
          title: "A place where conversion happens",
          body: "A conversion-focused website, e-shop or app. The place where the customer takes action: enquires, buys or signs up. I make sure that step is as easy as possible, with minimal friction.",
          points: ["Conversion websites", "E-shops", "Apps"],
          filter: "product",
        },
        {
          title: "A path that brings customers there",
          body: "Performance marketing that brings the right people to that place. Most often through Meta, Google and Sklik, and other channels when they fit.",
          points: ["Meta Ads", "Google Ads", "Sklik"],
          filter: "marketing",
        },
        {
          title: "Long-term brand building",
          body: "A brand that stays visible even when the company switches off its performance campaigns. Through content and a strong identity, we build a lasting position in the market.",
          points: ["Brand identity", "Content & video", "Social media"],
          filter: "brand",
        },
      ],
    },
  },

  focusAreas: {
    cs: [
      {
        icon: "building",
        title: "Buduji firmy, nejen obchod",
        description:
          "Nejsem jen obchodník. Spoluzaložil jsem Cosmoframe a založil Roosteo, takže vím, co obnáší postavit firmu od nuly: nabídku, tým, procesy i čísla. Na byznys se dívám jako majitel, ne jako dodavatel.",
      },
      {
        icon: "handshake",
        title: "Přivádím a uzavírám klienty",
        description:
          "Od prvního kontaktu po podpis. Klienty jako Spider nebo Garden Parts jsem sám zobchodoval a dál s nimi jednám, v Česku i v zahraničí. Umím otevřít dveře i dotáhnout dohodu.",
      },
      {
        icon: "chart",
        title: "Vedu a zlepšuji",
        description:
          "Řídím projekty i lidi, nastavuji procesy a podle dat je průběžně zlepšuji. Výsledek má být měřitelný: víc poptávek, nižší cena za zákazníka, rychlejší obchod.",
      },
      {
        icon: "code",
        title: "Rozumím technologiím za tím",
        description:
          "Více než 6 let v IT mi dává výhodu, kterou běžný obchodník nemá. Rozumím tomu, jak fungují weby, e-shopy, automatizace i AI. Pro obchodníky jsem sám vyvinul hlasové CRM. Díky praxi mám přesah i do výroby: nejčastěji pracuji s výrobními firmami a nejsou mi cizí strojírenství, průmysl 4.0, IoT ani elektro.",
      },
    ],
    en: [
      {
        icon: "building",
        title: "I build companies, not just sales",
        description:
          "I am more than a salesperson. I co-founded Cosmoframe and founded Roosteo, so I know what it takes to build a company from scratch: the offer, the team, the processes and the numbers. I look at business like an owner, not a vendor.",
      },
      {
        icon: "handshake",
        title: "I win and close clients",
        description:
          "From the first contact to the signature. I brought in clients like Spider and Garden Parts myself and keep leading the relationship, in Czechia and abroad. I can open doors and close the deal.",
      },
      {
        icon: "chart",
        title: "I lead and improve",
        description:
          "I run projects and people, set up processes and keep improving them based on data. Results have to be measurable: more leads, lower cost per customer, faster sales.",
      },
      {
        icon: "code",
        title: "I understand the tech behind it",
        description:
          "More than 6 years in IT give me an edge most salespeople do not have. I understand how websites, e-shops, automation and AI work. I built a voice-first CRM for salespeople myself. My experience also reaches into manufacturing: I work most often with manufacturers, and engineering, Industry 4.0, IoT and electrical work are familiar ground.",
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
      title: { cs: "Projektant", en: "Design Engineer" },
      company: "I&C Energo a.s.",
      type: { cs: "Na částečný úvazek", en: "Part-time" },
      start: "2025-08", end: "2026-03",
      location: { cs: "Třebíč · Na místě", en: "Třebíč · On-site" },
      description: {
        cs: "Současně se studiem vysoké školy jsem se jako zaměstnanec zapojil do reálné projektové praxe. Mým hlavním zaměřením byl návrh a řešení systémů elektrické požární signalizace (EPS) pro novostavby a nové stavební objekty. Souběžně jsem ve volném čase rozjížděl vlastní podnikání.",
        en: "Alongside my university studies, I was employed in real-world design work. My main focus was designing electrical fire alarm systems for new builds and new construction projects. In parallel, I was building my own business in my free time.",
      },
    },
    {
      title: { cs: "CEO & zakladatel", en: "CEO & Founder" },
      company: "Roosteo",
      companyUrl: "https://www.roosteo.cz",
      type: { cs: "Vlastní firma", en: "Own company" },
      start: "2025-12", end: "2026-08",
      location: { cs: "Brno · Hybridně", en: "Brno · Hybrid" },
      description: {
        cs: "V prosinci 2025 jsem založil své první vlastní studio – Roosteo, které se na rozdíl od kreativního Cosmoframe zaměřovalo čistě na výkon. Začínal jsem s ním ve volném čase, souběžně s prací projektanta v I&C Energo. Na jaře 2026 se mi podnikání začalo vyplácet natolik, že jsem šel all in, abych mohl naplno využít svůj obchodní potenciál. Jako CEO jsem aktivně a samostatně jednal s malými a středně velkými firmami a sám si získával zakázky. Větší projekty jsem delegoval na tým – celkově jsem spolupracoval s více než 5 lidmi. Řešil jsem celý obchodní i projektový cyklus: od cold callingu přes prezentace, jednání a closing klienta, přes vývoj a vedení projektů až po finální předání, obhájení odvedené práce, udržování vztahů a follow-upy. To vše mě naučilo tvrdou realitu businessu.",
        en: "In December 2025, I founded my first studio of my own – Roosteo, which, unlike the creative Cosmoframe, focused purely on performance. I started it in my free time, in parallel with my job as a design engineer at I&C Energo. In spring 2026 the business began to pay off so well that I went all in, to make full use of my sales potential. As CEO, I actively and independently negotiated with small and medium-sized companies and won contracts myself. I delegated larger projects to the team – in total, I collaborated with more than 5 people. I handled the entire sales and project cycle: from cold calling through presentations, negotiations and closing, to development and project leadership, final handover, defending the delivered work, maintaining relationships and follow-ups. All of that taught me the hard reality of business.",
      },
    },
    {
      title: {
        cs: "CSO & Co-founder – strategický marketing & business development",
        en: "CSO & Co-founder – Strategic Marketing & Business Development",
      },
      company: "Cosmoframe",
      companyUrl: "https://www.cosmoframe.com",
      photo: "images/cosmoframe-team.jpg", // fotka u pozice (nepovinné)
      photoCaption: { cs: "Tým Cosmoframe", en: "The Cosmoframe team" },
      type: { cs: "Na plný úvazek", en: "Full-time" },
      start: "2025-08", end: null,
      location: { cs: "Brno · Hybridně", en: "Brno · Hybrid" },
      description: {
        cs: "V srpnu 2025 jsme společně s kolegy založili Cosmoframe. Osobně mám na starosti hlavně strategický marketing a business development. V Cosmoframe propojujeme kreativu, tedy brand design, budování značkové identity a video, s technologiemi a výkonnostním marketingem. Pro firmy jsme strategický partner pro růst: nedodáváme jen hezké prezentace a sliby, ale měřitelné výsledky v růstu a prodejích. Od září 2026 se naplno věnuji rozvoji Cosmoframe.",
        en: "In August 2025, together with colleagues, we founded Cosmoframe. I am mainly responsible for strategic marketing and business development. At Cosmoframe we combine creative work, meaning brand design, brand identity and video, with technology and performance marketing. We are a strategic growth partner for companies: we do not deliver pretty decks and promises, but measurable results in growth and sales. Since September 2026, I have been fully focused on growing Cosmoframe.",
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
      client: { cs: "Smart Impulse · Saúdská Arábie", en: "Smart Impulse · Saudi Arabia" },
      highlight: { cs: "Butiky v Rijádu a Džiddě", en: "Boutiques in Riyadh & Jeddah" },
      role: { cs: "Lokální partneři, vyjednávání cen a vzdálené řízení instalace", en: "Local partners, price negotiation and remote delivery management" },
      category: ["international"],
      initials: "LO",
      year: 2025,
      date: "2025-04", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: true,
      webUrl: "https://www.smart-impulse.com/en/",
      ogImage: "",
      tags: {
        cs: ["Mezinárodní obchod", "Projektové řízení", "IoT"],
        en: ["International Business", "Project Management", "IoT"],
      },
      detail: {
        cs: "Pro Smart Impulse, firmu, která měří a vyhodnocuje spotřebu energie v budovách, jsem jako projektově-obchodní manažer zajistil kompletní instalaci jejich IoT zařízení do butiků LOEWE v Saúdské Arábii, hlavně v Rijádu a Džiddě. Zcela samostatně a s minimem vstupních dat jsem našel a vybral lokální instalační partnery, vyjednal s nimi ceny a na dálku odřídil celou instalaci od začátku do konce. Projekt byl i přes geografické a logistické výzvy dodán bez chyb a v termínu. Přímo na něj navázala zakázka pro butiky Dior v Dubaji.",
        en: "For Smart Impulse, a company that measures and analyses energy use in buildings, I acted as project and business manager and delivered the full installation of their IoT devices in LOEWE boutiques in Saudi Arabia, mainly in Riyadh and Jeddah. Entirely on my own and with minimal input data, I found and selected local installation partners, negotiated their prices and managed the whole installation remotely from start to finish. Despite the geographical and logistical challenges, the project was delivered flawlessly and on time. It led directly to the follow-up contract for Dior boutiques in Dubai.",
      },
    },
    {
      name: "Dior culture",
      client: { cs: "Smart Impulse · SAE", en: "Smart Impulse · UAE" },
      highlight: { cs: "Luxusní butiky v Dubaji", en: "Luxury boutiques in Dubai" },
      role: { cs: "Navazující zakázka, zasmluvnění partnerů, vzdálené řízení", en: "Follow-up contract, contracting partners, remote management" },
      category: ["international"],
      initials: "DC",
      year: 2025,
      date: "2025-05", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: true,
      webUrl: "https://www.smart-impulse.com/en/",
      ogImage: "",
      tags: {
        cs: ["Mezinárodní obchod", "Projektové řízení", "IoT"],
        en: ["International Business", "Project Management", "IoT"],
      },
      detail: {
        cs: "Díky rychlé a bezchybné realizaci butiků LOEWE v Saúdské Arábii nám Smart Impulse svěřil navazující zakázku: instalaci jejich IoT zařízení pro měření spotřeby energie do luxusních butiků Dior v Dubaji. Opět jsem vybral a zasmluvnil místní instalační partnery, vyjednal ceny a na dálku řídil celý průběh instalace. Projekt proběhl hladce a splnil ty nejpřísnější standardy luxusního retailu.",
        en: "Thanks to the fast and flawless delivery of the LOEWE boutiques in Saudi Arabia, Smart Impulse entrusted us with a follow-up contract: installing their energy-monitoring IoT devices in luxury Dior boutiques in Dubai. Once again I selected and contracted local installation partners, negotiated prices and managed the whole installation remotely. The project ran smoothly and met the strictest standards of luxury retail.",
      },
    },
    {
      name: "Germany IoT",
      client: { cs: "Smart Impulse · Německo", en: "Smart Impulse · Germany" },
      highlight: { cs: "Instalace IoT zařízení · Německo", en: "IoT installation · Germany" },
      role: { cs: "Výběr partnerů, vyjednání cen a řízení instalace", en: "Selecting partners, negotiating prices and running the installation" },
      category: ["international"],
      initials: "DE",
      year: 2025,
      isActive: false,
      hasWeb: true,
      webUrl: "https://www.smart-impulse.com/en/",
      ogImage: "",
      tags: {
        cs: ["Mezinárodní obchod", "Projektové řízení", "IoT"],
        en: ["International Business", "Project Management", "IoT"],
      },
      detail: {
        cs: "IoT projekt v Německu pro Smart Impulse, firmu, která měří a vyhodnocuje spotřebu energie v budovách. Zajistil jsem celou realizaci: našel a vybral místní instalační partnery, vyjednal s nimi ceny a řídil průběh instalace IoT zařízení, na dálku i osobně na místě.",
        en: "An IoT project in Germany for Smart Impulse, a company that measures and analyses energy use in buildings. I handled the whole delivery: I found and selected local installation partners, negotiated their prices and ran the installation of the IoT devices, both remotely and on site.",
      },
    },
    {
      name: "Austria IoT",
      client: { cs: "Smart Impulse · Rakousko", en: "Smart Impulse · Austria" },
      highlight: { cs: "Instalace IoT zařízení · Rakousko", en: "IoT installation · Austria" },
      role: { cs: "Výběr partnerů, vyjednání cen a řízení instalace", en: "Selecting partners, negotiating prices and running the installation" },
      category: ["international"],
      initials: "AT",
      year: 2025,
      isActive: false,
      hasWeb: true,
      webUrl: "https://www.smart-impulse.com/en/",
      ogImage: "",
      tags: {
        cs: ["Mezinárodní obchod", "Projektové řízení", "IoT"],
        en: ["International Business", "Project Management", "IoT"],
      },
      detail: {
        cs: "IoT projekt v Rakousku pro Smart Impulse, firmu, která měří a vyhodnocuje spotřebu energie v budovách. Zajistil jsem celou realizaci: našel a vybral místní instalační partnery, vyjednal s nimi ceny a řídil průběh instalace IoT zařízení, na dálku i osobně na místě.",
        en: "An IoT project in Austria for Smart Impulse, a company that measures and analyses energy use in buildings. I handled the whole delivery: I found and selected local installation partners, negotiated their prices and ran the installation of the IoT devices, both remotely and on site.",
      },
    },
    {
      name: "Bellitex",
      client: { cs: "Retailový řetězec", en: "Retail chain" },
      highlight: { cs: "Mobilní aplikace pro Android", en: "Android mobile app" },
      role: { cs: "Junior programátor: návrh a vývoj aplikace, UX/UI postavené na psychologii zákazníka", en: "Junior developer: app design and development, UX/UI built on customer psychology" },
      category: ["product"],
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
        cs: "Jeden z mých prvních projektů v praxi: jako juniorní programátor jsem pro retailový řetězec Bellitex samostatně navrhl a vyvinul mobilní aplikaci pro platformu Android. Klíčovým prvkem celého projektu byla hluboká integrace zákaznické psychologie do samotného návrhu. Striktně jsem se zaměřil na precizní UX/UI a kreativní design s jasným cílem – dodat produkt, který není pouze vizuálně atraktivní, ale především maximálně intuitivní pro koncové uživatele. Výsledkem je funkční a moderní aplikace, která poskytuje bezproblémový uživatelský zážitek a usnadňuje interakci se značkou. Tenhle projekt mi dal základ, na kterém stavím dodnes: naučil mě dívat se na produkt očima zákazníka a chápat celou jeho cestu, od prvního otevření až po nákup.",
        en: "One of my first real-world projects: as a junior developer, I independently designed and developed a mobile application for the Android platform for the retail chain Bellitex. A key element of the whole project was deeply integrating customer psychology into the design itself. I focused strictly on precise UX/UI and creative design with one clear goal – to deliver a product that is not only visually attractive, but above all maximally intuitive for end users. The result is a functional, modern app that provides a seamless user experience and makes interacting with the brand easier. This project gave me a foundation I still build on today: it taught me to see a product through the customer's eyes and understand their whole journey, from first opening the app to buying.",
      },
    },
    {
      name: "Scotland IoT",
      client: { cs: "Square Sense · Velká Británie", en: "Square Sense · United Kingdom" },
      highlight: { cs: "Edinburgh a Aberdeen", en: "Edinburgh & Aberdeen" },
      role: { cs: "Osobní obhlídka, výběr partnerů, vyjednání cen a řízení instalace", en: "On-site survey, selecting partners, negotiating prices and running the installation" },
      category: ["international"],
      initials: "SI",
      year: 2025,
      date: "2025-06", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: true,
      webUrl: "https://square-sense.com/",
      ogImage: "",
      tags: {
        cs: ["Projektové řízení", "Cestování", "IoT"],
        en: ["Project Management", "Travel", "IoT"],
      },
      detail: {
        cs: "Pro Square Sense, firmu, která pomocí dat o obsazenosti a využití budov pomáhá majitelům kancelářských a komerčních nemovitostí, jsem měl na starosti dva IoT projekty ve Skotsku: moderní kancelářskou budovu v centru Edinburghu a další komerční objekt v Aberdeenu. Moje hlavní práce byla zařídit celý projekt. Osobně jsem odcestoval do Skotska a udělal fyzickou obhlídku obou lokací. Pak jsem oslovil místní instalační partnery, vybral ty správné, vyjednal s nimi ceny a samostatně vedl průběh instalace IoT zařízení. Díky přípravě na místě proběhla instalace o několik týdnů později rychle a bez chyb.",
        en: "For Square Sense, a company that helps owners of office and commercial buildings with data on occupancy and space use, I was in charge of two IoT projects in Scotland: a modern office building in central Edinburgh and another commercial property in Aberdeen. My main job was to make the whole project happen. I travelled to Scotland in person and surveyed both locations. I then approached local installation partners, picked the right ones, negotiated their prices and ran the installation of the IoT devices on my own. Thanks to the on-site preparation, the installation a few weeks later went quickly and without a hitch.",
      },
    },
    {
      name: "Portugal IoT",
      client: { cs: "Square Sense · Portugalsko", en: "Square Sense · Portugal" },
      highlight: { cs: "Lisabon", en: "Lisbon" },
      role: { cs: "Průzkum trhu, výběr partnera, vyjednání cen a vzdálené řízení instalace", en: "Market research, selecting a partner, negotiating prices and remote installation management" },
      category: ["international"],
      initials: "PI",
      year: 2025,
      date: "2025-07", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: true,
      webUrl: "https://square-sense.com/",
      ogImage: "",
      tags: {
        cs: ["Projektové řízení", "Mezinárodní obchod", "IoT"],
        en: ["Project Management", "International Business", "IoT"],
      },
      detail: {
        cs: "Další IoT projekt pro Square Sense, tentokrát v Lisabonu. Zcela samostatně jsem prozkoumal místní trh, vybral spolehlivého instalačního partnera a vyjednal s ním ceny. Celý průběh jsem řídil na dálku: od detailní obhlídky lokace po přípravu finální instalace IoT zařízení.",
        en: "Another IoT project for Square Sense, this time in Lisbon. Entirely on my own, I researched the local market, selected a reliable installation partner and negotiated their prices. I managed the whole process remotely, from a detailed site survey to preparing the final installation of the IoT devices.",
      },
    },
    {
      name: "Iwau - hra reality",
      client: { cs: "Startup", en: "Start-up" },
      highlight: { cs: "Pre-launch web", en: "Pre-launch website" },
      role: { cs: "Získání klienta, prodejní copywriting a UX/UI", en: "Client acquisition, sales copywriting and UX/UI" },
      category: ["bizdev", "product"],
      initials: "IW",
      year: 2026,
      date: "2026-01", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
      hasWeb: true,
      webUrl: "https://www.hrareality.cz/",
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
      featured: 2, // pořadí mezi hlavními projekty
      client: { cs: "Realitní kancelář · JK74 HOLD", en: "Real estate agency · JK74 HOLD" },
      highlight: { cs: "Web a admin pro makléře", en: "Website and broker admin" },
      role: { cs: "Získání klienta, strategická nabídka a vyjednání ceny", en: "Client acquisition, strategic offer and price negotiation" },
      category: ["bizdev", "product", "brand"],
      cosmoframe: "house4life", // case study na cosmoframe.com/work/<slug>
      initials: "HL",
      year: 2026,
      date: "2026-02", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: true,
      hasWeb: true,
      webUrl: "https://www.house4lifereality.cz/",
      // Video reference klienta: zobrazí se v detailu projektu a štítek na kartě
      video: "videos/house-4-life-reference.mp4",
      ogImage: "",
      tags: {
        cs: ["Obchod", "Marketing", "UX/UI"],
        en: ["Business", "Marketing", "UX/UI"],
      },
      detail: {
        cs: "V rámci aktivního B2B developmentu jsem napřímo oslovil společnost House 4 Life, patřící do silného investičního holdingu JK74 HOLD. Díky pečlivému zmapování jejich obchodních potřeb jsem připravil přesvědčivou strategickou nabídku a úspěšně odřídil cenové vyjednávání, které vedlo k zisku zakázky. Pro klienta jsme následně realizovali kompletní digitální řešení. Navrhli jsme zcela novou brand identitu a vyvinuli moderní webovou platformu s integrovaným administračním panelem na míru pro realitní makléře. Tento projekt položil pevné technologické i vizuální základy pro úspěšný start jejich nové realitní kanceláře na trhu. Spolupráce s holdingem JK74 HOLD tím neskončila: připravuji nabídky i pro jeho další firmy, a právě tak vznikla například zakázka pro P2J.",
        en: "As part of active B2B development, I directly approached House 4 Life, a company belonging to the strong investment holding JK74 HOLD. By carefully mapping their business needs, I prepared a persuasive strategic offer and successfully led the price negotiations that won us the contract. We then delivered a complete digital solution for the client. We designed an entirely new brand identity and developed a modern web platform with a custom-built admin panel for real estate agents. The project laid solid technological and visual foundations for the successful market launch of their new real estate agency. The cooperation with the JK74 HOLD group did not end there: I also prepare offers for its other companies, which is how the P2J contract came about.",
      },
    },
    {
      name: "P2J - motor-sport",
      client: { cs: "Motocykly · JK74 HOLD", en: "Motorcycles · JK74 HOLD" },
      highlight: { cs: "Web, e-shop a back-office", en: "Website, e-shop and back office" },
      role: { cs: "Obchodní vedení projektu a marketingová strategie", en: "Commercial project lead and marketing strategy" },
      category: ["bizdev", "marketing", "product"],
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
        cs: "Na základě prokazatelného úspěchu projektu House 4 Life jsme prohloubili spolupráci s investičním holdingem JK74 HOLD a získali další strategickou zakázku. Pro značku P2J v současnosti vyvíjíme komplexní digitální ekosystém. Jeho vizuálním jádrem je nový prémiový web s integrovaným e-shopem a online katalogem motocyklů, který je plně provázaný s robustním back-office systémem. Ten jsme navrhli na míru pro mechaniky, prodejce a management s cílem digitalizovat a maximálně zefektivnit řízení servisních zakázek i celého prodejního procesu. Kromě obchodního řízení projektu jsem kompletně zpracoval marketingovou strategii a zajistil precizní přípravu pro blížící se spuštění výkonnostních kampaní.",
        en: "Building on the proven success of the House 4 Life project, we deepened our cooperation with the investment holding JK74 HOLD and won another strategic contract. For the P2J brand, we are currently developing a comprehensive digital ecosystem. Its visual core is a new premium website with an integrated e-shop and an online motorcycle catalogue, fully connected to a robust back-office system. We designed that system specifically for mechanics, sales staff, and management, with the goal of digitalizing and maximizing the efficiency of service order management and the entire sales process. Besides the commercial management of the project, I fully developed the marketing strategy and ensured precise preparation for the upcoming launch of performance campaigns.",
      },
    },
    {
      name: "Clean & Play",
      client: { cs: "Čištění sportovních povrchů", en: "Sports surface cleaning" },
      highlight: { cs: "Konverzní web a prodejní trychtýř", en: "Conversion website and sales funnel" },
      role: { cs: "Získání klienta, marketingová strategie a trychtýře", en: "Client acquisition, marketing strategy and funnels" },
      category: ["bizdev", "marketing", "product"],
      cosmoframe: "clean-play", // case study na cosmoframe.com/work/<slug>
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
      client: { cs: "Čištění střech a fasád", en: "Roof and facade cleaning" },
      highlight: { cs: "16 videí pro sociální sítě", en: "16 videos for social media" },
      role: { cs: "Získání klienta, kreativní koncept, režie a obsahová strategie", en: "Client acquisition, creative concept, directing and content strategy" },
      category: ["bizdev", "marketing", "brand"],
      cosmoframe: "aquacare", // case study na cosmoframe.com/work/<slug>
      initials: "AC",
      year: 2026,
      date: "2026-08", // volitelne "RRRR-MM", napr. "2026-03" – ridi razeni i zobrazeni
      isActive: false,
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
              "Získání klienta a obchodní jednání",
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
              "Winning the client and leading the business talks",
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

    // ---------- Cosmoframe case studies ----------
    // Each one says what *I* did (bringing the client, negotiating, strategy);
    // the full studio case study is linked through `cosmoframe`.
    {
      name: "Next-level Gems",
      featured: 3, // pořadí mezi hlavními projekty
      client: { cs: "Broušené drahokamy · e-shop", en: "Cut gemstones · e-shop" },
      highlight: { cs: "Z 1 000 na 1M+ zhlédnutí za měsíc", en: "From 1K to 1M+ views in one month" },
      role: { cs: "Strategie výkonnostních kampaní v Evropě a USA, typologie zákazníků", en: "Performance campaign strategy across Europe and the US, customer typology" },
      category: ["marketing", "international", "brand"],
      cosmoframe: "next-level-gems",
      initials: "NG",
      year: 2026,
      isActive: true,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Výkonnostní marketing", "Meta Ads", "Typologie zákazníků"],
        en: ["Performance Marketing", "Meta Ads", "Customer Typology"],
      },
      sections: {
        cs: [
          {
            heading: "O klientovi",
            body: "Pavel Gadas ručně brousí vzácné drahokamy a prodává je pod značkou Next-level Gems. Cosmoframe pro něj tvoří obsah, placené kampaně, prémiový e-shop i tiskoviny.",
          },
          {
            heading: "Moje role",
            body: [
              "Strategie výkonnostních kampaní na Meta napříč Evropou a Amerikou",
              "Typologie zákazníků: kdo drahokamy kupuje, z jakého důvodu a na kterém trhu",
              "Testování kreativ a úpravy kampaní podle dat",
            ],
          },
          {
            heading: "Výsledek",
            body: "Zhlédnutí vyrostla z přibližně 1 000 na více než milion za jeden měsíc. Po spuštění obsahu a kampaní se kolekce čtyřikrát vyprodaly.",
          },
        ],
        en: [
          {
            heading: "About the client",
            body: "Pavel Gadas cuts rare gemstones by hand and sells them under the Next-level Gems brand. Cosmoframe produces his content, paid campaigns, premium e-shop and print materials.",
          },
          {
            heading: "My role",
            body: [
              "Strategy for Meta performance campaigns across Europe and America",
              "Customer typology: who buys gemstones, why, and in which market",
              "Creative testing and data-driven campaign adjustments",
            ],
          },
          {
            heading: "Result",
            body: "Views grew from around 1,000 to more than a million in a single month. After the content and campaigns went live, the collections sold out four times.",
          },
        ],
      },
    },
    {
      name: "Hydrocore",
      client: { cs: "Čištění střech a fasád", en: "Roof and facade cleaning" },
      highlight: { cs: "24+ poptávek za 13 750 Kč v reklamě", en: "24+ leads from CZK 13,750 in ad spend" },
      role: { cs: "Získání klienta, marketingová strategie a placená reklama", en: "Client acquisition, marketing strategy and paid ads" },
      category: ["bizdev", "marketing", "brand"],
      cosmoframe: "hydrocore",
      initials: "HC",
      year: 2026,
      isActive: false,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Akvizice", "Výkonnostní marketing", "Web a video"],
        en: ["Acquisition", "Performance Marketing", "Web & Video"],
      },
      sections: {
        cs: [
          {
            heading: "O klientovi",
            body: "Hydrocore čistí střechy a fasády. Začínali jsme od nuly: bez webu, bez obsahu a bez poptávek.",
          },
          {
            heading: "Moje role",
            body: [
              "Získání klienta a vedení obchodního jednání",
              "Marketingová strategie a nastavení placených kampaní",
              "Propojení videa, webu a reklamy do jednoho trychtýře, který přivádí poptávky",
            ],
          },
          {
            heading: "Výsledek",
            body: "Za 13 750 Kč v reklamě přišlo přes 24 ověřených poptávek v odhadované hodnotě kolem 750 000 Kč (při průměrné zakázce zhruba 30 000 Kč). Jedno organické video mělo přes 15 000 zhlédnutí.",
          },
          {
            heading: "Ověření, že výsledky umíme zopakovat",
            body: "Hydrocore podniká ve stejném oboru jako AquaCare. Ověřili jsme si tím, že nemáme jen jednorázově dobré výsledky: náš postup dokážeme přenést do další firmy a zopakovat ho. Pro klienty je to důležitý důkaz, že poptávky i dosah obsahu nejsou náhoda, ale výsledek systému, který funguje opakovaně.",
          },
        ],
        en: [
          {
            heading: "About the client",
            body: "Hydrocore cleans roofs and facades. We started from zero: no website, no content and no enquiries.",
          },
          {
            heading: "My role",
            body: [
              "Winning the client and leading the business talks",
              "Marketing strategy and paid campaign setup",
              "Connecting video, website and ads into one funnel that brings in leads",
            ],
          },
          {
            heading: "Result",
            body: "CZK 13,750 in ad spend brought more than 24 verified enquiries, worth an estimated CZK 750,000 (at an average job of about CZK 30,000). One organic video passed 15,000 views.",
          },
          {
            heading: "Proof that our results can be repeated",
            body: "Hydrocore works in the same field as AquaCare. It proved to us that our results are not a one-off: we can transfer our approach to another company and repeat it. For clients, this is important proof that the enquiries and the reach of the content are not luck, but the result of a system that works again and again.",
          },
        ],
      },
    },
    {
      name: "Spider",
      featured: 1, // pořadí mezi hlavními projekty
      client: { cs: "Svahové sekačky · dealeři ve 46 zemích", en: "Slope mowers · dealers in 46 countries" },
      highlight: { cs: "Launch Trimmaster 90 a nové weby pro Evropu a USA", en: "Trimmaster 90 launch and new EU & US websites" },
      role: { cs: "Získání klienta, vyjednávání a obsahová strategie launche", en: "Client acquisition, negotiation and launch content strategy" },
      category: ["bizdev", "marketing", "international", "brand", "product"],
      cosmoframe: "spider",
      initials: "SP",
      year: 2026,
      isActive: true,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Akvizice", "Social media", "Video", "Web"],
        en: ["Acquisition", "Social Media", "Video", "Website"],
      },
      sections: {
        cs: [
          {
            heading: "O klientovi",
            body: "Spider vyrábí dálkově ovládané svahové sekačky a prodává je přes dealery ve 46 zemích.",
          },
          {
            heading: "Moje role",
            body: [
              "Získání klienta a obchodní jednání",
              "Obsahová strategie launche pro placenou reklamu i organický dosah",
            ],
          },
          {
            heading: "Co jsme dodali",
            body: "Kompletní launch set pro novou sekačku Trimmaster 90: šest postů ve formátech 4:5 a 9:16, launch reel, animovaný post, reel pro celou řadu Spider a promo film pro lis na listí bioPRESSMASTER.",
          },
          {
            heading: "Na čem pracujeme teď",
            body: "Předěláváme evropský a americký web Spideru s mezinárodním přesahem, aby značka i její dealeři měli silnou prezentaci na obou trzích.",
          },
        ],
        en: [
          {
            heading: "About the client",
            body: "Spider builds remote-controlled slope mowers and sells them through dealers in 46 countries.",
          },
          {
            heading: "My role",
            body: [
              "Winning the client and leading the business talks",
              "Launch content strategy for both paid and organic reach",
            ],
          },
          {
            heading: "What we delivered",
            body: "A complete launch set for the new Trimmaster 90 mower: six posts in 4:5 and 9:16, a launch reel, an animated post, a reel for the full Spider range and a promo film for the bioPRESSMASTER leaf press.",
          },
          {
            heading: "What we are working on now",
            body: "We are rebuilding Spider's European and American websites with an international reach, so the brand and its dealers have a strong presence in both markets.",
          },
        ],
      },
    },
    {
      name: "VAVAP",
      client: { cs: "Úklid firem · Brno", en: "Commercial cleaning · Brno" },
      highlight: { cs: "Web, který prodává zakázku, ne jen úklid", en: "A site that sells the contract, not just cleaning" },
      role: { cs: "Získání klienta a strategie webu", en: "Client acquisition and website strategy" },
      category: ["bizdev", "product"],
      cosmoframe: "vavap",
      initials: "VA",
      year: 2026,
      isActive: true,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Akvizice", "Web", "B2B"],
        en: ["Acquisition", "Website", "B2B"],
      },
      sections: {
        cs: [
          {
            heading: "O klientovi",
            body: "VAVAP uklízí v Brně kanceláře, školy, zdravotnická zařízení, bytové domy i průmyslové areály.",
          },
          {
            heading: "Moje role",
            body: [
              "Získání klienta a obchodní jednání",
              "Strategie webu: co musí firemní zákazník vidět, aby poptal",
            ],
          },
          {
            heading: "Co jsme dodali",
            body: "Web se skutečnými fotkami před a po z brněnských zakázek, procesem ve čtyřech krocích a slibem odpovědi do 24 hodin.",
          },
        ],
        en: [
          {
            heading: "About the client",
            body: "VAVAP cleans offices, schools, healthcare facilities, residential buildings and industrial sites in Brno.",
          },
          {
            heading: "My role",
            body: [
              "Winning the client and leading the business talks",
              "Website strategy: what a business customer needs to see before they enquire",
            ],
          },
          {
            heading: "What we delivered",
            body: "A website with real before-and-after photos from Brno jobs, a four-step process and a promise of a reply within 24 hours.",
          },
        ],
      },
    },
    {
      name: "ANJA servis",
      client: { cs: "Úklid domácností · Brno", en: "Home cleaning · Brno" },
      highlight: { cs: "Navazující zakázka po VAVAP", en: "Follow-up contract after VAVAP" },
      role: { cs: "Získání navazující zakázky a strategie webu", en: "Winning the follow-up contract and website strategy" },
      category: ["bizdev", "product"],
      cosmoframe: "anja-servis",
      initials: "AN",
      year: 2026,
      isActive: true,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["Akvizice", "Web", "B2C"],
        en: ["Acquisition", "Website", "B2C"],
      },
      sections: {
        cs: [
          {
            heading: "O klientovi",
            body: "ANJA servis je sesterská firma VAVAP, která uklízí domácnosti v Brně a okolí. Má vlastní web i vlastní zákazníky.",
          },
          {
            heading: "Moje role",
            body: [
              "Získání navazující zakázky od stávajícího klienta",
              "Strategie webu: rozptýlit obavy zákazníka dřív, než přijde řeč na cenu",
            ],
          },
          {
            heading: "Co jsme dodali",
            body: "Web s hodnocením z Googlu, pojištěním a prověřenými pracovníky, šesti službami, dárkovými poukazy a tlačítkem pro volání, které je na mobilu stále po ruce.",
          },
        ],
        en: [
          {
            heading: "About the client",
            body: "ANJA servis is VAVAP's sister company, cleaning homes in and around Brno. It has its own website and its own customers.",
          },
          {
            heading: "My role",
            body: [
              "Winning a follow-up contract from an existing client",
              "Website strategy: ease customers' worries before price comes up",
            ],
          },
          {
            heading: "What we delivered",
            body: "A website with Google ratings, insurance and vetted cleaners, six services, gift vouchers and a call button that stays at hand on mobile.",
          },
        ],
      },
    },
    {
      name: "Hlasové CRM",
      client: { cs: "Vlastní produkt · B2B obchod", en: "Own product · B2B sales" },
      highlight: { cs: "Follow-up nadiktujete, CRM ho zapíše", en: "Dictate the follow-up, the CRM logs it" },
      role: { cs: "Návrh a vývoj celého produktu, od nápadu po nasazení", en: "Designed and built the whole product, from idea to launch" },
      category: ["product", "bizdev"],
      status: { cs: "Ve vývoji", en: "In development" }, // overrides "Aktivní klient"
      initials: "CRM",
      year: 2026,
      isActive: true,
      hasWeb: false,
      webUrl: "",
      ogImage: "",
      tags: {
        cs: ["IT a vývoj", "AI", "Obchod"],
        en: ["IT & Development", "AI", "Sales"],
      },
      sections: {
        cs: [
          {
            heading: "Proč vzniklo",
            body: "Obchodníci nemají čas po každém hovoru vypisovat poznámky do CRM, a tak se follow-upy ztrácejí. Hlasové CRM to řeší: poznámku stačí po schůzce nadiktovat česky do telefonu.",
          },
          {
            heading: "Jak funguje",
            body: [
              "Hlasová poznámka se přepíše na text a AI z ní vytáhne klíčové údaje",
              "Karta klienta s časovou osou všech kontaktů a AI shrnutím před schůzkou",
              "Pipeline obchodů od nového leadu po vyhraný obchod",
              "„Můj den“: přehled úkolů a připomenutí follow-upů",
              "Sdílená data pro celý obchodní tým, uložená v EU",
            ],
          },
          {
            heading: "Moje role",
            body: "Celý produkt jsem navrhl a vyvinul sám, od specifikace až po nasazení. Je to praktická ukázka toho, jak propojuji obchod s IT: vím, co obchodník v terénu potřebuje, a umím to postavit.",
          },
        ],
        en: [
          {
            heading: "Why it exists",
            body: "Salespeople have no time to type notes into a CRM after every call, so follow-ups get lost. The voice CRM fixes that: after a meeting, you just dictate a note into your phone in Czech.",
          },
          {
            heading: "How it works",
            body: [
              "The voice note is transcribed and AI pulls out the key details",
              "A client card with a timeline of every contact and an AI briefing before meetings",
              "A deal pipeline from new lead to won deal",
              "“My day”: an overview of tasks and follow-up reminders",
              "Shared data for the whole sales team, stored in the EU",
            ],
          },
          {
            heading: "My role",
            body: "I designed and built the whole product myself, from the specification to deployment. It is a practical example of how I connect sales with IT: I know what a salesperson in the field needs, and I can build it.",
          },
        ],
      },
    },
    {
      name: "Garden Parts",
      client: { cs: "Náhradní díly na zahradní techniku · e-shop", en: "Garden machinery spare parts · e-shop" },
      highlight: { cs: "Nový e-shop a strategie kampaní na první 3 měsíce", en: "New e-shop and a 3-month campaign strategy" },
      role: { cs: "Získání a uzavření klienta, strategie výkonnostních kampaní", en: "Winning and closing the client, performance campaign strategy" },
      category: ["bizdev", "marketing", "international", "product"],
      initials: "GP",
      year: 2026,
      isActive: true,
      hasWeb: true,
      webUrl: "https://www.garden-parts.cz/",
      ogImage: "",
      tags: {
        cs: ["Akvizice", "E-shop", "Výkonnostní marketing"],
        en: ["Acquisition", "E-shop", "Performance Marketing"],
      },
      sections: {
        cs: [
          {
            heading: "O klientovi",
            body: "Garden Parts prodává náhradní díly na sekačky, traktory, křovinořezy a další zahradní techniku, včetně originálních dílů Briggs & Stratton. Obsluhuje zákazníky v Česku i v dalších zemích Evropy.",
          },
          {
            heading: "Moje role",
            body: [
              "Oslovení klienta, vyjednávání a uzavření spolupráce",
              "Strategie výkonnostních kampaní na první 3 měsíce po spuštění nového e-shopu",
            ],
          },
          {
            heading: "Co právě vzniká",
            body: "Nový e-shop a první výkonnostní kampaně, které na něj budou přivádět zákazníky.",
          },
        ],
        en: [
          {
            heading: "About the client",
            body: "Garden Parts sells spare parts for mowers, tractors, brush cutters and other garden machinery, including original Briggs & Stratton parts. It serves customers in the Czech Republic and other European countries.",
          },
          {
            heading: "My role",
            body: [
              "Approaching the client, negotiating and closing the deal",
              "Performance campaign strategy for the first 3 months after the new e-shop launches",
            ],
          },
          {
            heading: "In progress",
            body: "A new e-shop and the first performance campaigns that will bring customers to it.",
          },
        ],
      },
    },
    {
      name: "Chcistín",
      client: { cs: "Stínicí technika · Morava a Vysočina", en: "Window blinds & shading · Moravia" },
      highlight: { cs: "Potenciální zákazník od 120 Kč", en: "Leads from CZK 120 each" },
      role: { cs: "Marketingová strategie a výkonnostní kampaně na Metě", en: "Marketing strategy and Meta performance campaigns" },
      category: ["marketing"],
      initials: "CH",
      year: 2026,
      isActive: true,
      hasWeb: true,
      webUrl: "https://www.chcistin.cz/",
      ogImage: "",
      tags: {
        cs: ["Výkonnostní marketing", "Meta Ads", "Generování poptávek"],
        en: ["Performance Marketing", "Meta Ads", "Lead Generation"],
      },
      sections: {
        cs: [
          {
            heading: "O klientovi",
            body: "Chcistín dodává na míru žaluzie, rolety, plisé, venkovní žaluzie a sítě proti hmyzu. Působí na Moravě a Vysočině, zaměření dělá zdarma do 48 hodin a montáž do 14 dnů.",
          },
          {
            heading: "Moje role",
            body: [
              "Marketingová strategie a nastavení výkonnostních kampaní na Metě",
              "Cílení a vyhodnocování ceny za získaného potenciálního zákazníka",
            ],
          },
          {
            heading: "Výsledek",
            body: "Kampaně přivádějí potenciální zákazníky zhruba za 120 až 225 Kč za kontakt.",
          },
        ],
        en: [
          {
            heading: "About the client",
            body: "Chcistín supplies made-to-measure blinds, roller shades, pleated blinds, exterior blinds and insect screens across Moravia and the Vysočina region, with a free on-site survey within 48 hours and installation within 14 days.",
          },
          {
            heading: "My role",
            body: [
              "Marketing strategy and Meta performance campaign setup",
              "Targeting and tracking the cost per potential customer",
            ],
          },
          {
            heading: "Result",
            body: "The campaigns bring in potential customers at roughly CZK 120 to 225 per lead.",
          },
        ],
      },
    },
  ],

  // --- Reference klientů ---
  // Sekce „Co říkají klienti“ se na webu ukáže, jakmile tu bude aspoň jedna
  // reference. Používejte jen skutečné citace se souhlasem klienta.
  // Fotka je nepovinná (images/…); bez ní se ukážou iniciály.
  // Příklad:
  // {
  //   quote: { cs: "Text reference česky…", en: "Quote in English…" },
  //   name: "Jméno Příjmení",
  //   role: { cs: "CEO, Firma s.r.o.", en: "CEO, Company Ltd." },
  //   photo: "images/reference-jmeno.jpg",
  //   project: "Spider", // název projektu z portfolia (nepovinné)
  // },
  // Reference klientů. Textová: quote + name + role. Video: video + name + role (quote je nepovinná).
  testimonials: [],

  // --- UI Labels ---
  labels: {
    cs: {
      hero: {
        badge: "Každý den je nová příležitost",
        lead: "Nejsem jen obchodník. Buduji firmy: přivádím klienty, vedu projekty i lidi, zlepšuji procesy a rozumím technologiím, na kterých to celé stojí. Od prvního jednání až po výsledky v číslech.",
        float1: "Spider · dealeři ve 46 zemích",
        float2: "Kampaně v Evropě a USA",
        float3: "100+ realizovaných projektů",
        clientsLabel: "Spolupracoval jsem s",
      },
      cta: {
        book: "Rezervovat 30min konzultaci",
        bookShort: "Domluvit schůzku",
        call: "Zavolat",
        write: "Napsat e-mail",
        writeShort: "Napsat",
      },
      ctaBand: {
        title: "Chcete podobné výsledky i pro svou firmu?",
        text: "Za 30 minut společně projdeme, kde má vaše firma největší potenciál růstu a co s ním udělat. Nezávazně a bez prezentací do šuplíku.",
      },
      nav: {
        home: "Domů",
        about: "O mně",
        experience: "Zkušenosti",
        pillars: "Jak pomáhám",
        portfolio: "Portfolio",
        blog: "Blog",
        contact: "Kontakt",
      },
      blog: {
        sectionTitle: "MŮJ",
        sectionTitleSpan: "BLOG",
        sectionBg: "Blog",
        intro: "Krátké články z praxe o obchodu, marketingu a technologiích.",
        all: "Vše",
        allPosts: "Všechny články",
        back: "Zpět na všechny články",
        read: "Číst článek",
        minutes: "min čtení",
        more: "Další články",
        filterLabel: "Filtr článků",
      },
      pillars: {
        sectionTitle: "JAK",
        sectionTitleSpan: "POMÁHÁM",
        sectionBg: "Method",
        examples: "Ukázky z praxe",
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
        videoReference: "Video reference klienta",
        videoBadge: "Video reference",
        showDetails: "Zobrazit case study",
        close: "Zavřít",
        myRole: "Moje role",
        keyPoint: "Klíčový bod",
        caseStudy: "Case study na Cosmoframe",
        showMore: "Zobrazit všechny projekty",
        showLess: "Zobrazit méně",
        filterLabel: "Filtr projektů",
        filters: {
          all: "Vše",
          bizdev: "Business development",
          marketing: "Marketing a výkon",
          international: "Zahraniční projekty",
          product: "Web a produkt",
          brand: "Brand a obsah",
        },
      },
      life: {
        sectionTitle: "ZA",
        sectionTitleSpan: "KULISAMI",
        sectionBg: "Life",
      },
      testimonials: {
        sectionTitle: "CO ŘÍKAJÍ",
        sectionTitleSpan: "KLIENTI",
        sectionBg: "References",
      },
      contact: {
        sectionTitle: "KONTAKT",
        sectionTitleSpan: "",
        sectionBg: "Contact",
        heading: "Pojďme probrat, jak může vaše firma růst",
        cta: "Vyberte si termín 30minutové konzultace v kalendáři vpravo. Nebo mi rovnou zavolejte či napište, co řešíte.",
        phone: "Telefon",
        email: "E-mail",
      },
      footer: {
        copy: `© ${new Date().getFullYear()} Filip Dusil. Všechna práva vyhrazena.`,
      },
    },
    en: {
      hero: {
        badge: "Every day is a new opportunity",
        lead: "I am more than a salesperson. I build companies: I bring in clients, lead projects and people, improve processes and understand the technology everything runs on. From the first meeting to results in numbers.",
        float1: "Spider · dealers in 46 countries",
        float2: "Campaigns across Europe & the US",
        float3: "100+ delivered projects",
        clientsLabel: "Clients I have worked with",
      },
      cta: {
        book: "Book a 30-minute call",
        bookShort: "Book a call",
        call: "Call me",
        write: "Send an email",
        writeShort: "Email",
      },
      ctaBand: {
        title: "Want results like these for your company?",
        text: "In 30 minutes we will go through where your company has the biggest growth potential and what to do about it. No strings attached.",
      },
      nav: {
        home: "Home",
        about: "About",
        experience: "Experience",
        pillars: "How I help",
        portfolio: "Portfolio",
        blog: "Blog",
        contact: "Contact",
      },
      blog: {
        sectionTitle: "MY",
        sectionTitleSpan: "BLOG",
        sectionBg: "Blog",
        intro: "Short articles from practice about sales, marketing and technology.",
        all: "All",
        allPosts: "All articles",
        back: "Back to all articles",
        read: "Read article",
        minutes: "min read",
        more: "More articles",
        filterLabel: "Article filter",
      },
      pillars: {
        sectionTitle: "HOW I",
        sectionTitleSpan: "HELP",
        sectionBg: "Method",
        examples: "See examples",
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
        videoReference: "Client video testimonial",
        videoBadge: "Video testimonial",
        showDetails: "View case study",
        close: "Close",
        myRole: "My role",
        keyPoint: "Key point",
        caseStudy: "Case study on Cosmoframe",
        showMore: "Show all projects",
        showLess: "Show fewer",
        filterLabel: "Filter projects",
        filters: {
          all: "All",
          bizdev: "Business development",
          marketing: "Marketing & performance",
          international: "International",
          product: "Web & product",
          brand: "Brand & content",
        },
      },
      life: {
        sectionTitle: "BEHIND THE",
        sectionTitleSpan: "SCENES",
        sectionBg: "Life",
      },
      testimonials: {
        sectionTitle: "WHAT CLIENTS",
        sectionTitleSpan: "SAY",
        sectionBg: "References",
      },
      contact: {
        sectionTitle: "CONTACT",
        sectionTitleSpan: "",
        sectionBg: "Contact",
        heading: "Let's talk about how your company can grow",
        cta: "Pick a time for a 30-minute call in the calendar on the right. Or call me or write what you are working on.",
        phone: "Phone",
        email: "Email",
      },
      footer: {
        copy: `© ${new Date().getFullYear()} Filip Dusil. All rights reserved.`,
      },
    },
  },
};
