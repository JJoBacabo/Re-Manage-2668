import { Link } from "wouter";
import { useLanguage } from "../hooks/use-language";
import { Layout } from "../components/layout";

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      num: "01",
      title: t("Reestruturação Digital", "Digital Restructuring"),
      subtitle: t("Para negócios que precisam de corrigir as bases", "For businesses that need to fix the foundations"),
      price: "€997",
      period: t("/mês", "/mo"),
      features: [
        t("Auditoria completa do ecossistema digital", "Complete digital ecosystem audit"),
        t("Implementação de tracking e analytics", "Tracking and analytics implementation"),
        t("Reestruturação de funis de conversão", "Conversion funnel restructuring"),
        t("Correção de automações e workflows", "Automation and workflow fixes"),
        t("Integração CRM + Email Marketing", "CRM + Email Marketing integration"),
        t("Dashboard de métricas personalizado", "Custom metrics dashboard"),
        t("Relatório mensal de performance", "Monthly performance report"),
        t("Suporte prioritário", "Priority support"),
      ],
      ideal: t(
        "Ideal para PMEs que gastam em digital mas não veem retorno. Corrigimos as bases para que cada euro investido seja rastreável.",
        "Ideal for SMEs spending on digital but not seeing return. We fix the foundations so every euro invested is trackable."
      ),
    },
    {
      num: "02",
      title: t("Growth & Scale", "Growth & Scale"),
      subtitle: t("Para negócios prontos para crescer agressivamente", "For businesses ready to grow aggressively"),
      price: "€2.497",
      period: t("/mês", "/mo"),
      popular: true,
      features: [
        t("Tudo do plano Reestruturação", "Everything in Restructuring plan"),
        t("Estratégia de performance ads (Google + Meta)", "Performance ads strategy (Google + Meta)"),
        t("Otimização contínua de conversão (CRO)", "Continuous conversion optimization (CRO)"),
        t("Automação avançada de marketing", "Advanced marketing automation"),
        t("Testes A/B sistemáticos", "Systematic A/B testing"),
        t("Gestão de campanhas multi-canal", "Multi-channel campaign management"),
        t("Reuniões semanais de performance", "Weekly performance meetings"),
        t("Acesso a equipa dedicada", "Access to dedicated team"),
      ],
      ideal: t(
        "Para quem já tem bases sólidas e quer escalar. Combinamos estratégia com execução para crescimento rápido e sustentável.",
        "For those with solid foundations who want to scale. We combine strategy with execution for fast, sustainable growth."
      ),
    },
    {
      num: "03",
      title: t("Performance Partner", "Performance Partner"),
      subtitle: t("Para negócios que querem um parceiro digital completo", "For businesses wanting a complete digital partner"),
      price: "€4.997+",
      period: t("/mês", "/mo"),
      features: [
        t("Tudo do plano Growth & Scale", "Everything in Growth & Scale plan"),
        t("Equipa dedicada full-time", "Full-time dedicated team"),
        t("Estratégia omnicanal completa", "Complete omnichannel strategy"),
        t("Desenvolvimento de landing pages", "Landing page development"),
        t("Gestão de tráfego ilimitada", "Unlimited traffic management"),
        t("Revenue operations (RevOps)", "Revenue operations (RevOps)"),
        t("Reporting executivo semanal", "Weekly executive reporting"),
        t("SLA de resposta 2h", "2h response SLA"),
        t("Consultoria estratégica mensal", "Monthly strategic consulting"),
      ],
      ideal: t(
        "O nosso nível máximo de parceria. Funcionamos como o seu departamento digital externo, com total ownership dos resultados.",
        "Our highest level of partnership. We function as your external digital department, with total ownership of results."
      ),
    },
  ];

  return (
    <Layout>
      <title>{t("Serviços | Re-Manage", "Services | Re-Manage")}</title>
      <meta name="description" content={t("Três níveis de serviço para transformar o seu digital.", "Three service levels to transform your digital.")} />

      {/* Header */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="accent-line mb-8" />
          <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight mb-6">
            {t("Os Nossos Serviços", "Our Services")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            {t(
              "Três níveis de intervenção, desenhados para o estágio exato em que o seu negócio digital se encontra. Sem contratos de longa duração — resultados primeiro.",
              "Three intervention levels, designed for the exact stage your digital business is at. No long-term contracts — results first."
            )}
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="pb-20">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          {services.map((s, i) => (
            <div
              key={i}
              className={`border ${s.popular ? "border-[#D4841E]" : "border-border"} relative`}
            >
              {s.popular && (
                <div className="absolute -top-4 left-8 bg-[#D4841E] text-white text-xs font-bold px-4 py-1 tracking-wider uppercase">
                  {t("Mais Popular", "Most Popular")}
                </div>
              )}
              <div className="grid md:grid-cols-2">
                {/* Left: Info */}
                <div className="p-10 md:p-12">
                  <span className="text-[#D4841E] font-[var(--font-display)] font-bold text-5xl block mb-4">
                    {s.num}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">{s.title}</h2>
                  <p className="text-muted-foreground mb-6">{s.subtitle}</p>
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="font-[var(--font-display)] font-bold text-4xl">{s.price}</span>
                    <span className="text-muted-foreground">{s.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-8 border-l-2 border-[#D4841E] pl-4">
                    {s.ideal}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-block bg-[#D4841E] text-white font-bold px-8 py-3 text-sm tracking-wide hover:bg-[#B8711A] transition-colors"
                  >
                    {t("COMEÇAR AGORA", "START NOW")}
                  </Link>
                </div>
                {/* Right: Features */}
                <div className="p-10 md:p-12 bg-[#F5F5F5] border-t md:border-t-0 md:border-l border-border">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-[#D4841E] mb-6">
                    {t("O que inclui", "What's included")}
                  </h3>
                  <ul className="space-y-4">
                    {s.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm">
                        <span className="text-[#D4841E] mt-0.5 shrink-0">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M13.5 4.5L6 12L2.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
                          </svg>
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A0A0A] text-white py-20">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
            {t("Não sabe qual escolher?", "Not sure which to choose?")}
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mb-10">
            {t(
              "Agende um diagnóstico gratuito e nós recomendamos o plano ideal para o seu negócio.",
              "Book a free diagnosis and we'll recommend the ideal plan for your business."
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
