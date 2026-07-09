import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Aurora } from "./Aurora";

export function FinalCTA() {
  return (
    <section id="cta" className="relative px-6 py-24 sm:py-32 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-surface-2 p-10 sm:p-16 lg:p-24"
      >
        <Aurora />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(to right, oklch(1 0 0 / 0.15) 1px, transparent 1px), linear-gradient(to bottom, oklch(1 0 0 / 0.15) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          }}
        />

        <div className="relative text-center">
          <h2 className="mx-auto max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-gradient">Sua próxima obsessão</span>
            <br />
            <span className="italic font-normal [font-family:var(--font-display)] text-brand">
              está a um toque de distância.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-muted-foreground sm:text-lg">
            Milhares de doramas em qualidade cinematográfica, em cada tela.
            Sem interrupções, sem limites.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href="https://t.me/doramaextras_bot?start=start" target="_blank" rel="noopener noreferrer" className="btn-premium animate-pulse-glow">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/25">
                <ArrowRight className="h-3 w-3 text-white" />
              </span>
              Assistir todos os doramas agora
            </a>
            <a href="https://t.me/doramaextras_bot?start=start" target="_blank" rel="noopener noreferrer" className="btn-ghost-premium">
              Explorar recursos
            </a>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Cancele quando quiser · Sem taxas ocultas · Disponível em mais de 190 países
          </p>
        </div>
      </motion.div>
    </section>
  );
}
