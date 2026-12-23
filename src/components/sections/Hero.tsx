import { motion, useTransform, type MotionStyle, type MotionValue } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import cutout from "@/assets/portrait-cutout.webp";
import { useIntroDone } from "../fx/Preloader";
import { scrollToId } from "../fx/SmoothScroll";
import { Magnetic } from "../fx/Magnetic";
import { WhatsAppIcon, whatsappHref } from "../social";
import { useInertialScroll } from "../fx/useInertialScroll";
import { useMedia } from "../fx/useMedia";

const EASE = [0.76, 0, 0.24, 1] as const;
const SOFT = [0.22, 1, 0.36, 1] as const;

const ramp = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));

/** The spoken intro. `at` is milliseconds from the start of playback. */
const IDLE_LINE = "I don't sell hours. I ship systems.";
const SCRIPT = [
  { at: 0, line: "Hi, I'm Bakht." },
  { at: 1600, line: "Most businesses don't have a lead problem." },
  { at: 5000, line: "They have a follow-up problem." },
  { at: 7400, line: "I build the systems that fix it." },
  { at: 10000, line: "Funnels, automations, AI agents." },
  { at: 12600, line: "I don't sell hours. I ship systems." },
] as const;
const SCRIPT_MS = 15400;

/** Play/pause for the spoken intro: head movement plus the line being said. */
function useIntro() {
  const [playing, setPlaying] = useState(false);
  const [line, setLine] = useState<string>(IDLE_LINE);
  const timers = useRef<number[]>([]);

  const clear = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const stop = useCallback(() => {
    clear();
    setPlaying(false);
    setLine(IDLE_LINE);
  }, [clear]);

  const start = useCallback(() => {
    clear();
    setPlaying(true);
    SCRIPT.forEach((s) =>
      timers.current.push(window.setTimeout(() => setLine(s.line), s.at)),
    );
    timers.current.push(window.setTimeout(stop, SCRIPT_MS));
  }, [clear, stop]);

  useEffect(() => clear, [clear]);
  return { playing, line, toggle: () => (playing ? stop() : start()) };
}

