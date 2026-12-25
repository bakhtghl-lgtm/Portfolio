import { useEffect, useRef, useState } from "react";
import {
  poseAbout,
  poseServices,
  poseSkills,
  poseResume,
  posePortfolio,
  poseTestimonial,
  poseContact,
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
  text: string;
  pose: string;
  side: "left" | "right";
  /** anchor as fraction of viewport width/height (desktop) */
  x: number;
  y: number;
  flip?: boolean;
};

const SPOTS: Record<string, Spot> = {
  about:     { text: "That's me. Systems over tools.", pose: poseAbout, side: "right", x: 0.965, y: 0.52 },
  services:  { text: "Pick a bottleneck, I build the fix.", pose: poseServices, side: "left", x: 0.035, y: 0.42 },
  skills:    { text: "My toolkit. GoHighLevel is just one tool.", pose: poseSkills, side: "right", x: 0.9655, y: 0.46 },
  resume:    { text: "Agencies and direct clients, since 2023.", pose: poseResume, side: "left", x: 0.035, y: 0.5 },
  portfolio: { text: "Real builds, client names hidden.", pose: posePortfolio, side: "right", x: 0.965, y: 0.4 },
  testimonial:{ text: "Don't take my word for it.", pose: poseTestimonial, side: "left", x: 0.035, y: 0.48 },
  contact:   { text: "Tell me what's breaking. Let's fix it.", pose: poseContact, side: "right", x: 0.965, y: 0.34 },
};
const ORDER = Object.keys(SPOTS);

export function Mascot() {
  const [active, setActive] = useState<string | null>(null);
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
      const size = mobile ? 58 : 86;
      if (window.scrollY < vh * 0.55) { setActive(null); return; }
      const mid = window.scrollY + vh / 2;
      let current: string | null = null;
      let progress = 0;
      for (const id of ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (mid >= top && mid < bottom) {
          current = id;
          progress = Math.min(1, Math.max(0, (mid - top) / el.offsetHeight));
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
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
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
      className="pointer-events-none fixed left-0 top-0 z-40 will-change-transform"
      style={{ x, y }}
      initial={false}
      animate={{ opacity: spot ? 1 : 0, scale: spot ? 1 : 0.7 }}
      transition={{ type: "spring", stiffness: 160, damping: 20 }}
    >
      <div className="relative w-[58px] sm:w-[86px]">
        {/* soft glow */}
        <motion.div
          className="absolute inset-x-0 bottom-0 top-8 rounded-full bg-secondary/35 blur-2xl"
          animate={reduced || !spot ? undefined : { scale: [1, 1.15, 1], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* speech bubble above */}
        <AnimatePresence mode="wait">
          {spot && (
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10, scale: 0.85, rotate: -3 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: -8, scale: 0.9, rotate: 2 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className={`absolute bottom-full mb-2 w-max max-w-[118px] rounded-2xl border-2 border-[#101014] bg-white px-2.5 py-1.5 text-[10px] font-bold leading-snug text-[#101014] shadow-[4px_4px_0_#101014] sm:max-w-[168px] sm:px-3 sm:py-2 sm:text-xs ${
                spot.side === "left" ? "left-0 rounded-bl-md" : "right-0 rounded-br-md"
              }`}
            >
              {spot.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* figure: velocity tilt + float bob + per-section full-body pose */}
        <motion.div style={{ rotate: tilt }}>
          <motion.div
            animate={reduced || !spot ? undefined : { y: [0, -9, 0], rotate: [0, -2, 0, 2, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative aspect-[650/698] w-full overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                {spot && (
                  <motion.div
                    key={active}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.85, rotate: -6 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.9, rotate: 6 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="absolute inset-0"
                  >
                    {/* exact hero figure, CSS-cropped to the character (x405-1055 of 1202px original) */}
                    <img
                      src={spot.pose}
                      alt=""
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      className="absolute left-0 top-0 h-auto max-w-none select-none drop-shadow-[0_10px_14px_rgba(16,16,20,0.3)]"
                      style={{ width: "184.9%", transform: "translateX(-33.7%)" }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* little ground shadow so feet read as floating */}
            <motion.div
              className="mx-auto mt-1 h-2 w-3/5 rounded-full bg-black/25 blur-[3px]"
              animate={reduced || !spot ? undefined : { scaleX: [1, 0.78, 1], opacity: [0.5, 0.3, 0.5] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
