import { motion } from "framer-motion";
import { Network, Shield, Cloud, Monitor, Users, GitBranch } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const SkillsSection = () => {
  const { t } = useLanguage();

  const skillCategories = [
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
      highlight: true,
    },
    {
      icon: Shield,
      title: t("Segurança", "Security"),
      skills: [
        t("Cybersegurança", "Cybersecurity"),
        "Pentest",
        "Phishing Simulation",
        t("Controles de Acesso", "Access Controls"),
        t("Manuais e Políticas", "Security Policies"),
        t("Treinamento de Conscientização", "Awareness Training"),
      ],
      highlight: true,
    },
    {
      icon: Cloud,
      title: "Cloud & Servers",
      skills: [
        "Azure",
        "AWS (Data Lake)",
        "Windows Server",
        t("Virtualização", "Virtualization"),
        t("Alta Disponibilidade", "High Availability"),
        t("Monitoramento", "Monitoring"),
      ],
      highlight: true,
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
      icon: GitBranch,
      title: t("DevOps & Evolução Técnica", "DevOps & Technical Growth"),
      skills: [
        "Infrastructure as Code (IaC)",
        t("Conceitos DevOps", "DevOps Concepts"),
        "CI/CD",
        t("Automação de Infra", "Infra Automation"),
        "CloudFormation",
        "Git",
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
              className={`group relative p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                cat.highlight
                  ? "border-primary/30 bg-primary/5 hover:border-primary/50 hover:glow"
                  : "border-border bg-card hover:border-primary/20"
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
              <div className="grid grid-cols-2 gap-2">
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