/** Per-letter slide-up reveal inside a glyph-safe mask. */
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
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function Fade({
  play,
  delay,
  style,
  className = "",
  children,
}: {
  play: boolean;
  delay: number;
  style?: { opacity: MotionValue<number> };
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div className={className} style={style}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={play ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.9, ease: SOFT, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const HEADLINE =
  "absolute inset-x-0 top-[calc(var(--header-h)+env(safe-area-inset-top,0px)+0.5rem)] z-10 px-4 font-mega fs-hero leading-[0.92] md:px-6";

function HeadlineLines({
  play,
  line1X,
  line2X,
}: {
  play: boolean;
  line1X: MotionValue<string>;
  line2X: MotionValue<string>;
}) {
  return (
    <>
      <motion.span aria-hidden className="gpu block whitespace-nowrap" style={{ x: line1X }}>
        <Letters text="GOHIGHLEVEL" play={play} delay={0.1} />
      </motion.span>
      <motion.span aria-hidden className="gpu block whitespace-nowrap" style={{ x: line2X }}>
        <Letters text="EXPERT" play={play} delay={0.3} />
        {/* the full stop is a yellow square, the one spot of colour in the type */}
        <motion.span
          className="ml-[0.06em] inline-block size-[0.17em] bg-secondary align-baseline"
          initial={{ scale: 0 }}
          animate={play ? { scale: 1 } : undefined}
          transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.95 }}
        />
      </motion.span>
    </>
  );
}

/**
 * Poster hero: full-width GOHIGHLEVEL / EXPERT., portrait in front of the type on a yellow
 * panel. The stage pins while you scroll: the headline splits apart and the panel opens until
 * it fills the screen, handing over to the next section.
 */
export function Hero() {
  const play = useIntroDone();
  const intro = useIntro();
  // hydration-safe: false on the server and the first client render, like the server markup
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useInertialScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // function transforms keep these off framer's native scroll-timeline path
  // Reduced motion: the stage is exactly one screen tall, so it has no scroll range and the
  // progress reads as "finished" (which would fade the whole hero out). Hold the resting state.
  const at = (v: number) => (reduce ? 0 : v);
  const panel = useTransform(p, (v) => ramp(at(v), 0.1, 0.72));
  const line1X = useTransform(p, (v) => `${-ramp(at(v), 0, 0.85) * 22}%`);
  const line2X = useTransform(p, (v) => `${ramp(at(v), 0, 0.85) * 22}%`);
  const typeFade = useTransform(p, (v) => 1 - ramp(at(v), 0.5, 0.85));
  const uiFade = useTransform(p, (v) => 1 - ramp(at(v), 0, 0.22));
  const photoScale = useTransform(p, (v) => 1 - 0.07 * ramp(at(v), 0.1, 0.9));

  return (
    <section
      id="intro"
      ref={ref}
      className="relative"
      style={{ height: reduce ? "100svh" : "185svh" }}
    >
      <div className="hero-stage sticky top-0 h-[100svh] min-h-[560px] overflow-hidden">
        {/* yellow panel: a card behind the portrait that opens to full screen on scroll */}
        <motion.div
          aria-hidden
          className="hero-panel absolute inset-0 z-0 overflow-hidden"
          /* --p only on the two clipped layers: on the stage it restyled the whole hero per frame */
          style={{ "--p": panel } as React.CSSProperties}
        >
          <motion.div
            className="absolute inset-0 bg-secondary"
            initial={{ y: "100%" }}
            animate={play ? { y: "0%" } : undefined}
            transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
          />
        </motion.div>

        {/* headline: behind the portrait, in front of the panel */}
        <motion.h1 className={`${HEADLINE} text-foreground`} style={{ opacity: typeFade }}>
          <span className="sr-only">Bakht Ali, senior GoHighLevel expert</span>
          <HeadlineLines play={play} line1X={line1X} line2X={line2X} />
        </motion.h1>
        {/* Where the headline crosses the accent panel it must take the panel's ink: cream type
            in dark mode, or black type on a deep accent (mocha, red, teal, cobalt), can't be read on
            the fill. This copy in the ink is clipped to exactly the panel's shape; with the
            default yellow in light mode it simply matches. It fades in as the panel arrives. */}
        <motion.div
          aria-hidden
          className="hero-ink pointer-events-none absolute inset-0 z-10"
          style={{ opacity: typeFade, "--p": panel } as MotionStyle}
        >
          <motion.div
            className={`${HEADLINE} text-secondary-foreground`}
            initial={{ opacity: 0 }}
            animate={play ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <HeadlineLines play={play} line1X={line1X} line2X={line2X} />
          </motion.div>
        </motion.div>

        {/* portrait, in front of the type */}
        <motion.div
          className="hero-photo gpu absolute bottom-0 z-20 origin-bottom"
          style={{ scale: photoScale }}
        >
          <div className={intro.playing ? "hero-talk" : undefined}>
            <motion.img
              src={cutout}
              alt="Bakht Ali Niazi"
              width={1200}
              height={996}
              fetchPriority="high"
              className="block w-full"
              initial={{ opacity: 0, y: "18%" }}
              animate={play ? { opacity: 1, y: "0%" } : undefined}
              transition={{ duration: 1.3, ease: SOFT, delay: 0.45 }}
            />
          </div>
        </motion.div>

        {/* services list + actions: under the headline on phones, bottom-left on desktop.
            On narrow desktops (~1024px) the list crosses the portrait's shirt: in dark mode the
            cream type gets a soft dark shadow there so it stays readable. */}
        <Fade
          play={play}
          delay={1}
          style={{ opacity: uiFade }}
          className="absolute inset-x-4 z-30 top-[calc(var(--header-h)+env(safe-area-inset-top,0px)+1.75rem+1.9*max(2.5rem,min((100vw-2rem)/4.75,(100svh-20rem)/1.95)))] md:inset-x-6 lg:inset-x-auto lg:left-6 lg:top-auto lg:bottom-10"
        >
          <ul className="space-y-1 font-mega text-2xl leading-[1.05] md:text-3xl dark:[text-shadow:0_1px_2px_oklch(0_0_0/0.7),0_2px_14px_oklch(0_0_0/0.75)]">
            {["Funnels & Websites", "Automations", "CRM & SaaS Systems"].map((s) => (
              <li key={s}>
                <span className="font-sans font-bold">/</span> {s}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Magnetic strength={0.25}>
              <button
                type="button"
                onClick={() => scrollToId("contact")}
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-background transition hover:bg-secondary hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
              >
                Start a project
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
              </button>
            </Magnetic>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/80 px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-foreground backdrop-blur transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#0b2915]"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </a>
            {/* The intro is opt-in and says so: the label carries the length, so nobody has to
                press an unlabelled triangle to find out what it does. */}
            <button
              type="button"
              onClick={intro.toggle}
              aria-pressed={intro.playing}
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/80 px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-foreground backdrop-blur transition hover:border-foreground/50 hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            >
              {intro.playing ? (
                <Pause className="size-4" fill="currentColor" strokeWidth={0} />
              ) : (
                <Play className="size-4" fill="currentColor" strokeWidth={0} />
              )}
              {intro.playing ? "Pause intro" : "Play intro · 15s"}
            </button>
          </div>
          {/* Always rendered, so starting and stopping the intro never shifts the layout. */}
          <p
            aria-live="polite"
            className="mt-4 max-w-[34ch] text-base font-semibold leading-[1.35] text-foreground/85 md:max-w-[38ch] md:text-lg dark:[text-shadow:0_1px_2px_oklch(0_0_0/0.7)]"
          >
            {intro.line}
          </p>
        </Fade>

        {/* vertical motto, right edge (desktop). Pinned inside the panel's right and top edges: it's
            set in the panel's ink, which on a deep accent is cream and vanishes on the page */}
        <Fade
          play={play}
          delay={1.2}
          style={{ opacity: uiFade }}
          className="absolute right-[calc(var(--pr)+1.25rem)] top-[max(46%,calc(var(--pt)+1.75rem))] z-30 hidden lg:block"
        >
          <div className="flex items-center gap-4 border-l border-secondary-foreground/25 pl-4">
            <ul className="space-y-2 text-[10px] font-semibold uppercase tracking-[0.55em] text-secondary-foreground opacity-[max(0.75,var(--a-solid,0))]">
              {["Build", "Design", "Automate", "Repeat"].map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </Fade>
      </div>
    </section>
  );
}
