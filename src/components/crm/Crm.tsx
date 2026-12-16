"use client";

// Движок CRM-демо: дошка з перетягуванням, картка, нова заявка, фільтри, дашборд, клієнти, звіти.
// Бекенду немає: дані з products.ts, зміни зберігаються в localStorage браузера відвідувача.
import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { THEMES, TINTS } from "./themes";
import type { Lead, Product } from "./products";

const T = {
  uk: {
    nav: ["Дашборд", "", "Клієнти", "Звіти"], search: "Пошук", add: "Додати", save: "Зберегти", cancel: "Скасувати", close: "Закрити",
    stage: "Етап", manager: "Менеджер", none: "Не призначено", notes: "Нотатки", addNote: "Додати", notePh: "Нова нотатка",
    all: "Усі джерела", name: "Імʼя", budget: "Бюджет", source: "Джерело", justNow: "щойно", funnel: "Воронка", bySource: "За джерелами",
    byManager: "За менеджерами", count: "Кількість", won: "Закрито", conv: "Конверсія", sum: "Сума", empty: "Нічого не знайдено",
    demo: "Демо-проєкт. Дані вигадані, зміни зберігаються лише у вашому браузері.", reset: "Скинути демо", back: "Сайт розробника", menu: "Розділи",
    attention: "Потребує уваги", allClear: "Усе під контролем", load: "Менеджери в роботі",
  },
  en: {
    nav: ["Dashboard", "", "Clients", "Reports"], search: "Search", add: "Add", save: "Save", cancel: "Cancel", close: "Close",
    stage: "Stage", manager: "Manager", none: "Unassigned", notes: "Notes", addNote: "Add", notePh: "New note",
    all: "All sources", name: "Name", budget: "Budget", source: "Source", justNow: "just now", funnel: "Funnel", bySource: "By source",
    byManager: "By manager", count: "Count", won: "Closed", conv: "Conversion", sum: "Amount", empty: "Nothing found",
    demo: "Demo project. Data is made up; changes stay in your browser only.", reset: "Reset demo", back: "Developer's site", menu: "Sections",
    attention: "Needs attention", allClear: "Everything is under control", load: "Manager workload",
  },
};

const ICONS = [
  "M4 13h6V4H4zm10 7h6v-9h-6zM4 20h6v-4H4zm10-11h6V4h-6z",
  "M4 6h16M4 12h16M4 18h10",
  "M16 19v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6m10 9v-1a4 4 0 0 0-3-3.9",
  "M4 20V10m6 10V4m6 16v-7m4 7H2",
];

