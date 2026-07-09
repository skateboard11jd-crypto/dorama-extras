import { motion } from "framer-motion";
import { Heart, Play, Plus, Search, Sparkles, Tv } from "lucide-react";

/**
 * Premium smartphone mockup — realistic bezels, dynamic island, side buttons,
 * screen highlight and cinematic floating chips. Pure CSS/SVG.
 */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto aspect-[9/18] w-[280px] sm:w-[320px] lg:w-full lg:max-w-[380px]">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute -inset-16 -z-10 rounded-[80px] bg-[radial-gradient(closest-side,oklch(0.66_0.27_300/0.45),transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-[80px] bg-[radial-gradient(closest-side,oklch(0.70_0.24_0/0.35),transparent_75%)] blur-2xl"
      />

      {/* Side buttons */}
      <div aria-hidden className="absolute -left-[3px] top-[22%] h-14 w-[3px] rounded-l-sm bg-gradient-to-b from-white/25 via-white/5 to-white/25" />
      <div aria-hidden className="absolute -left-[3px] top-[34%] h-24 w-[3px] rounded-l-sm bg-gradient-to-b from-white/25 via-white/5 to-white/25" />
      <div aria-hidden className="absolute -right-[3px] top-[28%] h-20 w-[3px] rounded-r-sm bg-gradient-to-b from-white/25 via-white/5 to-white/25" />

      {/* Phone frame — outer titanium ring */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-full w-full rounded-[52px] p-[3px] shadow-[0_60px_140px_-30px_oklch(0_0_0/0.95),0_0_0_1px_oklch(1_0_0/0.06)]"
        style={{
          background:
            "linear-gradient(145deg, oklch(0.55 0.02 285) 0%, oklch(0.18 0.02 285) 30%, oklch(0.12 0.02 285) 50%, oklch(0.35 0.02 285) 80%, oklch(0.15 0.02 285) 100%)",
        }}
      >
        {/* Inner bezel */}
        <div className="relative h-full w-full rounded-[49px] bg-[oklch(0.06_0.02_285)] p-[6px]">
          {/* Screen */}
          <div className="relative h-full w-full overflow-hidden rounded-[43px] bg-[oklch(0.09_0.04_285)]">
            {/* Dynamic Island */}
            <div className="absolute left-1/2 top-2 z-30 flex h-[26px] w-[95px] -translate-x-1/2 items-center justify-end gap-1.5 rounded-full bg-black pr-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.35_0.05_285)]" />
              <span className="h-1 w-1 rounded-full bg-[oklch(0.45_0.08_240)]" />
            </div>

            {/* Poster hero */}
            <div className="relative h-[60%] w-full overflow-hidden">
              {/* K-drama gradient poster */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(155deg, oklch(0.70 0.24 0) 0%, oklch(0.55 0.25 340) 40%, oklch(0.35 0.20 300) 75%, oklch(0.15 0.10 285) 100%)",
                }}
              />
              {/* Soft light bloom */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(100% 60% at 20% 15%, oklch(1 0 0 / 0.25), transparent 55%), radial-gradient(80% 60% at 80% 100%, oklch(0 0 0 / 0.65), transparent 60%)",
                }}
              />
              {/* Subtle grain */}
              <div
                aria-hidden
                className="absolute inset-0 opacity-30 mix-blend-overlay"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence baseFrequency='0.9'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
                }}
              />

              {/* Status bar */}
              <div className="absolute inset-x-0 top-3 z-20 flex items-center justify-between px-6 text-[10px] font-medium text-white/85">
                <span>9:41</span>
                <span className="flex items-center gap-1">
                  <Tv className="h-3 w-3" /> Nova
                </span>
              </div>

              {/* Poster content */}
              <div className="absolute inset-x-0 bottom-0 z-20 space-y-2 p-5 pb-6">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-white backdrop-blur">
                  <Sparkles className="h-2.5 w-2.5" /> K-Drama · Original
                </span>
                <h3 className="text-[22px] font-semibold leading-tight text-white [font-family:var(--font-display)] italic">
                  Coração de Seul
                </h3>
                <p className="text-[10px] text-white/80">Romance · 16 episódios · 2026</p>
                <div className="flex items-center gap-2 pt-1.5">
                  <button className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-black shadow-lg">
                    <Play className="h-3 w-3 fill-black" /> Assistir
                  </button>
                  <button className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur">
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur">
                    <Heart className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Continuar assistindo */}
            <div className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-medium text-white">Continue assistindo</p>
                <Search className="h-3 w-3 text-white/50" />
              </div>
              <div className="flex gap-2">
                {[
                  { h: "from-[oklch(0.60_0.26_285)] to-[oklch(0.30_0.15_285)]", p: 65, t: "Amor à Vista" },
                  { h: "from-[oklch(0.70_0.24_0)] to-[oklch(0.35_0.18_10)]", p: 30, t: "Última Chance" },
                  { h: "from-[oklch(0.66_0.27_300)] to-[oklch(0.30_0.15_300)]", p: 85, t: "Estrelas" },
                ].map((c, i) => (
                  <div
                    key={i}
                    className={`relative aspect-[3/4] flex-1 overflow-hidden rounded-lg bg-gradient-to-br ${c.h} ring-1 ring-white/10`}
                  >
                    <div className="absolute inset-x-1 bottom-1 h-1 rounded-full bg-black/40">
                      <div
                        className="h-full rounded-full bg-white"
                        style={{ width: `${c.p}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Screen highlight reflection */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[43px]"
              style={{
                background:
                  "linear-gradient(135deg, oklch(1 0 0 / 0.10) 0%, transparent 25%, transparent 75%, oklch(1 0 0 / 0.04) 100%)",
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* Floating chips */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute -left-10 top-20 hidden rounded-2xl glass-strong px-3 py-2.5 shadow-glow sm:block"
      >
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-xl bg-brand">
            <Play className="h-3.5 w-3.5 fill-white text-white" />
          </div>
          <div>
            <p className="text-[11px] font-medium">Assistindo agora</p>
            <p className="text-[10px] text-muted-foreground">4K · Dolby Atmos</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -right-8 bottom-28 hidden rounded-2xl glass-strong px-3 py-2.5 shadow-glow-pink sm:block"
      >
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-xl bg-[oklch(0.70_0.24_0)]">
            <Sparkles className="h-3.5 w-3.5 text-white" />
          </div>
          <div>
            <p className="text-[11px] font-medium">Escolhido para você</p>
            <p className="text-[10px] text-muted-foreground">98% de match</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
