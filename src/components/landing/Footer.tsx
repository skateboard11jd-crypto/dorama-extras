import { Github, Instagram, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/doramaextras-logo.png.asset.json";

const cols = [
  {
    title: "Produto",
    links: ["Recursos", "Preços", "Dispositivos", "Novidades", "Roadmap"],
  },
  {
    title: "Empresa",
    links: ["Sobre", "Carreiras", "Imprensa", "Investidores", "Contato"],
  },
  {
    title: "Suporte",
    links: ["Central de ajuda", "Acessibilidade", "Status do sistema", "Comunidade"],
  },
  {
    title: "Legal",
    links: ["Termos", "Privacidade", "Cookies", "Diretrizes de conteúdo"],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <a href="#top" className="flex items-center gap-2.5" aria-label="DoramaExtras">
              <img src={logo.url} alt="DoramaExtras" className="h-9 w-auto" loading="lazy" decoding="async" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Streaming cinematográfico de doramas coreanos. Feito para o
              jeito que você realmente assiste.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[
                { icon: Twitter, label: "Twitter" },
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
                { icon: Github, label: "GitHub" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full glass text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                {c.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Nova Entertainment, Inc. Todos os direitos reservados.</p>
          <p>Feito com intenção, em 12 fusos horários.</p>
        </div>
      </div>
    </footer>
  );
}
