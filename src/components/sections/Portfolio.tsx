import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { Eyebrow, MaskText } from "../fx/Reveal";

/**
 * Featured projects, anonymized by design. Client systems cannot be shown
 * directly, so each build is represented with a designed visual instead of
 * workflow screenshots. No client or company names, and no invented metrics:
 * the only numbers are Bakht's verified totals and current workload.
 */

type Project = {
  title: string;
  tags: string[];
  hue: number;
  chip: string;
  problem: string;
  system: string;
  outcome: string;
  Visual: () => ReactNode;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ visuals */

function ChatVisual() {
  const bubbles = [
    { text: "Hi, is the property still available?", mine: false, delay: 0.1 },
    { text: "It is. Want a viewing this week?", mine: true, delay: 0.45 },
    { text: "Thursday works for me", mine: false, delay: 0.8 },
    { text: "Booked. Calendar invite sent ✓", mine: true, delay: 1.15 },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 px-5 pt-8 sm:gap-2.5 sm:px-10 sm:pt-6">
      {bubbles.map((b) => (
        <motion.div
          key={b.text}
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, ease: EASE, delay: b.delay }}
          style={{ animationDelay: `${1.9 + b.delay}s` }}
          className={`proj-bob max-w-[82%] rounded-2xl px-3.5 py-2 text-[12px] sm:max-w-[78%] sm:px-4 sm:py-2.5 sm:text-[13px] font-bold leading-snug ${
            b.mine
              ? "self-end rounded-br-md bg-[#101014] text-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.65)]"
              : "self-start rounded-bl-md bg-white text-[#101014] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.55)]"
          }`}
        >
          {b.text}
        </motion.div>
      ))}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 1.45 }}
        className="flex w-fit items-center gap-1 self-end rounded-full border-2 border-[#101014] bg-white px-3 py-2 shadow-[3px_3px_0_#101014]"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="proj-dot size-1.5 rounded-full bg-[#101014]"
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: EASE, delay: 1.5 }}
        className="proj-sway mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border-2 border-white bg-[#101014] px-3 py-1 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.7)] text-[10px] font-bold uppercase tracking-[0.18em] text-white"
      >
        <ShieldCheck className="size-3.5 text-secondary" /> Existing clients skipped
      </motion.div>
    </div>
  );
}

function EnrichVisual() {
  const rows = [
    { label: "New lead", value: "Enriched · verified", delay: 0.1 },
    { label: "Area code", value: "Timezone detected", delay: 0.4 },
    { label: "Routing", value: "Sent at local hours", delay: 0.7 },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 px-6 sm:px-10">
      {rows.map((r) => (
        <motion.div
          key={r.label}
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.55, ease: EASE, delay: r.delay }}
          style={{ animationDelay: `${1.4 + r.delay}s` }}
          className="proj-bob flex items-center justify-between gap-3 rounded-xl border-2 border-[#101014] bg-white px-4 py-3 shadow-[5px_5px_0_#101014]"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#101014]/55">
            {r.label}
          </span>
          <span className="inline-flex items-center gap-2 text-[13px] font-black text-[#101014]">
            <span className="proj-pop grid size-5 place-items-center rounded-full bg-[#101014] text-white" style={{ animationDelay: `${1.6 + r.delay}s` }}>
              <Check className="size-3" strokeWidth={3.5} />
            </span>
            {r.value}
          </span>
        </motion.div>
      ))}
      <motion.div
        aria-hidden
        className="mt-1 h-2.5 overflow-hidden rounded-full border border-[#101014]/60 bg-white/50"
        initial={false}
      >
        <motion.div
          className="proj-shimmer h-full origin-left rounded-full bg-[#101014]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
        />
      </motion.div>
    </div>
  );
}

function MigrationVisual() {
  const stages = ["Old CRM", "Archive backup", "New CRM"];
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 sm:px-10">
      <div className="flex w-full items-center justify-between">
        {stages.map((s, i) => (
          <div key={s} className="flex items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.35 }}
              className={`grid size-[4.5rem] place-items-center rounded-2xl border text-center text-[10px] font-bold uppercase leading-tight tracking-[0.14em] sm:size-24 ${
                i === 2
                  ? "proj-pop border-[#101014] bg-[#101014] text-white shadow-[6px_6px_0_rgba(255,255,255,0.9)]"
                  : "proj-bob border-[#101014] bg-white text-[#101014] shadow-[6px_6px_0_#101014]"
              }`}
            >
              {s}
            </motion.div>
            {i < stages.length - 1 ? (
              <motion.div
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: EASE, delay: i * 0.35 + 0.25 }}
                className="proj-flow mx-1 h-[6px] w-6 origin-left rounded-full sm:mx-2 sm:w-12"
              />
            ) : null}
          </div>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="rounded-full border-2 border-white bg-[#101014] px-4 py-1.5 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.7)] text-[10px] font-bold uppercase tracking-[0.18em] text-white"
      >
        Duplicates cleaned · history kept
      </motion.p>
    </div>
  );
}

