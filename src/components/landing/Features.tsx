import { motion } from "framer-motion";
import {
  Clapperboard,
  Download,
  Headphones,
  Sparkles,
  Users,
  Wand2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
  tint: string;
};

const features: Feature[] = [
  {
    icon: Clapperboard,
    title: "Originais premiados",
    body: "Séries e filmes exclusivos dos contadores de histórias mais aclamados do mundo, com lançamentos semanais.",
    tint: "oklch(0.70 0.24 0 / 0.35)",
  },
  {
    icon: Wand2,
    title: "IA que entende você",
    body: "Um motor de recomendação que aprende seu gosto em horas, não meses. Chega de rolar a tela sem fim.",
    tint: "oklch(0.66 0.27 300 / 0.35)",
  },
  {
    icon: Headphones,
    title: "Áudio de cinema",
    body: "Dolby Atmos em todos os originais. Áudio espacial sem perdas nos dispositivos compatíveis.",
    tint: "oklch(0.60 0.26 285 / 0.35)",
  },
  {
    icon: Download,
    title: "Assista offline",
    body: "Baixe em 4K para voos, trajetos ou onde o sinal não chega.",
    tint: "oklch(0.70 0.24 0 / 0.30)",
  },
  {
    icon: Users,
    title: "Perfis para todos",
    body: "Até seis perfis personalizados, com controles parentais e modo infantil integrados.",
    tint: "oklch(0.66 0.27 300 / 0.30)",
  },
  {
    icon: Sparkles,
    title: "Eventos ao vivo e esportes",
    body: "Estreias, shows e esportes de altíssimo nível em tempo real, em glorioso 4K HDR.",
    tint: "oklch(0.60 0.26 285 / 0.30)",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-muted-foreground">
            Por que Nova
          </span>
          <h2 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-tight text-gradient sm:text-5xl">
            Feito para o jeito que você realmente assiste.
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground sm:text-lg">
            Cada detalhe — do codec ao sofá — pensado para desaparecer e deixar a
            história tomar conta.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((f) => (
            <motion.article
              key={f.title}
              variants={item}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group relative overflow-hidden rounded-3xl glass p-6 sm:p-7"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: f.tint }}
              />
              <div className="relative">
                <div
                  className="grid h-12 w-12 place-items-center rounded-2xl ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                  style={{
                    background: `linear-gradient(135deg, ${f.tint}, oklch(1 0 0 / 0.04))`,
                  }}
                >
                  <f.icon className="h-5 w-5 text-foreground" strokeWidth={1.75} />
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
              </div>
              <div
                aria-hidden
                className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
