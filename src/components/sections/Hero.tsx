import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import cutout from "@/assets/hero-figure.webp";
import { useIntroDone } from "../fx/Preloader";
import { scrollToId } from "../fx/SmoothScroll";
import { Magnetic } from "../fx/Magnetic";
import { WhatsAppIcon, whatsappHref } from "../social";

const EASE = [0.76, 0, 0.24, 1] as const;
const SOFT = [0.22, 1, 0.36, 1] as const;

const SERVICES = ["AI Voice & Chat Agents", "Automation Systems", "CRM Infrastructure"];
const STATS: Array<[string, string]> = [
  ["350+", "Funnels launched"],
  ["200+", "CRM systems set up"],
  ["800+", "Automations built"],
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

/**
 * Split hero: copy on the left, illustration in its own yellow panel on the right.
 * The type is never covered by the figure, so the headline reads at a glance;
 * on phones the panel stacks under the copy at a contained size.
 */
export function Hero() {
  const play = useIntroDone();

  return (
    <section id="intro" className="relative overflow-hidden">
      {/* soft accent wash so the stage never reads as bare cream */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(720px 460px at 88% 8%, oklch(var(--a-l) var(--a-c) var(--a-h) / 0.16), transparent 62%), radial-gradient(560px 420px at -6% 92%, oklch(var(--a-l) var(--a-c) var(--a-h) / 0.1), transparent 60%)",
        }}
      />
      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-8 px-4 pb-12 pt-[calc(var(--header-h)+env(safe-area-inset-top,0px)+1.25rem)] md:px-6 lg:min-h-[100svh] lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-16 lg:pt-[calc(var(--header-h)+env(safe-area-inset-top,0px)+2rem)]">
        {/* copy column */}
        <div className="min-w-0">
          <Fade play={play} delay={0.05}>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-foreground/70">
              <span aria-hidden className="inline-block size-2 bg-secondary ring-1 ring-foreground/20" />
              Bakht Ali Niazi
            </p>
          </Fade>

          <h1 className="mt-4 font-mega fs-hero leading-[0.98] text-foreground">
            <span className="sr-only">Bakht Ali Niazi, AI automation expert</span>
            <span aria-hidden className="block whitespace-nowrap">
              <Letters text="AI AUTOMATION" play={play} delay={0.1} />
            </span>
            <span aria-hidden className="block whitespace-nowrap">
              <Letters text="EXPERT" play={play} delay={0.45} />
              {/* the full stop is a yellow square, the one spot of colour in the type */}
              <motion.span
                className="ml-[0.06em] inline-block size-[0.17em] bg-secondary align-baseline ring-1 ring-foreground/15"
                initial={{ scale: 0 }}
                animate={play ? { scale: 1 } : undefined}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 1 }}
              />
            </span>
          </h1>

          <Fade play={play} delay={0.85}>
            <p className="mt-5 max-w-[46ch] text-base font-semibold leading-[1.45] text-foreground/85 md:text-lg">
              I design and ship AI-powered systems that answer missed calls, qualify leads in
              seconds, and keep revenue operations running without manual chasing.
            </p>
          </Fade>

          <Fade play={play} delay={1}>
            <ul className="mt-6 flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-foreground/20 bg-background/70 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-foreground backdrop-blur"
                >
                  <span className="mr-1.5 font-sans font-bold text-foreground/50">/</span>
                  {s}
                </li>
              ))}
            </ul>
          </Fade>

          <Fade play={play} delay={1.12}>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  onClick={() => scrollToId("contact")}
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-background transition hover:bg-secondary hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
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
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/80 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-foreground backdrop-blur transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#0b2915]"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp
              </a>
            </div>
          </Fade>

          <Fade play={play} delay={1.25}>
            <dl className="mt-9 grid max-w-[560px] grid-cols-3 gap-4 border-t border-foreground/15 pt-5">
              {STATS.map(([value, label]) => (
                <div key={label} className="min-w-0">
                  <dd className="font-mega text-3xl leading-none text-foreground md:text-4xl">
                    {value}
                  </dd>
                  <dt className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/60">
                    {label}
                  </dt>
                </div>
              ))}
            </dl>
          </Fade>
        </div>

        {/* illustration panel: its own space, never over the type */}
        <motion.div
          className="relative min-w-0"
          initial={{ opacity: 0, y: 32 }}
          animate={play ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.1, ease: SOFT, delay: 0.35 }}
        >
          <div className="relative overflow-hidden rounded-[28px] bg-secondary shadow-[0_24px_60px_-24px_oklch(0.2_0.006_270/0.45)] ring-1 ring-foreground/10">
            {/* motto strip inside the panel, clear of the figure */}
            <div
              aria-hidden
              className="absolute left-5 top-5 z-10 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.45em] text-secondary-foreground opacity-[max(0.8,var(--a-solid,0))]"
            >
              <span className="inline-block h-px w-8 bg-secondary-foreground/50" />
              Build · Design · Automate
            </div>
            <motion.img
              src={cutout}
              alt="Illustration of Bakht Ali Niazi at his desk with a laptop"
              width={1202}
              height={776}
              fetchPriority="high"
              className="block aspect-[1202/776] w-full object-cover object-[72%_bottom]"
              initial={{ scale: 1.06 }}
              animate={play ? { scale: 1 } : undefined}
              transition={{ duration: 1.6, ease: SOFT, delay: 0.35 }}
            />
          </div>
          {/* name plate overlapping the panel edge only, not the headline */}
          <Fade
            play={play}
            delay={1.3}
            className="absolute -bottom-4 left-5 rounded-full bg-foreground px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-background shadow-lg"
          >
            AI agents · Automation · CRM
          </Fade>
        </motion.div>
      </div>
    </section>
  );
}
