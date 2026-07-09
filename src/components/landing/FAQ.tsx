import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "O que está incluso no teste gratuito?",
    a: "Acesso completo a todos os títulos, todos os quatro níveis de qualidade até 4K HDR e todos os dispositivos — por sete dias. Sem cartão. Cancele quando quiser na sua conta.",
  },
  {
    q: "Em quais dispositivos posso assistir?",
    a: "iOS, Android, Apple TV, Fire TV, Chromecast, Roku, Xbox, PlayStation e qualquer navegador moderno. Seu progresso sincroniza instantaneamente entre todos eles.",
  },
  {
    q: "Posso compartilhar meu plano com a família?",
    a: "Sim. Todos os planos incluem até seis perfis com recomendações, listas e controles parentais individuais para os mais jovens.",
  },
  {
    q: "Vocês suportam visualização offline?",
    a: "Com certeza — baixe qualquer título em até 4K no iOS e Android e assista offline por até 30 dias.",
  },
  {
    q: "Como a Nova é diferente de outros streamings?",
    a: "Investimos o dobro da média do setor por hora de conteúdo original, e nosso motor de recomendação é o mais bem avaliado em testes independentes. Menos scroll, noites melhores.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-muted-foreground">
            Perguntas frequentes
          </span>
          <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Perguntas, respondidas.
          </h2>
        </motion.div>

        <div className="mt-14 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="rounded-2xl glass overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                >
                  <span className="text-base font-medium sm:text-lg">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/5 ring-1 ring-white/10"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
