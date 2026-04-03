import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

const LanguageToggle = () => {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      className="relative flex items-center w-16 h-8 rounded-full border border-border bg-secondary/50 backdrop-blur-sm cursor-pointer transition-colors hover:border-primary/30"
      aria-label="Toggle language"
    >
      <motion.div
        className="absolute w-7 h-6 rounded-full"
        style={{ backgroundImage: "var(--gradient-primary)" }}
        animate={{ x: lang === "pt" ? 2 : 30 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
      <span
        className={`relative z-10 flex-1 text-center text-xs font-bold transition-colors ${
          lang === "pt" ? "text-primary-foreground" : "text-muted-foreground"
        }`}
      >
        PT
      </span>
      <span
        className={`relative z-10 flex-1 text-center text-xs font-bold transition-colors ${
          lang === "en" ? "text-primary-foreground" : "text-muted-foreground"
        }`}
      >
        EN
      </span>
    </button>
  );
};

export default LanguageToggle;
