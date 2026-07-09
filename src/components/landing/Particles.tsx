import { useMemo } from "react";

/**
 * Particles — subtle floating dots for cinematic depth.
 * Deterministic seed so SSR and CSR match.
 */
export function Particles({ count = 28 }: { count?: number }) {
  const dots = useMemo(() => {
    // deterministic pseudo-random
    const rnd = (i: number, s: number) => {
      const x = Math.sin(i * 9301 + s * 49297) * 233280;
      return x - Math.floor(x);
    };
    return Array.from({ length: count }).map((_, i) => ({
      left: rnd(i, 1) * 100,
      top: rnd(i, 2) * 100,
      size: 1 + rnd(i, 3) * 2.5,
      delay: rnd(i, 4) * 8,
      duration: 10 + rnd(i, 5) * 14,
      opacity: 0.25 + rnd(i, 6) * 0.5,
    }));
  }, [count]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-float-particle"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: `${d.size}px`,
            height: `${d.size}px`,
            opacity: d.opacity,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.duration}s`,
            boxShadow: "0 0 6px oklch(1 0 0 / 0.6)",
          }}
        />
      ))}
    </div>
  );
}
