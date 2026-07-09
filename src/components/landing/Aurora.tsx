/**
 * Aurora — animated background halos with premium depth.
 * Absolutely positioned; parent should be `relative` and `overflow-hidden`.
 */
export function Aurora({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      {/* Violet halo */}
      <div className="absolute -top-40 -left-40 h-[620px] w-[620px] rounded-full bg-[oklch(0.66_0.27_300/0.42)] blur-[140px] animate-drift" />
      {/* Pink halo */}
      <div className="absolute -top-32 right-[-10rem] h-[640px] w-[640px] rounded-full bg-[oklch(0.70_0.24_0/0.35)] blur-[150px] animate-drift-slow" />
      {/* Indigo bottom halo */}
      <div className="absolute bottom-[-14rem] left-1/3 h-[720px] w-[720px] -translate-x-1/2 rounded-full bg-[oklch(0.60_0.26_285/0.32)] blur-[170px] animate-drift" />
      {/* Soft top light */}
      <div className="absolute inset-x-0 top-0 h-[400px] bg-[radial-gradient(ellipse_at_top,oklch(0.66_0.27_300/0.18),transparent_70%)]" />
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,oklch(0.05_0.03_285/0.7)_100%)]" />
    </div>
  );
}
