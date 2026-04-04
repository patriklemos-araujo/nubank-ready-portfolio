import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Linkedin, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import profilePhoto from "@/assets/profile-photo.png";

interface Stat {
  value: string;
  label: string;
}

const CounterValue = ({ value, inView }: { value: string; inView: boolean }) => {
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

    frameId = requestAnimationFrame(function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) frameId = requestAnimationFrame(animate);
      else setCount(target);
    });

    return () => cancelAnimationFrame(frameId);
  }, [inView, target, isNumeric]);

  return <>{isNumeric ? `${count}${suffix}` : value}</>;
};

const HeroSection = () => {
  const { t } = useLanguage();
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true });

  const stats: Stat[] = [
    { value: "12+", label: t("Anos em TI", "Years in IT") },
    { value: "11",  label: t("Anos Fin. Market", "Years Fin. Market") },
    { value: "3",   label: t("Integrações M&A", "M&A Integrations") },
    { value: "340+",label: t("Usuários", "Users Managed") },
    { value: "2",   label: t("Clouds", "Clouds") },
    { value: "7",   label: t("Certificações", "Certifications") },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/8 blur-[100px] animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center w-full">

        {/* Photo */}
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
          <div className="w-36 h-36 md:w-44 md:h-44 mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-primary/30 shadow-2xl shadow-primary/20">
            <img src={profilePhoto} alt="Patrik Lemos" className="w-full h-full object-cover object-top" />
          </div>
        </motion.div>

        {/* Available badge */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-5">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-muted-foreground">
              {t("Disponível para novas oportunidades", "Available for new opportunities")}
            </span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading tracking-tight mb-4"
        >
          <span className="text-foreground">Patrik</span>{" "}
          <span className="text-gradient">Lemos</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl md:text-2xl text-muted-foreground font-light mb-4"
        >
          {t(
            "Head de Tecnologia | Infra · CyberSecurity · Cloud · DevOps",
            "Head of Technology | Infra · CyberSecurity · Cloud · DevOps"
          )}
        </motion.p>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="text-sm text-muted-foreground/70 max-w-2xl mx-auto mb-6"
        >
          {t(
            "Profissional de tecnologia com +12 anos de experiência, sendo 11 no mercado financeiro (asset management). Especialista em infraestrutura, cybersegurança e liderança de equipes multidisciplinares — com histórico comprovado em 3 integrações pós-M&A e gestão de ambientes críticos em nuvem híbrida (Azure + AWS). Atualmente liderando toda a área de tecnologia de uma gestora de investimentos, respondendo diretamente aos sócios.",
            "Technology professional with 12+ years of experience, 11 of which in the financial market (asset management). Specialist in infrastructure, cybersecurity, and cross-functional team leadership — with a proven track record in 3 post-M&A integrations and management of critical hybrid cloud environments (Azure + AWS). Currently leading the entire technology department of an investment management firm, reporting directly to the partners."
          )}
        </motion.p>

        {/* Contact links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3 text-sm text-muted-foreground mb-8"
        >
          <a href="mailto:patrik_lemos@hotmail.com" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-muted transition-colors">
            <Mail className="w-4 h-4 text-primary" />
            patrik_lemos@hotmail.com
          </a>
          <a href="https://linkedin.com/in/patrik-lemos" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-muted transition-colors">
            <Linkedin className="w-4 h-4 text-primary" />
            LinkedIn
          </a>
          <span className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary">
            <MapPin className="w-4 h-4 text-primary" />
            São Paulo, SP
          </span>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}
          className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8"
        />

        {/* Stats */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }}
          className="grid grid-cols-3 md:grid-cols-6 gap-3"
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center p-3 rounded-xl border border-border bg-card/50">
              <div className="text-2xl md:text-3xl font-bold font-heading text-gradient mb-0.5">
                <CounterValue value={s.value} inView={statsInView} />
              </div>
              <div className="text-[10px] text-muted-foreground leading-tight">{s.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
