import { useEffect, useState } from "react";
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
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

/**
 * Companion mascot: Bakht's hero character follows the visitor down the page,
 * docked in the corner, gently floating, tilting with scroll velocity, and
 * explaining each section in a speech bubble. Transform/opacity only.
 * Hidden while the hero (with the full-size figure) is on screen.
 */

const LINES: Record<string, { text: string; rotate: number; scale: number; pose: string }> = {
  about: { text: "That's me. Systems over tools.", rotate: -2, scale: 1, pose: poseAbout },
  services: { text: "Pick a bottleneck, I build the fix.", rotate: 2, scale: 1.03, pose: poseServices },
  skills: { text: "My toolkit. GoHighLevel is just one tool.", rotate: -3, scale: 1, pose: poseSkills },
  resume: { text: "Agencies and direct clients, since 2023.", rotate: 1.5, scale: 1.02, pose: poseResume },
  portfolio: { text: "Real builds, client names hidden.", rotate: -2, scale: 1.05, pose: posePortfolio },
  testimonial: { text: "Don't take my word for it.", rotate: 2.5, scale: 1, pose: poseTestimonial },
  contact: { text: "Tell me what's breaking. Let's fix it.", rotate: -1.5, scale: 1.06, pose: poseContact },
};

export function Mascot() {
  const [active, setActive] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { stiffness: 70, damping: 22, mass: 0.4 });
  const tilt = useTransform(smoothVelocity, [-1600, 0, 1600], reduced ? [0, 0, 0] : [-6, 0, 6]);
  const drift = useTransform(smoothVelocity, [-1600, 0, 1600], reduced ? [0, 0, 0] : [10, 0, -10]);

  useEffect(() => {
    Object.values(LINES).forEach(({ pose }) => { const i = new Image(); i.src = pose; });
    const sections = Object.keys(LINES)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.55) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const line = active ? LINES[active] : null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed bottom-3 right-3 z-40 sm:bottom-6 sm:right-6"
      initial={false}
      animate={
        line
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 40, scale: 0.9 }
      }
      transition={{ type: "spring", stiffness: 160, damping: 20 }}
    >
      <div className="relative w-[84px] sm:w-[142px]">
        {/* soft glow behind the figure */}
        <motion.div
          className="absolute inset-x-0 bottom-0 top-6 rounded-full bg-secondary/35 blur-2xl"
          animate={reduced ? undefined : { scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* floating dots */}
        {!reduced &&
          [
            { left: "-14%", top: "18%", size: 7, delay: 0 },
            { left: "96%", top: "34%", size: 5, delay: 1.2 },
            { left: "-6%", top: "58%", size: 5, delay: 2.1 },
          ].map((d, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-secondary"
              style={{ left: d.left, top: d.top, width: d.size, height: d.size }}
              animate={{ y: [0, -12, 0], opacity: [0.35, 0.9, 0.35] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: d.delay }}
            />
          ))}

        {/* speech bubble */}
        <AnimatePresence mode="wait">
          {line && (
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10, scale: 0.85, rotate: -3 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: -8, scale: 0.9, rotate: 2 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="absolute bottom-full right-0 mb-2 w-max max-w-[132px] rounded-2xl rounded-br-md border-2 border-[#101014] bg-white px-3 py-2 text-[11px] font-bold leading-snug text-[#101014] shadow-[4px_4px_0_#101014] sm:max-w-[190px] sm:text-xs"
            >
              {line.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* the figure: scroll-velocity tilt + gentle float + per-section pose */}
        <motion.div style={{ rotate: tilt, y: drift }}>
          <motion.div
            animate={
              reduced
                ? undefined
                : { y: [0, -8, 0], rotate: line ? [line.rotate, -line.rotate * 0.6, line.rotate] : 0 }
            }
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* per-section generated pose, smooth crossfade + pop */}
            <motion.div
              className="relative aspect-[512/560] w-full"
              animate={{ scale: line?.scale ?? 1 }}
              transition={{ type: "spring", stiffness: 180, damping: 16 }}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {line && (
                  <motion.img
                    key={active}
                    src={line.pose}
                    alt=""
                    draggable={false}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.88, rotate: line.rotate * 2 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.92, rotate: -line.rotate * 2 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_10px_16px_rgba(16,16,20,0.28)]"
                  />
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
