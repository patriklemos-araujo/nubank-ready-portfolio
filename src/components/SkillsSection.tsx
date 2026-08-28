import { motion } from "framer-motion";
import { Network, Shield, Cloud, Monitor, Users, GitBranch, Bot } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const SkillsSection = () => {
  const { t } = useLanguage();

  const skillCategories = [
    {
      icon: GitBranch,
      title: t("DevOps & IaC", "DevOps & IaC"),
      skills: [
        "Terraform",
        "GitHub Actions",
        "PR-gated CI/CD",
        "Drift Detection",
        "Remote State / OIDC",
        "Docker",
        "Linux",
        "Git",
        "PowerShell",
        t("Observabilidade", "Observability"),
        t("Kubernetes (em aprendizado)", "Kubernetes (learning)"),
      ],
      highlight: true,
      featured: true,
    },
    {
      icon: Cloud,
      title: "Cloud & Servers",
      skills: [
        t("AWS (Multi-account)", "AWS (Multi-account)"),
        "Azure",
        "CloudFormation",
        "Windows Server",
        t("Alta Disponibilidade", "High Availability"),
        "Well-Architected",
      ],
      highlight: true,
    },
    {
      icon: Bot,
      title: t("Software & Automação", "Software & Automation"),
      skills: [
        "Python / Scripts",
        t("Automação com IA", "AI Automation"),
        "AWS Lambda · Amplify",
        "DynamoDB · S3",
        "API Gateway",
        t("Serverless", "Serverless"),
      ],
      highlight: true,
    },
    {
      icon: Shield,
      title: t("Segurança", "Security"),
      skills: [
        "M365 E5 / Defender",
        "Intune / MDM",
        "Conditional Access",
        "Fortigate · Sophos",
        "Pentest & Phishing",
        t("Controles de Acesso", "Access Controls"),
      ],
      highlight: true,
    },
    {
      icon: Network,
      title: t("Redes & Conectividade", "Networking & Connectivity"),
      skills: [
        "Routing & Switching",
        t("Wireless (Aruba/Ubiquiti)", "Wireless (Aruba/Ubiquiti)"),
        "Firewalls",
        "VPNs",
        "Switches L2/L3",
        t("Segmentação de Redes", "Network Segmentation"),
      ],
      highlight: false,
    },
    {
      icon: Users,
      title: t("Gestão & Liderança", "Management & Leadership"),
      skills: [
        t("Equipes Multidisciplinares", "Multidisciplinary Teams"),
        t("Orçamento de TI", "IT Budget"),
        t("Gestão de Fornecedores", "Vendor Management"),
        t("Projetos M&A", "M&A Projects"),
        t("Apresentação para Board", "Board Presentations"),
        t("Liderança Dev & Data", "Dev & Data Leadership"),
      ],
      highlight: false,
    },
    {
      icon: Monitor,
      title: t("Produtividade", "Productivity"),
      skills: [
        "Office 365",
        "Exchange Online",
        "SharePoint",
        t("Migração Tenant-to-Tenant", "Tenant-to-Tenant Migration"),
        "Microsoft Teams",
        "Azure AD / Entra ID",
      ],
      highlight: false,
    },
  ];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            {t("Competências", "Technical")} <span className="text-gradient">{t("Técnicas", "Skills")}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl">
            {t(
              "Stack alinhada com ambientes corporativos de alta disponibilidade e segurança.",
              "Stack aligned with high-availability and security-focused corporate environments."
            )}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 ${"featured" in cat && cat.featured ? "md:col-span-2 lg:col-span-3 animate-border-glow" : ""} ${
                cat.highlight
                  ? "border-primary/30 bg-primary/8 hover:border-primary/50 hover:glow"
                  : "border-white/8 bg-card/60 hover:border-primary/25"
              }`}
            >
              {cat.highlight && (
                <div className="absolute top-3 right-3">
                  <span className="text-[10px] uppercase tracking-widest text-primary font-medium px-2 py-1 rounded-full bg-primary/10">
                    Core
                  </span>
                </div>
              )}
              <cat.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold font-heading mb-3">{cat.title}</h3>
              <div className={`grid gap-2 ${"featured" in cat && cat.featured ? "grid-cols-3 sm:grid-cols-6" : "grid-cols-2"}`}>
                {cat.skills.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2.5 py-1.5 rounded-md bg-secondary text-muted-foreground text-center cursor-default
                      transition-all duration-200 hover:bg-primary/15 hover:text-primary hover:ring-1 hover:ring-primary/30 leading-tight"
                  >
                    {s}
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

export default SkillsSection;
