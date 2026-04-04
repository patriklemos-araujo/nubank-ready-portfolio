import { Mail, Linkedin, Download, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <footer className="py-10 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="mailto:patrik_lemos@hotmail.com"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-muted text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail className="w-4 h-4 text-primary" />
            patrik_lemos@hotmail.com
          </a>

          <a
            href="https://linkedin.com/in/patrik-lemos"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-muted text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="w-4 h-4 text-primary" />
            LinkedIn
          </a>

          {/* CV dropdown */}
          <div className="relative">
            <button
              onClick={() => setCvOpen((prev) => !prev)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
              style={{ backgroundImage: "var(--gradient-primary)" }}
            >
              <Download className="w-4 h-4" />
              {t("Baixar CV", "Download CV")}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${cvOpen ? "rotate-180" : ""}`} />
            </button>

            {cvOpen && (
              <div className="absolute bottom-full mb-2 right-0 w-44 rounded-xl border border-border bg-card shadow-lg overflow-hidden z-10">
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
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground/60">
          © 2026 Patrik Lemos · patriklemos.com.br
        </p>

      </div>
    </footer>
  );
};

export default Footer;
