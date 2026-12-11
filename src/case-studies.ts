// Případové studie (stránka projektu v portfoliu: /portfolio/<slug>, /en/portfolio/<slug>).
// Obrázky v /public/img/portfolio/<slug>/. Jen poctivé údaje – u ukázkových projektů žádná vymyšlená čísla o výsledcích.
import type { Locale } from "./i18n";

export interface CaseStudy {
  slug: string;
  kind: "ukázka" | "klient";
  name: string;
  /** Odkaz na živý web nebo demo */
  demoUrl: string;
  /** Použité služby (české slugy z content.ts) */
  services: string[];
  colors: { name: string; hex: string; dark?: boolean }[];
  fonts: string[];
  images: {
    hero: string;          // web na počítači
    phones: string[];      // web na mobilu (2–3)
    /** Celostránkové snímky pro přepínač zařízení (posouvají se v rámečku) */
    devices?: { desktop: string; tablet: string; mobile: string };
    logo: string;          // logo na tmavém podkladu
    logoLight?: string;    // logo na světlém podkladu
    profile?: string;      // profilovka na sítě
    social: string[];      // příspěvky na sítě (4:5)
    cover?: string;        // titulní fotka FB
    print: { src: string; alt: string }[]; // samolepky, polep auta…
    /** Fotky značky v reálu (mockupy: polep na autě…) */
    photos?: { src: string; alt: string; w: number; h: number }[];
    /** Merch mockupy: fotka prázdné věci a kam vložit logo (x, y = střed v %, w = šířka loga v % fotky) */
    merch?: { src: string; alt: string; x: number; y: number; w: number }[];
  };
  /** Napodobený profil na sítích (i když účet ještě neexistuje) */
  socialProfile?: { handle: string; bio: string[]; category: string; highlights?: { label: string; image: string }[] };
  /** Značka jako SVG (viewBox 0 0 64 64, barvy přes --m1 symbol a --m3 akcent) pro varianty loga */
  logoMark?: { svg: string; tagline: string };
  /** Simulace vyhledávání (Google / Seznam): výsledek s podstránkami a karta firmy. Bez recenzí. */
  search?: {
    query: string; domain: string; title: string; description: string;
    sitelinks: { title: string; text: string }[];
    category: string; area: string; hours: string; phone: string; photos: string[];
  };
  /** Animované stories (HTML stránky 540×960 ze šablony webu) – přehrávají se jako video */
  stories?: string[];
  text: Record<Locale, {
    eyebrow: string;
    title: string;
    lead: string;
    tags: string[];
    facts: { label: string; value: string }[];
    brief: { title: string; text: string };
    /** Co jsme udělali: po službách (slug) a proč; `points` = starší tvar jako seznam */
    solution: { title: string; points?: string[]; items?: { slug: string; why?: string; text: string }[] };
    /** Průběh spolupráce: kroky, varianty na výběr (odkaz na všechny návrhy loga) */
    process?: { title: string; intro: string; steps: { title: string; text: string }[] };
    mobile: { title: string; text: string };
    brand: { title: string; text: string; slogan?: string };
    /** Krátce, co klient dělá (pod nadpisem v úvodu) */
    tagline?: string;
    social: { title: string; text: string };
    print: { title: string; text: string };
    values: { title: string; items: { title: string; text: string }[] };
    note: string;
    ctaTitle: string;
    ctaDemo: string;
    ctaContact: string;
  }>;
}

const img = (f: string) => `/img/portfolio/prutok/${f}`;

