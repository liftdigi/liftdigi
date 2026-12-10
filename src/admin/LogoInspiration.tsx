import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  siAirbnb, siSpotify, siApple, siNike, siMastercard, siMeta, siLinear, siFigma, siVercel, siDropbox, siAsana, siRaycast,
  siHeadspace, siAnthropic, siFacebook, siPinterest, siTesla, siStripe, siMedium, siPatreon, siKlarna, siRevolut, siMonzo,
  siNotion, siX, siInstagram, siTelegram, siDiscord, siDuolingo, siSnapchat, siStarbucks, siRedbull, siShazam, siLinktree,
  siUnsplash, siTinder, siVolkswagen, siBmw, siAudi, siRenault, siPeugeot, siSkoda, siVolvo, siToyota, siAdidas, siPuma,
  siMcdonalds, siIkea, siDeliveroo, siWise, siYoutube, siWhatsapp, siTiktok, siGoogle,
  type SimpleIcon,
} from "simple-icons";

/* Inspirace pro návrh loga: výběr moderních značek (ikony z knihovny Simple Icons, CC0;
   ochranné známky patří jejich majitelům, slouží jen jako interní reference). */

type Item = { icon: SimpleIcon; note: string };
const GROUPS: { id: string; title: string; text: string; items: Item[] }[] = [
  {
    id: "pismeno", title: "Písmeno a monogram",
    text: "Jedno písmeno názvu upravené tak, aby fungovalo samo. Nejjistější cesta pro malé firmy: je jasné, komu patří, a funguje i jako profilovka.",
    items: [
      { icon: siFacebook, note: "Jedno písmeno v kruhu, bez detailů." },
      { icon: siPinterest, note: "P zároveň jako špendlík." },
      { icon: siTesla, note: "T, které připomíná řez motorem." },
      { icon: siStripe, note: "Jednoduché S, firma nese barva." },
      { icon: siMedium, note: "Tři elipsy, abstraktní M." },
      { icon: siPatreon, note: "P z kruhu a sloupce, čistá geometrie." },
      { icon: siKlarna, note: "K v zaobleném čtverci, aplikace na první pohled." },
      { icon: siRevolut, note: "R s ostrým řezem, moderní fintech." },
      { icon: siMonzo, note: "M ze čtyř tvarů, hra s barvou." },
      { icon: siNotion, note: "N jako ručně kreslená kostka, osobité." },
      { icon: siVolkswagen, note: "VW monogram ve flat verzi (redesign 2019)." },
      { icon: siSkoda, note: "Šíp, zploštělý do jedné barvy (redesign 2022)." },
    ],
  },
  {
    id: "abstraktni", title: "Abstraktní symbol",
    text: "Tvar, který nic doslova nezobrazuje, ale nese pocit (pohyb, propojení, rytmus). Potřebuje čas a opakování, než si ho lidé spojí se značkou.",
    items: [
      { icon: siAirbnb, note: "„Bélo“: srdce, místo a A v jedné lince." },
      { icon: siSpotify, note: "Tři oblouky jako zvukové vlny." },
      { icon: siNike, note: "Swoosh: pohyb jedním tahem." },
      { icon: siMastercard, note: "Dva kruhy a jejich průnik." },
      { icon: siMeta, note: "Nekonečno jako M." },
      { icon: siLinear, note: "Kruh s diagonálními řezy, rychlost." },
      { icon: siFigma, note: "Tvary z pěti barevných dílů." },
      { icon: siVercel, note: "Trojúhelník, nic víc." },
      { icon: siDropbox, note: "Krabice z kosočtverců." },
      { icon: siAsana, note: "Tři tečky, tým v rovnováze." },
      { icon: siRaycast, note: "Paprsky v negativním prostoru." },
      { icon: siAnthropic, note: "Typografická značka z jednoho tvaru." },
      { icon: siHeadspace, note: "Plný kruh, klid." },
      { icon: siMcdonalds, note: "Oblouky M, poznáte je odkudkoli." },
    ],
  },
  {
    id: "obrazovy", title: "Zjednodušená věc",
    text: "Konkrétní předmět zjednodušený na pár tvarů. Pro malou firmu dobře srozumitelné, ale hrozí klišé (nůžky u kadeřníka, klíč u instalatéra). Hledá se netradiční úhel.",
    items: [
      { icon: siApple, note: "Jablko s ukousnutím, ikonický detail." },
      { icon: siX, note: "Písmeno místo ptáka, radikální zjednodušení." },
      { icon: siInstagram, note: "Fotoaparát ze tří tvarů." },
      { icon: siTelegram, note: "Papírové letadlo, zpráva letí." },
      { icon: siDiscord, note: "Hlava ovladače s očima, hravé." },
      { icon: siDuolingo, note: "Sova z jednoduchých tvarů, maskot." },
      { icon: siSnapchat, note: "Duch, obrys bez výplně." },
      { icon: siStarbucks, note: "Siréna, zjednodušená po letech." },
      { icon: siRedbull, note: "Dva býci a slunce." },
      { icon: siShazam, note: "Dvě S jako zvukové vlnky." },
      { icon: siLinktree, note: "Strom z hvězdičky, odkazy se větví." },
      { icon: siUnsplash, note: "Fotoaparát z obdélníků." },
      { icon: siTinder, note: "Plamen, jeden tah." },
      { icon: siYoutube, note: "Tlačítko Play v zaobleném rámečku." },
      { icon: siWhatsapp, note: "Bublina se sluchátkem." },
      { icon: siTiktok, note: "Nota s barevným posunem." },
    ],
  },
  {
    id: "tradicni", title: "Tradiční značky ve flat stylu",
    text: "Velké firmy zahodily 3D lesk a stíny a vrátily se k ploché verzi. Dobrý vzor pro klienta, který má staré logo a chce ho omladit, ne vyměnit.",
    items: [
      { icon: siBmw, note: "Průhledný prstenec místo chromu (2020)." },
      { icon: siAudi, note: "Čtyři kruhy, jen linka." },
      { icon: siRenault, note: "Dva propletené kosočtverce (2021)." },
      { icon: siPeugeot, note: "Lví hlava v erbu, vrácená k historii (2021)." },
      { icon: siVolvo, note: "Symbol železa, plochý (2021)." },
      { icon: siToyota, note: "Tři elipsy, bez nápisu." },
      { icon: siGoogle, note: "G ze čtyř barev." },
    ],
  },
  {
    id: "sila-barvy", title: "Síla jedné barvy a tvaru",
    text: "Značky, které poznáte hlavně podle barvy a jednoho prvku. Ukazuje, jak moc dokáže jednoduchost a důsledné použití.",
    items: [
      { icon: siAdidas, note: "Tři pruhy, i bez nápisu." },
      { icon: siPuma, note: "Silueta v jednom skoku." },
      { icon: siIkea, note: "Modrá a žlutá, nic víc netřeba." },
      { icon: siDeliveroo, note: "Klokan z několika ploch." },
      { icon: siWise, note: "Vlajka ze šipky, přenos peněz." },
    ],
  },
];

