import { motion } from "framer-motion";
import { Rocket, TrendingDown, Database, GitBranch, Layers, Zap, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { LucideIcon } from "lucide-react";

interface Project {
  icon: LucideIcon;
  titlePt: string;
  titleEn: string;
  company: string;
  descPt: string;
  descEn: string;
  tags: string[];
  highlight?: boolean;
  metricValue?: string;
  metricLabelPt?: string;
  metricLabelEn?: string;
}

const softwareProjects: Project[] = [
  {
    icon: TrendingDown,
    titlePt: "Otimização de Custos AWS com Auditoria FinOps",
    titleEn: "AWS Cost Optimization — FinOps Audit",
    company: "JiveMauá · 2026",
    descPt:
      "Auditoria recorrente de custos em 5 contas AWS, executada por mim com um prompt estruturado que avalia cada conta contra o Well-Architected Framework. Reduziu a fatura mensal de ~R$60K para ~R$29K (~US$12K → ~US$5,8K/mês) — economia de ~52% sustentada desde a primeira rodada.",
    descEn:
      "Recurring cost audit across 5 AWS accounts, run by me using a structured prompt that evaluates each account against the Well-Architected Framework. Reduced the monthly bill from ~R$60K to ~R$29K (~US$12K → ~US$5.8K/mo) — a ~52% saving sustained since the first round.",
    tags: ["FinOps", "Well-Architected", "AWS", "Cost Optimization"],
    highlight: true,
    metricValue: "-52%",
    metricLabelPt: "de redução na fatura AWS/mês (~US$70K/ano)",
    metricLabelEn: "reduction in monthly AWS bill (~US$70K/yr)",
  },
  {
    icon: Database,
    titlePt: "Otimização de Armazenamento SharePoint com IA",
    titleEn: "AI-Driven SharePoint Storage Optimization",
    company: "JiveMauá · 2026",
    descPt:
      "Solução de IA para análise e otimização de armazenamento SharePoint — identificou e removeu arquivos obsoletos e duplicados, liberando ~3,8 TB de um parque de ~13 TB. Evitou ~R$4,8K/mês (~US$960/mês) em compras recorrentes de storage (~US$11K/ano).",
    descEn:
      "AI solution for SharePoint storage analysis and optimization — identified and removed obsolete and duplicate files, freeing ~3.8 TB out of ~13 TB. Avoided ~R$4.8K/month (~US$960/mo) in recurring storage purchases (~US$11K/yr).",
    tags: ["AI", "SharePoint", "Azure", "Storage Optimization"],
    highlight: true,
    metricValue: "3.8 TB",
    metricLabelPt: "de storage liberado",
    metricLabelEn: "of freed storage",
  },
  {
    icon: GitBranch,
    titlePt: "Padrão de Arquitetura IaC para Projetos de IA",
    titleEn: "IaC Architecture Standard for AI Projects",
    company: "JiveMauá · 2026",
    descPt:
      "Estabeleceu o padrão de arquitetura para todos os projetos de software e IA: AWS + Terraform + GitHub Actions, com remote state, OIDC federation e CI/CD com PR-gated pipelines — todos os novos projetos nascem nessa arquitetura.",
    descEn:
      "Established the architecture standard for all software and AI projects: AWS + Terraform + GitHub Actions, with remote state, OIDC federation and CI/CD with PR-gated pipelines — all new projects are born with this architecture.",
    tags: ["Terraform", "GitHub Actions", "OIDC", "IaC", "AWS"],
    highlight: false,
  },
  {
    icon: Layers,
    titlePt: "Plataforma Interna de Gestão de TI",
    titleEn: "Internal IT Management Platform",
    company: "JiveMauá · 2026",
    descPt:
      "Plataforma serverless na AWS (Lambda, DynamoDB, S3, API Gateway e Cognito), provisionada via IaC, para gestão da área de tecnologia. Entreguei pessoalmente os módulos de Projetos, Gestão de Mudanças (GMUD), relatórios e notificações por e-mail. Substituiu processos manuais em planilha e centralizou o controle operacional da área.",
    descEn:
      "Serverless platform on AWS (Lambda, DynamoDB, S3, API Gateway and Cognito), provisioned via IaC, for technology area management. I personally delivered the Projects, Change Management (GMUD), reporting and email notification modules. Replaced manual spreadsheet processes and centralized operational control.",
    tags: ["Lambda", "DynamoDB", "API Gateway", "Cognito", "Serverless", "IaC", "GMUD"],
    highlight: false,
  },
  {
    icon: Zap,
    titlePt: "Aplicação Serverless de Avaliação de Performance",
    titleEn: "Serverless Performance-Evaluation App",
    company: "JiveMauá · 2026",
    descPt:
      "Aplicação serverless para avaliação de performance construída sobre AWS Amplify, S3, DynamoDB e CloudFront. Arquitetura totalmente gerenciada com distribuição global via CDN e zero gestão de servidores.",
    descEn:
      "Serverless performance-evaluation application built on AWS Amplify, S3, DynamoDB and CloudFront. Fully managed architecture with global CDN distribution and zero server management.",
    tags: ["Amplify", "S3", "DynamoDB", "CloudFront", "Serverless"],
    highlight: false,
  },
  {
    icon: Globe,
    titlePt: "Portal de Intranet Corporativa",
    titleEn: "Corporate Intranet Portal",
    company: "JiveMauá · 2026",
    descPt:
      "Portal de intranet corporativa com SSO integrado aos sistemas-core da empresa e hub de comunicação interna. Centralizou o acesso a sistemas e reduziu a fricção operacional para todos os usuários.",
    descEn:
      "Corporate intranet portal with SSO integrated to core company systems and internal communications hub. Centralized system access and reduced operational friction for all users.",
    tags: ["SSO", "Azure AD", "SharePoint", "Internal Tools"],
    highlight: false,
  },
];

const infraProjects: Project[] = [
  {
    icon: Rocket,
    titlePt: "Migração de CPD & Redesign de Rede Redundante",
    titleEn: "Data Center Migration & Redundant Network Redesign",
    company: "JiveMauá · 2026",
    descPt:
      "Durante o carnaval de 2026, consolidou 4 CPDs em 3, migrou o CPD completo para um novo andar e modernizou toda a arquitetura de rede. Implementou par de switches core em IRF (dispositivo lógico único), uplinks de 10Gbps redundantes para cada switch de acesso e links de internet chegando em equipamentos distintos do core — eliminando qualquer ponto único de falha.",
    descEn:
      "During Carnival 2026, consolidated 4 data centers into 3, migrated the entire data center to a new floor and redesigned the full network architecture. Implemented an IRF core switch pair (acting as a single logical device), redundant 10Gbps uplinks to each access switch, and dual internet links terminating on separate core units — eliminating every single point of failure.",
    tags: ["Network Architecture", "IRF", "Redundancy", "Data Center", "10Gbps"],
  },
  {
    icon: Rocket,
    titlePt: "Fusão de Infraestrutura M&A (JiveMauá)",
    titleEn: "Strategic M&A Infrastructure Merger (JiveMauá)",
    company: "JiveMauá · 2023",
    descPt:
      "Fusão completa de infraestrutura entre Jive e Mauá Capital: migração de dados entre servidores, consolidação de serviços e integração Office 365. Ambiente paralelo projetado para garantir zero downtime durante a transição. Escopo de 340 usuários — promovido a Coordenador em apenas 4 meses pela entrega do projeto.",
    descEn:
      "Full infrastructure merger between Jive and Mauá Capital: server data migration, service consolidation, and Office 365 integration. Designed a parallel environment to guarantee zero downtime during transition. Scope of 340 users — promoted to Coordinator in just 4 months for project delivery.",
    tags: ["M&A", "Office 365", "Cloud", "Networking"],
  },
  {
    icon: Rocket,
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
    icon: Rocket,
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
    icon: Rocket,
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

const ProjectCard = ({ p, i, highlight }: { p: Project; i: number; highlight?: boolean }) => {
  const { t } = useLanguage();
  const Icon = p.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.08 }}
      className={`group relative p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4 ${
        highlight
          ? "border-primary/35 bg-primary/8 hover:border-primary/55 hover:glow"
          : "border-white/8 bg-card/60 hover:border-primary/25"
      }`}
    >
      {highlight && (
        <div className="absolute top-3 right-3">
          <span className="text-[10px] uppercase tracking-widest text-primary font-medium px-2 py-1 rounded-full bg-primary/10">
            Destaque
          </span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${highlight ? "bg-primary/15" : "bg-primary/10"}`}>
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold font-heading text-foreground leading-snug pr-16">
            {t(p.titlePt, p.titleEn)}
          </h3>
          <p className="text-xs text-muted-foreground mt-1">{p.company}</p>
        </div>
      </div>

      {/* Metric callout */}
      {p.metricValue && (
        <div className="flex items-center gap-4 px-4 py-3 rounded-xl bg-primary/10 border border-primary/20">
          <div className="text-3xl font-bold font-heading text-gradient leading-none shrink-0">
            {p.metricValue}
          </div>
          <div className="text-xs text-muted-foreground leading-snug">
            {t(p.metricLabelPt!, p.metricLabelEn!)}
          </div>
        </div>
      )}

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
  );
};

const ProjectsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto space-y-20">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            {t("Projetos de", "Key")}{" "}
            <span className="text-gradient">{t("Destaque", "Projects")}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl">
            {t(
              "Iniciativas de alto impacto ao longo de mais de uma década — FinOps, automação com IA, integrações M&A e modernização de infraestrutura.",
              "High-impact initiatives across 12+ years — FinOps, AI automation, M&A integrations, and infrastructure modernization."
            )}
          </p>
        </motion.div>

        {/* Sub-section A: Software & AI */}
        <div id="software-ia">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h3 className="text-xl md:text-2xl font-bold font-heading mb-2">
              {t("Software & ", "Software & ")}
              <span className="text-gradient">{t("Automação com IA", "AI Automation")}</span>
            </h3>
            <p className="text-sm text-muted-foreground">
              {t(
                "Soluções desenvolvidas sobre AWS com IaC (Terraform + GitHub Actions) — da concepção ao deploy.",
                "Solutions built on AWS with IaC (Terraform + GitHub Actions) — from concept to deploy."
              )}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {softwareProjects.map((p, i) => (
              <ProjectCard key={i} p={p} i={i} highlight={p.highlight} />
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        {/* Sub-section B: Infrastructure & M&A */}
        <div id="infra-ma">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h3 className="text-xl md:text-2xl font-bold font-heading mb-2">
              {t("Infraestrutura & ", "Infrastructure & ")}
              <span className="text-gradient">M&A</span>
            </h3>
            <p className="text-sm text-muted-foreground">
              {t(
                "Integrações pós-M&A, migrações críticas e modernização de infraestrutura no mercado financeiro.",
                "Post-M&A integrations, critical migrations, and infrastructure modernization in the financial market."
              )}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {infraProjects.map((p, i) => (
              <ProjectCard
                key={i}
                p={p}
                i={i}
                highlight={false}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
