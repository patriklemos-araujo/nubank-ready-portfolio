import { motion } from "framer-motion";
import { Building2, Key } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ExperienceSection = () => {
  const { t } = useLanguage();

  const companies = [
    {
      name: "Jive Investments",
      nameDetail: t("(JiveMauá)", "(JiveMauá)"),
      duration: t("3 anos e 3 meses", "3 years & 3 months"),
      roles: [
        {
          role: t("Coordenador de TI / Head de Tecnologia", "IT Coordinator / Head of Technology"),
          period: t("Jan/2025 – Presente", "Jan/2025 – Present"),
          keyProject: null,
          highlights: [
            t(
              "Assumiu toda a área de tech: suporte, infra, segurança, dev e engenharia de dados",
              "Took full ownership of tech: support, infra, security, dev & data engineering"
            ),
            t("Liderança de equipe multidisciplinar de 6 profissionais", "Led a 6-member multidisciplinary team"),
            t(
              "Gestão de orçamento de TI (headcount + G&A) com foco em eficiência de custos",
              "IT budget management (headcount + G&A) focused on cost efficiency"
            ),
            t(
              "Resultados e postura de cybersegurança apresentados diretamente aos sócios",
              "Results and cybersecurity posture presented directly to the partners"
            ),
            t(
              "Escopo: 140 usuários · 3 CPDs · 2 clouds (Azure + AWS) · 13 fornecedores · 4 aplicações web internas",
              "Scope: 140 users · 3 data centers · 2 clouds (Azure + AWS) · 13 vendors · 4 internal web apps"
            ),
          ],
        },
        {
          role: t("Coordenador de Infraestrutura", "Infrastructure Coordinator"),
          period: t("Jun/2023 – Dez/2024", "Jun/2023 – Dec/2024"),
          keyProject: null,
          highlights: [
            t(
              "Gestão de equipe de 4 profissionais (suporte, infra e segurança)",
              "Managed a team of 4 (support, infra and security)"
            ),
            t("Administração de ambiente de alta disponibilidade", "High-availability environment administration"),
            t(
              "Gestão de recursos cloud (AWS e Azure) e relacionamento com fornecedores",
              "Cloud resource management (AWS & Azure) and vendor relations"
            ),
          ],
        },
        {
          role: t("Analista de Infraestrutura Sênior", "Senior Infrastructure Analyst"),
          period: t("Jan/2023 – Jun/2023", "Jan/2023 – Jun/2023"),
          keyProject: t(
            "Integração pós-M&A JiveMauá — migração tenant-to-tenant Office 365 e consolidação de redes, servidores e cloud",
            "Post-M&A JiveMauá integration — Office 365 tenant-to-tenant migration and consolidation of networks, servers & cloud"
          ),
          highlights: [
            t(
              "Promovido a Coordenador em apenas 4 meses após entrega do projeto",
              "Promoted to Coordinator in just 4 months after project delivery"
            ),
          ],
        },
      ],
    },
    {
      name: "NEO Investimentos",
      nameDetail: "",
      duration: t("~9 anos", "~9 years"),
      roles: [
        {
          role: t("Especialista / Gerente de Infraestrutura", "Infrastructure Specialist / Manager"),
          period: "2022 – Jan/2023",
          keyProject: t(
            "Criação de holding — cada fundo tornou-se empresa independente com infraestrutura e tenant Office 365 próprios",
            "Holding creation — each fund became an independent entity with its own infrastructure and Office 365 tenant"
          ),
          highlights: [
            t(
              "Responsável por toda operação de TI: suporte, infra e segurança",
              "Responsible for the full IT operation: support, infra and security"
            ),
          ],
        },
        {
          role: t("Analista de Infraestrutura Sênior", "Senior Infrastructure Analyst"),
          period: "2020 – 2022",
          keyProject: t(
            "Integração de infraestrutura pós-aquisição de asset management",
            "Infrastructure integration following asset management acquisition"
          ),
          highlights: [
            t(
              "Gerenciamento de servidores, switches L2/L3, firewalls e VPNs",
              "Management of servers, L2/L3 switches, firewalls and VPNs"
            ),
            t(
              "Segurança: DR Test, Pentest, Phishing Simulation, Patch Management",
              "Security: DR Test, Pentest, Phishing Simulation, Patch Management"
            ),
          ],
        },
        {
          role: t("Analista de Infraestrutura e Suporte II", "Infrastructure & Support Analyst II"),
          period: t("~2015 – 2020", "~2015 – 2020"),
          keyProject: t(
            "Migração Exchange On-Premises → Office 365 + refresh completo de infraestrutura (Firewall, Switches Core e Acesso)",
            "Exchange On-Premises → Office 365 migration + full infrastructure refresh (Firewall, Core & Access Switches)"
          ),
          highlights: [
            t(
              "Administração de Office 365, monitoramento de firewall, suporte N1/N2/N3",
              "Office 365 administration, firewall monitoring, L1/L2/L3 support"
            ),
          ],
        },
        {
          role: t("Estagiário de Infraestrutura", "Infrastructure Intern"),
          period: t("2014 (~10 meses)", "2014 (~10 months)"),
          keyProject: null,
          highlights: [
            t("Primeiro contato com o mercado financeiro", "First contact with the financial market"),
            t(
              "Efetivado como Analista II diretamente após o estágio",
              "Hired as Analyst II directly after the internship"
            ),
          ],
        },
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            {t("Experiência", "Professional")} <span className="text-gradient">{t("Profissional", "Experience")}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl">
            {t(
              "+12 anos de trajetória em TI, com 11 anos no mercado financeiro desde 2014.",
              "+12 years in IT, with 11 years in the financial market since 2014."
            )}
          </p>
        </motion.div>

        <div className="space-y-14">
          {companies.map((company, ci) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
            >
              {/* Company header */}
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="w-5 h-5 text-primary shrink-0" />
                <h3 className="font-semibold font-heading text-base">
                  {company.name}{" "}
                  <span className="text-muted-foreground font-normal">{company.nameDetail}</span>
                </h3>
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-primary bg-primary/10 px-3 py-1 rounded-full whitespace-nowrap font-medium">
                  {company.duration}
                </span>
              </div>

              {/* Roles timeline */}
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />
                <div className="space-y-4">
                  {company.roles.map((role, ri) => (
                    <motion.div
                      key={ri}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: ci * 0.1 + ri * 0.07 }}
                      className="relative pl-12"
                    >
                      <div className="absolute left-2.5 top-3 w-3 h-3 rounded-full bg-primary ring-4 ring-background" />
                      <div className="p-5 rounded-xl border border-border bg-card hover:border-primary/20 transition-colors">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                          <h4 className="font-semibold font-heading text-foreground">{role.role}</h4>
                          <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full whitespace-nowrap">
                            {role.period}
                          </span>
                        </div>

                        {role.keyProject && (
                          <div className="flex gap-2 p-3 rounded-lg bg-primary/5 border border-primary/15 mb-3">
                            <Key className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                            <span className="text-xs text-primary/80 leading-relaxed">{role.keyProject}</span>
                          </div>
                        )}

                        <ul className="space-y-1.5">
                          {role.highlights.map((h, hi) => (
                            <li key={hi} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