function Mark({ icon, dark }: { icon: SimpleIcon; dark: boolean }) {
  // Velmi tmavé značky na tmavém pozadí bílou, jinak v barvě značky
  const lum = (() => { const h = icon.hex; const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; })();
  const fill = dark ? (lum < 0.25 ? "#ffffff" : `#${icon.hex}`) : (lum > 0.85 ? "#131110" : `#${icon.hex}`);
  return <svg viewBox="0 0 24 24" className="w-12 h-12" aria-label={icon.title}><path d={icon.path} fill={fill} /></svg>;
}

export function LogoInspiration() {
  const [group, setGroup] = useState("");
  const [dark, setDark] = useState(false);
  const shown = useMemo(() => GROUPS.filter((g) => !group || g.id === group), [group]);
  const total = GROUPS.reduce((a, g) => a + g.items.length, 0);
  return (
    <div>
      <Link to="/admin/akademie?obor=design" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"><ArrowLeft className="w-4 h-4" />Design a značka</Link>
      <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight">Inspirace: loga</h1>
      <p className="mt-2 max-w-2xl text-muted">{total} log moderních značek rozdělených podle typu. Nekopírovat, ale sledovat princip: proč je značka jednoduchá, čím je zapamatovatelná a jak funguje v malé velikosti. Návod k trendům najdete v článku <Link to="/admin/akademie/logo-trendy" className="text-ember underline">Jak se dnes navrhují loga</Link>.</p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button onClick={() => setGroup("")} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${!group ? "bg-ink text-white" : "bg-white border border-ink/10"}`}>Vše</button>
        {GROUPS.map((g) => <button key={g.id} onClick={() => setGroup(g.id)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${group === g.id ? "bg-ink text-white" : "bg-white border border-ink/10"}`}>{g.title}</button>)}
        <button onClick={() => setDark(!dark)} className="ml-auto rounded-full border border-ink/15 bg-white px-4 py-1.5 text-sm">{dark ? "Světlé pozadí" : "Tmavé pozadí"}</button>
      </div>
      {shown.map((g) => (
        <section key={g.id} className="mt-10">
          <h2 className="font-display text-xl font-bold">{g.title} <span className="text-muted font-normal">({g.items.length})</span></h2>
          <p className="mt-1 max-w-3xl text-sm text-muted">{g.text}</p>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {g.items.map(({ icon, note }) => (
              <div key={icon.slug} className="rounded-2xl border border-ink/10 bg-white overflow-hidden">
                <div className={`grid place-items-center h-28 ${dark ? "bg-[#131110]" : "bg-paper"}`}><Mark icon={icon} dark={dark} /></div>
                <div className="p-3"><div className="text-sm font-semibold">{icon.title}</div><div className="mt-0.5 text-xs text-muted leading-snug">{note}</div></div>
              </div>
            ))}
          </div>
        </section>
      ))}
      <p className="mt-10 text-xs text-muted">Ikony z knihovny Simple Icons (CC0). Loga a ochranné známky patří jejich majitelům, tady slouží jen jako interní inspirace.</p>
    </div>
  );
}
