import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Linkedin, MapPin, ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import profilePhoto from "@/assets/profile-photo.png";
import ParticleGrid from "./ParticleGrid";

interface Stat {
  value: string;
  label: string;
}

const CounterValue = ({ value, inView }: { value: string; inView: boolean }) => {
  const match = value.match(/^(-?\d+)(\+?%?)$/);
  const target = match ? parseInt(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const isNumeric = !!match;
  const [count, setCount] = useState(target);
  const animated = useRef(false);

  useEffect(() => {
    if (!inView || !isNumeric || animated.current) return;
    animated.current = true;

    const absTarget = Math.abs(target);
    const sign = target < 0 ? "-" : "";
    const duration = 1400;
    let startTime: number | null = null;
    let frameId: number;

    setCount(0);

    frameId = requestAnimationFrame(function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * absTarget);
      setCount(target < 0 ? -current : current);
      if (progress < 1) frameId = requestAnimationFrame(step);
      else setCount(target);
    });

    return () => cancelAnimationFrame(frameId);
  }, [inView, target, isNumeric]);

  if (!isNumeric) return <>{value}</>;
  const absCount = Math.abs(count);
  const sign = count < 0 ? "-" : "";
  return <>{`${sign}${absCount}${suffix}`}</>;
};

const HeroSection = () => {
  const { t } = useLanguage();
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stats: Stat[] = [
    { value: "12+", label: t("Anos em Infra", "Years in Infra") },
    { value: "5",   label: t("Contas AWS (IaC)", "AWS Accounts (IaC)") },
    { value: "3",   label: t("Integrações M&A", "M&A Integrations") },
    { value: "340", label: t("Pico de Usuários", "Peak Users Managed") },
    { value: "-52%", label: t("Economia AWS/mês", "AWS Monthly Savings") },
    { value: "7",   label: t("Certificações", "Certifications") },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-24">
      <ParticleGrid />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/15 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/10 blur-[100px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/4 w-72 h-72 rounded-full blur-[110px] animate-pulse delay-700" style={{ backgroundColor: 'hsl(170 100% 50% / 0.07)' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center w-full">

        {/* Photo */}
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
          <div className="w-36 h-36 md:w-44 md:h-44 mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-primary/30 shadow-2xl shadow-primary/20 animate-float">
            <img src={profilePhoto} alt="Patrik Lemos" className="w-full h-full object-cover object-top" />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading tracking-tight mb-4"
        >
          <span className="text-foreground">Patrik</span>{" "}
          <span className="shimmer-text">Lemos</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl md:text-2xl text-muted-foreground font-light mb-4"
        >
          {t(
            "Cloud & DevOps Engineer | AWS · Terraform · IaC · CI/CD",
            "Cloud & DevOps Engineer | AWS · Terraform · IaC · CI/CD"
          )}
        </motion.p>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="text-sm text-muted-foreground/70 max-w-2xl mx-auto mb-6"
        >
          {t(
            "2x AWS Certified · Construí a esteira de IaC que controla 5 contas AWS — nenhum workload chegou em produção fora do pipeline. Cortei 52% da fatura AWS (~R$60K → ~R$29K/mês). 12+ anos em infraestrutura de produção, com 3 integrações pós-M&A e passagem por liderança de equipe com reporte direto aos sócios.",
            "2x AWS Certified · Built the IaC pipeline that governs 5 AWS accounts — no workload reached production outside it. Cut the AWS bill by 52% (~US$12K → ~US$5.8K/mo). 12+ years in production infrastructure, with 3 post-M&A integrations and a track record leading teams with direct report to partners."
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
            <Linkedin className="w-4 h-4 text-[#0A66C2]" />
            LinkedIn
          </a>
          <span className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary">
            <MapPin className="w-4 h-4 text-red-500" />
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
            <div key={s.value} className="text-center p-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md hover:border-primary/40 hover:bg-white/8 hover:shadow-[0_0_20px_-5px_hsl(150_100%_45%_/_0.2)] transition-all duration-300">
              <div className="text-2xl md:text-3xl font-bold font-heading text-gradient mb-0.5">
                <CounterValue value={s.value} inView={statsInView} />
              </div>
              <div className="text-[10px] text-muted-foreground leading-tight">{s.label}</div>
            </div>
          ))}
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#skills"
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground/50 hover:text-primary transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default HeroSection;
