import { Link } from "wouter";
import { useLanguage } from "../hooks/use-language";
import { Layout } from "../components/layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Pricing() {
  const { t } = useLanguage();

  const plans = [
    {
      title: t("Reestruturação Digital", "Digital Restructuring"),
      price: "€997",
      desc: t("Corrigir as bases do digital", "Fix digital foundations"),
      features: [
        t("Auditoria completa", "Complete audit"),
        t("Tracking & Analytics", "Tracking & Analytics"),
        t("Funis de conversão", "Conversion funnels"),
        t("Automações básicas", "Basic automations"),
        t("Dashboard personalizado", "Custom dashboard"),
        t("Relatório mensal", "Monthly report"),
        t("Suporte prioritário", "Priority support"),
      ],
      cta: t("COMEÇAR", "GET STARTED"),
    },
    {
      title: t("Growth & Scale", "Growth & Scale"),
      price: "€2.497",
      desc: t("Crescer de forma agressiva e sustentável", "Grow aggressively and sustainably"),
      popular: true,
      features: [
        t("Tudo do Reestruturação +", "Everything in Restructuring +"),
        t("Performance Ads (Google + Meta)", "Performance Ads (Google + Meta)"),
        t("CRO contínuo", "Continuous CRO"),
        t("Automação avançada", "Advanced automation"),
        t("Testes A/B", "A/B testing"),
        t("Gestão multi-canal", "Multi-channel management"),
        t("Reuniões semanais", "Weekly meetings"),
        t("Equipa dedicada", "Dedicated team"),
      ],
      cta: t("COMEÇAR", "GET STARTED"),
    },
    {
      title: t("Performance Partner", "Performance Partner"),
      price: "€4.997+",
      desc: t("Parceiro digital completo", "Complete digital partner"),
      features: [
        t("Tudo do Growth & Scale +", "Everything in Growth & Scale +"),
        t("Equipa full-time dedicada", "Full-time dedicated team"),
        t("Estratégia omnicanal", "Omnichannel strategy"),
        t("Landing pages", "Landing pages"),
        t("Tráfego ilimitado", "Unlimited traffic"),
        t("RevOps", "RevOps"),
        t("Reporting executivo", "Executive reporting"),
        t("SLA 2h", "2h SLA"),
        t("Consultoria estratégica", "Strategic consulting"),
      ],
      cta: t("CONTACTAR", "CONTACT US"),
    },
  ];

  const faqs = [
    {
      q: t("Existe algum compromisso de permanência?", "Is there any commitment period?"),
      a: t(
        "Não. Trabalhamos sem contratos de longa duração. Pode cancelar a qualquer momento com 30 dias de aviso. Acreditamos que os resultados devem ser o motivo para ficar, não um contrato.",
        "No. We work without long-term contracts. You can cancel anytime with 30 days notice. We believe results should be the reason to stay, not a contract."
      ),
    },
    {
      q: t("Em quanto tempo vejo resultados?", "How quickly will I see results?"),
      a: t(
        "Tipicamente os primeiros resultados mensuráveis aparecem nos primeiros 30 dias. Melhorias significativas no ROI são esperadas entre os 60-90 dias, dependendo do estado atual do seu digital.",
        "Typically the first measurable results appear within the first 30 days. Significant ROI improvements are expected between 60-90 days, depending on the current state of your digital."
      ),
    },
    {
      q: t("O que acontece no diagnóstico gratuito?", "What happens in the free diagnosis?"),
      a: t(
        "É uma sessão de 30 minutos onde analisamos o seu ecossistema digital atual, identificamos os principais pontos de fuga e apresentamos um roadmap de intervenção. Sem compromisso, sem pressão de venda.",
        "It's a 30-minute session where we analyze your current digital ecosystem, identify the main leakage points, and present an intervention roadmap. No commitment, no sales pressure."
      ),
    },
    {
      q: t("Trabalham com que tipo de negócios?", "What type of businesses do you work with?"),
      a: t(
        "Trabalhamos principalmente com PMEs e empresas em crescimento que faturam entre €500K e €10M anuais e que já investem em digital mas não estão satisfeitas com os resultados.",
        "We primarily work with SMEs and growing companies with annual revenue between €500K and €10M that already invest in digital but aren't satisfied with results."
      ),
    },
    {
      q: t("O investimento em ads está incluído?", "Is the ad spend included?"),
      a: t(
        "Não. Os nossos planos cobrem a gestão e otimização. O investimento em ads é separado e recomendamos um mínimo adequado ao seu mercado e objetivos.",
        "No. Our plans cover management and optimization. Ad spend is separate and we recommend a minimum appropriate to your market and goals."
      ),
    },
    {
      q: t("Posso mudar de plano?", "Can I change plans?"),
      a: t(
        "Sim, pode fazer upgrade ou downgrade a qualquer momento. A maioria dos clientes começa no Reestruturação e evolui para Growth & Scale após os primeiros 90 dias.",
        "Yes, you can upgrade or downgrade anytime. Most clients start with Restructuring and evolve to Growth & Scale after the first 90 days."
      ),
    },
  ];

  return (
    <Layout>
      <title>{t("Preços | Re-Manage", "Pricing | Re-Manage")}</title>
      <meta name="description" content={t("Planos transparentes para cada fase do seu negócio digital.", "Transparent plans for every phase of your digital business.")} />

      {/* Header */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <div className="accent-line mx-auto mb-8" />
          <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight mb-6">
            {t("Preços Transparentes", "Transparent Pricing")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t(
              "Sem taxas escondidas, sem surpresas. Escolha o plano que se adequa ao seu estágio e escale quando estiver pronto.",
              "No hidden fees, no surprises. Choose the plan that fits your stage and scale when you're ready."
            )}
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-0">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`p-10 border border-border ${
                  plan.popular ? "bg-[#0A0A0A] text-white border-[#D4841E] relative -my-4 py-14" : "bg-white"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D4841E] text-white text-xs font-bold px-4 py-1 tracking-wider uppercase">
                    {t("Mais Popular", "Most Popular")}
                  </div>
                )}
                <h3 className="font-bold text-xl mb-2">{plan.title}</h3>
                <p className={`text-sm mb-6 ${plan.popular ? "text-white/60" : "text-muted-foreground"}`}>
                  {plan.desc}
                </p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="font-[var(--font-display)] font-bold text-4xl">{plan.price}</span>
                  <span className={plan.popular ? "text-white/40" : "text-muted-foreground"}>/{t("mês", "mo")}</span>
                </div>
                <ul className="space-y-3 mb-10">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <span className="text-[#D4841E] mt-0.5 shrink-0">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M13.5 4.5L6 12L2.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
                        </svg>
                      </span>
                      <span className={plan.popular ? "text-white/80" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center font-bold px-8 py-3 text-sm tracking-wide transition-colors ${
                    plan.popular
                      ? "bg-[#D4841E] text-white hover:bg-[#B8711A]"
                      : "border-2 border-foreground text-foreground hover:bg-foreground hover:text-white"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="bg-[#F5F5F5] py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🔒",
                title: t("Sem Contratos Longos", "No Long Contracts"),
                desc: t("Cancele quando quiser com 30 dias de aviso.", "Cancel anytime with 30 days notice."),
              },
              {
                icon: "📈",
                title: t("ROI Garantido", "Guaranteed ROI"),
                desc: t("Se não gerar resultados em 90 dias, devolvemos o investimento.", "If we don't generate results in 90 days, we refund your investment."),
              },
              {
                icon: "⚡",
                title: t("Início em 48h", "Start in 48h"),
                desc: t("Após aprovação, começamos a trabalhar em 48 horas.", "After approval, we start working within 48 hours."),
              },
            ].map((g, i) => (
              <div key={i} className="text-center">
                <span className="text-3xl block mb-3">{g.icon}</span>
                <h3 className="font-bold mb-2">{g.title}</h3>
                <p className="text-sm text-muted-foreground">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="max-w-[800px] mx-auto px-6">
          <div className="text-center mb-16">
            <div className="accent-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              {t("Perguntas Frequentes", "Frequently Asked Questions")}
            </h2>
          </div>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border border-border px-6">
                <AccordionTrigger className="text-left font-bold text-sm py-5 hover:text-[#D4841E]">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </Layout>
  );
}
