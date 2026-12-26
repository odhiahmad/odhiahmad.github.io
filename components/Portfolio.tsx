"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { APPS, CV, EDUCATION, LOKA, SISSI, SISSI_LEAD, SITE, SKILLS, TALLY, WORK, type AppPanel, type Project } from "@/lib/content";
import { UI } from "@/lib/dict";
import {
  CashierIcon,
  ChatIcon,
  ChevronDownIcon,
  CloseIcon,
  CodeIcon,
  DashboardIcon,
  DownloadIcon,
  ExternalIcon,
  GlobeIcon,
  MailIcon,
  MenuIcon,
  ServerIcon,
} from "./icons/src";
import { useLang } from "./lang";
import { ShotButton, ViewerProvider } from "./Viewer";

const NAV = [
  ["loka", UI.navLoka],
  ["apps", UI.navApps],
  ["sissi", UI.navSissi],
  ["work", UI.navWork],
  ["experience", UI.navCv],
  ["contact", UI.navContact],
] as const;

function Out({ href, children, className = "link" }: { href: string; children: ReactNode; className?: string }) {
  const { t } = useLang();
  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {children}
      <ExternalIcon size={16} />
      <span className="sr-only">({t(UI.newTab)})</span>
    </a>
  );
}

function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t(UI.langLabel)} className="flex">
      {(["id", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={l === "id" ? "Bahasa Indonesia" : "English"}
          className={`grid h-11 w-11 place-items-center rounded-lg text-sm font-semibold transition-colors ${
            lang === l ? "text-kunyit" : "text-on-table-soft hover:text-white"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function Nav() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="on-table no-print sticky top-0 z-40 bg-table text-white">
      <nav aria-label={t(UI.menu)} className="wrap">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#top" className="flex min-h-11 items-center font-semibold">
            Odhi Ahmad
          </a>
          <div className="flex items-center gap-2">
            <ul className="hidden items-center lg:flex">
              {NAV.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] text-on-table-soft transition-colors hover:text-white">
                    {t(label)}
                  </a>
                </li>
              ))}
            </ul>
            <LangToggle />
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-lg lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t(UI.close) : t(UI.menu)}
              onClick={() => setOpen(!open)}
            >
              {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
        <ul id="mobile-menu" hidden={!open} className="grid grid-cols-2 gap-x-4 pb-4 lg:hidden">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className="flex min-h-12 items-center font-medium">
                {t(label)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/* Every dish on the table is a real screen, and leads to its own section. */
const DISHES = [
  { cls: "d-till dish-till", href: "#loka", name: "Loka Kasir", src: "loka-transaksi.webp", w: 1600, h: 1051, tilt: -5 },
  { cls: "d-rapih", href: "#rapih", name: "Rapih", src: "rapih-1-{lang}.webp", w: 660, h: 1434, tilt: 7 },
  { cls: "d-lean", href: "#leanpdf", name: "LeanPDF", src: "leanpdf-2-{lang}.webp", w: 660, h: 1434, tilt: -4 },
  { cls: "d-paste", href: "#pastedeck", name: "PasteDeck", src: "pastedeck-1-{lang}.webp", w: 660, h: 1434, tilt: 5 },
  { cls: "d-taman", href: "#taman-ceria", name: "Taman Ceria", src: "taman-ceria-1-{lang}.webp", w: 1280, h: 589, tilt: -3 },
  { cls: "d-warung", href: "#warung", name: "Warung Tepat", src: "warung-tepat-1.jpg", w: 520, h: 1155, tilt: 6 },
];

function Hero() {
  const { t, lang } = useLang();
  return (
    <header id="top" className="table-top hero on-table">
      <div className="wrap relative z-10 pt-12 lg:pointer-events-none lg:pt-[clamp(48px,11vh,112px)]">
        <div className="hero-text lg:pointer-events-auto">
          <h1>{t(UI.heroTitle)}</h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-[1.55] text-on-table-soft">{t(UI.heroSub)}</p>
          <div className="no-print mt-8 flex flex-wrap gap-3">
            <a href={t(SITE.cv)} download className="btn btn-main">
              <DownloadIcon size={20} /> {t(UI.cvDownload)}
            </a>
            <a href="#loka" className="btn btn-quiet">
              {t(UI.heroWork)}
            </a>
          </div>
        </div>
      </div>
      <nav aria-label={t(UI.tableLabel)} className="spread no-print">
        {DISHES.map((d, i) => (
          <a key={d.name} href={d.href} aria-label={d.name} className={`dish ${d.cls}`} style={{ "--tilt": `${d.tilt}deg`, "--n": i } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/assets/${d.src.replace("{lang}", lang)}`} alt="" width={d.w} height={d.h} fetchPriority={i === 0 ? "high" : undefined} />
          </a>
        ))}
      </nav>
    </header>
  );
}