function HubVisual() {
  const sources = ["Web forms", "Lead portals", "Ads", "Calendars"];
  return (
    <div className="absolute inset-0 flex items-center justify-center px-6 sm:px-10">
      <div className="relative h-44 w-full max-w-sm">
        {sources.map((s, i) => {
          const pos = [
            "left-0 top-0",
            "right-0 top-0",
            "bottom-0 left-0",
            "bottom-0 right-0",
          ][i];
          return (
            <motion.span
              key={s}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.45, ease: EASE, delay: i * 0.18 }}
              style={{ animationDelay: `${1 + i * 0.35}s` }}
              className={`proj-bob absolute ${pos} rounded-full border-2 border-[#101014] bg-white px-3.5 py-1.5 text-[11px] font-black text-[#101014] shadow-[4px_4px_0_#101014]`}
            >
              {s}
            </motion.span>
          );
        })}
        <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[
            "M14 12 L50 50",
            "M86 12 L50 50",
            "M14 88 L50 50",
            "M86 88 L50 50",
          ].map((d, i) => (
            <motion.path
              key={d}
              d={d}
              fill="none"
              stroke="#101014"
              strokeWidth="1.4"
              strokeDasharray="2.5 2.5"
              className="proj-dash"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.3 + i * 0.18 }}
            />
          ))}
        </svg>
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.55 }}
          className="proj-ring absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-[#101014] text-center text-[10px] font-black uppercase leading-tight tracking-[0.14em] text-white shadow-[0_24px_50px_-12px_rgba(0,0,0,0.75)]"
        >
          One
          <br />
          pipeline
        </motion.div>
      </div>
    </div>
  );
}

function HealthVisual() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 sm:px-10">
      <div className="grid grid-cols-5 gap-2.5">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.35, ease: EASE, delay: i * 0.045 }}
            style={{ animationDelay: `${1.2 + i * 0.14}s` }}
            className={`grid size-9 place-items-center rounded-lg border sm:size-11 ${
              i === 13
                ? "proj-pop border-[#101014] bg-[#101014] text-white shadow-[4px_4px_0_rgba(255,255,255,0.9)]"
                : "proj-wave border-[#101014] bg-white text-[#101014] shadow-[3px_3px_0_#101014]"
            }`}
          >
            <Check className="size-4" strokeWidth={3} />
          </motion.span>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="rounded-full bg-[#101014] px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-white"
      >
        Every account checked, every week
      </motion.p>
    </div>
  );
}

function SyncVisual() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 sm:px-10">
      <div className="flex items-center gap-3 sm:gap-5">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="proj-bob w-32 rounded-2xl border-2 border-[#101014] bg-white p-4 shadow-[6px_6px_0_#101014] sm:w-36"
        >
          <div className="h-2 w-10 rounded-full bg-[#101014]" />
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 rounded-full bg-[#101014]/20" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#101014]/20" />
          </div>
          <p className="mt-3 text-[9px] font-black uppercase tracking-[0.18em] text-[#101014]/60">
            Payments
          </p>
        </motion.div>
        <motion.div
          aria-hidden
          initial={{ scale: 0, rotate: -90 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.4 }}
          className="proj-ring grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-white bg-[#101014] text-white shadow-[0_16px_34px_-10px_rgba(0,0,0,0.8)]"
        >
          <Check className="size-6" strokeWidth={3} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.2 }}
          className="proj-bob w-32 rounded-2xl border-2 border-[#101014] bg-white p-4 shadow-[6px_6px_0_#101014] sm:w-36"
        >
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <span className="h-1.5 w-12 rounded-full bg-[#101014]/20" />
              <span className="h-1.5 w-6 rounded-full bg-[#101014]" />
            </div>
            <div className="flex justify-between">
              <span className="h-1.5 w-10 rounded-full bg-[#101014]/20" />
              <span className="h-1.5 w-6 rounded-full bg-[#101014]" />
            </div>
            <div className="flex justify-between">
              <span className="h-1.5 w-14 rounded-full bg-[#101014]/20" />
              <span className="h-1.5 w-6 rounded-full bg-[#101014]" />
            </div>
          </div>
          <p className="mt-3 text-[9px] font-black uppercase tracking-[0.18em] text-[#101014]/60">
            Accounting
          </p>
        </motion.div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="rounded-full border-2 border-white bg-[#101014] px-4 py-1.5 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.7)] text-[10px] font-bold uppercase tracking-[0.18em] text-white"
      >
        Bug isolated · sync restored
      </motion.p>
    </div>
  );
}

