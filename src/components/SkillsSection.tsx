import { motion } from "framer-motion";
import { Network, Shield, Cloud, Monitor, Users, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: Network,
    title: "Redes & Conectividade",
    skills: ["Routing & Switching", "SD-WAN", "Wireless (Aruba, Ubiquiti)", "Firewalls", "VPNs", "Load Balancers", "Cabeamento Estruturado"],
    highlight: true,
  },
  {
    icon: Shield,
    title: "Segurança",
    skills: ["Cybersegurança", "Pentest", "Phishing Test", "Patch Management", "DR Test", "Controles de Acesso"],
    highlight: true,
  },
  {
    icon: Cloud,
    title: "Cloud & Servidores",
    skills: ["Azure", "AWS (Data Lake)", "Windows Server", "Virtualização", "DRP", "Alta Disponibilidade"],
    highlight: true,
  },
  {
    icon: Monitor,
    title: "Produtividade",
    skills: ["Office 365", "Exchange Online", "SharePoint", "Migração Tenant-to-Tenant", "Microsoft Copilot"],
    highlight: false,
  },
  {
    icon: Users,
    title: "Gestão & Liderança",
    skills: ["Equipes Multidisciplinares", "Orçamento de TI", "Gestão de Fornecedores", "Projetos M&A", "Apresentação para Board"],
    highlight: false,
  },
  {
    icon: Wrench,
    title: "Automação & Monitoramento",
    skills: ["ITIL V3", "Monitoramento de Firewall", "Suporte N1/N2/N3", "Gestão de Projetos"],
    highlight: false,
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Competências <span className="text-gradient">Técnicas</span>
          </h2>
          <p className="text-muted-foreground max-w-xl">
            Stack alinhada com ambientes corporativos de alta disponibilidade e segurança.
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
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span key={s} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-muted-foreground">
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
