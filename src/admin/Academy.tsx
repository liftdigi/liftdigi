import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, Route, Routes, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { marked } from "marked";
import {
  BarChart3, Search, Share2, Megaphone, Globe, Handshake, Upload, Plus, ArrowLeft, Pencil, Loader2,
  ListChecks, Lightbulb, BadgeCheck, FlaskConical, Lock, Trash2, GraduationCap, Palette, Shapes, ArrowRight,
} from "lucide-react";
import { LogoInspiration } from "./LogoInspiration";
import { supabase } from "../lib/supabase";
import { useCollection, createRow, updateRow, deleteRow, formatDate, type Row } from "./data";

/* Interní výukový portál. Obsah je v tabulce `guides` (jen pro správce), ne v kódu:
   repozitář je veřejný a návody nemá vidět konkurence. */

export const CATEGORIES = [
  { id: "mereni", title: "Měření a data", icon: BarChart3, text: "Analytics, události, cookies a co z čísel vyčíst." },
  { id: "vyhledavani", title: "Vyhledávání (SEO)", icon: Search, text: "Google, Seznam, firemní profily a jak se dostat nahoru." },
  { id: "socialni-site", title: "Sociální sítě", icon: Share2, text: "Facebook, Instagram, LinkedIn: založení, obsah, rytmus." },
  { id: "reklama", title: "Reklama", icon: Megaphone, text: "Meta a Google reklamy, rozpočty, měření výsledků." },
  { id: "web", title: "Web, doména a e-mail", icon: Globe, text: "DNS, firemní e-mail, právní náležitosti webu." },
  { id: "design", title: "Design a značka", icon: Palette, text: "Loga, barvy, písma a trendy. Inspirace, ze které čerpáme." },
  { id: "obchod", title: "Klienti a předání", icon: Handshake, text: "Přístupy, vlastnictví účtů, předávací checklisty." },
] as const;
const catOf = (id: string) => CATEGORIES.find((c) => c.id === id);

const KIND: Record<string, { label: string; icon: any }> = {
  navod: { label: "Postup", icon: ListChecks },
  tipy: { label: "Tipy", icon: Lightbulb },
};
const STATUS: Record<string, { label: string; icon: any; cls: string; hint: string }> = {
  overeno: { label: "Ověřeno u nás", icon: BadgeCheck, cls: "bg-emerald-50 text-emerald-700 border-emerald-200", hint: "Postup jsme sami prošli při nastavení LiftDigi." },
  koncept: { label: "Koncept", icon: FlaskConical, cls: "bg-amber-50 text-amber-800 border-amber-200", hint: "Sepsáno z obecných zkušeností. Při prvním nastavení projít, opravit podle skutečnosti a přepnout na Ověřeno." },
};