/* ------------------------------------------------------------------ projects */

const projects: Project[] = [
  {
    title: "Guarded AI Lead-Texting Bot",
    tags: ["AI Agents", "Qualification", "Booking"],
    hue: 60,
    chip: "Guardrails on",
    problem:
      "Old leads sitting in the database, and a real risk: text the wrong people and existing clients get spammed.",
    system:
      "An AI texting and qualification bot with tag-based exclusions, so current clients are skipped automatically. It qualifies in seconds and books straight onto the calendar, with STOP and DND compliance built in.",
    outcome:
      "Dead databases get worked safely, replies come back qualified, and nobody who should not be contacted ever hears from it.",
    Visual: ChatVisual,
  },
  {
    title: "Lead Enrichment + Timezone Routing",
    tags: ["Enrichment", "Routing", "Automation"],
    hue: 205,
    chip: "Local hours only",
    problem:
      "Raw leads arriving with no context, and follow-ups landing at 3 AM in the lead's timezone.",
    system:
      "An enrichment pipeline that fills in lead data automatically, reads the US area code to detect timezone, and routes every follow-up into local working hours.",
    outcome:
      "Reps open complete lead records, and outreach lands when people are actually awake to answer.",
    Visual: EnrichVisual,
  },
  {
    title: "CRM Migration, History Intact",
    tags: ["Migration", "CRM", "Data Cleanup"],
    hue: 150,
    chip: "Archive-backed",
    problem:
      "Moving CRMs usually means lost history, duplicate contacts, and a team that stops trusting the data.",
    system:
      "HubSpot and Zoho to GoHighLevel migrations with full archive backups taken first, duplicate cleanup, and pipelines rebuilt clean on the other side.",
    outcome:
      "The team lands in the new CRM with their history, contacts and deals intact, and a backup to fall back on.",
    Visual: MigrationVisual,
  },
  {
    title: "Multi-Source Lead Hub",
    tags: ["Zapier", "Make", "Integrations"],
    hue: 38,
    chip: "One pipeline",
    problem:
      "Leads scattered across forms, portals, ads and calendars, each landing somewhere different, some nowhere.",
    system:
      "A single integration hub through Zapier and Make that pulls every source into one CRM pipeline, tagged, assigned and ready for follow-up.",
    outcome:
      "Nothing falls through the cracks, and the team works one clean pipeline instead of five inboxes.",
    Visual: HubVisual,
  },
  {
    title: "Weekly Health Monitoring",
    tags: ["Health Audits", "Multi-Account", "Reliability"],
    hue: 95,
    chip: "15–20+ accounts",
    problem:
      "Automations break quietly. By the time a client notices, leads have already been missed.",
    system:
      "Weekly health monitoring across 15–20+ active client sub-accounts, checking workflows, integrations and deliverability before failures surface.",
    outcome:
      "Breakages get caught and fixed in the background, so clients only ever see systems that work.",
    Visual: HealthVisual,
  },
  {
    title: "Payment Sync Rescue",
    tags: ["Production Rescue", "Payments", "Debugging"],
    hue: 350,
    chip: "Sync restored",
    problem:
      "Payments and accounting drifting out of sync, with no clear sign of where the break actually was.",
    system:
      "Traced the payment and QuickBooks sync path step by step, isolated the exact bug, and repaired the connection without touching what already worked.",
    outcome:
      "Books and payments agree again, and the fix is documented so the same break cannot hide twice.",
    Visual: SyncVisual,
  },
];

