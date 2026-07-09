import { motion } from "framer-motion";
import { MonitorPlay, Sparkles, UserPlus } from "lucide-react";

const steps = [
  {
    n: "01",
    icon: UserPlus,
    title: "Crie sua conta",
    body: "Cadastre-se em segundos — sem cartão de crédito para o teste de 7 dias.",
  },
  {
    n: "02",
    icon: Sparkles,
    title: "Conte o que você ama",
    body: "Escolha alguns favoritos e a Nova ajusta as recomendações ao seu gosto.",
  },
  {
    n: "03",
    icon: MonitorPlay,
    title: "Assista onde quiser",
    body: "Transmita em 4K no celular, tablet, notebook ou TV — pause em um, continue em outro.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.66 0.27 300 / 0.15), transparent 60%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-muted-foreground">
            Como funciona
          </span>
          <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Três passos entre você e sua próxima obsessão.
          </h2>
        </motion.div>

        <div className="relative mt-20">
          {/* Timeline line with animated draw */}
          <motion.div
            aria-hidden
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[oklch(0.66_0.27_300/0.6)] to-transparent lg:block"
          />

          <ol className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
            {steps.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Timeline node dot */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 -top-4 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-brand shadow-glow lg:block"
                />
                <div className="group relative rounded-3xl glass p-8 transition-transform duration-500 hover:-translate-y-1">
                  <div className="flex items-start justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand shadow-glow transition-transform duration-500 group-hover:scale-110">
                      <s.icon className="h-5 w-5 text-white" strokeWidth={2} />
                    </div>
                    <span className="text-5xl font-semibold italic [font-family:var(--font-display)] text-white/10">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