function Badge({ map, k }: { map: Record<string, { label: string; icon: any; cls?: string }>; k: string }) {
  const m = map[k]; if (!m) return null;
  const Icon = m.icon;
  return <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${m.cls || "bg-paper text-ink/70 border-ink/10"}`}><Icon className="w-3.5 h-3.5" />{m.label}</span>;
}

/* ---------------- Markdown ---------------- */
const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Rozdělí text na sekce podle nadpisů `## `. Sekce s 🔒 se zobrazí zvýrazněně jako interní. */
function renderGuide(md: string) {
  const parts = (md || "").split(/^(?=## )/m);
  const toc: { id: string; title: string; secret: boolean }[] = [];
  const html = parts.map((part) => {
    const m = part.match(/^## (.+)$/m);
    const title = m ? m[1].trim() : "";
    const secret = title.includes("🔒");
    const id = title ? slugify(title.replace("🔒", "")) || "sekce" : "";
    if (title) toc.push({ id, title: title.replace("🔒", "").trim(), secret });
    let inner = marked.parse(part, { async: false, gfm: true, breaks: false }) as string;
    inner = inner.replace(/<a href="(https?:)/g, '<a target="_blank" rel="noreferrer" href="$1');
    if (!title) return inner;
    inner = inner.replace(/<h2>.*?<\/h2>/, `<h2 id="${id}">${secret ? "🔒 " : ""}${title.replace("🔒", "").trim()}</h2>`);
    return `<section class="${secret ? "guide-secret" : ""}">${inner}</section>`;
  }).join("");
  return { html, toc };
}

/* ---------------- Import .md (frontmatter) ---------------- */
function parseMd(text: string) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return null;
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":"); if (i < 0) continue;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  if (!meta.slug || !meta.title) return null;
  return {
    slug: meta.slug, title: meta.title, category: meta.category || "web", kind: meta.kind || "navod",
    status: meta.status || "koncept", summary: meta.summary || null, position: Number(meta.position) || 0,
    body: m[2].trim(),
  };
}

function ImportButton({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  async function onFiles(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    const rows = (await Promise.all(files.map((f) => f.text()))).map(parseMd).filter(Boolean) as any[];
    if (!rows.length) { setMsg("V souborech chybí hlavička (slug, title)."); return; }
    setMsg("Nahrávám…");
    const { error } = await supabase.from("guides").upsert(rows, { onConflict: "slug" });
    setMsg(error ? `Chyba: ${error.message}` : `Nahráno ${rows.length} z ${files.length} souborů.`);
    if (!error) onDone();
  }
  return (
    <div className="flex items-center gap-3">
      {msg && <span className="text-sm text-muted">{msg}</span>}
      <input ref={ref} type="file" accept=".md,text/markdown" multiple hidden onChange={onFiles} />
      <button onClick={() => ref.current?.click()} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold hover:border-ink/40">
        <Upload className="w-4 h-4" />Nahrát .md
      </button>
    </div>
  );
}

/* ---------------- Přehled ---------------- */
function AcademyHome({ data }: { data: ReturnType<typeof useGuides> }) {
  const [params, setParams] = useSearchParams();
  const cat = params.get("obor") || "";
  const [q, setQ] = useState("");
  const { rows, loading, error, reload } = data;

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) => (!cat || r.category === cat) &&
      (!s || [r.title, r.summary, r.body].some((t) => (t || "").toLowerCase().includes(s))));
  }, [rows, cat, q]);

  return (
    <div>
      <div className="rounded-[28px] bg-ink text-white p-7 sm:p-10 relative overflow-hidden">
        <div className="absolute -top-32 -right-24 w-[420px] h-[420px] rounded-full bg-ember/25 blur-[120px] pointer-events-none" />
        <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-sm text-white/60"><GraduationCap className="w-4 h-4" />Interní, vidí jen správci</div>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight">Akademie</h1>
            <p className="mt-2 max-w-xl text-white/70">Kde a jak co nastavit a co funguje. Postupy krok za krokem a tipy z praxe. Sekce 🔒 nepatří do veřejných videí.</p>
          </div>
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Hledat (např. DMARC, pixel…)"
              className="w-full rounded-full bg-white/10 border border-white/15 pl-10 pr-4 py-2.5 text-[15px] placeholder:text-white/40 outline-none focus:border-ember" />
          </div>
        </div>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {CATEGORIES.map((c) => {
          const n = rows.filter((r) => r.category === c.id).length;
          const active = cat === c.id;
          return (
            <button key={c.id} onClick={() => setParams(active ? {} : { obor: c.id })}
              className={`text-left rounded-2xl border p-5 transition-colors ${active ? "bg-ink text-white border-ink" : "bg-white border-ink/10 hover:border-ink/30"}`}>
              <div className="flex items-center justify-between">
                <span className={`grid place-items-center w-10 h-10 rounded-xl ${active ? "bg-ember text-white" : "bg-ember/10 text-ember"}`}><c.icon className="w-5 h-5" /></span>
                <span className={`text-sm ${active ? "text-white/60" : "text-muted"}`}>{n} {n === 1 ? "článek" : n >= 2 && n <= 4 ? "články" : "článků"}</span>
              </div>
              <div className="mt-3 font-display font-bold text-lg">{c.title}</div>
              <div className={`mt-1 text-sm ${active ? "text-white/70" : "text-muted"}`}>{c.text}</div>
            </button>
          );
        })}
      </div>

      {(!cat || cat === "design") && !q && (
        <Link to="/admin/akademie/inspirace-loga" className="mt-6 flex items-center gap-4 rounded-2xl bg-white border border-ink/10 p-5 hover:border-ink/30 transition-colors">
          <span className="grid place-items-center w-11 h-11 rounded-xl bg-ember/10 text-ember"><Shapes className="w-5 h-5" /></span>
          <span className="flex-1"><span className="block font-display font-bold text-[17px]">Inspirace: loga</span><span className="block text-sm text-muted">Přes 50 log moderních značek podle typu. Na co se dívat, když navrhujeme logo.</span></span>
          <ArrowRight className="w-5 h-5 text-muted" />
        </Link>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold">{cat ? catOf(cat)?.title : q ? "Výsledky hledání" : "Všechny články"} <span className="text-muted font-normal">({filtered.length})</span></h2>
        <div className="flex items-center gap-3">
          <ImportButton onDone={reload} />
          <Link to="/admin/akademie/novy" className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-4 py-2 text-sm font-semibold hover:bg-ember"><Plus className="w-4 h-4" />Nový článek</Link>
        </div>
      </div>

      {loading ? <div className="mt-8 text-muted"><Loader2 className="w-5 h-5 animate-spin" /></div>
        : error ? <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">Nepodařilo se načíst články ({error}). Je v databázi založená tabulka <code>guides</code>? Spusťte <code>supabase/schema.sql</code> v SQL Editoru.</div>
        : rows.length === 0 ? <div className="mt-6 rounded-2xl border border-dashed border-ink/20 bg-white p-8 text-center text-muted">Zatím žádné články. Nahrajte soubory <b>.md</b> ze složky s návody, nebo napište nový.</div>
        : (
          <ul className="mt-4 grid gap-3">
            {filtered.map((r) => {
              const c = catOf(r.category);
              return (
                <li key={r.id}>
                  <Link to={`/admin/akademie/${r.slug}`} className="group flex gap-4 rounded-2xl bg-white border border-ink/10 p-5 hover:border-ink/30 transition-colors">
                    {c && <span className="hidden sm:grid place-items-center shrink-0 w-11 h-11 rounded-xl bg-paper text-ink/70 group-hover:text-ember"><c.icon className="w-5 h-5" /></span>}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display font-bold text-[17px] group-hover:text-ember">{r.title}</span>
                        <Badge map={KIND} k={r.kind} /><Badge map={STATUS} k={r.status} />
                      </div>
                      {r.summary && <p className="mt-1 text-sm text-muted">{r.summary}</p>}
                      {!cat && c && <div className="mt-2 text-xs uppercase tracking-wider text-ink/40">{c.title}</div>}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
    </div>
  );
}

/* ---------------- Článek ---------------- */
function Article({ data }: { data: ReturnType<typeof useGuides> }) {
  const { slug } = useParams();
  const row = data.rows.find((r) => r.slug === slug);
  const rendered = useMemo(() => renderGuide(row?.body || ""), [row?.body]);
  if (data.loading) return <div className="text-muted"><Loader2 className="w-5 h-5 animate-spin" /></div>;
  if (!row) return <div><BackLink /><p className="mt-6 text-muted">Článek nenalezen.</p></div>;
  const c = catOf(row.category);
  const st = STATUS[row.status];
  const related = data.rows.filter((r) => r.category === row.category && r.id !== row.id);

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <BackLink cat={row.category} />
        <Link to={`/admin/akademie/${row.slug}/upravit`} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold hover:border-ink/40"><Pencil className="w-4 h-4" />Upravit</Link>
      </div>
      <div className="mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_240px] gap-10">
        <article className="min-w-0">
          {c && <div className="text-sm font-semibold text-ember">{c.title}</div>}
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight">{row.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2"><Badge map={KIND} k={row.kind} /><Badge map={STATUS} k={row.status} /><span className="text-xs text-muted">upraveno {formatDate(row.updated_at)}</span></div>
          {row.summary && <p className="mt-4 text-lg text-ink/80">{row.summary}</p>}
          {st && row.status === "koncept" && <div className={`mt-5 rounded-xl border px-4 py-3 text-sm ${st.cls}`}>{st.hint}</div>}
          <div className="guide-prose mt-6 rounded-[24px] bg-white border border-ink/10 p-6 sm:p-9" dangerouslySetInnerHTML={{ __html: rendered.html }} />
        </article>
        <aside className="hidden lg:block">
          <div className="sticky top-8 space-y-6">
            {rendered.toc.length > 0 && (
              <div>
                <div className="text-xs uppercase tracking-wider text-ink/40 mb-2">Obsah</div>
                <ul className="space-y-1.5 text-sm">
                  {rendered.toc.map((t) => (
                    <li key={t.id}><a href={`#${t.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                      className="inline-flex items-center gap-1.5 text-ink/70 hover:text-ember">{t.secret && <Lock className="w-3.5 h-3.5 text-amber-600" />}{t.title}</a></li>
                  ))}
                </ul>
              </div>
            )}
            {related.length > 0 && (
              <div>
                <div className="text-xs uppercase tracking-wider text-ink/40 mb-2">Další v oboru</div>
                <ul className="space-y-1.5 text-sm">{related.map((r) => <li key={r.id}><Link to={`/admin/akademie/${r.slug}`} className="text-ink/70 hover:text-ember">{r.title}</Link></li>)}</ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function BackLink({ cat }: { cat?: string }) {
  return <Link to={cat ? `/admin/akademie?obor=${cat}` : "/admin/akademie"} className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"><ArrowLeft className="w-4 h-4" />{cat ? catOf(cat)?.title || "Akademie" : "Akademie"}</Link>;
}

/* ---------------- Úprava ---------------- */
function Editor({ data }: { data: ReturnType<typeof useGuides> }) {
  const { slug } = useParams();
  const existing = slug ? data.rows.find((r) => r.slug === slug) : undefined;
  if (slug && data.loading) return <div className="text-muted"><Loader2 className="w-5 h-5 animate-spin" /></div>;
  if (slug && !existing) return <div><BackLink /><p className="mt-6 text-muted">Článek nenalezen.</p></div>;
  return <EditorForm key={existing?.id || "new"} data={data} existing={existing} />;
}

function EditorForm({ data, existing }: { data: ReturnType<typeof useGuides>; existing?: Row }) {
  const navigate = useNavigate();
  const [form, setForm] = useState<Record<string, any>>(() => existing ? { ...existing } : { title: "", slug: "", category: CATEGORIES[0].id, kind: "navod", status: "koncept", summary: "", body: "## K čemu to je\n\n## Co potřebuješ předem\n\n## Postup\n1. \n\n## Kontrola\n\n## 🔒 Interní poznámky\n", position: 0 });
  const [tab, setTab] = useState<"text" | "nahled">("text");
  const [state, setState] = useState<"idle" | "saving" | "error">("idle");
  const [err, setErr] = useState("");
  const preview = useMemo(() => tab === "nahled" ? renderGuide(form.body).html : "", [tab, form.body]);

  const set = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));
  async function save(e: FormEvent) {
    e.preventDefault(); setState("saving");
    const payload = { slug: form.slug || slugify(form.title), title: form.title, category: form.category, kind: form.kind, status: form.status, summary: form.summary, body: form.body, position: Number(form.position) || 0 };
    try {
      if (existing) await updateRow("guides", existing.id, payload); else await createRow("guides", payload);
      await data.reload();
      navigate(`/admin/akademie/${payload.slug}`);
    } catch (e: any) { setErr(e.message || String(e)); setState("error"); }
  }
  async function remove() {
    if (!existing || !window.confirm(`Smazat článek „${existing.title}“? Nejde to vrátit.`)) return;
    await deleteRow("guides", existing.id); await data.reload(); navigate("/admin/akademie");
  }
  const input = "w-full rounded-xl bg-paper border border-ink/10 px-3.5 py-2.5 text-[15px] outline-none focus:bg-white focus:border-ember focus:ring-4 focus:ring-ember/10 transition";
  const sel = (k: string, opts: [string, string][]) => <select className={input} value={form[k]} onChange={(e) => set(k, e.target.value)}>{opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>;

  return (
    <form onSubmit={save}>
      <BackLink cat={form.category} />
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">{existing ? "Upravit článek" : "Nový článek"}</h1>
      <div className="mt-6 rounded-2xl bg-white border border-ink/10 p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="sm:col-span-2"><label className="block text-sm font-semibold mb-1.5">Název</label><input required className={input} value={form.title} onChange={(e) => set("title", e.target.value)} /></div>
        <div className="sm:col-span-2"><label className="block text-sm font-semibold mb-1.5">Adresa (slug)</label><input className={input} value={form.slug} placeholder={slugify(form.title || "napr-meta-reklama")} onChange={(e) => set("slug", slugify(e.target.value))} /></div>
        <div><label className="block text-sm font-semibold mb-1.5">Obor</label>{sel("category", CATEGORIES.map((c) => [c.id, c.title]))}</div>
        <div><label className="block text-sm font-semibold mb-1.5">Typ</label>{sel("kind", [["navod", "Postup"], ["tipy", "Tipy"]])}</div>
        <div><label className="block text-sm font-semibold mb-1.5">Stav</label>{sel("status", [["koncept", "Koncept"], ["overeno", "Ověřeno u nás"]])}</div>
        <div><label className="block text-sm font-semibold mb-1.5">Pořadí</label><input type="number" className={input} value={form.position} onChange={(e) => set("position", e.target.value)} /></div>
        <div className="sm:col-span-2 lg:col-span-4"><label className="block text-sm font-semibold mb-1.5">Shrnutí (jedna věta)</label><input className={input} value={form.summary || ""} onChange={(e) => set("summary", e.target.value)} /></div>
      </div>
      <div className="mt-4 rounded-2xl bg-white border border-ink/10 overflow-hidden">
        <div className="flex gap-1 border-b border-ink/10 p-2">
          {(["text", "nahled"] as const).map((t) => <button type="button" key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${tab === t ? "bg-ink text-white" : "text-muted hover:text-ink"}`}>{t === "text" ? "Text (Markdown)" : "Náhled"}</button>)}
          <span className="ml-auto self-center pr-2 text-xs text-muted">## Nadpis · **tučně** · 1. seznam · [odkaz](https://…) · nadpis s 🔒 = interní</span>
        </div>
        {tab === "text"
          ? <textarea className="w-full min-h-[60vh] p-5 font-mono text-sm leading-relaxed outline-none" value={form.body || ""} onChange={(e) => set("body", e.target.value)} />
          : <div className="guide-prose p-6 sm:p-9" dangerouslySetInnerHTML={{ __html: preview }} />}
      </div>
      <div className="mt-4 flex items-center gap-4">
        <button disabled={state === "saving"} className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-6 py-2.5 font-semibold hover:bg-ember disabled:opacity-60">{state === "saving" && <Loader2 className="w-4 h-4 animate-spin" />}Uložit</button>
        {state === "error" && <span className="text-sm text-red-600">{err}</span>}
        {existing && <button type="button" onClick={remove} className="ml-auto inline-flex items-center gap-2 text-sm text-red-600 hover:underline"><Trash2 className="w-4 h-4" />Smazat</button>}
      </div>
    </form>
  );
}

function useGuides() {
  return useCollection("guides", "position");
}

export function Academy() {
  const data = useGuides();
  return (
    <Routes>
      <Route index element={<AcademyHome data={data} />} />
      <Route path="novy" element={<Editor data={data} />} />
      <Route path="inspirace-loga" element={<LogoInspiration />} />
      <Route path=":slug" element={<Article data={data} />} />
      <Route path=":slug/upravit" element={<Editor data={data} />} />
    </Routes>
  );
}

