import heroFigure from "@/assets/hero-figure.webp";

/* Header avatar: same face as the hero illustration — CSS crop of hero-figure.webp
   (face square at x610-985 of the 1202px-wide original). */
export function Avatar({ className = "" }: { className?: string }) {
  return (
    <span className={`relative block overflow-hidden bg-secondary ${className}`}>
      <img
        src={heroFigure}
        alt=""
        aria-hidden="true"
        className="absolute left-0 top-0 h-auto max-w-none select-none"
        style={{ width: "320.5%", transform: "translateX(-50.7%)" }}
        draggable={false}
      />
    </span>
  );
}
