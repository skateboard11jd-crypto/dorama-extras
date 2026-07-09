import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Star } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";
import { Aurora } from "./Aurora";
import { Particles } from "./Particles";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-32 pb-24 lg:pt-40 lg:pb-32"
    >
      <Aurora />
      <Particles count={32} />

      {/* Grid overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(1 0 0 / 0.08) 1px, transparent 1px), linear-gradient(to bottom, oklch(1 0 0 / 0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-7">
          <motion.a
            href="#features"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="group inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[oklch(0.70_0.24_0)] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[oklch(0.70_0.24_0)]" />
            </span>
            Novo · Lançamentos coreanos toda semana
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.05 }}
            className="mt-7 text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
          >
            <span className="text-gradient">Doramas sem limite,</span>
            <br />
            <span className="italic font-normal [font-family:var(--font-display)] text-brand">
              direto da Coreia
            </span>{" "}
            <span className="text-gradient">para a sua tela.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.15 }}
            className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Milhares de K-dramas legendados e dublados em qualidade
            cinematográfica — dos clássicos aos lançamentos, com episódios
            novos poucas horas após irem ao ar na Coreia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.25 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a href="https://t.me/doramaextras_bot?start=start" target="_blank" rel="noopener noreferrer" className="btn-premium animate-pulse-glow">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/25">
                <Play className="h-3 w-3 fill-white text-white" />
              </span>
              Assistir todos os doramas agora
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="https://t.me/doramaextras_bot?start=start" target="_blank" rel="noopener noreferrer" className="btn-ghost-premium">
              <Sparkles className="h-4 w-4 text-[oklch(0.70_0.24_0)]" />
              Explorar catálogo
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex items-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[oklch(0.70_0.24_0)] text-[oklch(0.70_0.24_0)]"
                />
              ))}
              <span className="ml-1.5 font-medium text-foreground">4.9</span>
            </div>
            <div className="h-4 w-px bg-white/10" />
            <p>
              Amado por <span className="font-medium text-foreground">2,4M+</span> espectadores
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, ease: easeOut, delay: 0.2 }}
          className="relative lg:col-span-5"
        >
          <PhoneMockup />
        </motion.div>
      </div>
    </section>
  );
}
