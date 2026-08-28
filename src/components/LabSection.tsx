import { motion } from "framer-motion";
import { FlaskConical, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const LabSection = () => {
  const { t } = useLanguage();

  return (
    <section id="lab" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            {t("Laboratório", "Platform")}{" "}
            <span className="text-gradient">{t("de Plataforma", "Lab")}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl">
            {t(
              "Curva de aprendizado deliberada e documentada — commits e erros públicos.",
              "A deliberate, documented learning curve — commits and mistakes in the open."
            )}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-6 md:p-8 rounded-2xl border border-primary/30 bg-primary/8 backdrop-blur-sm"
        >
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-lg bg-primary/15 shrink-0 mt-0.5">
              <FlaskConical className="w-5 h-5 text-primary" />
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold font-heading mb-1">
                  patrik-cloud-platform
                </h3>
                <p className="text-xs text-muted-foreground">
                  {t(
                    "Laboratório público · Fase 1 — Containers",
                    "Public lab · Phase 1 — Containers"
                  )}
                </p>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {t(
                  "Plataforma construída do zero, fase a fase: containers, Kubernetes, CI/CD com GitOps, observabilidade e segurança em cloud. Hoje na Fase 1 (containers). O objetivo não é o destino — é o processo documentado: 12+ anos operando infraestrutura de produção embaixo, uma curva de aprendizado pública em cima.",
                  "Platform built from scratch, phase by phase: containers, Kubernetes, CI/CD with GitOps, observability, and cloud security. Currently in Phase 1 (containers). The goal isn't the destination — it's the documented process: 12+ years running production infrastructure underneath, a public learning curve on top."
                )}
              </p>

              <div className="flex flex-wrap gap-2">
                {["Docker", "Containers", t("Fase 1", "Phase 1")].map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium"
                  >
                    {tag}
                  </span>
                ))}
                {[
                  "Kubernetes",
                  "GitOps",
                  t("Observabilidade", "Observability"),
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-muted-foreground/60 font-medium border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href="https://github.com/patriklemos-araujo/patrik-cloud-platform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:underline font-medium"
              >
                {t("Ver no GitHub", "View on GitHub")}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LabSection;