const Icon = ({ d, className = "size-[18px]" }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

type View = 0 | 1 | 2 | 3;

export function Crm({ product, locale }: { product: Product; locale: string }) {
  const lang = locale === "en" ? "en" : "uk";
  const t = T[lang];
  const c = product.copy[lang];
  const s = THEMES[product.theme];
  const key = `crm:${product.id}:${lang}:v1`;
  const seed = () => c.leadsData.map((l, i) => ({ ...l, id: String(i + 1) }));

  const [leads, setLeads] = useState<Lead[]>(seed);
  const [view, setView] = useState<View>(1);
  const [query, setQuery] = useState("");
  const [src, setSrc] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [drag, setDrag] = useState<string | null>(null);
  const leadDlg = useRef<HTMLDialogElement>(null);
  const newDlg = useRef<HTMLDialogElement>(null);

  // Збережені зміни відвідувача підхоплюємо після гідрації, щоб сервер і клієнт рендерили однаково
  useEffect(() => {
    const raw = localStorage.getItem(key);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      // Збережене від старої версії демо (інші етапи чи джерела) не відновлюємо, щоб не зламати рендер
      if (!Array.isArray(saved) || !saved.every((l) => product.stages.includes(l?.stage) && l.source in c.sources)) throw 0;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- одноразове читання localStorage після монтування
      setLeads(saved);
    } catch {
      localStorage.removeItem(key);
    }
  }, [key, product.stages, c.sources]);

  const save = (next: Lead[]) => {
    setLeads(next);
    localStorage.setItem(key, JSON.stringify(next));
  };
  const update = (id: string, patch: Partial<Lead>) => save(leads.map((l) => (l.id === id ? { ...l, ...patch } : l)));

  const money = (n: number) => `$${n.toLocaleString(lang === "en" ? "en-US" : "uk-UA")}`;
  const srcKeys = Object.keys(c.sources);
  const tint = (k: string) => TINTS[srcKeys.indexOf(k) % TINTS.length][s.dark ? 0 : 1];
  const last = product.stages.at(-1)!;
  const q = query.trim().toLowerCase();
  const shown = leads.filter((l) => (!src || l.source === src) && (!q || `${l.name} ${l.company} ${l.need}`.toLowerCase().includes(q)));
  const open = leads.find((l) => l.id === openId);
  const initials = (m: string) => (c.managers[m] ?? "").split(" ").map((w) => w[0]).join("") || "?";

  const stats = [
    leads.filter((l) => l.stage === product.stages[0]).length,
    leads.filter((l) => l.stage !== product.stages[0] && l.stage !== last).length,
    leads.filter((l) => l.late).length,
    money(leads.filter((l) => l.stage === last).reduce((a, l) => a + l.budget, 0)),
  ];

  const watch = leads.filter((l) => l.stage !== last && (l.late || !c.managers[l.manager])); // заявки, що чекають надто довго або без менеджера

  const openLead = (id: string) => {
    setOpenId(id);
    leadDlg.current?.showModal();
  };

  const field = `h-11 w-full border px-3 text-sm outline-none transition-colors ${s.r} ${s.input}`;
  const btn = `inline-flex h-10 items-center justify-center gap-1.5 px-4 text-sm font-medium transition-colors ${s.r}`;
  const sheet = `m-0 ml-auto h-dvh max-h-none w-full max-w-md border-l p-0 ${s.sheet} ${s.overlay}`;

  const statsGrid = (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {c.stats.map((label, i) => (
        <div key={label} className={`border p-4 md:p-5 ${s.r} ${s.panel}`}>
          <p className={`text-xs md:text-sm ${s.muted}`}>{label}</p>
          <p className={`mt-2 ${s.stat} ${i === 2 && stats[2] ? s.warn : ""}`}>{stats[i]}</p>
        </div>
      ))}
    </div>
  );

  const bars = (rows: [string, number, string?][]) => {
    const max = Math.max(1, ...rows.map((r) => r[1]));
    return (
      <ul className="grid gap-3">
        {rows.map(([label, n, extra]) => (
          <li key={label} className="grid grid-cols-[7.5rem_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[10rem_1fr_auto]">
            <span className="truncate">{label}</span>
            <span className={`h-2.5 overflow-hidden rounded-full ${s.dark ? "bg-white/[0.06]" : "bg-black/[0.05]"}`}>
              <span className={`block h-full rounded-full ${s.bar}`} style={{ width: `${(n / max) * 100}%` }} />
            </span>
            <span className={`tabular-nums ${s.muted}`}>{extra ?? n}</span>
          </li>
        ))}
      </ul>
    );
  };

  const nav = t.nav.map((n, i) => (i === 1 ? c.leads : n));

  return (
    <div className={`flex min-h-svh ${s.root}`} style={{ "--a": (product.accent ?? s.accent)[0], "--a-fg": (product.accent ?? s.accent)[1] } as React.CSSProperties}>
      <aside className={`sticky top-0 hidden h-svh w-60 shrink-0 flex-col border-r p-4 md:flex ${s.side}`}>
        <div className="flex items-center gap-2.5 px-2 py-1.5">
          <span className={`grid size-9 place-items-center text-sm font-bold ${s.r} ${s.btn}`}>{product.mark}</span>
          <span className="leading-tight">
            <span className="block font-semibold">{product.brand}</span>
            <span className={`block text-xs ${s.muted}`}>{c.tagline}</span>
          </span>
        </div>
        <nav aria-label={t.menu} className="mt-6 grid gap-1 text-sm">
          {nav.map((n, i) => (
            <button key={n} type="button" aria-current={view === i ? "page" : undefined} onClick={() => setView(i as View)} className={`flex items-center gap-3 px-3 py-2 text-left transition-colors ${s.r} ${view === i ? s.active : `${s.muted} hover:opacity-80`}`}>
              <Icon d={ICONS[i]} />
              {n}
            </button>
          ))}
        </nav>
        <div className={`mt-auto grid gap-3 border-t pt-4 text-xs ${s.line} ${s.muted}`}>
          <p>{t.demo}</p>
          <button type="button" onClick={() => { localStorage.removeItem(key); setLeads(seed()); setQuery(""); setSrc(""); }} className={`${btn} ${s.ghost}`}>{t.reset}</button>
          <Link href="/cases" className="inline-flex min-h-10 items-center underline-offset-4 hover:underline">← {t.back}</Link>
        </div>
      </aside>

      <main className="min-w-0 flex-1 pb-20 md:pb-0">
        <header className={`flex flex-wrap items-center gap-3 border-b px-4 py-3 md:px-8 md:py-4 ${s.line}`}>
          <span className={`grid size-8 place-items-center text-sm font-bold md:hidden ${s.r} ${s.btn}`}>{product.mark}</span>
          <h1 className={product.theme === "lime" ? "text-2xl font-semibold tracking-tight" : "text-lg font-semibold"}>{nav[view]}</h1>
          {view === 1 && (
            <>
              <label className="order-last w-full sm:order-none sm:ml-auto sm:w-64">
                <span className="sr-only">{t.search}</span>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} className={field} />
              </label>
              <button type="button" onClick={() => newDlg.current?.showModal()} className={`ml-auto sm:ml-0 ${btn} ${s.btn}`}>+ {c.item}</button>
            </>
          )}
        </header>

        <div className="p-4 md:p-8">
          {view === 1 && (
            <>
              {statsGrid}
              <div role="group" aria-label={t.source} className="mt-6 flex gap-2 flex-wrap text-sm">
                {[["", t.all], ...Object.entries(c.sources)].map(([k, label]) => (
                  <button key={k} type="button" aria-pressed={src === k} onClick={() => setSrc(k)} className={`h-10 shrink-0 border px-3 transition-colors ${product.theme === "lime" ? "rounded-full" : s.r} ${src === k ? `${s.active} border-transparent` : `${s.line} ${s.muted}`}`}>
                    {label}
                  </button>
                ))}
              </div>
              <div className="-mx-4 mt-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
                {product.stages.map((st) => {
                  const list = shown.filter((l) => l.stage === st);
                  return (
                    <section
                      key={st}
                      aria-label={c.stages[st]}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => { if (drag) update(drag, { stage: st, ...(st === last ? { late: false } : {}) }); setDrag(null); }}
                      className={`w-[78vw] shrink-0 snap-start border p-2.5 transition-colors md:w-auto ${s.r} ${s.panel} ${drag ? "outline-dashed outline-1 outline-current/20" : ""}`}
                    >
                      <div className="flex items-center justify-between px-1.5 py-1.5 text-sm">
                        <h2 className="font-medium">{c.stages[st]}</h2>
                        <span className={s.muted}>{list.length} · {money(list.reduce((a, l) => a + l.budget, 0))}</span>
                      </div>
                      <div className="mt-1.5 grid min-h-16 gap-2">
                        {list.map((l) => (
                          <button
                            key={l.id}
                            type="button"
                            draggable
                            onDragStart={(e) => { e.dataTransfer.setData("text/plain", l.id); setDrag(l.id); }}
                            onDragEnd={() => setDrag(null)}
                            onClick={() => openLead(l.id)}
                            className={`w-full min-w-0 cursor-grab border p-3 text-left transition-colors active:cursor-grabbing ${s.r} ${s.card} ${l.late ? "ring-1 ring-[#ff8a5c]/50" : ""} ${drag === l.id ? "opacity-40" : ""}`}
                          >
                            <span className="flex items-start justify-between gap-2">
                              <span className="min-w-0">
                                <span className="block truncate text-sm font-medium">{l.name}</span>
                                <span className={`block truncate text-xs ${s.muted}`}>{l.company} · {l.need}</span>
                              </span>
                              <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[0.6875rem] font-semibold ${s.av}`}>{initials(l.manager)}</span>
                            </span>
                            <span className="mt-3 flex items-center gap-2 text-xs">
                              <span className={`rounded-md px-1.5 py-0.5 ${tint(l.source)}`}>{c.sources[l.source]}</span>
                              <span className="font-medium">{money(l.budget)}</span>
                              <span className={`ml-auto ${l.late ? s.warn : s.muted}`}>{l.late ? c.late : l.ago}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
              {!shown.length && <p className={`mt-6 text-sm ${s.muted}`}>{t.empty}</p>}
              {/* Під дошкою: що потребує уваги, воронка з сумами й завантаження менеджерів */}
              <div className="mt-6 grid gap-4 lg:grid-cols-3">
                    <section className={`border p-5 md:p-6 ${s.r} ${s.panel}`} aria-label={t.attention}>
                      <h2 className="font-medium">{t.attention}</h2>
                      {watch.length ? (
                        <ul className="mt-4 grid gap-2">
                          {watch.map((l) => (
                            <li key={l.id}>
                              <button type="button" onClick={() => openLead(l.id)} className={`flex min-h-11 w-full items-center gap-3 border px-3 py-2 text-left text-sm transition-colors ${s.r} ${s.card}`}>
                                <span className={`size-2 shrink-0 rounded-full ${l.late ? "bg-[#ff8a5c]" : s.bar}`} aria-hidden="true" />
                                <span className="min-w-0 flex-1 truncate">{l.name}</span>
                                <span className={`shrink-0 text-xs ${l.late ? s.warn : s.muted}`}>{l.late ? c.late : t.none}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : <p className={`mt-4 text-sm ${s.muted}`}>{t.allClear}</p>}
                    </section>
                    <section className={`border p-5 md:p-6 ${s.r} ${s.panel}`} aria-label={t.funnel}>
                      <h2 className="font-medium">{t.funnel}</h2>
                      <div className="mt-5">{bars(product.stages.map((st) => { const l = leads.filter((x) => x.stage === st); return [c.stages[st], l.reduce((a, x) => a + x.budget, 0), `${l.length} · ${money(l.reduce((a, x) => a + x.budget, 0))}`]; }))}</div>
                    </section>
                    <section className={`border p-5 md:p-6 ${s.r} ${s.panel}`} aria-label={t.load}>
                      <h2 className="font-medium">{t.load}</h2>
                      <div className="mt-5">{bars(Object.entries(c.managers).map(([k, name]) => [name, leads.filter((l) => l.manager === k && l.stage !== last).length]))}</div>
                    </section>
              </div>
            </>
          )}

          {view === 0 && (
            <div className="grid gap-4">
              {statsGrid}
              <div className="grid gap-4 lg:grid-cols-2">
                <section className={`border p-5 md:p-6 ${s.r} ${s.panel}`}>
                  <h2 className="font-medium">{t.funnel}</h2>
                  <div className="mt-5">{bars(product.stages.map((st) => [c.stages[st], leads.filter((l) => l.stage === st).length]))}</div>
                </section>
                <section className={`border p-5 md:p-6 ${s.r} ${s.panel}`}>
                  <h2 className="font-medium">{t.bySource}</h2>
                  <div className="mt-5">{bars(srcKeys.map((k) => [c.sources[k], leads.filter((l) => l.source === k).length]))}</div>
                </section>
              </div>
            </div>
          )}

          {view === 2 && (
            <div className={`overflow-x-auto border ${s.r} ${s.panel}`}>
              <table className="w-full text-left text-sm sm:min-w-[640px]">
                <thead className={s.muted}>
                  <tr className={`border-b ${s.line}`}>
                    {[t.name, c.company, c.need, t.source, t.manager, t.stage, t.budget].map((h, i) => <th key={h} scope="col" className={`px-4 py-3 font-normal ${i >= 1 && i <= 4 ? "hidden sm:table-cell" : ""}`}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {leads.map((l) => (
                    <tr key={l.id} className={`border-b last:border-0 ${s.line}`}>
                      <td className="px-4 py-3"><button type="button" onClick={() => openLead(l.id)} className="font-medium hover:underline">{l.name}</button></td>
                      <td className="hidden px-4 py-3 sm:table-cell">{l.company}</td>
                      <td className="hidden px-4 py-3 sm:table-cell">{l.need}</td>
                      <td className="hidden px-4 py-3 sm:table-cell"><span className={`rounded-md px-1.5 py-0.5 text-xs ${tint(l.source)}`}>{c.sources[l.source]}</span></td>
                      <td className="hidden px-4 py-3 sm:table-cell">{c.managers[l.manager] ?? t.none}</td>
                      <td className="px-4 py-3">{c.stages[l.stage]}</td>
                      <td className="px-4 py-3 whitespace-nowrap tabular-nums">{money(l.budget)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {view === 3 && (
            <div className="grid gap-4 lg:grid-cols-2">
              <section className={`border p-5 md:p-6 ${s.r} ${s.panel}`}>
                <h2 className="font-medium">{t.bySource} · {t.conv}</h2>
                <div className="mt-5">
                  {bars(srcKeys.map((k) => {
                    const all = leads.filter((l) => l.source === k);
                    const won = all.filter((l) => l.stage === last).length;
                    return [c.sources[k], won, `${won}/${all.length} · ${all.length ? Math.round((won / all.length) * 100) : 0}%`];
                  }))}
                </div>
              </section>
              <section className={`border p-5 md:p-6 ${s.r} ${s.panel}`}>
                <h2 className="font-medium">{t.byManager} · {t.sum}</h2>
                <div className="mt-5">
                  {bars(Object.entries(c.managers).map(([k, name]) => {
                    const sum = leads.filter((l) => l.manager === k && l.stage === last).reduce((a, l) => a + l.budget, 0);
                    return [name, sum, money(sum)];
                  }))}
                </div>
              </section>
            </div>
          )}
          {/* На телефоні бокової панелі немає — підпис демо й дії тут */}
          <div className={`mt-10 grid gap-3 border-t pt-5 text-xs md:hidden ${s.line} ${s.muted}`}>
            <p>{t.demo}</p>
            <div className="flex items-center justify-between gap-3">
              <Link href="/cases" className="inline-flex min-h-10 items-center underline-offset-4 hover:underline">← {t.back}</Link>
              <button type="button" onClick={() => { localStorage.removeItem(key); setLeads(seed()); setQuery(""); setSrc(""); }} className={`${btn} ${s.ghost}`}>{t.reset}</button>
            </div>
          </div>
        </div>
      </main>

      {/* Нижнє меню на телефоні */}
      <nav aria-label={t.menu} className={`fixed inset-x-0 bottom-0 z-10 grid grid-cols-4 border-t md:hidden ${s.side}`}>
        {nav.map((n, i) => (
          <button key={n} type="button" aria-current={view === i ? "page" : undefined} onClick={() => setView(i as View)} className={`flex min-h-14 flex-col items-center justify-center gap-1 text-[0.6875rem] ${view === i ? s.acc : s.muted}`}>
            <Icon d={ICONS[i]} className="size-5" />
            {n}
          </button>
        ))}
      </nav>

      {/* Картка заявки */}
      <dialog ref={leadDlg} aria-label={open?.name} onClose={() => setOpenId(null)} className={sheet}>
        {open && (
          <div className="flex h-full flex-col">
            <div className={`flex items-start justify-between gap-4 border-b p-5 ${s.line}`}>
              <div>
                <h2 className="text-lg font-semibold">{open.name}</h2>
                <p className={`text-sm ${s.muted}`}>{open.company} · {open.need}</p>
              </div>
              <button type="button" onClick={() => leadDlg.current?.close()} className={`${btn} ${s.ghost}`}>{t.close}</button>
            </div>
            <div className="grid gap-5 overflow-y-auto p-5 text-sm">
              <dl className="grid grid-cols-2 gap-4">
                <div><dt className={s.muted}>{t.budget}</dt><dd className="mt-1 text-lg font-semibold">{money(open.budget)}</dd></div>
                <div><dt className={s.muted}>{t.source}</dt><dd className="mt-1.5"><span className={`rounded-md px-1.5 py-0.5 text-xs ${tint(open.source)}`}>{c.sources[open.source]}</span></dd></div>
              </dl>
              <label className="grid gap-1.5">
                <span className={s.muted}>{t.stage}</span>
                <select value={open.stage} onChange={(e) => update(open.id, { stage: e.target.value, ...(e.target.value === last ? { late: false } : {}) })} className={field}>
                  {product.stages.map((st) => <option key={st} value={st}>{c.stages[st]}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5">
                <span className={s.muted}>{t.manager}</span>
                <select value={open.manager} onChange={(e) => update(open.id, { manager: e.target.value, ...(e.target.value ? { late: false } : {}) })} className={field}>
                  <option value="">{t.none}</option>
                  {Object.entries(c.managers).map(([k, name]) => <option key={k} value={k}>{name}</option>)}
                </select>
              </label>
              <div>
                <h3 className={s.muted}>{t.notes}</h3>
                <ul className="mt-2 grid gap-2">
                  {(open.notes ?? []).map((n, i) => <li key={i} className={`border p-3 ${s.r} ${s.line}`}>{n}</li>)}
                </ul>
                <form
                  className="mt-3 flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const input = e.currentTarget.elements.namedItem("note") as HTMLInputElement;
                    if (!input.value.trim()) return;
                    update(open.id, { notes: [...(open.notes ?? []), input.value.trim()] });
                    input.value = "";
                  }}
                >
                  <label className="flex-1"><span className="sr-only">{t.notePh}</span><input name="note" placeholder={t.notePh} className={field} /></label>
                  <button type="submit" className={`h-11 ${btn} ${s.btn}`}>{t.addNote}</button>
                </form>
              </div>
            </div>
          </div>
        )}
      </dialog>

      {/* Нова заявка */}
      <dialog ref={newDlg} aria-label={c.item} className={sheet}>
        <form
          method="dialog"
          className="flex h-full flex-col"
          onSubmit={(e) => {
            const f = new FormData(e.currentTarget);
            const name = String(f.get("name") ?? "").trim();
            if (!name) return e.preventDefault();
            save([{ id: String(Date.now()), name, company: String(f.get("company") ?? ""), need: String(f.get("need") ?? ""), source: String(f.get("source")), budget: Number(f.get("budget")) || 0, manager: "", stage: product.stages[0], ago: t.justNow }, ...leads]);
            e.currentTarget.reset();
          }}
        >
          <div className={`flex items-center justify-between border-b p-5 ${s.line}`}>
            <h2 className="text-lg font-semibold">+ {c.item}</h2>
            <button type="button" onClick={() => newDlg.current?.close()} className={`${btn} ${s.ghost}`}>{t.cancel}</button>
          </div>
          <div className="grid gap-4 overflow-y-auto p-5 text-sm">
            {[["name", t.name], ["company", c.company], ["need", c.need]].map(([n, label]) => (
              <label key={n} className="grid gap-1.5">
                <span className={s.muted}>{label}</span>
                <input name={n} required={n === "name"} autoComplete="off" className={field} />
              </label>
            ))}
            <label className="grid gap-1.5">
              <span className={s.muted}>{t.source}</span>
              <select name="source" className={field}>{Object.entries(c.sources).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
            </label>
            <label className="grid gap-1.5">
              <span className={s.muted}>{t.budget}, $</span>
              <input name="budget" type="number" min="0" step="100" inputMode="numeric" className={field} />
            </label>
            <button type="submit" className={`mt-2 h-11 ${btn} ${s.btn}`}>{t.save}</button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