/* ------------------------------------------------------------------ section */

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { Visual } = project;
  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.8, ease: EASE, delay: (index % 2) * 0.12 }}
      className="surface-dark group overflow-hidden rounded-[1.75rem] border-2 border-black bg-[#101014] text-white transition-all duration-500 hover:-translate-y-2"
      style={{
        boxShadow: `0 28px 56px -30px oklch(0.65 0.07 ${project.hue} / 0.35), 0 18px 36px -18px rgba(0,0,0,0.6)`,
      }}
    >
      <div
        className="proj-pan relative aspect-[4/3.6] overflow-hidden sm:aspect-[16/10]"
        style={{
          backgroundImage: `radial-gradient(circle at 18% 0%, oklch(0.97 0.035 ${project.hue} / 0.9) 0%, transparent 52%), radial-gradient(circle at 95% 105%, oklch(0.84 0.06 ${project.hue} / 0.5) 0%, transparent 58%), linear-gradient(135deg, oklch(0.95 0.045 ${project.hue}) 0%, oklch(0.91 0.055 ${project.hue}) 52%, oklch(0.87 0.06 ${project.hue}) 100%)`,
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-50 transition-transform duration-700 ease-out group-hover:scale-110"
          style={{
            backgroundImage: `radial-gradient(circle at 82% 12%, oklch(1 0 0 / 0.35), transparent 34%), radial-gradient(circle at 8% 92%, oklch(0.5 0.05 ${project.hue} / 0.18), transparent 42%)`,
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(1 0 0 / 0.5) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.5) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <span
          aria-hidden
          className="absolute -right-2 -top-4 select-none font-mega text-[6.5rem] leading-none text-black/10 transition-transform duration-700 ease-out group-hover:-translate-x-2 group-hover:scale-110"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute left-5 top-5 z-10 -rotate-2 rounded-full border-2 border-white bg-[#101014] px-3.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-[0_12px_26px_-10px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105">
          {project.chip}
        </span>
        <div
          aria-hidden
          className="proj-spin-slow absolute -bottom-16 -left-12 size-44 rounded-full border-2 border-dashed border-black/10"
        />
        {[
          { left: "8%", top: "16%", size: 9, delay: "0s" },
          { left: "88%", top: "22%", size: 7, delay: "1.4s" },
          { left: "76%", top: "82%", size: 10, delay: "2.3s" },
          { left: "14%", top: "78%", size: 6, delay: "0.8s" },
        ].map((d, i) => (
          <span
            key={i}
            aria-hidden
            className="proj-float absolute rounded-full"
            style={{
              left: d.left,
              top: d.top,
              width: d.size,
              height: d.size,
              animationDelay: d.delay,
              background: `oklch(0.72 0.09 ${project.hue} / 0.55)`,
            }}
          />
        ))}
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.035]">
          <Visual />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 -translate-x-[130%] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[130%]"
        />
      </div>

      <div
        aria-hidden
        className="proj-bar h-1.5"
        style={{
          backgroundImage: `linear-gradient(90deg, oklch(0.86 0.06 ${project.hue}), oklch(0.76 0.07 ${project.hue}), oklch(0.86 0.06 ${project.hue}))`,
        }}
      />
      <div className="p-6 sm:p-8">
        <h3 className="font-mega text-[clamp(1.6rem,2.4vw,2.25rem)] leading-[1.02]">
          {project.title}
        </h3>
        <p
          className="mt-2.5 text-[11px] font-black uppercase tracking-[0.2em]"
          style={{ color: `oklch(0.87 0.07 ${project.hue})` }}
        >
          {project.tags.join(" · ")}
        </p>

        <dl className="mt-6 space-y-4">
          {(
            [
              ["Problem", project.problem],
              ["System built", project.system],
              ["Outcome", project.outcome],
            ] as const
          ).map(([label, body]) => (
            <div key={label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <dt
                className="pt-0.5 text-[10px] font-black uppercase tracking-[0.22em]"
                style={{ color: `oklch(0.87 0.07 ${project.hue})` }}
              >
                {label}
              </dt>
              <dd className="text-sm leading-relaxed text-white/90">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.article>
  );
}

export function Portfolio() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => el.classList.toggle("fx-paused", !e.isIntersecting),
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section
      ref={ref}
      id="portfolio"
      className="relative overflow-x-clip px-4 pb-24 pt-24 md:px-10 md:pb-32 md:pt-40"
    >
      <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
        <div>
          <Eyebrow index="05" label="Portfolio" />
          <h2 className="mt-8 font-mega text-[clamp(2.5rem,calc((100vw-2rem)/3.8),11rem)] md:text-[min(11vw,11rem)]">
            <MaskText lines={["Featured", <span className="hl">Projects</span>]} />
          </h2>
        </div>
        <div className="max-w-sm md:text-right">
          <p className="text-muted-foreground">
            Real systems, shown without client names. The work sits inside other people's
            businesses, so each build is represented by what it does, not a screenshot of
            someone's backend.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-highlight">
            350+ funnels · 200+ CRM systems · 800+ automations
            <ArrowUpRight className="size-4" />
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
