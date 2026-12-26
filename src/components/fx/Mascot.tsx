import { useEffect, useRef, useState } from "react";
import {
  poseAbout,
  poseServices,
  poseSkills,
  poseResume,
  posePortfolio,
  poseContact,
  poseSeated,
} from "@/assets/mascot/poses";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
  useScroll,
} from "framer-motion";

/**
 * Travelling mascot: small hero figure floats around the whole
 * screen as you scroll. Each section has an anchor spot near its important
 * content; he glides there (spring, transform-only), points/explains with a
 * per-section pose, and a speech bubble appears above him. Alternating
 * sides so he visibly travels across the screen. Hidden in the hero.
 * Mobile: smaller, edge-docked, never over text/CTAs. Pointer-events none.
 */

type Spot = {
  lines: [string, string];
  pose: string;
  side: "left" | "right";
  /** anchor as fraction of viewport width/height (desktop) */
  x: number;
  y: number;
  flip?: boolean;
};

const SPOTS: Record<string, Spot> = {
  about:     { lines: ["That's me.", "Systems over tools."], pose: poseAbout, side: "right", x: 0.925, y: 0.52 },
  services:  { lines: ["Pick a bottleneck,", "I build the fix."], pose: poseServices, side: "left", x: 0.075, y: 0.42 },
  skills:    { lines: ["My toolkit.", "GoHighLevel is just one tool."], pose: poseSkills, side: "right", x: 0.925, y: 0.46 },
  resume:    { lines: ["Agencies and direct clients,", "since 2023."], pose: poseResume, side: "left", x: 0.075, y: 0.5 },
  portfolio: { lines: ["Real builds,", "client names hidden."], pose: posePortfolio, side: "right", x: 0.925, y: 0.4 },
  contact:   { lines: ["Tell me what's breaking.", "Let's fix it."], pose: poseContact, side: "right", x: 0.925, y: 0.34 },
};
const ORDER = Object.keys(SPOTS);

export function Mascot() {
  const [active, setActive] = useState<string | null>(null);
  const [home, setHome] = useState(true);
  const reduced = useReducedMotion();
  const raf = useRef(0);

  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const x = useSpring(tx, { stiffness: 55, damping: 16, mass: 0.7 });
  const y = useSpring(ty, { stiffness: 55, damping: 16, mass: 0.7 });

  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { stiffness: 70, damping: 22, mass: 0.4 });
  const tilt = useTransform(smoothVelocity, [-1600, 0, 1600], reduced ? [0, 0, 0] : [-7, 0, 7]);

  useEffect(() => {

    const place = () => {
      raf.current = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 640;
      const size = mobile ? 76 : 120;
      if (window.scrollY < vh * 0.55) {
        setActive(null); setHome(true);
        const el = document.getElementById("mascot-home");
        if (el) {
          const r = el.getBoundingClientRect();
          // seated in the header circle: hips at circle bottom, head above, legs dangling below
          const w = 56, h = w * (1280 / 700);
          const px = r.left + r.width / 2 - w / 2;
          const py = r.bottom - h * 0.47;
          if (reduced) { tx.jump(px); ty.jump(py); } else { tx.set(px); ty.set(py); }
        }
        return;
      }
      setHome(false);
      const mid = window.scrollY + vh / 2;
      let current: string | null = null;
      let progress = 0;
      for (const id of ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const bottom = top + rect.height;
        if (mid >= top && mid < bottom) {
          current = id;
          progress = Math.min(1, Math.max(0, (mid - top) / rect.height));
          break;
        }
        if (mid >= bottom) { current = id; progress = 1; }
      }
      if (!current) { setActive(null); return; }
      setActive((prev) => (prev === current ? prev : current));
      const spot = SPOTS[current];
      // glide target: anchor + gentle travel drift as you move through section
      const driftX = Math.sin(progress * Math.PI) * (spot.side === "left" ? 26 : -26);
      const driftY = (progress - 0.5) * vh * 0.16;
      const px = mobile
        ? (spot.side === "left" ? 8 : vw - size - 8)
        : Math.min(vw - size - 10, Math.max(10, spot.x * vw - size / 2)) + driftX;
      const py = mobile
        ? vh * 0.74 + driftY * 0.4
        : Math.min(vh - size * 1.5 - 12, Math.max(84, spot.y * vh)) + driftY;
      if (reduced) { tx.jump(px); ty.jump(py); }
      else { tx.set(px); ty.set(py); }
    };
    const queue = () => { if (!raf.current) raf.current = requestAnimationFrame(place); };
    place();
    window.addEventListener("scroll", queue, { passive: true });
    document.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("touchmove", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.visualViewport?.addEventListener("scroll", queue);
    window.visualViewport?.addEventListener("resize", queue);
    const io = new IntersectionObserver(() => queue(), { rootMargin: "-45% 0px -45% 0px" });
    ORDER.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => {
      window.removeEventListener("scroll", queue);
      document.removeEventListener("scroll", queue);
      window.removeEventListener("touchmove", queue);
      window.removeEventListener("resize", queue);
      window.visualViewport?.removeEventListener("scroll", queue);
      window.visualViewport?.removeEventListener("resize", queue);
      io.disconnect();
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [reduced, tx, ty]);

  const spot = active ? SPOTS[active] : null;
  useEffect(() => {
    if (!active) return;
    const next = ORDER[ORDER.indexOf(active) + 1];
    if (next) { const i = new Image(); i.src = SPOTS[next].pose; }
  }, [active]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[55] will-change-transform"
      style={{ x, y }}
      initial={false}
      animate={{ opacity: spot || home ? 1 : 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 160, damping: 20 }}
    >
      <div className="relative transition-[width] duration-700 ease-out" style={{ width: home ? 56 : undefined }} >
        <div className={home ? "" : "w-[76px] sm:w-[120px]"}>
        {/* speech bubble above */}
        <AnimatePresence mode="wait">
          {spot && (
            <motion.div
              data-mascot-bubble
              key={active}
              initial={{ opacity: 0, y: 10, scale: 0.85, rotate: -3 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: -8, scale: 0.9, rotate: 2 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className={`absolute bottom-full mb-2 w-max max-w-[118px] rounded-2xl border-2 border-[#101014] bg-white px-2.5 py-1.5 text-[10px] font-bold leading-snug text-[#101014] shadow-[4px_4px_0_#101014] sm:max-w-[168px] sm:px-3 sm:py-2 sm:text-xs ${
                spot.side === "left" ? "left-0 rounded-bl-md" : "right-0 rounded-br-md"
              }`}
            >
              {spot.lines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* figure: velocity tilt + float bob + per-section full-body pose */}
        <motion.div style={{ rotate: tilt }} animate={home && !reduced ? { rotate: [0, 1.6, 0, -1.6, 0] } : undefined} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
          <motion.div
            animate={reduced || !spot || home ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative aspect-[3/5] w-full overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                {(spot || home) && (
                  <motion.div
                    key={home ? "home" : active}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="absolute inset-0"
                  >
                    {/* new full-body figure, same face as hero, transparent cutout */}
                    <img
                      src={home ? poseSeated : spot!.pose}
                      alt=""
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full select-none object-contain object-bottom"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
