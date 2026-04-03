import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin, Phone, Download } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import profilePhoto from "@/assets/profile-photo.png";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/8 blur-[100px] animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
          <div className="w-36 h-36 md:w-44 md:h-44 mx-auto mb-8 rounded-full overflow-hidden ring-4 ring-primary/30 shadow-2xl shadow-primary/20">
            <img src={profilePhoto} alt="Patrik Lemos" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-muted-foreground">
              {t("Disponível para novas oportunidades", "Available for new opportunities")}
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading tracking-tight mb-6"
        >
          <span className="text-foreground">Patrik</span>{" "}
          <span className="text-gradient">Lemos</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl md:text-2xl text-muted-foreground font-light mb-4"
        >
          {t(
            "Head de Tecnologia | Infraestrutura, Cybersegurança & Cloud",
            "Head of Technology | Infrastructure, Cybersecurity & Cloud"
          )}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base text-muted-foreground/70 max-w-2xl mx-auto mb-10"
        >
          {t(
            "+12 anos de experiência em infraestrutura de redes e segurança no mercado financeiro. Especialista em ambientes críticos, migrações M&A e liderança de equipes multidisciplinares.",
            "+12 years of experience in network infrastructure and security in the financial market. Specialist in critical environments, M&A migrations, and multidisciplinary team leadership."
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground"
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
            <Phone className="w-4 h-4 text-primary" />
            (11) 96263-0674
          </span>
          <span className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary">
            <MapPin className="w-4 h-4 text-primary" />
            São Paulo, SP
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          <a href="/cv/CV_Patrik_Lemos_PT.docx" download className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors">
            <Download className="w-4 h-4" />
            {t("Baixar CV (PT)", "Download CV (PT)")}
          </a>
          <a href="/cv/CV_Patrik_Lemos_EN.docx" download className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-primary/30 text-primary font-medium text-sm hover:bg-primary/10 transition-colors">
            <Download className="w-4 h-4" />
            {t("Baixar CV (EN)", "Download CV (EN)")}
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-8">
          <a href="#skills" className="inline-flex flex-col items-center gap-2 text-muted-foreground/50 hover:text-primary transition-colors">
            <span className="text-xs uppercase tracking-widest">{t("Explorar", "Explore")}</span>
            <div className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
