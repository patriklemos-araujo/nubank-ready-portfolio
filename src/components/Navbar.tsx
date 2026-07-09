import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "./LanguageToggle";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { t } = useLanguage();

  const links = [
    { label: "Skills", href: "#skills", id: "skills" },
    { label: t("Experiência", "Experience"), href: "#experience", id: "experience" },
    { label: t("Projetos", "Projects"), href: "#projects", id: "projects" },
    { label: t("Software & IA", "Software & AI"), href: "#software-ia", id: "software-ia" },
    { label: t("Certificações", "Certifications"), href: "#certifications", id: "certifications" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      if (menuOpen) setMenuOpen(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s!));
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-lg border-b border-primary/15 shadow-[0_1px_0_0_hsl(270_100%_50%_/_0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-heading font-bold text-lg">
          P<span className="text-primary">L</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm transition-colors ${
                activeSection === l.id
                  ? "text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
          <LanguageToggle />
          <a
            href="#contact"
            className="text-sm px-4 py-2 rounded-lg text-primary-foreground font-medium transition-all hover:opacity-90"
            style={{ backgroundImage: "var(--gradient-primary)" }}
          >
            {t("Contato", "Contact")}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex sm:hidden items-center gap-3">
          <LanguageToggle />
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="sm:hidden bg-background/95 backdrop-blur-lg border-b border-border px-6 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm transition-colors py-1 ${
                activeSection === l.id
                  ? "text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="text-sm px-4 py-2 rounded-lg text-primary-foreground font-medium text-center transition-all hover:opacity-90 mt-1"
            style={{ backgroundImage: "var(--gradient-primary)" }}
          >
            {t("Contato", "Contact")}
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
