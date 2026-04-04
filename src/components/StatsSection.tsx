import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

interface Stat {
  value: string;
  label: string;
}

const CounterCard = ({ value, label, delay }: Stat & { delay: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  const match = value.match(/^(\d+)(\+?)$/);
  const target = match ? parseInt(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const isNumeric = !!match;

  useEffect(() => {
    if (!inView || !isNumeric) return;

    const duration = 1400;
    let startTime: number | null = null;
    let frameId: number;

    const timer = setTimeout(() => {
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * target));
        if (progress < 1) {
          frameId = requestAnimationFrame(animate);
        } else {
          setCount(target);
        }
      };
      frameId = requestAnimationFrame(animate);
    }, delay * 1000);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frameId);
    };
  }, [inView, target, delay, isNumeric]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      className="text-center p-5 rounded-2xl border border-border bg-card hover:border-primary/20 transition-colors"
    >
      <div className="text-3xl md:text-4xl font-bold font-heading text-gradient mb-1">
        {isNumeric ? `${count}${suffix}` : value}
      </div>
      <div className="text-xs text-muted-foreground leading-tight">{label}</div>
    </motion.div>
  );
};

const StatsSection = () => {
  const { t } = useLanguage();

  const stats: Stat[] = [
    { value: "12+", label: t("Anos de Experiência em TI", "Years of IT Experience") },
    { value: "11",  label: t("Anos no Mercado Financeiro", "Years in Financial Market") },
    { value: "3",   label: t("Integrações Pós-M&A", "Post-M&A Integrations") },
    { value: "340+",label: t("Usuários Gerenciados", "Managed Users") },
    { value: "2",   label: t("Clouds (Azure + AWS)", "Clouds (Azure + AWS)") },
    { value: "7",   label: t("Certificações", "Certifications") },
  ];

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((s, i) => (
            <CounterCard key={s.label} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
