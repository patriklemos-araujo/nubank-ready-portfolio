import { motion } from "framer-motion";
import { Mail, Linkedin, Download, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const ContactSection = () => {
  const { t } = useLanguage();
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading">
            {t("Entre em", "Get in")}{" "}
            <span className="text-gradient">{t("Contato", "Touch")}</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {/* Email */}
          <a
            href="mailto:patrik_lemos@hotmail.com"
            className="flex items-center gap-2.5 px-6 py-3 rounded-xl border border-border bg-card hover:border-primary/30 hover:bg-primary/5 text-sm text-muted-foreground hover:text-foreground transition-all duration-200"
          >
            <Mail className="w-4 h-4 text-primary" />
            patrik_lemos@hotmail.com
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/patrik-lemos"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-6 py-3 rounded-xl border border-border bg-card hover:border-primary/30 hover:bg-primary/5 text-sm text-muted-foreground hover:text-foreground transition-all duration-200"
          >
            <Linkedin className="w-4 h-4 text-primary" />
            LinkedIn
          </a>

          {/* CV dropdown */}
          <div className="relative">
            <button
              onClick={() => setCvOpen((prev) => !prev)}
              className="flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
              style={{ backgroundImage: "var(--gradient-primary)" }}
            >
              <Download className="w-4 h-4" />
              {t("Download CV", "Download CV")}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${cvOpen ? "rotate-180" : ""}`} />
            </button>

            {cvOpen && (
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-44 rounded-xl border border-border bg-card shadow-lg overflow-hidden z-10">
                <a
                  href="/cv?lang=pt"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setCvOpen(false)}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  {t("Versão PT", "PT Version")}
                </a>
                <a
                  href="/cv?lang=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setCvOpen(false)}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  {t("Versão EN", "EN Version")}
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
