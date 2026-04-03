import { motion } from "framer-motion";
import { Building2, TrendingUp } from "lucide-react";

const experiences = [
  {
    role: "Coordenador de TI / Head de Tecnologia",
    company: "Jive Investments (JiveMauá)",
    period: "Jan/2025 – Presente",
    highlights: [
      "Liderança de equipe multidisciplinar de 7 profissionais",
      "Gestão de orçamento de tecnologia (pessoas + G&A)",
      "Apresentação de resultados e cybersegurança diretamente aos sócios",
      "Escopo: 140 usuários | 3 CPDs | 2 clouds (Azure + AWS) | 2 firewalls | 7 servidores",
    ],
    promoted: false,
  },
  {
    role: "Coordenador de Infraestrutura",
    company: "Jive Investments (JiveMauá)",
    period: "Jun/2023 – Dez/2024",
    highlights: [
      "Gestão de equipe de 4 pessoas (suporte, infra e segurança)",
      "Administração de ambiente de alta disponibilidade",
      "Gestão de recursos Cloud (AWS e Azure)",
    ],
    promoted: false,
  },
  {
    role: "Analista de Infraestrutura Sênior",
    company: "Jive Investments",
    period: "Jan/2023 – Jun/2023",
    highlights: [
      "Promovido a Coordenador em apenas 4 meses",
      "Integração completa pós-aquisição JiveMauá — migração tenant-to-tenant Office 365",
      "Consolidação de redes, servidores e serviços cloud",
    ],
    promoted: true,
  },
  {
    role: "Especialista / Gerente de Infraestrutura",
    company: "NEO Investimentos",
    period: "2022 – Jan/2023",
    highlights: [
      "Criação de holding — cada fundo virou empresa independente",
      "Criação de infraestruturas separadas com novos tenants Office 365",
    ],
    promoted: false,
  },
  {
    role: "Analista de Infraestrutura Sênior",
    company: "NEO Investimentos",
    period: "2020 – 2022",
    highlights: [
      "Integração de infraestrutura pós-aquisição de asset management",
      "Segurança: DR Test, Pentest, Phishing Test, Patch Management",
      "Gestão de ambiente DRP em Azure",
    ],
    promoted: false,
  },
  {
    role: "Analista de Infraestrutura e Suporte II",
    company: "NEO Investimentos",
    period: "~2015 – 2020",
    highlights: [
      "Migração Exchange On-Premises → Office 365",
      "Refresh completo de infraestrutura: Firewall, Switches Core e de Acesso",
    ],
    promoted: false,
  },
  {
    role: "Estagiário de Infraestrutura",
    company: "NEO Investimentos",
    period: "2014 (~10 meses)",
    highlights: [
      "Primeiro contato com mercado financeiro",
      "Efetivado como Analista II após estágio",
    ],
    promoted: true,
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Experiência <span className="text-gradient">Profissional</span>
          </h2>
          <p className="text-muted-foreground max-w-xl">
            +12 anos de trajetória, 11 no mercado financeiro. Carreira iniciada aos 14 anos.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/30 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-2.5 md:left-4.5 top-2 w-3 h-3 rounded-full bg-primary ring-4 ring-background" />

                <div className="p-5 rounded-xl border border-border bg-card hover:border-primary/20 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-semibold font-heading text-foreground">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="w-3.5 h-3.5" />
                        {exp.company}
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  {exp.promoted && (
                    <div className="inline-flex items-center gap-1.5 text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-full mb-3">
                      <TrendingUp className="w-3 h-3" />
                      Promoção
                    </div>
                  )}

                  <ul className="space-y-1.5">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
