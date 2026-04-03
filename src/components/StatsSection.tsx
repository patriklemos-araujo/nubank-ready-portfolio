import { motion } from "framer-motion";

const stats = [
  { value: "12+", label: "Anos de Experiência" },
  { value: "11", label: "Anos no Mercado Financeiro" },
  { value: "3", label: "Projetos de M&A" },
  { value: "140", label: "Usuários Gerenciados" },
  { value: "7", label: "Certificações" },
  { value: "7", label: "Profissionais na Equipe" },
];

const StatsSection = () => {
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
              <div className="text-3xl md:text-4xl font-bold font-heading text-gradient mb-1">
                {s.value}
              </div>
              <div className="text-xs text-muted-foreground leading-tight">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
