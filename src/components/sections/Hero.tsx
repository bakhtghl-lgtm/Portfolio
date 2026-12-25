import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Database, Workflow } from "lucide-react";
import cutout from "@/assets/hero-figure.webp";
import { useIntroDone } from "../fx/Preloader";
import { scrollToId } from "../fx/SmoothScroll";
import { Magnetic } from "../fx/Magnetic";
import { WhatsAppIcon, whatsappHref } from "../social";

const EASE = [0.76, 0, 0.24, 1] as const;
const SOFT = [0.22, 1, 0.36, 1] as const;

const SERVICES = [
  { label: "AI Voice & Chat Agents", icon: Bot, tilt: "-rotate-1" },
  { label: "Automation Systems", icon: Workflow, tilt: "rotate-1" },
  { label: "CRM Infrastructure", icon: Database, tilt: "-rotate-1" },
];
const STATS: Array<[string, string, string]> = [
  ["350+", "Funnels launched", "-rotate-1 bg-secondary text-secondary-foreground"],
  ["200+", "CRM systems set up", "rotate-1 bg-foreground text-background"],
  ["800+", "Automations built", "-rotate-1 bg-background text-foreground"],
];

/** Per-letter slide-up reveal inside a glyph-safe mask. Spaces keep their width. */
function Letters({ text, play, delay = 0 }: { text: string; play: boolean; delay?: number }) {
  return (
    <span className="mask-inline">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "105%" }}
          animate={play ? { y: "0%" } : undefined}
          transition={{ duration: 1.05, ease: EASE, delay: delay + i * 0.035 }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

function Fade({
  play,
  delay,
  className = "",
  children,
}: {
  play: boolean;
  delay: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={play ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.9, ease: SOFT, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Sticker badge that floats over the panel edge (never over the headline). */
function Sticker({
  play,
  delay,
  className = "",
  tone = "bg-background text-foreground",
  floatDelay = "0s",
  children,
}: {
  play: boolean;
  delay: number;
  className?: string;
  tone?: string;
  floatDelay?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={`absolute z-20 ${className}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={play ? { opacity: 1, scale: 1 } : undefined}
      transition={{ type: "spring", stiffness: 220, damping: 16, delay }}
    >
      <div
        className={`animate-float whitespace-nowrap rounded-full border-2 border-foreground px-3.5 py-2 ${tone}  text-[10px] font-black uppercase tracking-[0.14em] shadow-[4px_4px_0_0_var(--foreground)] md:px-4 md:text-[11px]`}
        style={{ animationDelay: floatDelay }}
      >
        {children}
      </div>
    </motion.div>
  );
}

/**
 * Premium poster hero: readable type on the left, the illustration breaking out of
 * its yellow panel on the right (head and shoulders above the frame, stickers on
 * the edges). The single marquee band below the hero lives in About. Nothing sits over
 * the headline letters, so it reads at a glance on desktop and phone alike.
 */
export function Hero() {
  const play = useIntroDone();

  return (
    <section id="intro" className="relative overflow-hidden">
      {/* layered stage: accent glows, dot grid, big rings */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(760px 480px at 92% 0%, oklch(var(--a-l) var(--a-c) var(--a-h) / 0.28), transparent 62%), radial-gradient(620px 460px at -8% 88%, oklch(var(--a-l) var(--a-c) var(--a-h) / 0.18), transparent 60%), radial-gradient(420px 320px at 42% 110%, oklch(var(--a-l) var(--a-c) var(--a-h) / 0.12), transparent 65%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(70%_60%_at_30%_40%,black,transparent)]"
        style={{
          backgroundImage:
            "radial-gradient(oklch(var(--a-l) var(--a-c) var(--a-h) / 0.55) 1.6px, transparent 1.7px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full border-[3px] border-dashed border-foreground/15 animate-spin-slow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-52 top-[46%] size-[420px] rounded-full border-2 border-foreground/10"
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-10 px-4 pb-14 pt-[calc(var(--header-h)+env(safe-area-inset-top,0px)+1.5rem)] md:px-6 lg:min-h-[100svh] lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:pb-20 lg:pt-[calc(var(--header-h)+env(safe-area-inset-top,0px)+2rem)]">
        {/* copy column */}
        <div className="relative z-10 min-w-0">
          <Fade play={play} delay={0.05}>
            {/* name masthead: solid + outline display type, letterspaced surname */}
            <div aria-label="Bakht Ali Niazi" className="select-none">
              <p aria-hidden className="font-mega leading-[0.9] text-[clamp(2.1rem,5.2vw,3.6rem)] tracking-[0.01em] text-foreground">
                BAKHT{" "}
                <span className="text-transparent [-webkit-text-stroke:2px_var(--foreground)]">ALI</span>
                <span className="ml-2 inline-block size-[0.16em] bg-secondary align-baseline" />
              </p>
              <p aria-hidden className="mt-2 flex items-center gap-3 text-[11px] font-black uppercase text-foreground/80">
                <span className="h-[2px] w-10 bg-secondary" />
                <span className="tracking-[0.62em]">Niazi</span>
                <span className="tracking-[0.3em] text-foreground/50">Est. 2023 · Pakistan</span>
              </p>
            </div>
          </Fade>

          <h1 className="relative mt-6 font-mega fs-hero leading-[0.98] text-foreground">
            <span className="sr-only">Bakht Ali Niazi, AI automation expert</span>
            <span aria-hidden className="block whitespace-nowrap">
              <Letters text="AI AUTOMATION" play={play} delay={0.1} />
            </span>
            <span aria-hidden className="mt-1 block whitespace-nowrap">
              <span className="hl">
                <Letters text="EXPERT" play={play} delay={0.45} />
              </span>
              <motion.span
                className="ml-[0.12em] inline-block size-[0.17em] bg-foreground align-baseline"
                initial={{ scale: 0, rotate: -90 }}
                animate={play ? { scale: 1, rotate: 0 } : undefined}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 1 }}
              />
            </span>
            {/* hand-drawn underline stroke under the first line */}
            <motion.svg
              aria-hidden
              viewBox="0 0 320 14"
              className="absolute -bottom-3 left-0 w-[62%] text-secondary"
              initial={{ opacity: 0 }}
              animate={play ? { opacity: 1 } : undefined}
              transition={{ delay: 1.05, duration: 0.4 }}
            >
              <motion.path
                d="M4 10 C 70 3, 150 12, 220 7 S 300 5, 316 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={play ? { pathLength: 1 } : undefined}
                transition={{ delay: 1.05, duration: 0.7, ease: SOFT }}
              />
            </motion.svg>
          </h1>

          <Fade play={play} delay={0.9}>
            <p className="mt-7 max-w-[46ch] text-base font-semibold leading-[1.5] text-foreground/85 md:text-lg">
              I design and ship AI-powered systems that answer missed calls, qualify leads in
              seconds, and keep revenue operations running without manual chasing.
            </p>
          </Fade>

          <Fade play={play} delay={1.02}>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {SERVICES.map(({ label, icon: Icon, tilt }) => (
                <li
                  key={label}
                  className={`${tilt} inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-background px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.12em] text-foreground shadow-[3px_3px_0_0_var(--foreground)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-0.5`}
                >
                  <Icon className="size-3.5" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </Fade>

          <Fade play={play} delay={1.14}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  onClick={() => scrollToId("contact")}
                  className="group inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-secondary px-6 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-secondary-foreground shadow-[5px_5px_0_0_var(--foreground)] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
                >
                  Share your bottleneck
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                </button>
              </Magnetic>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-background px-5 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-foreground shadow-[5px_5px_0_0_var(--foreground)] transition hover:-translate-y-0.5 hover:bg-[#25D366] hover:text-[#0b2915] hover:shadow-[7px_7px_0_0_var(--foreground)]"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp
              </a>
            </div>
          </Fade>

          <Fade play={play} delay={1.27}>
            <dl className="mt-10 grid max-w-[560px] grid-cols-3 gap-3 md:gap-4">
              {STATS.map(([value, label, tone]) => (
                <div
                  key={label}
                  className={`${tone} rounded-2xl border-2 border-foreground px-3.5 py-3.5 shadow-[4px_4px_0_0_var(--foreground)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 md:px-4`}
                >
                  <dd className="font-mega text-3xl leading-none md:text-4xl">{value}</dd>
                  <dt className="mt-1.5 text-[10px] font-bold uppercase leading-tight tracking-[0.12em] opacity-70 md:text-[11px]">
                    {label}
                  </dt>
                </div>
              ))}
            </dl>
          </Fade>
        </div>

        {/* breakout illustration: figure pops out of its panel */}
        <motion.div
          className="relative min-w-0 px-2 pt-10 lg:pt-14"
          initial={{ opacity: 0, y: 40 }}
          animate={play ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.1, ease: SOFT, delay: 0.3 }}
        >
          {/*
            Panel + figure rotate together as one card, so the table's edges stay
            flush with the panel on every side (a tilted panel behind a straight
            table left yellow wedges and border lines crossing the desk).
          */}
          <div className="relative -rotate-1 px-2">
          {/* the yellow panel the figure breaks out of */}
          <div
            aria-hidden
            className="absolute inset-x-2 bottom-0 top-[24%] overflow-hidden rounded-[36px] border-2 border-foreground bg-secondary shadow-[0_24px_50px_-20px_oklch(0.2_0.006_270/0.35),0_8px_20px_-8px_oklch(0.2_0.006_270/0.18)]"
            style={{
              backgroundImage:
                "linear-gradient(150deg, oklch(calc(var(--a-l) + 0.05) var(--a-c) calc(var(--a-h) + 6)), var(--secondary) 55%, oklch(calc(var(--a-l) - 0.06) calc(var(--a-c) + 0.02) calc(var(--a-h) - 12)))",
            }}
          >
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(oklch(0.16 0.005 270 / 0.5) 1.8px, transparent 1.9px)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="absolute -right-16 -top-16 size-56 rounded-full border-[3px] border-dashed border-secondary-foreground/30 animate-spin-slow" />
            <div
              className="absolute left-3 top-1/2 -translate-y-1/2 select-none font-mega text-[110px] leading-none tracking-tight text-transparent opacity-30 md:text-[150px]"
              style={{ WebkitTextStroke: "2.5px var(--secondary-foreground)" }}
            >
              AI
            </div>
          </div>

          {/* the figure itself: bigger than the panel, head and shoulders above it */}
          <motion.img
            src={cutout}
            alt="Illustration of Bakht Ali Niazi at his desk with a laptop"
            width={1202}
            height={776}
            fetchPriority="high"
            className="relative z-10 mx-auto block w-full max-w-none [clip-path:inset(0_round_0_0_34px_34px)]"
            initial={{ y: 56, scale: 0.96 }}
            animate={play ? { y: 0, scale: 1 } : undefined}
            transition={{ duration: 1.3, ease: SOFT, delay: 0.4 }}
          />
          {/*
            Fade blend: the desk melts into the panel colour at the bottom and
            side edges instead of ending on a hard cut line.
          */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-2 bottom-0 z-20 h-[10%] rounded-b-[34px]"
            style={{
              background:
                "linear-gradient(to bottom, transparent 0%, transparent 45%, oklch(var(--a-l) var(--a-c) var(--a-h) / 0.35) 80%, oklch(var(--a-l) var(--a-c) var(--a-h) / 0.8) 100%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-2 z-20 h-[14%] w-[6%] rounded-bl-[34px]"
            style={{
              background:
                "linear-gradient(to right, oklch(var(--a-l) var(--a-c) var(--a-h) / 0.65) 0%, transparent 100%)",
            }}
          />
          </div>

          <Sticker play={play} delay={1.15} className="left-0 top-[16%] -rotate-6">
            AI Voice Agents
          </Sticker>
          <Sticker
            play={play}
            delay={1.3}
            floatDelay="1.2s"
            className="right-3 top-[56%] rotate-3 lg:top-[42%]"
            tone="bg-foreground text-background"
          >
            800+ Automations
          </Sticker>
          <Sticker
            play={play}
            delay={1.45}
            floatDelay="2.1s"
            className="bottom-[13%] left-1 rotate-2"
            tone="bg-[#25D366] text-[#0b2915]"
          >
            Missed Calls Answered
          </Sticker>

          {/* name plate on the panel's bottom edge */}
          <Fade
            play={play}
            delay={1.55}
            className="absolute -bottom-1 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-foreground bg-foreground px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-background shadow-[4px_4px_0_0_var(--secondary)]"
          >
            AI agents · Automation · CRM
          </Fade>
        </motion.div>
      </div>

    </section>
  );
}
