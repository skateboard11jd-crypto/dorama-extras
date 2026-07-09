import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Counter } from "./Counter";

const testimonials = [
  {
    name: "Amelia Chen",
    role: "Crítica de cinema, The Reel",
    quote:
      "A Nova não só transmite — ela cura. Os originais parecem escolhidos a dedo para um público exigente, e a qualidade de imagem é imbatível.",
    initials: "AC",
    tint: "from-[oklch(0.70_0.24_0)] to-[oklch(0.66_0.27_300)]",
  },
  {
    name: "Marcus Rivera",
    role: "Produtor, Northlight Studios",
    quote:
      "A interface desaparece e a história toma conta. Esse é o maior elogio que posso dar a uma plataforma de streaming.",
    initials: "MR",
    tint: "from-[oklch(0.66_0.27_300)] to-[oklch(0.60_0.26_285)]",
  },
  {
    name: "Priya Anand",
    role: "Assinante apaixonada",
    quote:
      "Parei de rolar a tela e comecei a assistir. Seja lá o que a IA deles faz, é a primeira vez que as recomendações realmente acertam pra mim.",
    initials: "PA",
    tint: "from-[oklch(0.60_0.26_285)] to-[oklch(0.70_0.24_0)]",
  },
];

const stats = [
  { value: 2.4, suffix: "M+", label: "Espectadores ativos" },
  { value: 12000, suffix: "+", label: "Títulos em HD e 4K" },
  { value: 98, suffix: "%", label: "Retenção no primeiro ano" },
  { value: 4.9, suffix: "/5", label: "Nota média do app" },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-muted-foreground">
            Amado no mundo todo
          </span>
          <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            As avaliações chegaram.
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="flex flex-col rounded-3xl glass p-7"
            >
              <div className="flex items-center gap-1 text-[oklch(0.70_0.24_0)]">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-pretty text-base leading-relaxed text-foreground/90">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                <div
                  className={`grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br ${t.tint} text-sm font-semibold text-white`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl glass sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-background/40 p-6 text-center sm:p-8">
              <dt className="text-3xl font-semibold text-gradient sm:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </dt>
              <dd className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
