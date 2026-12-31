import { useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Printer, Globe, ArrowLeft } from "lucide-react";
import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext";

const PURPLE = "#00e676";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{
    color: PURPLE,
    fontSize: "7.5pt",
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
    fontFamily: "'Urbanist', sans-serif",
    borderBottom: `1.5px solid ${PURPLE}`,
    paddingBottom: "4px",
    marginBottom: "12px",
    marginTop: "20px",
  }}>
    {children}
  </h2>
);

const CVContent = () => {
  const { t, lang, toggleLang } = useLanguage();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const langParam = searchParams.get("lang");
    if (langParam === "en" && lang === "pt") toggleLang();
    if (langParam === "pt" && lang === "en") toggleLang();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (searchParams.get("print") === "true") {
      const timer = setTimeout(() => window.print(), 800);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  const skills = [
    {
      label: t("Redes & Conectividade", "Networking & Connectivity"),
      items: t(
        "Routing & Switching, Wireless Corporativo (Aruba/Ubiquiti), Firewalls, VPNs, Switches L2/L3, Segmentação de Redes",
        "Routing & Switching, Corporate Wireless (Aruba/Ubiquiti), Firewalls, VPNs, L2/L3 Switches, Network Segmentation"
      ),
    },
    {
      label: t("Segurança", "Security"),
      items: t(
        "Cybersegurança, Pentest, Phishing Simulation, Controles de Acesso, Manuais e Políticas, Treinamento de Conscientização",
        "Cybersecurity, Pentest, Phishing Simulation, Access Controls, Security Policies, Awareness Training"
      ),
    },
    {
      label: "Cloud & Servers",
      items: t(
        "Azure, AWS (Data Lake), Windows Server, Virtualização, Alta Disponibilidade, Monitoramento",
        "Azure, AWS (Data Lake), Windows Server, Virtualization, High Availability, Monitoring"
      ),
    },
    {
      label: t("Produtividade", "Productivity"),
      items: t(
        "Office 365, Exchange Online, SharePoint, Migração Tenant-to-Tenant, Microsoft Teams, Azure AD / Entra ID",
        "Office 365, Exchange Online, SharePoint, Tenant-to-Tenant Migration, Microsoft Teams, Azure AD / Entra ID"
      ),
    },
    {
      label: t("Gestão & Liderança", "Management & Leadership"),
      items: t(
        "Equipes Multidisciplinares, Orçamento de TI, Gestão de Fornecedores, Projetos M&A, Apresentação para Board, Liderança Dev & Data",
        "Multidisciplinary Teams, IT Budget, Vendor Management, M&A Projects, Board Presentations, Dev & Data Leadership"
      ),
    },
    {
      label: "DevOps",
      items: t(
        "Infrastructure as Code (IaC), Conceitos DevOps, CI/CD, Automação de Infra, CloudFormation, Git",
        "Infrastructure as Code (IaC), DevOps Concepts, CI/CD, Infra Automation, CloudFormation, Git"
      ),
    },
  ];

  const companies = [
    {
      name: "JiveMauá",
      period: t("Jan/2023 – Presente · 3 anos e 3 meses", "Jan/2023 – Present · 3 years & 3 months"),
      roles: [
        {
          title: t("Head de Tecnologia", "Head of Technology"),
          period: t("Jan/2025 – Presente", "Jan/2025 – Present"),
          keyProject: null,
          bullets: [
            t("Responsável pela área completa de tecnologia: suporte, infraestrutura, segurança, desenvolvimento de software e engenharia de dados", "Responsible for the full technology area: support, infrastructure, security, software development and data engineering"),
            t("Liderança de equipe multidisciplinar de até 8 profissionais (3 ao final do ciclo, após reestruturação e ganho de eficiência operacional) com gestão de orçamento (headcount + G&A)", "Leadership of a multidisciplinary team of up to 8 members (3 by end of cycle, after restructuring and operational efficiency gains) with budget management (headcount + G&A)"),
            t("Responsável pela postura de cybersegurança da empresa, com apresentação de resultados diretamente aos sócios", "Responsible for the company's cybersecurity posture, with results presented directly to the partners"),
            t("Conduz projetos internos em parceria com áreas de negócio e stakeholders estratégicos", "Drives internal projects in partnership with business areas and strategic stakeholders"),
            t("Escopo atual: 140 usuários · 3 CPDs · 2 clouds (Azure + AWS) · 13 fornecedores · 4 aplicações web internas", "Current scope: 140 users · 3 data centers · 2 clouds (Azure + AWS) · 13 vendors · 4 internal web apps"),
          ],
        },
        {
          title: t("Coordenador de Infraestrutura", "Infrastructure Coordinator"),
          period: t("Mai/2023 – Dez/2024", "May/2023 – Dec/2024"),
          keyProject: null,
          bullets: [
            t("Gestão de equipe de 4 profissionais nas áreas de suporte, infraestrutura e segurança da informação", "Management of a 4-member team across support, infrastructure and information security"),
            t("Responsável pela administração e continuidade de ambiente de alta disponibilidade", "Responsible for the administration and continuity of a high-availability environment"),
            t("Gestão de recursos cloud (AWS e Azure), projetos de infraestrutura e relacionamento com fornecedores", "Cloud resource management (AWS & Azure), infrastructure projects and vendor relations"),
            t("Responsável pelo orçamento da área de infraestrutura", "Responsible for the infrastructure area budget"),
          ],
        },
        {
          title: t("Analista de Infraestrutura Sênior", "Senior Infrastructure Analyst"),
          period: t("Jan/2023 – Abr/2023", "Jan/2023 – Apr/2023"),
          keyProject: t(
            "Integração pós-M&A JiveMauá — projeto completo de fusão de infraestrutura, fornecedores e dados entre as duas empresas",
            "Post-M&A JiveMauá integration — full infrastructure, vendor and data merger project between both companies"
          ),
          bullets: [
            t("Escopo da integração: 340 usuários · migração tenant-to-tenant Office 365 · migração de File Server para a infraestrutura interna · consolidação de redes, servidores, cloud e fornecedores", "Integration scope: 340 users · Office 365 tenant-to-tenant migration · File Server migration to internal infrastructure · consolidation of networks, servers, cloud and vendors"),
            t("Promovido a Coordenador de Infraestrutura em apenas 4 meses, reconhecimento direto pela entrega do projeto de integração", "Promoted to Infrastructure Coordinator in just 4 months, a direct recognition of the integration project delivery"),
          ],
        },
      ],
    },
    {
      name: "NEO Investimentos",
      period: t("2014 – Jan/2023 · ~9 anos", "2014 – Jan/2023 · ~9 years"),
      roles: [
        {
          title: t("Especialista / Gerente de Infraestrutura", "Infrastructure Specialist / Manager"),
          period: "Jan/2022 – Jan/2023",
          keyProject: t(
            "Separação completa de infraestrutura — cada fundo de investimento tornou-se uma empresa independente com ambiente de TI próprio",
            "Full infrastructure separation — each investment fund became an independent company with its own IT environment"
          ),
          bullets: [
            t("Criação de múltiplas infraestruturas independentes do zero: redes, servidores, novos tenants Office 365 e migração de dados entre tenants", "Created multiple independent infrastructures from scratch: networks, servers, new Office 365 tenants and data migration between tenants"),
            t("Responsável por toda a operação de TI: suporte, infraestrutura e segurança da informação", "Responsible for the full IT operation: support, infrastructure and information security"),
          ],
        },
        {
          title: t("Analista de Infraestrutura Sênior", "Senior Infrastructure Analyst"),
          period: t("Abr/2020 – Dez/2021", "Apr/2020 – Dec/2021"),
          keyProject: t(
            "Integração de infraestrutura pós-aquisição de asset management pela NEO",
            "Post-acquisition infrastructure integration of asset management by NEO"
          ),
          bullets: [
            t("Consolidação de redes, servidores físicos e virtuais, switches L2/L3 e firewalls", "Consolidation of networks, physical and virtual servers, L2/L3 switches and firewalls"),
            t("Segurança da informação: DR Test, Pentest, Phishing Simulation, Patch Management e gestão de ambiente DRP em Azure", "Information security: DR Test, Pentest, Phishing Simulation, Patch Management and DRP environment management in Azure"),
            t("Promovido a Especialista / Gerente de Infraestrutura", "Promoted to Infrastructure Specialist / Manager"),
          ],
        },
        {
          title: t("Analista de Infraestrutura e Suporte II", "Infrastructure & Support Analyst II"),
          period: t("~2015 – 2020", "~2015 – 2020"),
          keyProject: t(
            "Migração Exchange On-Premises → Office 365 + refresh completo de infraestrutura (Firewall, Switches Core e de Acesso)",
            "Exchange On-Premises → Office 365 migration + full infrastructure refresh (Firewall, Core & Access Switches)"
          ),
          bullets: [
            t("Administração de Office 365: Exchange Online, SharePoint, gestão de usuários e licenças", "Office 365 administration: Exchange Online, SharePoint, user and license management"),
            t("Monitoramento de firewall, suporte N1/N2/N3 e gestão de fornecedores e parceiros de tecnologia", "Firewall monitoring, L1/L2/L3 support and technology vendor and partner management"),
          ],
        },
        {
          title: t("Estagiário de Infraestrutura", "Infrastructure Intern"),
          period: t("2014 (~10 meses)", "2014 (~10 months)"),
          keyProject: null,
          bullets: [
            t("Atendimento ao usuário final e suporte a infraestrutura física em ambiente de mercado financeiro", "End-user support and physical infrastructure assistance in a financial market environment"),
            t("Efetivado como Analista II diretamente ao final do estágio", "Hired as Analyst II directly at the end of the internship"),
          ],
        },
      ],
    },
  ];

  const certs = [
    { name: "HashiCorp Certified: Terraform Associate (004)", year: "2026" },
    { name: "AWS Certified Solutions Architect – Associate", year: "2026" },
    { name: "AWS Certified Cloud Practitioner", year: "2023" },
    { name: "CompTIA Security+", year: "2022" },
    { name: "CompTIA Network+", year: "2020" },
    { name: "Ubiquiti Enterprise Wireless Admin", year: "2019" },
    { name: "KET – Cambridge English", year: "2017" },
    { name: "ITIL V3 Foundation", year: "2016" },
    { name: "MTA – Networking Fundamentals", year: "2016" },
  ];

  return (
    <div id="cv-outer" className="min-h-screen bg-gray-100 print:bg-white">
      {/* Action bar */}
      <div id="cv-action-bar" className="print:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 px-6 py-3 flex justify-between items-center shadow-sm">
        <Link to="/" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Portfolio
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            {lang === "pt" ? "EN" : "PT"}
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 text-sm font-medium text-white px-4 py-1.5 rounded-lg transition-opacity hover:opacity-90"
            style={{ backgroundColor: PURPLE }}
          >
            <Printer className="w-3.5 h-3.5" />
            {t("Salvar como PDF", "Save as PDF")}
          </button>
        </div>
      </div>

      {/* CV Page */}
      <div className="pt-16 pb-12 print:pt-0 print:pb-0 print:px-0 px-4">
        <div
          id="cv-content"
          className="max-w-[794px] mx-auto bg-white shadow-md print:shadow-none print:max-w-none print:w-full"
          style={{ fontFamily: "'Inter', sans-serif", fontSize: "9pt", color: "#1a1a1a", lineHeight: 1.7 }}
        >
          <div className="px-10 py-10 print:px-0 print:py-0">

            {/* Header */}
            <div style={{ borderTop: `4px solid ${PURPLE}`, paddingTop: "18px", marginBottom: "4px" }}>
              <h1 style={{
                fontFamily: "'Urbanist', sans-serif",
                fontSize: "22pt",
                fontWeight: 700,
                color: "#0f0f0f",
                letterSpacing: "-0.5px",
                marginBottom: "4px",
              }}>
                Patrik Lemos
              </h1>
              <p style={{ fontSize: "10pt", color: PURPLE, fontWeight: 600, marginBottom: "10px" }}>
                {t(
                  "Head de Tecnologia | Infra · CyberSecurity · Cloud · DevOps",
                  "Head of Technology | Infra · CyberSecurity · Cloud · DevOps"
                )}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "4px 16px", fontSize: "8.5pt", color: "#555" }}>
                <span>patrik_lemos@hotmail.com</span>
                <span>linkedin.com/in/patrik-lemos</span>
                <span>São Paulo, SP</span>
                <span>patriklemos.com.br</span>
              </div>
            </div>

            {/* Summary */}
            <SectionTitle>{t("Resumo Profissional", "Professional Summary")}</SectionTitle>
            <p style={{ color: "#333", lineHeight: 1.6 }}>
              {t(
                "Profissional de tecnologia com +12 anos de experiência, sendo 11 no mercado financeiro (asset management). Trajetória construída desde o início — de estagiário a Head de Tecnologia — com histórico comprovado em 3 integrações pós-M&A, gestão de ambientes críticos em nuvem híbrida (Azure + AWS) e liderança de equipes multidisciplinares de suporte, infraestrutura, desenvolvimento e engenharia de dados. Atualmente responsável por toda a área de tecnologia de uma gestora de investimentos, respondendo diretamente aos sócios.",
                "Technology professional with 12+ years of experience, 11 of which in the financial market (asset management). A career built from the ground up — from intern to Head of Technology — with a proven track record in 3 post-M&A integrations, management of critical hybrid cloud environments (Azure + AWS), and leadership of multidisciplinary teams across support, infrastructure, software development, and data engineering. Currently responsible for the entire technology department of an investment management firm, reporting directly to the partners."
              )}
            </p>

            {/* Experience */}
            <SectionTitle>{t("Experiência Profissional", "Professional Experience")}</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "24px" }}>
              {companies.map((company) => (
                <div key={company.name}>
                  {/* Company header */}
                  <div style={{ marginBottom: "10px" }}>
                    <span style={{ fontWeight: 700, fontSize: "10pt", color: "#0f0f0f", fontFamily: "'Urbanist', sans-serif" }}>
                      {company.name}
                    </span>
                    <div style={{ fontSize: "7.5pt", color: PURPLE, fontWeight: 600, marginTop: "2px" }}>
                      {company.period}
                    </div>
                  </div>

                  {/* Roles */}
                  <div style={{ display: "flex", flexDirection: "column" as const, gap: "14px", paddingLeft: "14px", borderLeft: `2px solid #e5e7eb` }}>
                    {company.roles.map((role, i) => (
                      <div key={i} style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "4px", gap: "12px" }}>
                          <span style={{ fontWeight: 600, color: "#1a1a1a" }}>{role.title}</span>
                          <span style={{ fontSize: "7.5pt", color: "#666", whiteSpace: "nowrap" as const, flexShrink: 0 }}>{role.period}</span>
                        </div>
                        {role.keyProject && (
                          <p style={{ fontSize: "8.5pt", color: PURPLE, marginBottom: "5px", fontStyle: "italic", lineHeight: 1.5 }}>
                            ▸ {role.keyProject}
                          </p>
                        )}
                        <ul style={{ margin: 0, paddingLeft: "14px", display: "flex", flexDirection: "column" as const, gap: "3px" }}>
                          {role.bullets.map((b, j) => (
                            <li key={j} style={{ color: "#444", listStyleType: "disc" }}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Skills */}
            <SectionTitle>{t("Competências Técnicas", "Technical Skills")}</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "4px" }}>
              {skills.map((s) => (
                <div key={s.label} style={{ display: "flex", gap: "6px" }}>
                  <span style={{ fontWeight: 600, color: "#1a1a1a", whiteSpace: "nowrap" as const, minWidth: "180px" }}>
                    {s.label}:
                  </span>
                  <span style={{ color: "#444" }}>{s.items}</span>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <SectionTitle>{t("Certificações", "Certifications")}</SectionTitle>
            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "4px 0" }}>
              {certs.map((c, i) => (
                <span key={c.name} style={{ color: "#333" }}>
                  {c.name} <span style={{ color: "#888", fontSize: "8.5pt" }}>({c.year})</span>
                  {i < certs.length - 1 && <span style={{ color: "#bbb", margin: "0 8px" }}>·</span>}
                </span>
              ))}
            </div>

            {/* Education + Languages */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginTop: "4px" }}>
              <div>
                <SectionTitle>{t("Formação", "Education")}</SectionTitle>
                <p style={{ fontWeight: 600, color: "#1a1a1a" }}>{t("Tecnólogo em Redes de Computadores", "Associate's Degree (Tecnólogo) in Computer Networks")}</p>
                <p style={{ color: "#555" }}>FIAP – São Paulo, SP · 2013–2014</p>
                <p style={{ color: "#666", fontSize: "8.5pt", marginTop: "6px", fontWeight: 600 }}>{t("Cursos complementares:", "Additional courses:")}</p>
                <ul style={{ paddingLeft: "14px", color: "#555", fontSize: "8.5pt" }}>
                  <li>CCNA Routing & Switching – SHIFT/FIAP</li>
                  <li>{t("Cabeamento Estruturado", "Structured Cabling")} – IMPACTA</li>
                  <li>{t("Conceitos e Infraestrutura de Redes", "Network Concepts & Infrastructure")} – IMPACTA</li>
                </ul>
              </div>
              <div>
                <SectionTitle>{t("Idiomas", "Languages")}</SectionTitle>
                <div style={{ display: "flex", flexDirection: "column" as const, gap: "6px" }}>
                  {[
                    { lang: t("Português", "Portuguese"), level: t("Nativo", "Native") },
                    { lang: t("Inglês", "English"), level: t("Avançado", "Advanced") },
                    { lang: t("Espanhol", "Spanish"), level: t("Básico", "Basic") },
                  ].map((l) => (
                    <div key={l.lang} style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontWeight: 600, color: "#1a1a1a" }}>{l.lang}</span>
                      <span style={{ color: "#555" }}>{l.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          @page { margin: 20mm 15mm; size: A4; }

          html, body {
            width: 210mm;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            color: #1a1a1a !important;
          }

          /* Kill every compositing trigger so Chrome renders vector text, not raster */
          * {
            animation: none !important;
            transition: none !important;
            transform: none !important;
            -webkit-transform: none !important;
            filter: none !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            will-change: auto !important;
            box-shadow: none !important;
            text-shadow: none !important;
            -webkit-font-smoothing: antialiased;
            text-rendering: optimizeLegibility;
          }

          /* Apply color-adjust only to the CV content itself, not the whole page */
          #cv-content {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          #cv-outer { background: white !important; min-height: 0 !important; }
          #cv-action-bar { display: none !important; }

          h2 { break-after: avoid; page-break-after: avoid; }
          h4 { break-after: avoid; page-break-after: avoid; }
          p, li { orphans: 3; widows: 3; }
          ul { break-inside: avoid; page-break-inside: avoid; }
        }
      `}</style>
    </div>
  );
};

const CVPage = () => (
  <LanguageProvider>
    <CVContent />
  </LanguageProvider>
);

export default CVPage;