const PARTS = [
  [ServerIcon, UI.partBackend, UI.partBackendD],
  [CashierIcon, UI.partApp, UI.partAppD],
  [DashboardIcon, UI.partDash, UI.partDashD],
  [GlobeIcon, UI.partSite, UI.partSiteD],
] as const;

function Loka() {
  const { t } = useLang();
  return (
    <section id="loka" className="section wrap">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <h2>Loka Kasir</h2>
          <p className="mt-6 text-lg leading-[1.6]">{t(UI.lokaDesc)}</p>
          <p className="mt-4 text-muted">{t(UI.lokaSolo)}</p>
          <div className="mt-6 flex flex-wrap gap-x-6">
            <Out href={SITE.loka}>{t(UI.lokaVisit)}</Out>
            {LOKA.stores.map((s) => (
              <Out key={s.label} href={s.href}>
                {s.label}
              </Out>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-[#dfeaff] p-4 sm:p-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOKA.hero.src} alt={t(LOKA.hero.alt)} width={LOKA.hero.w} height={LOKA.hero.h} loading="lazy" className="h-auto w-full mix-blend-multiply" />
        </div>
      </div>

      <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-[2fr_1fr] lg:gap-6">
        {LOKA.screens.map((s, i) => (
          <li key={s.src} className={i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
            <ShotButton shots={LOKA.screens} index={i} className="framed w-full" />
            <p className="mt-3 text-sm text-muted">{t(s.caption)}</p>
          </li>
        ))}
      </ul>

      <dl className="mt-14 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {PARTS.map(([Icon, name, desc]) => (
          <div key={name.id} className="grid grid-cols-[24px_1fr] gap-x-4">
            <Icon size={24} className="mt-0.5 text-link" />
            <div>
              <dt className="font-semibold">{t(name)}</dt>
              <dd className="mt-1 text-muted">{t(desc)}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}

function AppCard({ app }: { app: AppPanel }) {
  const { t } = useLang();
  const portrait = app.shots[0].h > app.shots[0].w;
  const soft = app.dark ? "text-white/90" : "text-[#234459]";
  return (
    <article
      id={app.id}
      className={`panel ${app.dark ? "on-dark text-white" : "text-[#0e2a3d]"} ${app.wide ? "lg:col-span-7" : "lg:col-span-5"}`}
      style={{ background: app.ground }}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={app.icon} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 rounded-[13px]" />
          <div>
            <h3 className="text-xl">{t(app.title)}</h3>
            <p className={`text-sm ${soft}`}>{t(app.tag)}</p>
          </div>
        </div>
        <p className={`mt-5 max-w-[58ch] ${soft}`}>{t(app.desc)}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6">
          <Out href={app.link!.href} className="link !text-current">
            {app.link!.label}
          </Out>
          <p className={`text-sm ${soft}`}>{app.tags.join(", ")}</p>
        </div>
      </div>
      {portrait ? (
        <div className={`mt-auto grid gap-3 px-6 sm:gap-4 sm:px-8 ${app.wide ? "grid-cols-3" : "grid-cols-2"}`}>
          {app.shots.slice(0, app.wide ? 3 : 2).map((s, i) => (
            <ShotButton key={s.src} shots={app.shots} index={i} className="!rounded-b-none aspect-[660/1180]" />
          ))}
        </div>
      ) : (
        <div className="mt-auto grid grid-cols-2 gap-3 px-6 pb-6 sm:gap-4 sm:px-8 sm:pb-8">
          {app.shots.map((s, i) => (
            <ShotButton key={s.src} shots={app.shots} index={i} className={i === 0 ? "col-span-2" : ""} />
          ))}
        </div>
      )}
    </article>
  );
}

function Row({ p, as: Heading = "h4" }: { p: Project; as?: "h3" | "h4" }) {
  const { t, lang } = useLang();
  return (
    <details className="row" id={p.id}>
      <summary>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="thumb" src={p.shots[0].src.replace("{lang}", lang)} alt="" width={96} height={64} loading="lazy" />
        <span className="grid min-w-0 gap-x-6 sm:grid-cols-[1fr_auto] sm:items-baseline">
          <span className="min-w-0">
            <Heading className="row-title">{t(p.title)}</Heading>
            <span className="block text-[0.9375rem] text-muted">{t(p.tag)}</span>
          </span>
          <span className="text-sm tabular-nums text-muted">{t(p.year)}</span>
        </span>
        <ChevronDownIcon size={20} className="chev" />
      </summary>
      <div className="row-body pb-8 sm:pl-28">
        <p className="max-w-[68ch]">{t(p.desc)}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-6">
          {p.link && <Out href={p.link.href}>{p.link.label}</Out>}
          <p className="py-2 text-sm text-muted">{p.tags.join(", ")}</p>
        </div>
        <div className="strip mt-3">
          {p.shots.map((s, i) => (
            <ShotButton key={s.src} shots={p.shots} index={i} className="framed" />
          ))}
        </div>
      </div>
    </details>
  );
}

function Sissi() {
  const { t } = useLang();
  const lead = SISSI_LEAD;
  return (
    <section id="sissi" className="section bg-soft">
      <div className="wrap">
        <h2>{t(UI.sissiTitle)}</h2>
        <p className="mt-4 max-w-[52ch] text-lg text-muted">{t(UI.sissiSub)}</p>

        <article className="mt-12 grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-10">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <ShotButton shots={lead.shots} index={0} className="framed col-span-2" />
            <ShotButton shots={lead.shots} index={1} />
            <ShotButton shots={lead.shots} index={2} />
          </div>
          <div>
            <h3 className="text-2xl">{t(lead.title)}</h3>
            <p className="mt-1 text-muted">{t(lead.tag)}</p>
            <p className="mt-5">{t(lead.desc)}</p>
            <p className="mt-5 text-sm text-muted">{lead.tags.join(", ")}</p>
            <Out href={lead.link!.href}>{lead.link!.label}</Out>
          </div>
        </article>

        <div className="mt-14">
          {SISSI.map((p) => (
            <Row key={p.id} p={p} as="h3" />
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  const { t } = useLang();
  return (
    <section id="work" className="section wrap">
      <h2>{t(UI.workTitle)}</h2>
      <p className="mt-4 text-lg text-muted">{t(UI.workSub)}</p>
      <div className="mt-12 grid gap-14">
        {WORK.map((g) => (
          <div key={g.id} className="grid gap-4 lg:grid-cols-[260px_1fr] lg:gap-10">
            <h3 className="lg:sticky lg:top-24 lg:self-start lg:pt-4">{t(g.title)}</h3>
            <div>
              {g.items.map((p) => (
                <Row key={p.id} p={p} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const { t } = useLang();
  return (
    <section id="experience" className="section bg-soft">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2>{t(UI.cvTitle)}</h2>
          <a href={t(SITE.cv)} download className="link no-print">
            <DownloadIcon size={18} /> {t(UI.cvDownload)}
          </a>
        </div>
        <ol className="mt-10">
          {CV.map((job) => (
            <li key={job.place.id + job.date.id} className="grid gap-x-10 gap-y-1 border-t border-line py-7 lg:grid-cols-[260px_1fr]">
              <p className="tabular-nums text-muted">{t(job.date)}</p>
              <div className="max-w-[68ch]">
                <h3>{t(job.place)}</h3>
                <p className="text-muted">{t(job.title)}</p>
                {job.desc && <p className="mt-3">{t(job.desc)}</p>}
                {job.points && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted">
                    {job.points.map((x) => (
                      <li key={x.id}>{t(x)}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-16 !text-2xl">{t(UI.eduTitle)}</h2>
        <div className="mt-6 grid gap-x-10 gap-y-1 border-t border-line py-7 lg:grid-cols-[260px_1fr]">
          <p className="tabular-nums text-muted">{t(EDUCATION.date)}</p>
          <div className="max-w-[68ch]">
            <h3>{t(EDUCATION.title)}</h3>
            <p className="text-muted">{t(EDUCATION.place)}</p>
            <p className="mt-3">{t(EDUCATION.desc)}</p>
          </div>
        </div>

        <h2 className="mt-12 !text-2xl">{t(UI.skillTitle)}</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-7 lg:grid-cols-4">
          {SKILLS.map((g) => (
            <div key={g.title.id}>
              <h3>{t(g.title)}</h3>
              <ul className="mt-3 space-y-1.5 text-muted">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* The bill arrives at the end of the meal. It prints once, when it scrolls into view. */
function Bill() {
  const { t } = useLang();
  const el = useRef<HTMLDivElement>(null);
  const [printing, setPrinting] = useState(false);
  useEffect(() => {
    const node = el.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setPrinting(true);
        obs.disconnect();
      },
      { threshold: 0.2 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={el} className={`printer ${printing ? "printing" : ""}`}>
      <div className="paper">
        <div className="bill">
          <h3 className="text-center text-base">{t(UI.billTitle)}</h3>
          <p className="text-center">
            {SITE.name}
            <br />
            Padang, Indonesia
          </p>
          <hr />
          <dl>
            <div>
              <dt>{t(UI.billOwn)}</dt>
              <dd>{TALLY.own}</dd>
            </div>
            <div>
              <dt>{t(UI.billSissi)}</dt>
              <dd>{TALLY.sissi}</dd>
            </div>
            {TALLY.work.map((g) => (
              <div key={g.title.id}>
                <dt>{t(g.title)}</dt>
                <dd>{g.count}</dd>
              </div>
            ))}
          </dl>
          <hr />
          <dl className="font-semibold">
            <div className="text-base">
              <dt>{t(UI.billTotal)}</dt>
              <dd>{TALLY.total}</dd>
            </div>
            <div className="font-normal">
              <dt>{t(UI.billSince)}</dt>
              <dd>2019</dd>
            </div>
          </dl>
          <hr />
          <p className="text-center">{t(UI.billThanks)}</p>
        </div>
      </div>
    </div>
  );
}

function Contact() {
  const { t } = useLang();
  return (
    <footer id="contact" className="table-top on-table">
      <div className="wrap grid gap-16 pb-10 pt-20 lg:grid-cols-[1fr_400px] lg:pt-28">
        <div>
          <h2>{t(UI.contactTitle)}</h2>
          <p className="mt-4 max-w-[44ch] text-lg text-on-table-soft">{t(UI.contactSub)}</p>
          <a href={`mailto:${SITE.email}`} className="btn btn-main mt-8 max-w-full">
            <MailIcon size={20} /> {SITE.email}
          </a>
          <ul className="mt-8">
            <li>
              <a href={`https://wa.me/${SITE.wa}`} target="_blank" rel="noopener" className="link !text-white">
                <ChatIcon size={20} /> WhatsApp {SITE.waLabel}
              </a>
            </li>
            <li>
              <a href={SITE.github} target="_blank" rel="noopener" className="link !text-white">
                <CodeIcon size={20} /> github.com/odhiahmad
              </a>
            </li>
            <li>
              <a href={SITE.loka} target="_blank" rel="noopener" className="link !text-white">
                <GlobeIcon size={20} /> lokakasir.id
              </a>
            </li>
          </ul>
        </div>
        <Bill />
      </div>
      <p className="wrap pb-10 text-sm text-on-table-soft">
        © {new Date().getFullYear()} {SITE.name}
      </p>
    </footer>
  );
}

export default function Portfolio() {
  const { t } = useLang();

  // A hash that points at a collapsed project opens it.
  useEffect(() => {
    const openTarget = () => {
      const target = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
      if (target instanceof HTMLDetailsElement) target.open = true;
    };
    openTarget();
    window.addEventListener("hashchange", openTarget);
    return () => window.removeEventListener("hashchange", openTarget);
  }, []);

  return (
    <ViewerProvider>
      <a href="#main" className="btn btn-main sr-only z-50 focus:not-sr-only focus:!fixed focus:left-4 focus:top-4 focus:!px-5">
        {t(UI.skip)}
      </a>
      <Nav />
      <Hero />
      <main id="main">
        <Loka />
        <section id="apps" className="wrap pb-[72px] md:pb-28">
          <h2>{t(UI.appsTitle)}</h2>
          <p className="mt-4 max-w-[52ch] text-lg text-muted">{t(UI.appsSub)}</p>
          <div className="mt-10 grid gap-4 sm:gap-6 lg:grid-cols-12">
            {APPS.map((a) => (
              <AppCard key={a.id} app={a} />
            ))}
          </div>
        </section>
        <Sissi />
        <Work />
        <Experience />
      </main>
      <Contact />
    </ViewerProvider>
  );
}
