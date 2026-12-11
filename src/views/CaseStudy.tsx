"use client";
import { useNudge } from "../lib/useNudge";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MessagesSquare, PenTool, Hammer, Rocket, ArrowUpRight, ArrowRight, ArrowLeft, ArrowDown, Globe, Search, MapPin, Clock, Navigation, Inbox, Compass, Check, MousePointerClick, Monitor, Tablet, Smartphone, MoveVertical, MoreHorizontal, Grid3X3, Clapperboard, UserSquare, Phone as PhoneIcon, MessageCircle, X, ChevronLeft, ChevronRight, Layers, Maximize2 } from "lucide-react";
import { SiteLayout } from "../components/Layout";
import { Container, Reveal, Eyebrow, ButtonLink } from "../components/ui";
import { useI18n } from "../lib/site";
import type { CaseStudy } from "../case-studies";
import { contents } from "../i18n";
import { Outfit, Inter } from "next/font/google";

// Písma klientských značek (jen pro ukázku písma na stránce projektu)
const outfit = Outfit({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700", "800"], display: "swap", preload: false });
const interFull = Inter({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], display: "swap", preload: false });
const FONT_FAMILY: Record<string, { family: string; italic: boolean; weights: number[] }> = {
  Outfit: { family: outfit.style.fontFamily, italic: true, weights: [400, 500, 600, 700] },
  Inter: { family: interFull.style.fontFamily, italic: true, weights: [400, 500, 600, 700] },
};
const WEIGHT_NAME: Record<number, string> = { 300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black" };

/** Ukázka písma: název, velké Aa, řezy a kurzíva. */
function FontSpecimen({ name, index, accent }: { name: string; index: number; accent: string }) {
  const { locale } = useI18n();
  const f = FONT_FAMILY[name];
  if (!f) return null;
  const en = locale === "en";
  const role = index === 0 ? (en ? "Headings" : "Nadpisy") : (en ? "Body text" : "Text");
  const sample = index === 0 ? (en ? "Blocked drain?" : "Ucpaný odpad?") : (en ? "Price agreed upfront." : "Cena předem do telefonu");
  return (
    <div className="h-full rounded-3xl bg-white border border-ink/10 p-7 sm:p-9 flex flex-col" style={{ fontFamily: f.family }}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-muted" style={{ fontFamily: "var(--font-inter)" }}>{role}</div>
          <div className="mt-1 text-3xl font-semibold">{name}</div>
        </div>
        <div className="text-7xl sm:text-8xl font-bold leading-none" style={{ color: accent }}>Aa</div>
      </div>
      <ul className="mt-7 divide-y divide-ink/10 border-t border-ink/10">
        {f.weights.map((w) => (
          <li key={w} className="flex h-12 items-center justify-between gap-4">
            <span className="text-lg sm:text-xl truncate pr-1" style={{ fontWeight: w }}>{sample}</span>
            <span className="shrink-0 text-xs text-muted" style={{ fontFamily: "var(--font-inter)" }}>{WEIGHT_NAME[w]} {w}</span>
          </li>
        ))}
        {f.italic && (
          <li className="flex h-12 items-center justify-between gap-4">
            <span className="text-lg sm:text-xl italic truncate pr-1">{sample}</span>
            <span className="shrink-0 text-xs text-muted" style={{ fontFamily: "var(--font-inter)" }}>{en ? "Italic" : "Kurzíva"}</span>
          </li>
        )}
      </ul>
    </div>
  );
}

/** Rámeček telefonu kolem snímku. */
function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rounded-[34px] bg-[#111113] p-2 shadow-[0_30px_60px_-25px_rgba(0,0,0,.55)] ring-1 ring-white/10">
      <div className="relative overflow-hidden rounded-[27px]">
        <Image src={src} alt={alt} width={600} height={1300} sizes="(min-width: 1024px) 300px, 45vw" className="w-full h-auto" />
        <span className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-[#111113]" />
      </div>
    </div>
  );
}


/** Náhled webu v zařízeních: přepínač Počítač / Tablet / Mobil, rámeček se plynule změní a web jde uvnitř posouvat. */
function DevicePreview({ devices, name, light }: { devices: { desktop: string; tablet: string; mobile: string }; name: string; light?: boolean }) {
  const { locale } = useI18n();
  const [d, setD] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const L = locale === "en"
    ? { desktop: "Desktop", tablet: "Tablet", mobile: "Mobile", hint: "Scroll inside the preview" }
    : { desktop: "Počítač", tablet: "Tablet", mobile: "Mobil", hint: "Posouvejte uvnitř náhledu" };
  const tabs = [
    { id: "desktop" as const, Icon: Monitor },
    { id: "tablet" as const, Icon: Tablet },
    { id: "mobile" as const, Icon: Smartphone },
  ];
  const frame = {
    desktop: "max-w-5xl rounded-[18px] p-1.5 sm:p-2",
    tablet: "max-w-[560px] rounded-[34px] p-3",
    mobile: "max-w-[310px] rounded-[40px] p-2.5",
  }[d];
  const screen = { desktop: "h-[300px] sm:h-[520px] rounded-[12px]", tablet: "h-[560px] sm:h-[680px] rounded-[22px]", mobile: "h-[560px] sm:h-[600px] rounded-[30px]" }[d];
  return (
    <div>
      <div className="flex flex-col items-center gap-3">
        <div role="tablist" className={`relative grid grid-cols-3 rounded-full p-1 ${light ? "bg-white/10 ring-1 ring-white/15" : "bg-ink/5"}`}>
          {/* posuvné „tlačítko“ pod vybranou volbou, stejně jako u přepínače Google / Seznam */}
          <span aria-hidden className={`absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-full shadow transition-transform duration-300 ease-out ${light ? "bg-white" : "bg-ink"}`}
            style={{ transform: `translateX(${tabs.findIndex((x) => x.id === d) * 100}%)` }} />
          {tabs.map(({ id, Icon }) => (
            <button key={id} role="tab" aria-selected={d === id} onClick={() => setD(id)}
              className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${d === id ? (light ? "text-ink" : "text-white") : (light ? "text-white/70 hover:text-white" : "text-ink/60 hover:text-ink")}`}>
              <Icon className="w-4 h-4" />{L[id]}
            </button>
          ))}
        </div>
      </div>
      <div className={`mt-8 mx-auto bg-[#151517] shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)] ring-1 ring-white/10 transition-[max-width,border-radius,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${frame}`}>
        {d === "desktop" && (
          <div className="flex items-center gap-1.5 px-3 py-2">
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />)}
          </div>
        )}
        <div key={d} data-lenis-prevent className={`overflow-y-auto overscroll-contain bg-white transition-[height,border-radius] duration-500 ${screen}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={d} src={devices[d]} alt={`${name}: ${L[d]}`} loading="lazy" className="block w-full h-auto" />
        </div>
      </div>
      <div className="mt-4 flex justify-center">
        <span className={`inline-flex items-center gap-1.5 text-xs ${light ? "text-white/55" : "text-muted"}`}><MoveVertical className="w-3.5 h-3.5" />{L.hint}</span>
      </div>
    </div>
  );
}

/** Příspěvky jako balíček karet na sobě; kliknutím se otevře galerie na tmavém pozadí. */
function PostDeck({ posts, name }: { posts: string[]; name: string }) {
  const { locale } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  const close = () => setOpen(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % posts.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + posts.length) % posts.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, posts.length]);
  const top = posts.slice(0, 4).reverse(); // první příspěvek navrchu
  return (
    <>
      <button type="button" onClick={() => setOpen(0)} className="group relative mx-auto block w-[280px] aspect-[4/5]" aria-label={locale === "en" ? "Open all posts" : "Otevřít všechny příspěvky"}>
        {top.map((src, i) => {
          const r = [-9, -3, 4, 0][i] ?? 0, x = [-34, -12, 14, 0][i] ?? 0;
          return (
            <span key={src} className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_20px_40px_-20px_rgba(0,0,0,.45)] ring-1 ring-black/5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[transform:var(--h)]"
              style={{ transform: `translateX(${x}px) rotate(${r}deg)`, zIndex: i, ["--h" as string]: `translateX(${x * 1.8}px) rotate(${r * 1.6}deg)` }}>
              <Image src={src} alt="" width={1080} height={1350} sizes="300px" className="w-full h-full object-cover" />
            </span>
          );
        })}
        {posts.length > 4 && (
          <span className="absolute -top-3 -right-3 z-10 grid w-12 h-12 place-items-center rounded-full bg-ember text-white font-display font-bold shadow-lg">+{posts.length - 4}</span>
        )}
      </button>
      <div className="mt-8 flex justify-center">
        <button type="button" onClick={() => setOpen(0)} className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-5 py-3 text-sm font-semibold hover:bg-ember transition-colors">
          <Layers className="w-4 h-4" />{locale === "en" ? `View all ${posts.length} posts` : `Zobrazit všech ${posts.length} příspěvků`}
        </button>
      </div>
      {open !== null && (
        <div role="dialog" aria-modal="true" className="modal-fade fixed inset-0 z-[80] bg-black/90 backdrop-blur-sm flex flex-col" onClick={close}>
          <div className="flex items-center justify-between px-5 py-4 text-white/80 text-sm">
            <span>{locale === "en" ? "Post" : "Příspěvek"} {open + 1} / {posts.length}</span>
            <button type="button" onClick={close} className="grid w-10 h-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={locale === "en" ? "Close" : "Zavřít"}><X className="w-5 h-5" /></button>
          </div>
          <div className="modal-pop relative flex-1 flex items-center justify-center px-14 pb-6" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setOpen((open - 1 + posts.length) % posts.length)} className="absolute left-3 z-10 grid w-11 h-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="←"><ChevronLeft className="w-5 h-5" /></button>
            {/* pás všech příspěvků, který plynule odjede na vybraný; ostatní jsou menší a tlumené */}
            <div className="absolute inset-0 overflow-hidden" style={{ ["--w" as any]: "min(64vw, 400px)" }}>
              <div className="absolute left-1/2 top-1/2 flex items-center gap-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translate(calc(-${open} * (var(--w) + 24px) - var(--w) / 2), -50%)` }}>
                {posts.map((src, n) => (
                  <button key={src} type="button" onClick={() => setOpen(n)} style={{ width: "var(--w)" }}
                    className={`shrink-0 overflow-hidden rounded-2xl transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${n === open ? "scale-100 brightness-100" : "scale-[0.82] brightness-[0.45] hover:brightness-75"}`}>
                    <Image src={src} alt={`${name}: příspěvek ${n + 1}`} width={1080} height={1350} sizes="400px" className="w-full h-auto" />
                  </button>
                ))}
              </div>
            </div>
            <button type="button" onClick={() => setOpen((open + 1) % posts.length)} className="absolute right-3 z-10 grid w-11 h-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="→"><ChevronRight className="w-5 h-5" /></button>
          </div>
          <div className="flex justify-center gap-2 pb-6" onClick={(e) => e.stopPropagation()}>
            {posts.map((src, i) => (
              <button key={src} type="button" onClick={() => setOpen(i)} className={`w-10 h-12 overflow-hidden rounded-md transition-opacity ${i === open ? "ring-2 ring-white opacity-100" : "opacity-40 hover:opacity-80"}`}>
                <Image src={src} alt="" width={1080} height={1350} sizes="40px" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/** Telefon s animovanými stories: samy se přehrávají (jako video), ťuknutím vlevo/vpravo se přepíná. */
function StoriesPlayer({ stories, name, avatar }: { stories: string[]; name: string; avatar?: string }) {
  const { locale } = useI18n();
  const [i, setI] = useState(0);
  const DURATION = 6500;
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % stories.length), DURATION);
    return () => clearTimeout(t);
  }, [i, stories.length]);
  const W = PHONE_W, scale = W / 540;
  return (
    <div className="mx-auto w-fit rounded-[40px] bg-[#151517] p-2.5 shadow-[0_30px_60px_-25px_rgba(0,0,0,.5)]">
      <div className="relative overflow-hidden rounded-[32px] bg-black" style={{ width: W, height: PHONE_H }}>
        <iframe key={i} src={stories[i]} title={`${name}: story ${i + 1}`} tabIndex={-1} aria-hidden
          className="pointer-events-none absolute left-0 top-0 origin-top-left border-0" style={{ width: 540, height: 960, transform: `scale(${scale})` }} />
        {/* Ukazatele průběhu + profil */}
        <div className="absolute inset-x-0 top-0 p-3 bg-gradient-to-b from-black/50 to-transparent">
          <div className="flex gap-1">
            {stories.map((_, k) => (
              <span key={k} className="h-[3px] flex-1 rounded-full bg-white/35 overflow-hidden">
                <span className="block h-full bg-white origin-left" style={k < i ? { transform: "scaleX(1)" } : k === i ? { animation: `st-progress ${DURATION}ms linear forwards` } : { transform: "scaleX(0)" }} />
              </span>
            ))}
          </div>
          <div className="mt-2.5 flex items-center gap-2 text-white text-[13px]">
            {avatar && <Image src={avatar} alt="" width={64} height={64} className="w-7 h-7 rounded-full" />}
            <span className="font-semibold">{name.toLowerCase()}</span><span className="text-white/70">{locale === "en" ? "now" : "teď"}</span>
          </div>
        </div>
        <button type="button" aria-label="←" onClick={() => setI((i - 1 + stories.length) % stories.length)} className="absolute left-0 top-16 bottom-0 w-1/3" />
        <button type="button" aria-label="→" onClick={() => setI((i + 1) % stories.length)} className="absolute right-0 top-16 bottom-0 w-2/3" />
      </div>
      <style>{`@keyframes st-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </div>
  );
}

/** Jednotný popisek pod náhledy (ikona + text), stejný jako u náhledu webu. */
function Hint({ icon: Icon, children }: { icon: typeof MoveVertical; children: React.ReactNode }) {
  return <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-muted"><Icon className="w-3.5 h-3.5" />{children}</p>;
}
/** Společný rozměr telefonů v sekci sítí (vnitřní plocha 280 × 498 px, poměr 9:16). */
const PHONE_W = 280, PHONE_H = 498;

/** Náhled, který se po kliknutí zobrazí celý na tmavém pozadí (Esc nebo klik zavře). */
function Zoom({ src, alt, w, h, dark, bg, children }: { src: string; alt: string; w: number; h: number; dark?: boolean; bg?: string; children: React.ReactNode }) {
  const { locale } = useI18n();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="group relative block w-full overflow-hidden rounded-2xl text-left cursor-zoom-in" aria-label={`${locale === "en" ? "Enlarge" : "Zvětšit"}: ${alt}`}>
        {children}
        <span className="absolute right-3 top-3 grid w-9 h-9 place-items-center rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity"><Maximize2 className="w-4 h-4" /></span>
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={alt} className="modal-fade fixed inset-0 z-[80] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10 cursor-zoom-out" onClick={() => setOpen(false)}>
          <button type="button" onClick={() => setOpen(false)} className="absolute right-4 top-4 grid w-10 h-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label={locale === "en" ? "Close" : "Zavřít"}><X className="w-5 h-5" /></button>
          <figure className="modal-pop max-w-6xl w-full">
            {dark ? (
              <div className="rounded-2xl overflow-hidden p-8 sm:p-14" style={{ background: bg }}>
                <Image src={src} alt={alt} width={w} height={h} sizes="100vw" className="w-full h-auto max-h-[80vh] object-contain" />
              </div>
            ) : (
              <Image src={src} alt={alt} width={w} height={h} sizes="100vw" className="mx-auto block h-auto max-h-[80vh] w-full object-contain rounded-2xl" style={{ maxWidth: `min(100%, calc(80vh * ${w} / ${h}))` }} />
            )}
            <figcaption className="mt-3 text-center text-sm text-white/70">{alt}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}


/** Simulace výsledků hledání: přepínač Google / Seznam, výsledek s podstránkami a karta firmy (bez recenzí). */
function SearchPreview({ cs }: { cs: CaseStudy }) {
  const { locale } = useI18n();
  const [eng, setEng] = useState<"google" | "seznam">("google");
  const s = cs.search!;
  const en = locale === "en";
  const g = eng === "google";
  const link = g ? "text-[#1a0dab]" : "text-[#0055bb]";
  const L = en
    ? { web: "Website", route: "Directions", call: "Call", area: "Service area", hours: "Hours", phone: "Phone", sim: "Simulation: how the business appears in search results. Without reviews, the business is new." }
    : { web: "Web", route: "Trasa", call: "Zavolat", area: "Oblast", hours: "Otevírací doba", phone: "Telefon", sim: "Simulace: takhle se firma zobrazí ve výsledcích hledání. Bez recenzí, firma je nová." };
  return (
    <div>
      <div className="flex justify-center">
        <div className="relative grid grid-cols-2 rounded-full bg-white/10 p-1 ring-1 ring-white/15">
          {/* bílé „tlačítko“ se posune pod vybranou volbu */}
          <span aria-hidden className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow transition-transform duration-300 ease-out ${eng === "seznam" ? "translate-x-full" : ""}`} />
          {(["google", "seznam"] as const).map((k) => (
            <button key={k} type="button" onClick={() => setEng(k)} className={`relative z-10 w-28 rounded-full py-2 text-sm font-semibold transition-colors duration-300 ${eng === k ? "text-ink" : "text-white/70 hover:text-white"}`}>{k === "google" ? "Google" : "Seznam"}</button>
          ))}
        </div>
      </div>
      <p className="mt-8 pl-5 text-xs text-white/60">{en ? "visualisation" : "vizualizace"}</p>
      <div className="mt-2 rounded-[22px] bg-white text-[#202124] shadow-[0_30px_60px_-25px_rgba(0,0,0,.55)] overflow-hidden text-left">
        {/* hlavička vyhledávače */}
        <div className="flex items-center gap-4 border-b border-black/10 px-5 sm:px-7 py-4">
          <span className={`hidden sm:block font-semibold text-xl tracking-tight ${g ? "text-[#4285f4]" : "text-[#cc0000]"}`}>{g ? "Google" : "Seznam"}</span>
          <div className="flex-1 flex items-center gap-3 rounded-full border border-black/10 px-4 py-2.5 shadow-sm">
            <Search className="w-4 h-4 text-black/40" /><span className="text-[15px]">{s.query}</span>
          </div>
        </div>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-8 px-5 sm:px-7 py-6">
          {/* výsledek */}
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span className="relative w-8 h-8 rounded-full bg-[#f1f3f4] overflow-hidden ring-1 ring-black/10">{cs.images.profile && <Image src={cs.images.profile} alt="" fill sizes="32px" className="object-cover" />}</span>
              <div className="leading-tight"><div className="text-sm">{cs.name}</div><div className="text-xs text-black/55">https://{s.domain}</div></div>
            </div>
            <div className={`mt-2 text-xl leading-snug ${link} hover:underline cursor-default`}>{s.title}</div>
            <p className="mt-1.5 text-sm leading-relaxed text-black/70">{s.description}</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-3 border-l-2 border-black/5 pl-4">
              {s.sitelinks.map((sl) => (
                <div key={sl.title}><div className={`text-[15px] ${link}`}>{sl.title}</div><div className="text-xs text-black/55">{sl.text}</div></div>
              ))}
            </div>
            {/* další výsledky jen naznačené */}
            <div className="mt-8 space-y-6 opacity-50" aria-hidden>
              {[0, 1].map((i) => (
                <div key={i} className="space-y-2"><div className="h-3 w-40 rounded bg-black/10" /><div className="h-4 w-3/4 rounded bg-black/15" /><div className="h-3 w-full rounded bg-black/10" /><div className="h-3 w-2/3 rounded bg-black/10" /></div>
              ))}
            </div>
          </div>
          {/* karta firmy */}
          <aside className="rounded-2xl border border-black/10 overflow-hidden self-start">
            {g ? (
              <div className="grid grid-cols-3 gap-0.5 h-28">
                {s.photos.map((p) => <div key={p} className="relative"><Image src={p} alt="" fill sizes="120px" className="object-cover" /></div>)}
              </div>
            ) : (
              <div className="relative h-28 bg-[#e8eee4] overflow-hidden">
                <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(#fff 2px, transparent 2px), linear-gradient(90deg, #fff 2px, transparent 2px)", backgroundSize: "34px 34px", transform: "rotate(-12deg) scale(1.4)" }} />
                <MapPin className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full w-8 h-8 text-[#cc0000] fill-[#cc0000]/20" />
              </div>
            )}
            <div className="p-4">
              {!g && <div className="text-[11px] font-semibold uppercase tracking-wider text-[#cc0000]">Firmy.cz</div>}
              <div className="text-xl font-medium">{cs.name}</div>
              <div className="text-sm text-black/60">{s.category} · {s.area}</div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                {[{ I: Globe, t: L.web }, { I: Navigation, t: L.route }, { I: PhoneIcon, t: L.call }].map(({ I, t }) => (
                  <span key={t} className="flex flex-col items-center gap-1"><span className={`grid w-9 h-9 place-items-center rounded-full border border-black/15 ${g ? "text-[#1a73e8]" : "text-[#cc0000]"}`}><I className="w-4 h-4" /></span>{t}</span>
                ))}
              </div>
              <dl className="mt-4 space-y-2 border-t border-black/10 pt-3 text-sm">
                <div className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 text-black/45 shrink-0" /><span><span className="text-black/55">{L.area}:</span> {s.area}</span></div>
                <div className="flex gap-2"><Clock className="w-4 h-4 mt-0.5 text-black/45 shrink-0" /><span><span className="text-black/55">{L.hours}:</span> <span className="text-[#188038]">{s.hours}</span></span></div>
                <div className="flex gap-2"><PhoneIcon className="w-4 h-4 mt-0.5 text-black/45 shrink-0" /><span><span className="text-black/55">{L.phone}:</span> {s.phone}</span></div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/** Co měříme: jednoduše, aby klient věděl, jestli se web vyplácí. */
function Measuring() {
  const { locale } = useI18n();
  const en = locale === "en";
  const items = en
    ? [{ I: PhoneIcon, t: "Calls from the website", d: "How many people tapped the phone number." }, { I: Inbox, t: "Enquiries", d: "How many sent the contact form." }, { I: Compass, t: "Where they came from", d: "Search, maps, social media or word of mouth." }]
    : [{ I: PhoneIcon, t: "Kliky na telefon", d: "Kolik lidí z webu zavolalo." }, { I: Inbox, t: "Poptávky", d: "Kolik lidí poslalo formulář." }, { I: Compass, t: "Odkud přišli", d: "Z vyhledávání, z map, ze sociálních sítí, nebo na doporučení." }];
  return (
    <div className="mt-14 grid lg:grid-cols-[0.8fr_1.2fr] gap-8 items-center text-white">
      <div>
        <div className="text-sm font-semibold text-white/60">{en ? "Measuring" : "Měření"}</div>
        <p className="mt-2 t-h3 font-medium leading-snug">{en ? "Measuring what the website brings in." : "Měříme, co web přináší."}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-white/65">{en ? "No complicated charts. Once a month an automatic e-mail with an overview. Measured only with visitor consent, in line with GDPR." : "Žádné složité grafy. Jednou měsíčně automaticky přijde e-mail s přehledem. Měříme jen se souhlasem návštěvníka, podle pravidel GDPR."}</p>
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        {items.map(({ I, t, d }) => (
          <div key={t} className="rounded-2xl bg-white/[0.07] ring-1 ring-white/10 p-5">
            <I className="w-5 h-5 text-white/80" />
            <div className="mt-4 font-semibold">{t}</div>
            <div className="mt-1 text-sm text-white/60">{d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}


/** Varianty loga: barevné, na tmavé, jednobarevné černé a bílé, na akcentu, samotná ikona. */
function LogoVariants({ cs, slogan }: { cs: CaseStudy; slogan?: string }) {
  const { locale } = useI18n();
  const m = cs.logoMark!;
  const deep = cs.colors[0]?.hex ?? "#000", brand = cs.colors[1]?.hex ?? "#000", accent = cs.colors[2]?.hex ?? "#fc0", light = cs.colors[3]?.hex ?? "#fff";
  const en = locale === "en";
  const font = FONT_FAMILY[cs.fonts[0]]?.family;
  const Mark = ({ m1, m3, cls = "w-12 h-12" }: { m1: string; m3: string; cls?: string }) =>
    <svg viewBox="0 0 64 64" className={cls} style={{ ["--m1" as any]: m1, ["--m3" as any]: m3 }} aria-hidden dangerouslySetInnerHTML={{ __html: m.svg }} />;
  const Lock = ({ m1, m3, text, tag }: { m1: string; m3: string; text: string; tag: string }) => (
    <span className="flex items-center gap-2.5">
      <Mark m1={m1} m3={m3} />
      <span className="leading-none" style={{ fontFamily: font }}>
        <span className="block text-[26px] font-extrabold tracking-tight" style={{ color: text }}>{cs.name}</span>
        <span className="block mt-1 text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: tag }}>{m.tagline}</span>
      </span>
    </span>
  );
  const ink = "#0B0B0C";
  const items: { bg: string; label: string; ring?: boolean; node: React.ReactNode }[] = [
    { bg: "#ffffff", ring: true, label: en ? "Full colour" : "Plnobarevné", node: <Lock m1={brand} m3={accent} text={deep} tag={brand} /> },
    { bg: deep, label: en ? "Reversed" : "Inverzní", node: <Lock m1="#ffffff" m3={accent} text="#ffffff" tag={accent} /> },
    { bg: "#ffffff", ring: true, label: en ? "Black · mono" : "Černé · monochrom", node: <Lock m1={ink} m3={ink} text={ink} tag={ink} /> },
    { bg: brand, label: en ? "White · mono" : "Bílé · negativ", node: <Lock m1="#ffffff" m3="#ffffff" text="#ffffff" tag="#ffffff" /> },
    { bg: accent, label: en ? "On yellow · mono" : "Na žluté · monochrom", node: <Lock m1={deep} m3={deep} text={deep} tag={deep} /> },
    { bg: light, ring: true, label: en ? "Icon · colour and mono" : "Ikona · barevná a monochrom", node: (
      <span className="flex items-end gap-3">
        <span className="grid place-items-center w-16 h-16 rounded-2xl" style={{ background: brand }}><Mark m1="#ffffff" m3={accent} cls="w-11 h-11" /></span>
        <span className="grid place-items-center w-16 h-16 rounded-2xl" style={{ background: ink }}><Mark m1="#ffffff" m3="#ffffff" cls="w-11 h-11" /></span>
        <span className="grid place-items-center w-16 h-16 rounded-2xl bg-white ring-1 ring-ink/10"><Mark m1={ink} m3={ink} cls="w-11 h-11" /></span>
      </span>
    ) },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map((it) => (
        <div key={it.label} className={`relative rounded-2xl h-32 grid place-items-center ${it.ring ? "ring-1 ring-ink/10" : ""}`} style={{ background: it.bg }}>
          {it.node}
          <span className="absolute left-3 bottom-2 text-[10px] font-semibold uppercase tracking-wider" style={{ color: it.bg === "#ffffff" || it.bg === light || it.bg === accent ? "rgba(0,0,0,.4)" : "rgba(255,255,255,.5)" }}>{it.label}</span>
        </div>
      ))}
    </div>
  );
}


/** Logo (symbol + název + podtitul) z vektoru značky. */
function BrandLock({ cs, m1, m3, text, tag, scale = 1 }: { cs: CaseStudy; m1: string; m3: string; text: string; tag: string; scale?: number }) {
  const m = cs.logoMark!;
  const font = FONT_FAMILY[cs.fonts[0]]?.family;
  return (
    <span className="flex items-center" style={{ gap: 10 * scale }}>
      <svg viewBox="0 0 64 64" style={{ width: 48 * scale, height: 48 * scale, ["--m1" as any]: m1, ["--m3" as any]: m3 }} aria-hidden dangerouslySetInnerHTML={{ __html: m.svg }} />
      <span className="leading-none" style={{ fontFamily: font }}>
        <span className="block font-extrabold tracking-tight" style={{ color: text, fontSize: 26 * scale }}>{cs.name}</span>
        <span className="block font-bold uppercase" style={{ color: tag, fontSize: 9 * scale, letterSpacing: "0.2em", marginTop: 4 * scale }}>{m.tagline}</span>
      </span>
    </span>
  );
}

/** Tiskoviny: vizitka (přední a zadní strana) a leták, kreslené z barev a loga značky. */
function PrintSet({ cs }: { cs: CaseStudy }) {
  const { locale } = useI18n();
  const en = locale === "en";
  const deep = cs.colors[0]?.hex ?? "#000", brand = cs.colors[1]?.hex ?? "#000", accent = cs.colors[2]?.hex ?? "#fc0";
  const font = FONT_FAMILY[cs.fonts[0]]?.family;
  const phone = cs.search?.phone ?? "";
  const web = cs.search?.domain ?? "";
  const slogan = cs.text[locale].brand.slogan;
  const [flip, setFlip] = useState(false);
  const Label = ({ children }: { children: React.ReactNode }) => <div className="mt-2 text-xs font-medium text-muted">{children}</div>;
  return (
    <div>
      <div>
        <button type="button" onClick={() => setFlip((f) => !f)} aria-label={en ? "Flip the business card" : "Otočit vizitku"} className="group block w-full max-w-[520px] [perspective:1400px]">
          <div className={`relative aspect-[85/55] transition-transform duration-700 [transform-style:preserve-3d] shadow-[0_20px_40px_-20px_rgba(0,0,0,.45)] rounded-xl ${flip ? "[transform:rotateY(180deg)]" : ""}`}>
        <div className="absolute inset-0 rounded-xl grid place-items-center [backface-visibility:hidden]" style={{ background: deep }}>
          <BrandLock cs={cs} m1="#ffffff" m3={accent} text="#ffffff" tag={accent} scale={1.1} />
        </div>
        <div className="absolute inset-0 rounded-xl bg-white ring-1 ring-ink/10 p-6 flex flex-col justify-between text-left [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ fontFamily: font }}>
          <div>
            <div className="text-xl font-extrabold" style={{ color: deep }}>Pavel</div>
            <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: brand }}>{en ? "owner and technician" : "majitel a technik"}</div>
          </div>
          <div className="flex items-end justify-between gap-3">
            <div className="text-sm leading-snug" style={{ color: deep }}>
              <div className="font-bold text-base">{phone}</div>
              <div>{web}</div>
            </div>
            <span className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider" style={{ background: accent, color: deep }}>Nonstop 24/7</span>
          </div>
        </div>
          </div>
        </button>
        <Label>{flip ? (en ? "Business card · back" : "Vizitka · zadní strana") : (en ? "Business card · front" : "Vizitka · přední strana")} · <span className="text-ink/60">{en ? "click to flip" : "kliknutím otočíte"} ↻</span></Label>
      </div>
    </div>
  );
}

/** Merch: logo vložené do fotky prázdného předmětu (mockup). */
function MerchSet({ cs }: { cs: CaseStudy }) {
  const deep = cs.colors[0]?.hex ?? "#000", brand = cs.colors[1]?.hex ?? "#000", accent = cs.colors[2]?.hex ?? "#fc0";
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {cs.images.merch!.map((it) => (
        <div key={it.src} className="relative overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={it.src} alt={it.alt} loading="lazy" className="w-full aspect-[4/3] object-cover" />
          <div className="absolute -translate-x-1/2 -translate-y-1/2 mix-blend-multiply" style={{ left: `${it.x}%`, top: `${it.y}%`, width: `${it.w}%` }}>
            <div className="origin-center flex justify-center" style={{ transform: "scale(var(--s,1))" }}>
              <BrandLock cs={cs} m1={brand} m3={accent} text={deep} tag={brand} scale={0.9} />
            </div>
          </div>
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent px-4 pb-3 pt-8 text-sm font-medium text-white">{it.alt}</span>
        </div>
      ))}
    </div>
  );
}


/** Kroky spolupráce jako vodorovný pás (stejný jako služby na úvodní stránce) s časovou osou pod kartami. */
function ProcessCarousel({ steps }: { steps: { title: string; text: string }[] }) {
  const { t } = useI18n();
  const track = useRef<HTMLOListElement>(null);
  useNudge(track);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(() => { update(); window.addEventListener("resize", update); return () => window.removeEventListener("resize", update); }, []);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };
  const arrow = "absolute top-[40%] -translate-y-1/2 z-10 hidden sm:flex w-12 h-12 rounded-full bg-white border border-ink/15 shadow-[0_6px_20px_-6px_rgba(11,11,12,0.25)] items-center justify-center text-ink transition-colors duration-300 hover:bg-ink hover:text-white hover:border-ink disabled:bg-paper disabled:text-ink/25 disabled:border-ink/10 disabled:shadow-none disabled:cursor-default disabled:hover:bg-paper disabled:hover:text-ink/25";
  // Tři a méně kroků se vejdou vedle sebe: bez posouvání a šipek
  const few = steps.length <= 4;
  return (
    <div className="relative">
      {!few && <button type="button" onClick={() => scroll(-1)} disabled={edge.start} aria-label={t.home.prev} className={`${arrow} left-0 -translate-x-1/2`}><ArrowLeft className="w-5 h-5" /></button>}
      {!few && <button type="button" onClick={() => scroll(1)} disabled={edge.end} aria-label={t.home.next} className={`${arrow} right-0 translate-x-1/2`}><ArrowRight className="w-5 h-5" /></button>}
      <ol ref={track} onScroll={update} className="mt-6 pt-2 pb-2 flex gap-5 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {steps.map((st, i) => (
          <li key={st.title} data-card className={`snap-start shrink-0 flex flex-col ${few ? (steps.length === 4 ? "w-[82%] sm:w-[46%] lg:w-[calc((100%-3.75rem)/4)]" : "w-[82%] sm:w-[46%] lg:w-[calc((100%-2.5rem)/3)]") : "w-[82%] sm:w-[46%] lg:w-[calc((100%-2.5rem)/3.25)]"}`}>
            <div className="flex-1 rounded-3xl bg-white border border-ink/10 p-6 sm:p-7 flex flex-col">
              {(() => { const I = (steps.length === 4 ? [MessagesSquare, PenTool, Hammer, Rocket] : steps.length === 3 ? [MessagesSquare, PenTool, Rocket] : [])[i]; return I ? <span className="mb-4 grid w-11 h-11 place-items-center rounded-2xl bg-ember/10 text-ember"><I className="w-5 h-5" /></span> : null; })()}
              <span className="font-display text-xl font-bold">{st.title}</span>
              <span className="mt-2 text-[15px] leading-relaxed text-muted flex-1">{st.text.split("**").map((part, k) => k % 2 ? <strong key={k} className="font-semibold text-ink">{part}</strong> : part)}</span>
            </div>
            {/* časová osa: úsek čáry jde i přes mezeru k další kartě */}
            <div className="relative mt-4 h-10">
              <span aria-hidden className={`absolute top-1/2 h-0.5 -translate-y-1/2 bg-ember/50 ${i === 0 ? "left-1/2" : "left-0"} ${i === steps.length - 1 ? "right-1/2" : "-right-5"}`} />
              <span className="relative z-10 mx-auto grid w-10 h-10 place-items-center rounded-full bg-paper border-2 border-ember font-display text-sm font-bold text-ember">{i + 1}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Služby, které klient dostal: názvy a tlačítka (stejné u všech projektů). */
const SERVICE_BLOCK: Record<string, { cs: [string, string]; en: [string, string] }> = {
  "weby-a-e-shopy": { cs: ["Webová stránka", "Chci webovou stránku"], en: ["Website", "I want a website"] },
  "design-a-branding": { cs: ["Branding", "Chci logo a branding"], en: ["Branding", "I want branding"] },
  "socialni-site": { cs: ["Sociální sítě", "Chci sociální sítě"], en: ["Social media", "I want social media"] },
};

function ServiceHeader({ slug, n, text }: { slug: string; n: number; total: number; text?: string }) {
  const { locale, servicePath } = useI18n();
  const b = SERVICE_BLOCK[slug]?.[locale];
  if (!b) return null;
  const en = locale === "en";
  return (
    <div id={`sluzba-${slug}`} className="scroll-mt-28">
    <Reveal className="border-t border-ink/15 pt-8 mb-12 sm:mb-14">
      <h2 className="t-h2 flex items-baseline gap-3"><span className="text-ink/15">#{n}</span>{b[0]}</h2>
      {text && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{text}</p>}
      <a href={servicePath(slug)} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70 hover:text-ember transition-colors">{en ? "What the service includes" : "Co obsahuje služba"} <ArrowRight className="w-4 h-4" /></a>
    </Reveal>
    </div>
  );
}

export function CaseStudyPage({ cs }: { cs: CaseStudy }) {
  const { locale, path, c } = useI18n();
  const t = cs.text[locale];
  const services = cs.services
    .map((slug) => c.services[contents.cs.services.findIndex((s) => s.slug === slug)]?.title)
    .filter(Boolean) as string[];
  const brand = cs.colors[1]?.hex ?? "#0B0B0C";
  const blocks = cs.services.filter((sl) => SERVICE_BLOCK[sl]);
  const nOf = (sl: string) => blocks.indexOf(sl) + 1;
  const head = (sl: string) => blocks.includes(sl) ? <ServiceHeader slug={sl} n={nOf(sl)} total={blocks.length} text={t.solution.items?.find((x) => x.slug === sl)?.text} /> : null;
  const deep = cs.colors[0]?.hex ?? "#000";

  return (
    <SiteLayout cta="light">
      {/* Úvod: rám LiftDigi (tmavý jako ostatní stránky), projekt jako „obálka“ v kartě vpravo */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute -top-56 -right-40 w-[640px] h-[640px] glow [--a:.20] pointer-events-none" />
        <Container className="relative pt-32 sm:pt-40 pb-14 sm:pb-16">
          <div className="hero-in grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
            <div>
              <a href={path("portfolio")} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm text-white/85 hover:bg-white/20">← Portfolio</a>
              <h1 className="mt-6 t-h1">{cs.name}</h1>
              <p className="mt-3 t-h3 font-medium leading-snug text-white/85">{t.tagline ?? ((x) => x.charAt(0).toUpperCase() + x.slice(1))(t.title.split(": ")[1] ?? t.title)}</p>
              <div className="mt-8">
                <div className="text-xs font-semibold uppercase tracking-wider text-white/50">{locale === "en" ? "Services we provided" : "Poskytnuté služby"}</div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {services.map((st) => <li key={st} className="rounded-full bg-white text-ink px-3.5 py-1.5 text-sm font-semibold">{st}</li>)}
                </ul>
              </div>
            </div>
            {/* Obálka projektu v jeho barvách */}
            <div className="relative w-full max-w-[460px] justify-self-center aspect-[2/1] rounded-[28px] overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]" style={{ background: `radial-gradient(ellipse 80% 80% at 80% 0%, rgba(255,255,255,.16), transparent 60%), linear-gradient(150deg, ${brand}, ${deep})` }}>
              <div className="absolute inset-0 grid place-items-center px-10 pt-4 pb-10">
                <Image src={cs.images.logo} alt={`${cs.name}: logo`} width={556} height={256} priority className="w-full max-w-[260px] h-auto drop-shadow-[0_20px_30px_rgba(0,0,0,.25)]" />
              </div>
              <div className="absolute left-5 bottom-5 flex gap-1.5">
                {cs.colors.map((col) => <span key={col.hex} className="w-5 h-5 rounded-full ring-2 ring-white/30" style={{ background: col.hex }} title={col.name} />)}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Fakta + zadání + řešení; šipka na předělu vede z úvodu k obsahu */}
      <section id="zadani" className="relative py-14 sm:py-16 scroll-mt-20">
        <Container>

          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
            <Reveal>
              <Eyebrow>{t.brief.title}</Eyebrow>
              <p className="mt-2 t-h3 font-medium leading-snug">{t.brief.text}</p>
              {cs.kind !== "klient" && (
                <p className="mt-5 text-sm text-muted">{t.note}</p>
              )}
            </Reveal>
            <Reveal delay={0.08}>
              <Eyebrow>{t.solution.title}</Eyebrow>
              {t.solution.items ? (
                <ol className="mt-0 divide-y divide-ink/10">
                  {t.solution.items.map((it, i) => (
                    <li key={it.slug}>
                      <a href={`#sluzba-${it.slug}`} className="group block py-5">
                        <span className="block">
                          <span className="flex items-baseline gap-2 font-display text-xl font-bold"><span className="text-ink/15">#{i + 1}</span><span className="group-hover:text-ember transition-colors">{SERVICE_BLOCK[it.slug]?.[locale][0] ?? it.slug}</span><ArrowDown className="w-4 h-4 self-center opacity-40 group-hover:opacity-100" /></span>
                          <span className="mt-2 block text-[15px] leading-relaxed text-ink/75">{it.why ?? it.text}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
              <ul className="mt-5 space-y-4">
                {(t.solution.points ?? []).map((p) => (
                  <li key={p} className="flex gap-3 text-[17px] leading-relaxed">
                    <span className="mt-1 grid w-6 h-6 shrink-0 place-items-center rounded-full bg-ember/10 text-ember"><Check className="w-3.5 h-3.5" strokeWidth={3} /></span>{p}
                  </li>
                ))}
              </ul>
              )}
            </Reveal>
          </div>
          {t.process && (
            <div className="mt-20 sm:mt-24">
              <Reveal className="max-w-2xl">
                <Eyebrow>{t.process.title}</Eyebrow>
              </Reveal>
              <ProcessCarousel steps={t.process.steps} />
            </div>
          )}
        </Container>
      </section>

      {/* Služba: branding (logo a barvy, písma, doplňky) */}
      <section className="pt-2 pb-14 sm:pb-16">
        <Container>{head("design-a-branding")}</Container>
        <Container className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <Eyebrow>{t.brand.title}</Eyebrow>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.brand.text}</p>
            {t.brand.slogan && (
              <div className="mt-8 rounded-2xl p-6 bg-white ring-1 ring-ink/10">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted">{locale === "en" ? "Slogan (Czech)" : "Slogan"}</div>
                <p className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight" style={{ fontFamily: FONT_FAMILY[cs.fonts[0]]?.family, color: deep }}>{t.brand.slogan}</p>
              </div>
            )}
            <div className="mt-8 grid grid-cols-4 gap-3">
              {cs.colors.map((c) => (
                <div key={c.hex}>
                  <div className={`aspect-square rounded-2xl ${c.dark ? "" : "ring-1 ring-ink/10"}`} style={{ background: c.hex }} />
                  <div className="mt-2 text-sm font-semibold">{c.name}</div>
                  <div className="text-xs text-muted">{c.hex}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="grid gap-4">
            {cs.logoMark ? <LogoVariants cs={cs} /> : (<>
            <div className="rounded-3xl bg-white border border-ink/10 p-10 sm:p-14 grid place-items-center">
              <Image src={cs.images.logoLight ?? cs.images.logo} alt={`${cs.name}: logo`} width={556} height={256} className="w-3/4 h-auto" />
            </div>
            <div className="rounded-3xl p-10 sm:p-14 grid place-items-center" style={{ background: deep }}>
              <Image src={cs.images.logo} alt={`${cs.name}: logo na tmavém podkladu`} width={556} height={256} className="w-3/4 h-auto" />
            </div>
            </>)}
          </Reveal>
        </Container>
        {cs.fonts.some((n) => FONT_FAMILY[n]) && (
          <Container className="mt-16 sm:mt-20">
            <Reveal>
              <Eyebrow>{locale === "en" ? "Typography" : "Písma"}</Eyebrow>
              <p className="mt-2 text-[15px] leading-relaxed text-muted max-w-2xl">{locale === "en"
                ? "A distinctive font for headings, a highly readable one for text. Both with full Czech diacritics and enough weights for the website, car wrap and social posts."
                : "Výrazné písmo na nadpisy a dobře čitelné na text. Obě s plnou českou diakritikou a dostatkem řezů pro web, polep auta i příspěvky na sítě."}</p>
            </Reveal>
            <div className="mt-10 grid lg:grid-cols-2 gap-5">
              {cs.fonts.map((n, i) => <Reveal key={n} delay={i * 0.08} className="h-full"><FontSpecimen name={n} index={i} accent={cs.colors[1]?.hex ?? "#0B0B0C"} /></Reveal>)}
            </div>
          </Container>
        )}
      </section>

      {/* Doplňky značky: polep auta, samolepky */}
      <section className="pb-14 sm:pb-16">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>{t.print.title}</Eyebrow>
          </Reveal>
          {/* Vizualizace v reálu: fotky vedle sebe, kliknutím se zvětší */}
          <h3 className="mt-4 font-display text-xl font-bold">{locale === "en" ? "Vehicle wrap" : "Polep auta"} <span className="ml-1 font-sans text-sm font-normal text-muted">{locale === "en" ? "visualisation (mockup)" : "vizualizace (mockup)"}</span></h3>
          {cs.images.photos && (<>
            <div className="mt-4 grid sm:grid-cols-3 gap-4">
              {cs.images.photos.map((ph, k) => (
                <Reveal key={ph.src} delay={k * 0.06}>
                  <Zoom src={ph.src} alt={ph.alt} w={ph.w} h={ph.h}>
                    <div className="relative overflow-hidden rounded-2xl">
                      <Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes="(min-width: 640px) 400px, 100vw" className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-8 text-left text-sm font-medium text-white">{ph.alt}</span>
                    </div>
                  </Zoom>
                </Reveal>
              ))}
            </div>
          </>)}
          {/* Návrhy tiskovin: menší karty v jedné řadě, kliknutím se zobrazí celé */}
          <div className={`mt-4 grid gap-4 ${cs.images.print.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
            {cs.images.print.map((pr, k) => (
              <Reveal key={pr.src} delay={k * 0.06}>
                <Zoom src={pr.src} alt={pr.alt} w={1600} h={600} dark bg="#ffffff">
                  <div className="relative h-44 rounded-2xl px-6 pt-5 pb-9 flex items-center justify-center bg-white border border-ink/10">
                    <Image src={pr.src} alt={pr.alt} width={1200} height={600} className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute left-4 bottom-3 text-xs font-medium text-muted">{pr.alt}</span>
                  </div>
                </Zoom>
              </Reveal>
            ))}
          </div>
          {cs.logoMark && (<>
            <h3 className="mt-14 font-display text-xl font-bold">{locale === "en" ? "Print" : "Tiskoviny"}</h3>
            <div className="mt-4"><PrintSet cs={cs} /></div>
          </>)}
          {cs.logoMark && cs.images.merch && (<>
            <h3 className="mt-14 font-display text-xl font-bold">Merch</h3>
            <div className="mt-4"><MerchSet cs={cs} /></div>
          </>)}
        </Container>
      </section>

      {/* Služba: web (náhled na zařízeních) */}
      <section className="pb-14 sm:pb-16">
        <Container>
          {head("weby-a-e-shopy")}
          <div className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] px-5 py-14 sm:p-14 lg:p-20" style={{ background: deep }}>
          <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
          <div className="relative">
          <Reveal className="text-center text-white">
            <p className="t-h3 font-medium">{locale === "en" ? "Try the website on every device" : "Vyzkoušejte si web na všech zařízeních"}</p>
          </Reveal>
          <div className="mt-8">
            {cs.images.devices ? (<>
              <DevicePreview devices={cs.images.devices} name={cs.name} light />
              <div className="mt-10 flex justify-center">
                <a href={cs.demoUrl} target="_blank" rel="noopener" className="group flex items-center gap-2 rounded-full bg-white/10 p-1.5 pl-5 ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-white/15">
                  <Globe className="w-4 h-4 text-white/60" />
                  <span className="text-sm text-white/80 pr-2">{locale === "en" ? "The website runs live, try it yourself" : "Web běží naživo, vyzkoušejte si ho"}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-ink px-4 py-2 text-sm font-semibold">
                    {t.ctaDemo} <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
                  </span>
                </a>
              </div>
            </>) : (
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-8 max-w-4xl mx-auto">
              {cs.images.phones.map((src, i) => (
                <Reveal key={src} delay={i * 0.08} className={i === 1 ? "sm:translate-y-10" : i === 2 ? "hidden sm:block" : ""}>
                  <Phone src={src} alt={`${cs.name}: web na mobilu ${i + 1}`} />
                </Reveal>
              ))}
            </div>
            )}
          </div>
          {cs.search && (
            <div className="mt-20 sm:mt-24 border-t border-white/10 pt-14 sm:pt-16">
              <Reveal className="text-center text-white max-w-2xl mx-auto">
                <p className="t-h3 font-medium">{locale === "en" ? "Found on Google and Seznam" : "K nalezení na Googlu i Seznamu"}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/65">{locale === "en"
                  ? "The website is built for search engines from the start (SEO): page titles, descriptions, speed and structured data. We also set up a Google Business Profile and a Firmy.cz listing, so people find the business on the map too."
                  : "Web je od začátku stavěný pro vyhledávače (SEO): názvy stránek, popisy, rychlost a strukturovaná data. K tomu jsme založili firemní profil na Googlu a záznam na Firmy.cz, aby firmu lidé našli i na mapě."}</p>
              </Reveal>
              <div className="mt-10"><SearchPreview cs={cs} /></div>
              <Measuring />
            </div>
          )}
          </div>
          </div>
        </Container>
      </section>

      {/* Služba: sociální sítě (profil na Instagramu, stories, příspěvky) */}
      <section className="pt-2 pb-14 sm:pb-16">
        <Container>
          {head("socialni-site")}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-10 items-center">
            {/* Instagram v telefonu */}
            <Reveal>
              <p className="mx-auto mb-2 pl-7 text-xs text-muted" style={{ width: PHONE_W + 20 }}>{locale === "en" ? "visualisation" : "vizualizace"}</p>
              <div className="mx-auto w-fit rounded-[40px] bg-[#151517] p-2.5 shadow-[0_30px_60px_-25px_rgba(0,0,0,.5)]">
                <div data-lenis-prevent className="overflow-y-auto overscroll-contain rounded-[32px] bg-white text-[#0f0f0f] text-[13px]" style={{ width: PHONE_W, height: PHONE_H }}>
                  <div className="sticky top-0 z-10 bg-white/95 backdrop-blur px-4 pt-4 pb-2 flex items-center justify-between">
                    <span className="font-semibold text-[15px]">{cs.socialProfile?.handle ?? cs.name}</span>
                    <MoreHorizontal className="w-5 h-5" />
                  </div>
                  <div className="px-4 pt-2 flex items-center gap-3">
                    {cs.images.profile && <span className="p-[3px] rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]"><Image src={cs.images.profile} alt="" width={160} height={160} className="w-16 h-16 rounded-full ring-2 ring-white" /></span>}
                    <div className="flex-1 grid grid-cols-3 gap-1 text-center [&_div:last-child]:text-[10.5px] [&_div:last-child]:leading-tight">
                      <div><div className="font-semibold">{cs.images.social.length}</div><div className="text-xs">{locale === "en" ? "posts" : "příspěvků"}</div></div>
                      <div><div className="font-semibold">–</div><div className="text-xs">{locale === "en" ? "followers" : "sledujících"}</div></div>
                      <div><div className="font-semibold">–</div><div className="text-xs">{locale === "en" ? "following" : "sleduje"}</div></div>
                    </div>
                  </div>
                  <div className="px-4 pt-3 text-[13px] leading-snug">
                    <div className="font-semibold">{cs.name}</div>
                    {cs.socialProfile && <div className="text-black/50">{cs.socialProfile.category}</div>}
                    {cs.socialProfile?.bio.map((l) => <div key={l}>{l}</div>)}
                  </div>
                  <div className="px-4 pt-3 grid grid-cols-2 gap-1.5 text-[13px] font-semibold">
                    <span className="rounded-lg bg-[#0095f6] text-white text-center py-1.5">{locale === "en" ? "Follow" : "Sledovat"}</span>
                    <span className="rounded-lg bg-black/[0.06] text-center py-1.5">{locale === "en" ? "Message" : "Zpráva"}</span>
                  </div>
                  {cs.socialProfile?.highlights && (
                    <div className="px-4 pt-4 flex gap-4">
                      {cs.socialProfile.highlights.map((h) => (
                        <div key={h.label} className="flex flex-col items-center gap-1">
                          <span className="p-[2px] rounded-full ring-1 ring-black/15"><Image src={h.image} alt="" width={110} height={110} className="w-14 h-14 rounded-full" /></span>
                          <span className="text-[11px]">{h.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-4 border-t border-black/10 flex justify-around py-2.5 text-black/70"><Grid3X3 className="w-5 h-5" /><Clapperboard className="w-5 h-5 opacity-40" /><UserSquare className="w-5 h-5 opacity-40" /></div>
                  <div className="grid grid-cols-3 gap-0.5">
                    {cs.images.social.map((src, i) => (
                      <Image key={src} src={src} alt={`${cs.name}: příspěvek ${i + 1}`} width={1080} height={1350} sizes="110px" className="w-full h-auto" />
                    ))}
                  </div>
                </div>
              </div>
              <Hint icon={MoveVertical}>{locale === "en" ? "Scroll inside the profile" : "Posouvejte uvnitř profilu"}</Hint>
            </Reveal>
            {/* Stories: přehrávají se samy jako video */}
            {cs.stories && (
              <Reveal delay={0.05}>
                <StoriesPlayer stories={cs.stories} name={cs.name} avatar={cs.images.profile} />
                <Hint icon={MousePointerClick}>{locale === "en" ? "Stories play like a video · tap to switch" : "Stories běží jako video · ťuknutím přepnete"}</Hint>
              </Reveal>
            )}
            {/* Balíček příspěvků (na sobě); po kliknutí galerie v modálu */}
            <Reveal delay={0.08}>
              <PostDeck posts={cs.images.social} name={cs.name} />
            </Reveal>
          </div>
        </Container>
      </section>


    </SiteLayout>
  );
}
