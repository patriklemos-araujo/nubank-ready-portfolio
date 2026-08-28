import { motion } from "framer-motion";
import { Award, GraduationCap, Globe, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const certs = [
  {
    name: "AWS Solutions Architect",
    year: "2026",
    tag: "Cloud",
    tagClass: "text-blue-400 bg-blue-400/10",
  },
  {
    name: "AWS Cloud Practitioner",
    year: "2023",
    tag: "Cloud",
    tagClass: "text-blue-400 bg-blue-400/10",
  },
  {
    name: "CompTIA Security+",
    year: "2022",
    tag: "Cybersecurity",
    tagClass: "text-purple-400 bg-purple-400/10",
  },
  {
    name: "CompTIA Network+",
    year: "2020",
    tag: "Networking",
    tagClass: "text-green-400 bg-green-400/10",
  },
  {
    name: "Ubiquiti Enterprise Wireless Admin",
    year: "2019",
    tag: "Wireless",
    tagClass: "text-green-400 bg-green-400/10",
  },
  {
    name: "Cambridge KET",
    year: "2017",
    tag: "Languages",
    tagClass: "text-sky-400 bg-sky-400/10",
  },
  {
    name: "ITIL V3 Foundation",
    year: "2016",
    tag: "IT Management",
    tagClass: "text-slate-400 bg-slate-400/10",
  },
  {
    name: "Microsoft MTA Networking",
    year: "2016",
    tag: "Networking",
    tagClass: "text-green-400 bg-green-400/10",
  },
];

const certsInProgress = [
  {
    name: "HashiCorp Terraform Associate",
    tag: "IaC",
    tagClass: "text-amber-400 bg-amber-400/10",
    status: "radar" as const,
  },
  {
    name: "CKA · Certified Kubernetes Administrator",
    tag: "Kubernetes",
    tagClass: "text-blue-400 bg-blue-400/10",
    status: "radar" as const,
  },
  {
    name: "AWS DevOps Engineer Professional (DOP-C02)",
    tag: "DevOps",
    tagClass: "text-green-400 bg-green-400/10",
    status: "radar" as const,
  },
];

const CertificationsSection = () => {
  const { t } = useLanguage();

  const languages = [
    { lang: t("Português", "Portuguese"), level: t("Nativo", "Native"), pct: 100, tagClass: "text-blue-400 bg-blue-400/10" },
    { lang: t("Inglês", "English"), level: t("Avançado", "Advanced"), pct: 85, tagClass: "text-purple-400 bg-purple-400/10" },
    { lang: t("Espanhol", "Spanish"), level: t("Básico", "Basic"), pct: 30, tagClass: "text-slate-400 bg-slate-400/10" },
  ];

  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            {t("Certificações &", "Certifications &")}{" "}
            <span className="text-gradient">{t("Formação", "Education")}</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold font-heading">{t("Certificações", "Certifications")}</h3>
            </div>
            <div className="space-y-3">
              {certs.map((c, i) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:border-primary/20 transition-colors gap-3"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-sm font-medium truncate">{c.name}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full w-fit ${c.tagClass}`}>
                      {c.tag}
                    </span>
                  </div>
                  <span className="text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-full shrink-0 font-medium">
                    {c.year}
                  </span>
                </motion.div>
              ))}

              {/* In progress */}
              <div className="pt-2">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-xs font-medium text-amber-400 uppercase tracking-wider">
                    {t("Em andamento", "In Progress")}
                  </span>
                </div>
                <div className="space-y-2">
                  {certsInProgress.map((c, i) => (
                    <motion.div
                      key={c.name}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06 }}
                      className="flex items-center justify-between p-4 rounded-xl border border-dashed border-amber-400/30 bg-amber-400/5 gap-3"
                    >
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="text-sm font-medium truncate text-foreground/80">{c.name}</span>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full w-fit ${c.tagClass}`}>
                          {c.tag}
                        </span>
                      </div>
                      <span className={`text-[10px] px-2.5 py-1 rounded-full shrink-0 font-medium ${
                        c.status === "studying"
                          ? "text-amber-400 bg-amber-400/10"
                          : "text-slate-400 bg-slate-400/10"
                      }`}>
                        {c.status === "studying" ? t("Estudando", "Studying") : "Radar"}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold font-heading">{t("Formação", "Education")}</h3>
            </div>
            <div className="space-y-3">
              <div className="p-5 rounded-xl border border-border bg-card">
                <h4 className="font-medium">{t("Redes de Computadores", "Computer Networking")}</h4>
                <p className="text-sm text-muted-foreground">FIAP – São Paulo, SP • 2013–2014</p>
              </div>
              <div className="p-5 rounded-xl border border-border bg-card">
                <h4 className="font-medium text-sm text-muted-foreground mb-2">
                  {t("Cursos Complementares", "Additional Courses")}
                </h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• CCNA Routing & Switching – SHIFT/FIAP</li>
                  <li>• {t("Cabeamento Estruturado", "Structured Cabling")} – IMPACTA</li>
                  <li>• {t("Conceitos e Infraestrutura de Redes", "Network Concepts & Infrastructure")} – IMPACTA</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Globe className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold font-heading">{t("Idiomas", "Languages")}</h3>
            </div>
            <div className="space-y-3">
              {languages.map((l, i) => (
                <motion.div
                  key={l.lang}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="p-4 rounded-xl border border-border bg-card"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-sm font-medium">{l.lang}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${l.tagClass}`}>
                      {l.level}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${l.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut", delay: i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundImage: "var(--gradient-primary)" }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
