"use client";
import { useNudge } from "../lib/useNudge";
import { ToolIcon } from "../components/ToolIcon";
import { HeroMark } from "../components/HeroMark";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { SiteLayout } from "../components/Layout";
import { Container, Eyebrow, Reveal, ButtonLink, Icon, Photo, Squiggle } from "../components/ui";
import { SplitReveal } from "../components/fx";
import { useSite, useI18n } from "../lib/site";
import { ReferenceCard } from "../components/ReferenceCard";
import type { Reference } from "../content";
import { contents } from "../i18n";
import { ServiceCard } from "../components/ServiceCard";

/** Jednotný nadpis sekce: malý štítek + velký titulek + volitelný doprovodný text. */
function SectionHead({ eyebrow, title, text, light = false }: { eyebrow: string; title: ReactNode; text?: string; light?: boolean }) {
  return (
    <Reveal className="max-w-3xl">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className="mt-3 t-h2">{title}</h2>
      {text && <p className={`mt-5 t-lead ${light ? "text-white/65" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}

/* 1 ---------- ÚVOD: co děláte? ---------- */
function Hero() {
  const { c, t, path } = useI18n();
  return (
    <>
    <section className="relative overflow-hidden bg-ink text-white">
      {/* Pozadí: jemná mřížka + oranžová záře */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute -top-48 -right-40 w-[760px] h-[760px] glow [--a:.25] pointer-events-none" />
      <div className="absolute -bottom-56 -left-40 w-[520px] h-[520px] glow [--a:.10] pointer-events-none" />

      <Container className="relative pt-40 sm:pt-48 pb-16 sm:pb-20">
        <div className="relative">
        {/* Vpravo velká zápalka z loga se štítky služeb (jen na větších obrazovkách) */}
        <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-[45%] w-[300px] xl:w-[400px]">
          <HeroMark />
        </div>
        <div className="relative max-w-4xl">
          <h1 className="t-display">
            <SplitReveal text={t.home.h1[0]} delay={0} wordClass={(_, i) => (i === 0 ? "text-ember" : "")} />
            <br />
            <SplitReveal text={t.home.h1[1]} delay={0.08} />
          </h1>
          <p className="hero-rise mt-8 t-lead text-white/70 max-w-xl xl:max-w-2xl">
            {t.home.lead[0]}<Squiggle>{t.home.lead[1]}</Squiggle>{t.home.lead[2]}
          </p>
          <div className="hero-rise mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink to={path("contact")} variant="fire">{t.cta.ignite}</ButtonLink>
            <ButtonLink to={path("services")} variant="outline">{t.home.whatWeDo}</ButtonLink>
          </div>
        </div>
        </div>

      </Container>
      {/* Pruh s čísly: součást úvodu (stejné pozadí s mřížkou a září), oddělený čarou a jemně prosvětlený */}
      <div className="relative border-t border-white/10 bg-white/[0.03]">
      <Container className="py-8 sm:py-9">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6">
          {c.stats.map((st) => (
            <div key={st.label} className="text-center lg:border-l lg:border-white/10 lg:first:border-l-0">
              <dt className="sr-only">{st.label}</dt>
              <dd className="font-display font-bold tracking-[-0.03em] text-3xl sm:text-4xl leading-none text-white">
                {st.value}<span className="text-ember">{st.unit}</span>
              </dd>
              <dd className="mt-1.5 text-sm text-white/60">{st.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
      </div>
    </section>

    </>
  );
}

/* 2 ---------- CO DĚLÁME: co přesně umíte? ---------- */
function Services() {
  const { c, t, path } = useI18n();
  const track = useRef<HTMLDivElement>(null);
  useNudge(track);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(() => { update(); window.addEventListener("resize", update); return () => window.removeEventListener("resize", update); }, []);
  // posun o šířku jedné karty (včetně mezery)
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };
  const arrow = "absolute top-1/2 -translate-y-1/2 z-10 hidden sm:flex w-12 h-12 rounded-full bg-white border border-ink/15 shadow-[0_6px_20px_-6px_rgba(11,11,12,0.25)] items-center justify-center text-ink transition-colors duration-300 hover:bg-ink hover:text-white hover:border-ink disabled:bg-paper disabled:text-ink/25 disabled:border-ink/10 disabled:shadow-none disabled:cursor-default disabled:hover:bg-paper disabled:hover:text-ink/25";
  return (
    <section id="co-delame" className="relative py-14 sm:py-16 bg-white border-b border-ink/10 scroll-mt-16">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHead eyebrow={t.home.whatWeDo} title={t.home.servicesTitle} text={t.home.servicesText} />
          <Reveal className="shrink-0">
            <ButtonLink to={path("services")} variant="outlineDark">{t.home.allServices}</ButtonLink>
          </Reveal>
        </div>
        {/* Služby v jednom vodorovném pásu: šipky, tažení prstem nebo touchpadem; karty se zarovnají */}
        <div className="relative">
        <button type="button" onClick={() => scroll(-1)} disabled={edge.start} aria-label={t.home.prev} className={`${arrow} left-0 -translate-x-1/2`}><ArrowLeft className="w-5 h-5" /></button>
        <button type="button" onClick={() => scroll(1)} disabled={edge.end} aria-label={t.home.next} className={`${arrow} right-0 translate-x-1/2`}><ArrowRight className="w-5 h-5" /></button>
        <div
          ref={track}
          onScroll={update}
          className="mt-12 pt-2 pb-6 flex gap-5 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {c.services.map((s) => (
            <div key={s.slug} data-card className="snap-start shrink-0 w-[78%] sm:w-[44%] lg:w-[calc((100%-3.75rem)/4)]">
              <ServiceCard s={s} compact />
            </div>
          ))}
        </div>
        </div>
        <ToolsMarquee />
      </Container>
    </section>
  );
}

/* 2b ---------- PRACUJEME S: živý běžící pás nástrojů ---------- */
function ToolsMarquee() {
  const { c, t } = useI18n();
  const all = c.tools.flatMap((g) => g.items.map((name) => ({ name, group: g.group })));
  const half = Math.ceil(all.length / 2);
  const rows = [all.slice(0, half), all.slice(half)];
  return (
    <div className="mt-14 pt-10 border-t border-ink/10">
      <Eyebrow>{t.home.workWith}</Eyebrow>
      <div className="mt-6 space-y-3 overflow-hidden md:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {rows.map((row, r) => (
          <div key={r} className="group/row flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1}
                className={`flex shrink-0 gap-3 pr-3 animate-marquee-full group-hover/row:[animation-play-state:paused] ${r === 1 ? "[animation-direction:reverse]" : ""}`}>
                {row.map((t) => (
                  <span key={t.name} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-paper border border-ink/10 px-4 py-2.5">
                    <ToolIcon name={t.name} />
                    <span className="font-display font-semibold">{t.name}</span>
                    <span className="text-xs text-muted">{t.group}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* 3 ---------- PROČ MY: proč zrovna vy? ---------- */
function WhyUs() {
  const { c, t, path } = useI18n();
  const [a, b, end] = t.home.whyTitle;
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHead eyebrow={t.home.whyEyebrow} title={<>{a}<Squiggle>{b}</Squiggle>{end}</>} />
          <Reveal className="shrink-0"><ButtonLink to={path("portfolio")} variant="outlineDark">{t.home.viewPortfolio}</ButtonLink></Reveal>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {c.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <span className="w-12 h-12 rounded-2xl bg-ember/10 text-ember flex items-center justify-center"><Icon name={v.icon} /></span>
              <h3 className="mt-5 t-h4">{v.title}</h3>
              <p className="mt-2 text-muted leading-relaxed">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* 4 ---------- POSTUP: jak to bude vypadat? ---------- */
function Process() {
  const { c, t, path } = useI18n();
  return (
    <section id="jak-pracuji" className="py-14 sm:py-16 scroll-mt-20">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHead eyebrow={t.home.processEyebrow} title={t.home.processTitle} />
          <Reveal className="shrink-0"><ButtonLink to={path("portfolio")} variant="outlineDark">{t.home.viewPortfolio}</ButtonLink></Reveal>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {c.process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.06} className="group/step">
              <div className="mb-8 aspect-[4/3] rounded-3xl overflow-hidden bg-sand">
                <Photo src={p.image} alt={p.title} className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/step:scale-[1.04]" />
              </div>
              <div className="relative pt-8 border-t-2 border-ember/40">
                <span className="absolute -top-[21px] left-0 grid w-10 h-10 place-items-center rounded-full bg-paper border-2 border-ember font-display text-sm font-bold text-ember">{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-muted leading-relaxed">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* 4b ---------- ZAKLADATEL: kdo za tím stojí? (ikonka, dokud nebude skutečná fotka) ---------- */
function Founder() {
  const { t } = useI18n();
  // Fotku zakladatele stačí nahrát do public/img/zakladatel.jpg (na výšku, ideálně 800×1000). Do té doby se ukáže iniciály.
  const placeholder = (
    <div className="w-full h-full grid place-items-center bg-gradient-to-br from-ink to-ink-3">
      <span className="font-display text-5xl font-bold text-white/90">FM</span>
    </div>
  );
  return (
    <section className="py-14 sm:py-16 bg-white border-t border-ink/10">
      <Container>
        <div className="max-w-5xl mx-auto flex flex-col-reverse sm:flex-row items-center gap-8 sm:gap-12">
          <Reveal className="flex-1">
            <Eyebrow>{t.home.founderEyebrow}</Eyebrow>
            <blockquote className="relative mt-3 font-display font-semibold text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.25] tracking-[-0.02em] text-ink">
              <Quote aria-hidden className="inline-block align-top w-8 h-8 sm:w-10 sm:h-10 text-ember/20 fill-ember/20 mr-1 rotate-180" strokeWidth={0} />
              {t.home.founderQuote}
              <Quote aria-hidden className="inline-block align-top w-8 h-8 sm:w-10 sm:h-10 text-ember/20 fill-ember/20 ml-1" strokeWidth={0} />
            </blockquote>
            <div className="mt-6">
              <div className="font-display text-lg font-bold">Filip Machala</div>
              <div className="text-sm text-muted">{t.home.founderRole}</div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="shrink-0">
            <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-full overflow-hidden bg-sand ring-8 ring-white shadow-[0_20px_40px_-20px_rgba(0,0,0,.35)]">
              <Photo src="/img/zakladatel.jpg" alt="Filip Machala" sizes="208px" className="w-full h-full" fallback={placeholder} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* 5 ---------- REFERENCE: máte to za sebou? (zobrazí se po doplnění v content.ts) ---------- */
/** Vybraný projekt přes celou šířku: náhled vlevo, popis a odkaz vpravo. */
function FeaturedReference({ r }: { r: Reference }) {
  const { t, path, c, locale } = useI18n();
  const serviceTitles = (r.services ?? [])
    .map((slug) => c.services[contents.cs.services.findIndex((s) => s.slug === slug)]?.title)
    .filter(Boolean) as string[];
  const href = r.slug ? `${path("portfolio")}/${r.slug}` : r.url;
  return (
    <Link href={href ?? path("portfolio")} className="group grid lg:grid-cols-[1.25fr_1fr] rounded-[28px] bg-white border border-ink/10 overflow-hidden hover:border-ink/25 transition-colors">
      <div className="relative overflow-hidden">
        <Photo sizes="(min-width: 1024px) 60vw, 100vw" src={r.image} alt={`${r.client}: ${r.title}`} className="w-full h-full min-h-[260px] aspect-[16/10] lg:aspect-auto transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className={`absolute top-4 right-4 rounded-full px-3 py-1 text-xs font-semibold ${r.kind === "klient" ? "bg-ember text-white" : "bg-white/90 text-ink backdrop-blur"}`}>{r.kind === "klient" ? t.portfolio.client : t.portfolio.demo}</span>
      </div>
      <div className="flex flex-col justify-center p-8 sm:p-10">
        <div className="text-sm font-semibold text-muted">{locale === "en" ? "Featured project" : "Vybraný projekt"}</div>
        <h3 className="mt-2 t-h2 group-hover:text-ember transition-colors">{r.client}</h3>
        {serviceTitles.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {serviceTitles.map((st) => <li key={st} className="rounded-full bg-ember/10 text-ember px-3 py-1 text-xs font-semibold">{st}</li>)}
          </ul>
        )}
        <p className="mt-5 text-muted leading-relaxed">{r.text}</p>
        <span className="mt-7 inline-flex items-center gap-2 font-semibold">{locale === "en" ? "View the project" : "Prohlédnout projekt"} <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" /></span>
      </div>
    </Link>
  );
}

function References() {
  const { references } = useSite();
  const { t, path } = useI18n();
  if (references.length === 0) return null;
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHead eyebrow={t.nav.portfolio} title={<>{t.home.refsTitle[0]}<Squiggle>{t.home.refsTitle[1]}</Squiggle></>} />
          <Reveal className="shrink-0"><ButtonLink to={path("portfolio")} variant="outlineDark">{t.home.fullPortfolio}</ButtonLink></Reveal>
        </div>
        {references.length < 3 ? (
          // Zatím jeden či dva projekty: vybraný projekt přes celou šířku (mřížka by působila poloprázdně)
          <Reveal className="mt-12"><FeaturedReference r={references[0]} /></Reveal>
        ) : (
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {references.slice(0, 3).map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08}><ReferenceCard r={r} /></Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

/* 5b ---------- RECENZE (jen skutečné; zobrazí se po doplnění) ---------- */
function Testimonials() {
  const { testimonials } = useSite();
  const { t: tr } = useI18n();
  if (testimonials.length === 0) return null;
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <SectionHead eyebrow={tr.home.reviewsEyebrow} title={tr.home.reviewsTitle} />
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06} className="flex flex-col rounded-3xl bg-white border border-ink/10 p-7">
              <p className="t-h4 font-medium leading-snug flex-1">„{t.quote}“</p>
              <div className="mt-6 flex items-center gap-3">
                {t.photo ? <img src={t.photo} alt="" className="w-11 h-11 rounded-full object-cover" /> : <span className="w-11 h-11 rounded-full bg-ember text-white flex items-center justify-center font-semibold">{t.name[0]}</span>}
                <span><span className="block font-semibold">{t.name}</span><span className="text-sm text-muted">{t.role}, {t.company}</span></span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* 1b ---------- LOGA KLIENTŮ (zobrazí se po doplnění) ---------- */
function ClientLogos() {
  const { clients } = useSite();
  const { t } = useI18n();
  if (clients.length === 0) return null;
  return (
    <section className="pt-14 sm:pt-16">
      <Container>
        <p className="text-sm text-muted text-center">{t.home.trustedBy}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {clients.map((c) => c.logo
            ? <img key={c.name} src={c.logo} alt={c.name} className="h-8 w-auto opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition" />
            : <span key={c.name} className="font-display text-xl font-bold text-ink/40">{c.name}</span>)}
        </div>
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <SiteLayout cta="full">
      <Hero />
      <ClientLogos />
      <Services />
      <Process />
      <Testimonials />
      <Founder />
    </SiteLayout>
  );
}
