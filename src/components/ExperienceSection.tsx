import { motion } from "framer-motion";
import { Building2, Key } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ExperienceSection = () => {
  const { t } = useLanguage();

  const companies = [
    {
      name: "JiveMauá",
      nameDetail: "",
      duration: t("~3 anos e 6 meses", "~3 years & 6 months"),
      roles: [
        {
          role: t("Head de Tecnologia", "Head of Technology"),
          period: "Jan/2025 – Jul/2026",
          keyProject: null,
          highlights: [
            t(
              "Responsável pela área completa de tecnologia: suporte, infraestrutura, segurança e desenvolvimento de software — com gestão da infraestrutura de 5 contas AWS, incluindo ambiente de dados",
              "Responsible for the full technology area: support, infrastructure, security and software development — managing infrastructure across 5 AWS accounts, including the data environment"
            ),
            t(
              "Escopo: 125 usuários (pico de 340 pós-fusão em 2023) · 3 CPDs · 2 clouds (Azure + AWS) · 13 fornecedores · 4 aplicações web internas",
              "Scope: 125 users (peak of 340 post-merger in 2023) · 3 data centers · 2 clouds (Azure + AWS) · 13 vendors · 4 internal web apps"
            ),
            t(
              "Liderança de equipe multidisciplinar de até 8 profissionais (3 ao final do ciclo, após reestruturação e ganho de eficiência operacional) com gestão de orçamento (headcount + G&A)",
              "Leadership of a multidisciplinary team of up to 8 members (3 by end of cycle, after restructuring and operational efficiency gains) with budget management (headcount + G&A)"
            ),
            t(
              "Responsável pela postura de cybersegurança da empresa, com resultados apresentados diretamente aos sócios",
              "Responsible for the company's cybersecurity posture, with results presented directly to the partners"
            ),
            t(
              "Conduz projetos estratégicos em parceria com áreas de negócio e stakeholders",
              "Drives strategic projects in partnership with business areas and stakeholders"
            ),
            t(
              "Conduziu auditoria recorrente de custos em 5 contas AWS com prompt estruturado contra o Well-Architected Framework — redução de ~52% na fatura mensal (~R$60K → ~R$29K / ~US$12K → ~US$5,8K, ~US$70K/ano de economia)",
              "Ran recurring cost audit across 5 AWS accounts using a structured prompt against the Well-Architected Framework — ~52% reduction in monthly bill (~R$60K → ~R$29K / ~US$12K → ~US$5.8K, ~US$70K/yr savings)"
            ),
            t(
              "Desenvolveu solução de otimização de armazenamento SharePoint com IA — liberou ~3,8 TB de ~13 TB e evitou ~R$4,8K/mês (~US$960/mês, ~US$11K/ano) em compras recorrentes de storage",
              "Developed AI-driven SharePoint storage optimization — freed ~3.8 TB out of ~13 TB and avoided ~R$4.8K/month (~US$960/mo, ~US$11K/yr) in recurring storage purchases"
            ),
            t(
              "Estabeleceu padrão de arquitetura para novos projetos de software e IA: AWS + Terraform + GitHub Actions, com remote state, OIDC e CI/CD desde a concepção",
              "Established architecture standard for new software and AI projects: AWS + Terraform + GitHub Actions with remote state, OIDC and CI/CD from day one"
            ),
          ],
        },
        {
          role: t("Coordenador de Infraestrutura", "Infrastructure Coordinator"),
          period: t("Mai/2023 – Dez/2024", "May/2023 – Dec/2024"),
          keyProject: null,
          highlights: [
            t(
              "Gestão de equipe de 4 profissionais nas áreas de suporte, infraestrutura e segurança da informação",
              "Management of a 4-member team across support, infrastructure and information security"
            ),
            t(
              "Responsável pela administração e continuidade de ambiente de alta disponibilidade (servidores, rede e cloud)",
              "Responsible for the administration and continuity of a high-availability environment (servers, network and cloud)"
            ),
            t(
              "Gestão de recursos cloud (AWS e Azure), projetos de infraestrutura e relacionamento com fornecedores",
              "Cloud resource management (AWS & Azure), infrastructure projects and vendor relations"
            ),
            t(
              "Responsável pelo orçamento da área de infraestrutura",
              "Responsible for the infrastructure area budget"
            ),
            t(
              "Liderou a produtização de soluções de IA desenvolvidas por colegas — arquitetura, segurança, hospedagem e integração com sistemas internos",
              "Led the productionization of AI solutions developed by colleagues — architecture, security, hosting and integration with internal systems"
            ),
          ],
        },
        {
          role: t("Analista de Infraestrutura Sênior", "Senior Infrastructure Analyst"),
          period: t("Jan/2023 – Abr/2023", "Jan/2023 – Apr/2023"),
          keyProject: t(
            "Integração pós-M&A JiveMauá — fusão completa de infraestrutura, dados e fornecedores entre as duas empresas",
            "Post-M&A JiveMauá integration — full merger of infrastructure, data and vendors between both companies"
          ),
          highlights: [
            t(
              "Escopo: 340 usuários · migração tenant-to-tenant Office 365 · migração de File Server · consolidação de redes, servidores, cloud e fornecedores",
              "Scope: 340 users · Office 365 tenant-to-tenant migration · File Server migration · consolidation of networks, servers, cloud and vendors"
            ),
            t(
              "Promovido a Coordenador de Infraestrutura em apenas 4 meses, reconhecimento direto pela entrega do projeto",
              "Promoted to Infrastructure Coordinator in just 4 months, a direct recognition of the project delivery"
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
          period: "Jan/2022 – Jan/2023",
          keyProject: t(
            "Criação de holding — cada fundo de investimento tornou-se empresa independente com infraestrutura e tenant Office 365 próprios, sem impacto na operação",
            "Holding creation — each investment fund became an independent company with its own infrastructure and Office 365 tenant, with zero business impact"
          ),
          highlights: [
            t(
              "Criação de múltiplas infraestruturas independentes do zero: redes, servidores e novos tenants Office 365",
              "Created multiple independent infrastructures from scratch: networks, servers and new Office 365 tenants"
            ),
            t(
              "Migração de dados entre tenants e provisionamento completo de cada novo ambiente",
              "Data migration between tenants and full provisioning of each new environment"
            ),
            t(
              "Responsável por toda a operação de TI: suporte, infraestrutura e segurança da informação",
              "Responsible for the full IT operation: support, infrastructure and information security"
            ),
          ],
        },
        {
          role: t("Analista de Infraestrutura Sênior", "Senior Infrastructure Analyst"),
          period: t("Abr/2020 – Dez/2021", "Apr/2020 – Dec/2021"),
          keyProject: t(
            "Integração de infraestrutura pós-aquisição — consolidação completa de redes, servidores e segurança entre as empresas",
            "Post-acquisition infrastructure integration — full consolidation of networks, servers and security between companies"
          ),
          highlights: [
            t(
              "Consolidação de redes, servidores físicos e virtuais, switches L2/L3 e firewalls",
              "Consolidation of networks, physical and virtual servers, L2/L3 switches and firewalls"
            ),
            t(
              "Segurança da informação: DR Test, Pentest, Phishing Simulation, Patch Management e gestão de ambiente DRP em Azure",
              "Information security: DR test, pentest, phishing simulation, patch management and DRP environment management in Azure"
            ),
            t(
              "Promovido a Especialista / Gerente de Infraestrutura",
              "Promoted to Infrastructure Specialist / Manager"
            ),
          ],
        },
        {
          role: t("Analista de Infraestrutura e Suporte II", "Infrastructure & Support Analyst II"),
          period: t("~2015 – 2020", "~2015 – 2020"),
          keyProject: t(
            "Migração Exchange On-Premises → Office 365 para 50+ usuários + refresh completo de infraestrutura (Firewall, Switches Core e de Acesso)",
            "Exchange On-Premises → Office 365 migration for 50+ users + full infrastructure refresh (Firewall, Core & Access Switches)"
          ),
          highlights: [
            t(
              "Administração de Office 365: Exchange Online, SharePoint, gestão de usuários e licenças",
              "Office 365 administration: Exchange Online, SharePoint, user and license management"
            ),
            t(
              "Suporte N1/N2/N3, monitoramento de firewall e gestão de fornecedores e parceiros de tecnologia",
              "L1/L2/L3 support, firewall monitoring and technology vendor and partner management"
            ),
          ],
        },
        {
          role: t("Estagiário de Infraestrutura", "Infrastructure Intern"),
          period: t("2014 (~10 meses)", "2014 (~10 months)"),
          keyProject: null,
          highlights: [
            t(
              "Atendimento ao usuário final e suporte a infraestrutura física em ambiente de mercado financeiro",
              "End-user support and physical infrastructure assistance in a financial market environment"
            ),
            t(
              "Auxílio na configuração e manutenção de equipamentos de rede e workstations",
              "Assisted in the configuration and maintenance of network equipment and workstations"
            ),
            t(
              "Gestão de chamados e atendimento presencial em ambiente corporativo de alta demanda",
              "Ticket management and on-site support in a high-demand corporate environment"
            ),
            t(
              "Suporte a ativos de TI: inventário, provisionamento e manutenção de equipamentos",
              "IT asset support: inventory, provisioning and equipment maintenance"
            ),
            t(
              "Efetivado como Analista II diretamente ao final do estágio",
              "Hired as Analyst II directly at the end of the internship"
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
              "Mais de uma década construindo e operando infraestrutura de produção no mercado financeiro.",
              "Over a decade building and running production infrastructure in the financial market."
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
                      <div className="absolute left-2.5 top-3 w-3 h-3 rounded-full bg-primary ring-4 ring-background animate-glow-pulse" />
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
