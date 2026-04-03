import { motion } from "framer-motion";
import { Building2, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ExperienceSection = () => {
  const { t } = useLanguage();

  const experiences = [
    {
      role: t("Coordenador de TI / Head de Tecnologia", "IT Coordinator / Head of Technology"),
      company: "Jive Investments (JiveMauá)",
      period: t("Jan/2025 – Presente", "Jan/2025 – Present"),
      highlights: [
        t("Liderança de equipe multidisciplinar de 7 profissionais", "Leadership of a 7-member multidisciplinary team"),
        t("Gestão de orçamento de tecnologia (pessoas + G&A)", "Technology budget management (people + G&A)"),
        t("Apresentação de resultados e cybersegurança diretamente aos sócios", "Presenting results and cybersecurity directly to partners"),
        t("Escopo: 140 usuários | 3 CPDs | 2 clouds (Azure + AWS) | 2 firewalls | 7 servidores", "Scope: 140 users | 3 data centers | 2 clouds (Azure + AWS) | 2 firewalls | 7 servers"),
      ],
      promoted: false,
    },
    {
      role: t("Coordenador de Infraestrutura", "Infrastructure Coordinator"),
      company: "Jive Investments (JiveMauá)",
      period: t("Jun/2023 – Dez/2024", "Jun/2023 – Dec/2024"),
      highlights: [
        t("Gestão de equipe de 4 pessoas (suporte, infra e segurança)", "Team management of 4 (support, infra and security)"),
        t("Administração de ambiente de alta disponibilidade", "High-availability environment administration"),
        t("Gestão de recursos Cloud (AWS e Azure)", "Cloud resource management (AWS and Azure)"),
      ],
      promoted: false,
    },
    {
      role: t("Analista de Infraestrutura Sênior", "Senior Infrastructure Analyst"),
      company: "Jive Investments",
      period: t("Jan/2023 – Jun/2023", "Jan/2023 – Jun/2023"),
      highlights: [
        t("Promovido a Coordenador em apenas 4 meses", "Promoted to Coordinator in just 4 months"),
        t("Integração completa pós-aquisição JiveMauá — migração tenant-to-tenant Office 365", "Full post-acquisition JiveMauá integration — Office 365 tenant-to-tenant migration"),
        t("Consolidação de redes, servidores e serviços cloud", "Consolidation of networks, servers and cloud services"),
      ],
      promoted: true,
    },
    {
      role: t("Especialista / Gerente de Infraestrutura", "Infrastructure Specialist / Manager"),
      company: "NEO Investimentos",
      period: "2022 – Jan/2023",
      highlights: [
        t("Criação de holding — cada fundo virou empresa independente", "Holding creation — each fund became an independent company"),
        t("Criação de infraestruturas separadas com novos tenants Office 365", "Creation of separate infrastructures with new Office 365 tenants"),
      ],
      promoted: false,
    },
    {
      role: t("Analista de Infraestrutura Sênior", "Senior Infrastructure Analyst"),
      company: "NEO Investimentos",
      period: "2020 – 2022",
      highlights: [
        t("Integração de infraestrutura pós-aquisição de asset management", "Post-acquisition infrastructure integration of asset management"),
        t("Segurança: DR Test, Pentest, Phishing Test, Patch Management", "Security: DR Test, Pentest, Phishing Test, Patch Management"),
        t("Gestão de ambiente DRP em Azure", "DRP environment management in Azure"),
      ],
      promoted: false,
    },
    {
      role: t("Analista de Infraestrutura e Suporte II", "Infrastructure & Support Analyst II"),
      company: "NEO Investimentos",
      period: "~2015 – 2020",
      highlights: [
        t("Migração Exchange On-Premises → Office 365", "Exchange On-Premises → Office 365 migration"),
        t("Refresh completo de infraestrutura: Firewall, Switches Core e de Acesso", "Full infrastructure refresh: Firewall, Core & Access Switches"),
      ],
      promoted: false,
    },
    {
      role: t("Estagiário de Infraestrutura", "Infrastructure Intern"),
      company: "NEO Investimentos",
      period: t("2014 (~10 meses)", "2014 (~10 months)"),
      highlights: [
        t("Primeiro contato com mercado financeiro", "First contact with the financial market"),
        t("Efetivado como Analista II após estágio", "Hired as Analyst II after internship"),
      ],
      promoted: true,
    },
  ];

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            {t("Experiência", "Professional")} <span className="text-gradient">{t("Profissional", "Experience")}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl">
            {t(
              "+12 anos de trajetória, 11 no mercado financeiro. Carreira iniciada aos 14 anos.",
              "+12 years of career, 11 in the financial market. Career started at age 14."
            )}
          </p>
        </motion.div>

        <div className="relative">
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
                    <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full whitespace-nowrap">{exp.period}</span>
                  </div>
                  {exp.promoted && (
                    <div className="inline-flex items-center gap-1.5 text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-full mb-3">
                      <TrendingUp className="w-3 h-3" />
                      {t("Promoção", "Promotion")}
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
