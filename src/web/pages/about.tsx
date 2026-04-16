import { Link } from "wouter";
import { useLanguage } from "../hooks/use-language";
import { Layout } from "../components/layout";

export default function About() {
  const { t } = useLanguage();

  const values = [
    {
      title: t("Resultados Primeiro", "Results First"),
      desc: t(
        "Não nos escondemos atrás de métricas de vaidade. Medimos sucesso em receita gerada e ROI real.",
        "We don't hide behind vanity metrics. We measure success in revenue generated and real ROI."
      ),
    },
    {
      title: t("Transparência Total", "Total Transparency"),
      desc: t(
        "Acesso total a dados, relatórios e decisões. O seu digital, a sua informação — sempre.",
        "Full access to data, reports, and decisions. Your digital, your information — always."
      ),
    },
    {
      title: t("Sem Contratos Longos", "No Long Contracts"),
      desc: t(
        "Ficamos porque geramos valor, não porque tem um contrato. A confiança ganha-se com resultados.",
        "We stay because we generate value, not because of a contract. Trust is earned with results."
      ),
    },
    {
      title: t("Ownership Completo", "Full Ownership"),
      desc: t(
        "Tudo o que construímos é seu. Contas, dados, automações — se decidir sair, leva tudo consigo.",
        "Everything we build is yours. Accounts, data, automations — if you decide to leave, you take everything."
      ),
    },
  ];

  const differentials = [
    {
      num: "01",
      title: t("Método RDC Proprietário", "Proprietary RDC Method"),
      desc: t(
        "Reestruturação Digital de Conversão — um processo testado em mais de 150 projetos que transforma operações digitais fragmentadas em sistemas coesos de geração de receita.",
        "Digital Conversion Restructuring — a process tested on 150+ projects that transforms fragmented digital operations into cohesive revenue generation systems."
      ),
    },
    {
      num: "02",
      title: t("Equipa Multi-Disciplinar", "Multi-Disciplinary Team"),
      desc: t(
        "Estratégia, design, desenvolvimento, performance ads, analytics e automação — tudo interno. Sem subcontratações, sem desculpas.",
        "Strategy, design, development, performance ads, analytics, and automation — all in-house. No subcontracting, no excuses."
      ),
    },
    {
      num: "03",
      title: t("Foco em Conversão, Não em Tráfego", "Focus on Conversion, Not Traffic"),
      desc: t(
        "Mais tráfego sem conversão é desperdício. Otimizamos cada ponto de contacto antes de escalar investimento em ads.",
        "More traffic without conversion is waste. We optimize every touchpoint before scaling ad spend."
      ),
    },
    {
      num: "04",
      title: t("Stack Tecnológico de Referência", "Reference Technology Stack"),
      desc: t(
        "Utilizamos as melhores ferramentas do mercado: HubSpot, Google Analytics 4, Segment, Hotjar, Zapier, e mais — integradas num ecossistema coeso.",
        "We use the best tools on the market: HubSpot, Google Analytics 4, Segment, Hotjar, Zapier, and more — integrated into a cohesive ecosystem."
      ),
    },
  ];

  return (
    <Layout>
      <title>{t("Sobre | Re-Manage", "About | Re-Manage")}</title>
      <meta name="description" content={t("Conheça a Re-Manage e o Método RDC.", "Learn about Re-Manage and the RDC Method.")} />

      {/* Header */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="accent-line mb-8" />
              <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight mb-6">
                {t(
                  "O Digital Não Funciona por Acidente",
                  "Digital Doesn't Work by Accident"
                )}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t(
                  "A Re-Manage nasceu de uma frustração: ver negócios com potencial enorme a desperdiçar dinheiro em digital mal estruturado. Fundámos a Re-Manage para resolver isso — com método, dados e obsessão por resultados.",
                  "Re-Manage was born from a frustration: seeing businesses with enormous potential wasting money on poorly structured digital. We founded Re-Manage to solve this — with method, data, and an obsession for results."
                )}
              </p>
            </div>
            <div className="bg-[#0A0A0A] p-12 text-white">
              <span className="font-[var(--font-display)] font-bold text-7xl text-[#D4841E] block mb-4">150+</span>
              <p className="text-white/60 text-sm mb-8">
                {t("Projetos de reestruturação digital concluídos com sucesso.", "Successful digital restructuring projects completed.")}
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <span className="font-[var(--font-display)] font-bold text-3xl text-[#D4841E]">3.2x</span>
                  <p className="text-white/40 text-xs mt-1">{t("ROI médio", "Average ROI")}</p>
                </div>
                <div>
                  <span className="font-[var(--font-display)] font-bold text-3xl text-[#D4841E]">97%</span>
                  <p className="text-white/40 text-xs mt-1">{t("Retenção", "Retention")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F5F5F5] py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <div className="accent-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              {t("Os Nossos Princípios", "Our Principles")}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-white p-8 border-t-4 border-t-[#D4841E]">
                <h3 className="font-bold text-lg mb-3">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-16">
            <div className="accent-line mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              {t("Porquê a Re-Manage", "Why Re-Manage")}
            </h2>
            <p className="text-muted-foreground max-w-xl">
              {t(
                "Não somos mais uma agência digital. Somos arquitetos de conversão.",
                "We're not just another digital agency. We're conversion architects."
              )}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {differentials.map((d, i) => (
              <div key={i} className="flex gap-6 p-8 border border-border hover:border-[#D4841E] transition-colors">
                <span className="text-[#D4841E] font-[var(--font-display)] font-bold text-4xl shrink-0">
                  {d.num}
                </span>
                <div>
                  <h3 className="font-bold text-lg mb-2">{d.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Method */}
      <section className="bg-[#0A0A0A] text-white py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <div className="accent-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              {t("Método RDC", "RDC Method")}
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              {t(
                "Reestruturação Digital de Conversão — 4 fases, resultados previsíveis.",
                "Digital Conversion Restructuring — 4 phases, predictable results."
              )}
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-px bg-white/10">
            {[
              { phase: t("Fase 1", "Phase 1"), title: t("Auditoria", "Audit"), desc: t("Diagnóstico completo. Identificação de fugas.", "Complete diagnosis. Leak identification.") },
              { phase: t("Fase 2", "Phase 2"), title: t("Integração", "Integration"), desc: t("Conectar ferramentas. Sistema coeso.", "Connect tools. Cohesive system.") },
              { phase: t("Fase 3", "Phase 3"), title: t("Otimização", "Optimization"), desc: t("Testes, CRO, refinamento contínuo.", "Testing, CRO, continuous refinement.") },
              { phase: t("Fase 4", "Phase 4"), title: t("Escala", "Scale"), desc: t("Multiplicar resultados de forma previsível.", "Multiply results predictably.") },
            ].map((step, i) => (
              <div key={i} className="bg-[#0A0A0A] p-8 text-center">
                <span className="text-[#D4841E] text-xs font-bold tracking-wider uppercase block mb-3">
                  {step.phase}
                </span>
                <h3 className="font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-sm text-white/50">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 text-center">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="accent-line mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
            {t("Vamos Conversar?", "Shall We Talk?")}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10">
            {t(
              "30 minutos para entender o seu negócio e mostrar como o podemos ajudar.",
              "30 minutes to understand your business and show how we can help."
            )}
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#D4841E] text-white font-bold px-10 py-4 text-sm tracking-wide hover:bg-[#B8711A] transition-colors"
          >
            {t("AGENDAR DIAGNÓSTICO GRATUITO", "BOOK FREE DIAGNOSIS")}
          </Link>
        </div>
      </section>
    </Layout>
  );
}
