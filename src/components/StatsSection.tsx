import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const StatsSection = () => {
  const { t } = useLanguage();

  const stats = [
    { value: "12+", label: t("Anos de Experiência", "Years of Experience") },
    { value: "11", label: t("Anos no Mercado Financeiro", "Years in Financial Market") },
    { value: "3", label: t("Projetos de M&A", "M&A Projects") },
    { value: "140", label: t("Usuários Gerenciados", "Managed Users") },
    { value: "7", label: t("Certificações", "Certifications") },
    { value: "7", label: t("Profissionais na Equipe", "Team Members") },
  ];

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center p-5 rounded-2xl border border-border bg-card"
            >
              <div className="text-3xl md:text-4xl font-bold font-heading text-gradient mb-1">{s.value}</div>
              <div className="text-xs text-muted-foreground leading-tight">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
