import { motion } from "framer-motion";
import { Rocket } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const projects = [
  {
    titlePt: "Migração de CPD & Redesign de Rede Redundante",
    titleEn: "Data Center Migration & Redundant Network Redesign",
    company: "Jive Investments · 2026",
    descPt:
      "Durante o carnaval de 2026, migrou o CPD completo para um novo andar e modernizou toda a arquitetura de rede. Implementou par de switches core em IRF (dispositivo lógico único), uplinks de 10Gbps redundantes para cada switch de acesso e links de internet chegando em equipamentos distintos do core — eliminando qualquer ponto único de falha. Antes, uma queda do core derrubava toda a rede; agora a operação continua mesmo com falha de um dos equipamentos.",
    descEn:
      "During Carnival 2026, migrated the entire data center to a new floor and redesigned the full network architecture. Implemented an IRF core switch pair (acting as a single logical device), redundant 10Gbps uplinks to each access switch, and dual internet links terminating on separate core units — eliminating every single point of failure. Previously, a core failure would bring down the entire network; now operations continue even if one unit fails.",
    tags: ["Network Architecture", "IRF", "Redundancy", "Data Center", "10Gbps"],
  },
  {
    titlePt: "Fusão de Infraestrutura M&A",
    titleEn: "Strategic M&A Infrastructure Merger",
    company: "Jive Investments · 2023",
    descPt:
      "Fusão completa de infraestrutura entre Jive e Mauá Capital: migração de dados entre servidores, consolidação de serviços e integração Office 365. Ambiente paralelo projetado para garantir zero downtime durante a transição. Escopo de 340 usuários — promovido a Coordenador em apenas 4 meses pela entrega do projeto.",
    descEn:
      "Full infrastructure merger between Jive and Mauá Capital: server data migration, service consolidation, and Office 365 integration. Designed a parallel environment to guarantee zero downtime during transition. Scope of 340 users — promoted to Coordinator in just 4 months for project delivery.",
    tags: ["M&A", "Office 365", "Cloud", "Networking"],
  },
  {
    titlePt: "Criação de Holding & Segregação de Infraestrutura",
    titleEn: "Holding Model Transition & Infrastructure Segregation",
    company: "NEO Investimentos · 2022",
    descPt:
      "Gerenciamento completo da segregação de infraestrutura durante transição para modelo holding, onde cada fundo de investimento tornou-se uma empresa independente com ambiente de TI próprio. Criação de múltiplos ambientes do zero com migração de dados entre tenants Office 365, sem impacto na operação.",
    descEn:
      "Fully managed infrastructure segregation during a holding model transition, where each investment fund became an independent company with its own IT environment. Created multiple independent IT environments from scratch with data migration between Office 365 tenants, with zero business impact.",
    tags: ["Holding", "Office 365", "Infrastructure", "Migration"],
  },
  {
    titlePt: "Integração de Infraestrutura Pós-Aquisição",
    titleEn: "Post-Acquisition Infrastructure Integration",
    company: "NEO Investimentos · 2020",
    descPt:
      "Liderou a integração de TI após aquisição estratégica: consolidação de redes, servidores físicos e virtuais, switches L2/L3 e firewalls. Segurança da informação: DR Test, Pentest, Phishing Simulation e gestão de ambiente DRP em Azure.",
    descEn:
      "Led IT integration following a strategic acquisition: consolidation of networks, physical and virtual servers, L2/L3 switches, and firewalls. Information security: DR test, pentest, phishing simulation, and DRP environment management in Azure.",
    tags: ["M&A", "Security", "Azure", "Networking"],
  },
  {
    titlePt: "Migração Office 365 & Refresh de Infraestrutura",
    titleEn: "Office 365 Migration & Infrastructure Refresh",
    company: "NEO Investimentos · 2015",
    descPt:
      "Liderou a migração do Exchange On-Premises para Office 365 com provisionamento completo de estações de trabalho para 50+ usuários. Executou simultaneamente um refresh completo de infraestrutura de rede: Firewalls, Switches Core e de Acesso.",
    descEn:
      "Led the migration from Exchange On-Premises to Office 365 with full workstation provisioning for 50+ users. Simultaneously executed a complete network infrastructure refresh: Firewalls, Core and Access Switches.",
    tags: ["Office 365", "Migration", "Networking", "Infrastructure"],
  },
];

const ProjectsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            {t("Projetos de", "Key")}{" "}
            <span className="text-gradient">{t("Destaque", "Achievements")}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl">
            {t(
              "Iniciativas de alto impacto ao longo de 12 anos — integrações M&A, migrações críticas e modernização de infraestrutura.",
              "High-impact initiatives across 12 years — M&A integrations, critical migrations, and infrastructure modernization."
            )}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`group relative p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4 ${
                i === projects.length - 1 && projects.length % 2 !== 0 ? "md:col-span-2" : ""
              }`}
            >
              {/* Header */}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 shrink-0 mt-0.5">
                  <Rocket className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold font-heading text-foreground leading-snug">
                    {t(p.titlePt, p.titleEn)}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{p.company}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t(p.descPt, p.descEn)}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