export const caseStudies: CaseStudy[] = [
  {
    slug: "prutok",
    kind: "ukázka",
    name: "Průtok",
    demoUrl: "/ukazky/prutok",
    services: ["design-a-branding", "weby-a-e-shopy", "socialni-site"],
    colors: [
      { name: "Tmavá", hex: "#0B1F1E", dark: true },
      { name: "Tyrkysová", hex: "#0F766E", dark: true },
      { name: "Žlutá", hex: "#FBBF24" },
      { name: "Světlá", hex: "#F8FAFC" },
    ],
    fonts: ["Outfit", "Inter"],
    logoMark: {
      svg: `<path d="M20 22a10 10 0 1 0 0 20c10 0 14-20 24-20a10 10 0 1 1 0 20c-10 0-14-20-24-20Z" fill="none" stroke="var(--m1)" stroke-width="6.5"/><circle cx="44" cy="22" r="5" fill="var(--m3)"/>`,
      tagline: "Čištění odpadů",
    },
    search: {
      query: "čištění odpadů brno",
      domain: "prutok-odpady.cz",
      title: "Průtok – Čištění odpadů a kanalizací Brno | Nonstop 24/7",
      description: "Ucpaný odpad nebo kanalizace? Vyčistíme je vysokotlakou technikou, nonstop v Brně a okolí. Cenu řekneme předem do telefonu.",
      sitelinks: [
        { title: "Služby", text: "Odpady, kanalizace, tlakové čištění" },
        { title: "Než přijedeme", text: "Co udělat hned při ucpaném odpadu" },
        { title: "Ceník", text: "Cena předem, bez příplatků" },
        { title: "Kontakt", text: "Nonstop +420 123 456 789" },
      ],
      category: "Čištění odpadů", area: "Brno a okolí", hours: "Otevřeno nonstop", phone: "+420 123 456 789",
      photos: [img("foto-dodavka.jpg"), img("foto-dodavka-zad.jpg"), img("foto-dodavka-2.jpg")],
    },
    socialProfile: {
      handle: "prutok.odpady", bio: ["🚰 Pavel · čištění odpadů a kanalizací", "⏰ Nonstop 24/7 · Brno a okolí", "📞 Cena předem do telefonu"], category: "Instalatér",
      highlights: [
        { label: "Služby", image: img("hl-sluzby.png") },
        { label: "Před/po", image: img("hl-predpo.png") },
        { label: "Kontakt", image: img("hl-kontakt.png") },
      ],
    },
    stories: [5, 1, 2, 3, 4].map((i) => `/ukazky/prutok/export/social/story-${i}/index.html`),
    images: {
      hero: img("web-d1.jpg"),
      phones: [img("web-m1.jpg"), img("web-m2.jpg"), img("web-m3.jpg")],
      devices: { desktop: img("full-desktop.jpg"), tablet: img("full-tablet.jpg"), mobile: img("full-mobil.jpg") },
      logo: img("logo.png"),
      logoLight: img("logo-svetla.png"),
      profile: img("profil.png"),
      // Grafika i fotky z práce střídavě, aby profil působil živě a důvěryhodně
      social: ["feed-1", "foto-post-1", "feed-2", "feed-3", "feed-5", "foto-post-2", "feed-4", "foto-post-3", "feed-6", "feed-7", "feed-8", "feed-9"].map((f) => img(`${f}.jpg`)),
      cover: img("fb-cover.jpg"),
      print: [
        { src: img("auto-bok.png"), alt: "Polep na bok dodávky" },
        { src: img("auto-zad.png"), alt: "Polep na zadní dveře" },
      ],
      photos: [
        { src: img("foto-dodavka.jpg"), alt: "Polep na boku dodávky", w: 1600, h: 900 },
        { src: img("foto-dodavka-2.jpg"), alt: "Polep z druhé strany", w: 1400, h: 788 },
        { src: img("foto-dodavka-zad.jpg"), alt: "Polep na zadních dveřích", w: 1400, h: 1050 },
      ],
    },
    text: {
      cs: {
        eyebrow: "Ukázkový projekt · Web a značka",
        title: "Průtok: řemeslník, kterému se dá věřit na první pohled",
        tagline: "Čištění odpadů a kanalizací v Brně",
        lead: "Pavel z Brna se rozhodl postavit na vlastní nohy a založil živnost na čištění odpadů a kanalizací. Navrhli jsme mu značku, web i sociální sítě, aby člověk s ucpaným odpadem během pár vteřin poznal, že je na správném místě, Pavlovi věřil a hned zavolal.",
        tags: ["Web", "Logo a značka", "Brand manuál", "Sociální sítě", "Polep auta"],
        facts: [
          { label: "Obor", value: "Čištění odpadů a kanalizací" },
          { label: "Pro koho", value: "Domácnosti a firmy v Brně" },
          { label: "Cíl webu", value: "Telefonát" },
          { label: "Typ", value: "Fiktivní firma, ukázka" },
        ],
        brief: {
          title: "Výzva",
          text: "Pavel z Brna začínal se živností na čištění odpadů jen s telefonem a dodávkou. Neměl web, logo ani firemní profily, a zákazníci ho tak na internetu nenašli. Potřeboval, aby z něj byla firma, kterou si lidé zapamatují a hned jí uvěří.",
        },
        process: {
          title: "Jak probíhala spolupráce",
          intro: "Nedáváme jedno logo a jeden web se slovy „hotovo“. Připravíme několik variant, vybíráme společně a průběžně ukazujeme, jak práce postupuje.",
          steps: [
            { title: "Úvodní schůzka", text: "Co Pavel dělá, kdo jsou jeho zákazníci a co od webu i značky čeká." },
            { title: "Návrh značky", text: "Připravili jsme **několik návrhů loga** a společně vybrali to, které se Pavlovi líbilo a nejlépe sedí k oboru. K němu barvy, písma a polep auta." },
            { title: "Návrh webu", text: "Vzhled webu jsme ukázali v **několika variantách**, vybrali společně a pak ladili na živém odkazu podle Pavlových připomínek." },
            { title: "Příprava sociálních sítí", text: "Založili jsme profily na Instagramu a Facebooku a připravili první příspěvky a stories ve stejném vizuálu jako web." },
            { title: "Spuštění a zaškolení", text: "Web a profily jsme spustili a Pavla zaškolili. Účty patří jemu a s čímkoli mu dál pomáháme." },
          ],
        },
        solution: {
          title: "Co jsme navrhli",
          items: [
            { slug: "design-a-branding", why: "Značka je základ, ze kterého vychází vše ostatní.", text: "Dělá z řemeslníka firmu, kterou si lidé zapamatují a poznají. Pavel jezdí po Brně dodávkou celý den, proto polep: reklama v reálném světě, kterou vidí každý kolem a která nic dalšího nestojí. Soustředili jsme se na zapamatovatelné logo, čitelnost z dálky a jednotné barvy a písma na autě, webu i sítích." },
            { slug: "weby-a-e-shopy", why: "Prezentace na internetu je dnes základ a web je její středobod.", text: "Funguje jako digitální vizitka: na jednom místě se člověk dozví, co Pavel dělá, kde působí, kolik to stojí a jak ho zastihnout. Soustředili jsme se na přehlednost, důvěryhodnost a jasná tlačítka akce: telefon je vždy na jedno klepnutí, místo vymyšlených hvězdiček konkrétní garance a web je rychlý i na mobilu." },
            { slug: "socialni-site", why: "Na sítích lidé nejlépe uvidí, jak práce probíhá, a poznají člověka, kterého si pustí domů.", text: "Krátká videa a fotky z práce budují důvěru víc než jakýkoli text. Soustředili jsme se na tvář firmy a skutečnou práci: profil, stories a 12 příspěvků v jednotném vizuálu, aby profil působil živě od prvního dne." },
          ],
        },
        mobile: { title: "Na počítači, tabletu i mobilu", text: "Většina lidí hledá řemeslníka v telefonu, často v nouzi. Proto krátké texty, velká tlačítka a telefon vždy na jedno klepnutí. Vyzkoušejte si web na všech zařízeních." },
        brand: { title: "Logo a barvy", text: "Symbol nekonečného toku (odpad zase teče) v tyrkysové barvě, která působí čistě a důvěryhodně. Žlutá upoutá pozornost na tlačítkách a na autě.", slogan: "a zase to teče" },
        social: { title: "Sociální sítě", text: "Ucelená sada příspěvků se stejným vizuálem: služby, garance a kontakt, proložené fotkami z práce. Ukazují skutečné lidi a řemeslo, takže profil působí živě a důvěryhodně hned od začátku." },
        print: { title: "Značka v praxi", text: "Polep na bok a na zadní dveře. Auto je nejlevnější reklama řemeslníka: telefon čitelný z dálky a stejné barvy jako na webu." },
        values: {
          title: "Jak jsme přemýšleli",
          items: [
            { title: "Snadné a rychlé", text: "Jedno hlavní tlačítko, krátké texty, rychlé načítání i na slabém signálu." },
            { title: "Poctivé", text: "Žádné falešné recenze ani čísla. Důvěru budují konkrétní sliby, které firma umí dodržet." },
            { title: "Zákazník na prvním místě", text: "Web odpovídá na otázky návštěvníka: kdy přijedete, kolik to stojí, co mám dělat teď." },
            { title: "Měřitelné", text: "U skutečného klienta měříme kliky na telefon a poptávky, abychom věděli, co funguje." },
          ],
        },
        note: "Jedná se o ukázkový, fiktivní projekt.",
        ctaTitle: "Chcete podobný web a značku?",
        ctaDemo: "Otevřít web",
        ctaContact: "Chci podobný projekt",
      },
      en: {
        eyebrow: "Showcase project · Website & brand",
        title: "Průtok: a tradesman you can trust at first glance",
        tagline: "Drain and sewer cleaning in Brno",
        lead: "Pavel from Brno decided to go it alone and started his own drain and sewer cleaning business. We designed his brand, website and social media so that someone with a blocked drain knows within seconds they are in the right place, trusts Pavel and calls right away.",
        tags: ["Website", "Logo & brand", "Brand guidelines", "Social media", "Vehicle wrap"],
        facts: [
          { label: "Industry", value: "Drain and sewer cleaning" },
          { label: "Audience", value: "Households and businesses in Brno" },
          { label: "Website goal", value: "A phone call" },
          { label: "Type", value: "Fictional company, showcase" },
        ],
        brief: {
          title: "The challenge",
          text: "Pavel from Brno started his drain cleaning business with just a phone and a van. He had no website, logo or business profiles, so customers couldn't find him online. He needed to become a business people remember and trust right away.",
        },
        process: {
          title: "How the collaboration went",
          intro: "We don't hand over one logo and one website and call it done. We prepare several options, choose together and show progress along the way.",
          steps: [
            { title: "Kick-off meeting", text: "What Pavel does, who his customers are and what he expects from the website and brand." },
            { title: "Brand design", text: "We prepared **several logo concepts** and chose together the one Pavel liked and that fits the trade best. Then colours, fonts and the van wrap." },
            { title: "Website design", text: "We showed the website in **several visual directions**, picked one together and refined it on a live link based on Pavel's feedback." },
            { title: "Social media setup", text: "We set up Instagram and Facebook profiles and prepared the first posts and stories in the same visual style as the website." },
            { title: "Launch and training", text: "We launched the website and profiles and trained Pavel. The accounts are his, and we keep supporting him with anything he needs." },
          ],
        },
        solution: {
          title: "What we designed",
          items: [
            { slug: "design-a-branding", why: "The brand is the foundation everything else builds on.", text: "It turns a tradesman into a business people remember and recognise. Pavel drives around Brno in his van all day, so a wrap is advertising in the real world that everyone sees and that costs nothing extra. We focused on a memorable logo, readability from afar and consistent colours and fonts across the van, website and social media." },
            { slug: "weby-a-e-shopy", why: "Being present online is the basis today, and the website is at its centre.", text: "It works as a digital business card: in one place people learn what Pavel does, where he works, what it costs and how to reach him. We focused on clarity, trust and clear calls to action: the phone is always one tap away, concrete guarantees replace made-up star ratings, and the site is fast on mobile." },
            { slug: "socialni-site", why: "Social media is where people best see how the work is done and get to know the person they let into their home.", text: "Short videos and photos from the job build more trust than any text. We focused on the face of the business and real work: a profile, stories and 12 posts with consistent visuals, so it feels alive from day one." },
          ],
        },
        mobile: { title: "On desktop, tablet and mobile", text: "Most people look for a tradesman on their phone, often in an emergency. Hence short copy, big buttons and the phone number always one tap away. Try the website on every device." },
        brand: { title: "Logo & colours", text: "An infinite-flow symbol (the drain flows again) in a teal that feels clean and trustworthy. Yellow draws attention to buttons and the van.", slogan: "a zase to teče" },
        social: { title: "Social media", text: "A consistent set of posts with the same look: services, guarantees and contact, mixed with photos from the job. Real people and real craft make the profile feel alive and trustworthy from day one." },
        print: { title: "Brand in use", text: "A wrap for the side and the rear doors. A van is a tradesman's cheapest advert: a phone number readable from afar, in the same colours as the website." },
        values: {
          title: "How we thought about it",
          items: [
            { title: "Simple and fast", text: "One main button, short copy, fast loading even on a weak signal." },
            { title: "Honest", text: "No fake reviews or numbers. Trust comes from concrete promises the business can keep." },
            { title: "Customer first", text: "The website answers the visitor's questions: when will you come, what will it cost, what should I do now." },
            { title: "Measurable", text: "For a real client we track phone taps and enquiries, so we know what works." },
          ],
        },
        note: "This is a fictional showcase project.",
        ctaTitle: "Want a similar website and brand?",
        ctaDemo: "Open website",
        ctaContact: "I want a similar project",
      },
    },
  },
];

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
