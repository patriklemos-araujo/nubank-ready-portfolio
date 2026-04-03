import { useState, useEffect } from "react";

const links = [
  { label: "Skills", href: "#skills" },
  { label: "Experiência", href: "#experience" },
  { label: "Certificações", href: "#certifications" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-heading font-bold text-lg">
          P<span className="text-primary">L</span>
        </a>
        <div className="flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
            >
              {l.label}
            </a>
          ))}
          <a
            href="mailto:patrik_lemos@hotmail.com"
            className="text-sm px-4 py-2 rounded-lg text-primary-foreground font-medium transition-all hover:opacity-90"
            style={{ backgroundImage: "var(--gradient-primary)" }}
          >
            Contato
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
