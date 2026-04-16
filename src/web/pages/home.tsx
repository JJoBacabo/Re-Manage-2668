import { Link } from "wouter";
import { useLanguage } from "../hooks/use-language";
import { Layout } from "../components/layout";

function HeroSection() {
  const { t } = useLanguage();
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-32">
        <div className="max-w-3xl">
          <div className="accent-line mb-8 animate-fade-up" />
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-tight mb-6 animate-fade-up animate-delay-100">
            {t(
              "Arquitetura de Conversão Digital de Alta Performance",
              "High-Performance Digital Conversion Architecture"
            )}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl animate-fade-up animate-delay-200">
            {t(
              "Transformamos operações digitais de baixo desempenho em sistemas de conversão previsíveis e escaláveis.",
              "We transform underperforming digital operations into predictable, scalable conversion systems."
            )}
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-up animate-delay-300">
            <Link
              href="/contact"
              className="bg-[#D4841E] text-white font-bold px-8 py-4 text-sm tracking-wide hover:bg-[#B8711A] transition-colors"
            >
              {t("AGENDAR DIAGNÓSTICO GRATUITO", "BOOK FREE DIAGNOSIS")}
            </Link>
            <Link
              href="/services"
              className="border-2 border-foreground text-foreground font-bold px-8 py-4 text-sm tracking-wide hover:bg-foreground hover:text-white transition-colors"
            >
              {t("VER SERVIÇOS", "VIEW SERVICES")}
            </Link>
          </div>
        </div>
      </div>
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#D4841E]/5 to-transparent pointer-events-none hidden md:block" />
      <div className="absolute bottom-12 right-12 w-24 h-24 border-2 border-[#D4841E]/20 hidden md:block" />
      <div className="absolute bottom-24 right-24 w-16 h-16 bg-[#D4841E]/10 hidden md:block" />
    </section>
  );
}

function PainPointsSection() {
  const { t } = useLanguage();
  const pains = [
    {
      icon: "📉",
      title: t("Investimento sem Retorno", "Investment without Return"),
      desc: t(
        "Gasta em ads, ferramentas e equipa — mas os resultados não aparecem.",
        "Spending on ads, tools, and team — but results don't show."
      ),
    },
    {
      icon: "🔀",
      title: t("Ferramentas Desconectadas", "Disconnected Tools"),
      desc: t(
        "CRM, email, ads, site — tudo a funcionar em silos sem integração.",
        "CRM, email, ads, website — all working in silos without integration."
      ),
    },
    {
      icon: "📊",
      title: t("Dados Invisíveis", "Invisible Data"),
      desc: t(
        "Sem tracking adequado, não sabe o que funciona e o que desperdiça dinheiro.",
        "Without proper tracking, you don't know what works and what wastes money."
      ),
    },
    {
      icon: "⚙️",
      title: t("Processos Manuais", "Manual Processes"),
      desc: t(
        "Equipa presa em tarefas repetitivas que deveriam estar automatizadas.",
        "Team stuck on repetitive tasks that should be automated."
      ),
    },
  ];

  return (
    <section className="bg-[#F5F5F5] py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="accent-line mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {t("O Seu Digital Está Partido?", "Is Your Digital Broken?")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t(
              "Se algum destes cenários é familiar, está a perder dinheiro todos os dias.",
              "If any of these scenarios sound familiar, you're losing money every day."
            )}
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pains.map((pain, i) => (
            <div
              key={i}
              className="bg-white p-8 border-t-4 border-t-[#D4841E] hover:shadow-lg transition-shadow"
            >
              <span className="text-3xl mb-4 block">{pain.icon}</span>
              <h3 className="font-bold text-lg mb-2">{pain.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{pain.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesOverview() {
  const { t } = useLanguage();
  const services = [
    {
      num: "01",
      title: t("Reestruturação Digital", "Digital Restructuring"),
      desc: t(
        "Auditoria completa e redesenho da sua infraestrutura digital. Tracking, funis e automações corrigidos.",
        "Complete audit and redesign of your digital infrastructure. Tracking, funnels, and automations fixed."
      ),
      price: "€997",
    },
    {
      num: "02",
      title: t("Growth & Scale", "Growth & Scale"),
      desc: t(
        "Estratégia de crescimento com otimização contínua. Performance ads, CRO e automação avançada.",
        "Growth strategy with continuous optimization. Performance ads, CRO, and advanced automation."
      ),
      price: "€2.497",
    },
    {
      num: "03",
      title: t("Performance Partner", "Performance Partner"),
      desc: t(
        "Parceria dedicada com equipa completa. Gestão total do seu ecossistema digital com foco em ROI.",
        "Dedicated partnership with full team. Total management of your digital ecosystem focused on ROI."
      ),
      price: "€4.997+",
    },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-16">
          <div className="accent-line mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {t("Os Nossos Serviços", "Our Services")}
          </h2>
          <p className="text-muted-foreground max-w-xl">
            {t(
              "Três níveis de intervenção, desenhados para o estágio em que o seu negócio se encontra.",
              "Three intervention levels, designed for the stage your business is at."
            )}
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div
              key={i}
              className="border border-border p-8 hover:border-[#D4841E] transition-colors group"
            >
              <span className="text-[#D4841E] font-[var(--font-display)] font-bold text-5xl block mb-4">
                {s.num}
              </span>
              <h3 className="font-bold text-xl mb-3 group-hover:text-[#D4841E] transition-colors">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
              <div className="flex items-baseline gap-1">
                <span className="font-[var(--font-display)] font-bold text-2xl">{s.price}</span>
                <span className="text-muted-foreground text-sm">/{t("mês", "mo")}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-block border-2 border-foreground text-foreground font-bold px-8 py-4 text-sm tracking-wide hover:bg-foreground hover:text-white transition-colors"
          >
            {t("VER DETALHES COMPLETOS", "VIEW FULL DETAILS")}
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const { t } = useLanguage();
  const steps = [
    {
      num: "1",
      title: t("Auditoria", "Audit"),
      desc: t(
        "Diagnóstico completo do seu ecossistema digital. Identificamos fugas de conversão e oportunidades.",
        "Complete diagnosis of your digital ecosystem. We identify conversion leaks and opportunities."
      ),
    },
    {
      num: "2",
      title: t("Integração", "Integration"),
      desc: t(
        "Conectamos todas as ferramentas num sistema coeso. CRM, ads, email, analytics — tudo sincronizado.",
        "We connect all tools into a cohesive system. CRM, ads, email, analytics — all synchronized."
      ),
    },
    {
      num: "3",
      title: t("Otimização", "Optimization"),
      desc: t(
        "Otimização contínua baseada em dados. Testes A/B, CRO e refinamento de cada ponto de contacto.",
        "Continuous data-driven optimization. A/B testing, CRO, and refinement of every touchpoint."
      ),
    },
    {
      num: "4",
      title: t("Escala", "Scale"),
      desc: t(
        "Com o sistema validado, escalamos o investimento para multiplicar resultados de forma previsível.",
        "With the system validated, we scale investment to multiply results predictably."
      ),
    },
  ];

  return (
    <section className="bg-[#0A0A0A] text-white py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="accent-line mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {t("Método RDC", "RDC Method")}
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            {t(
              "Reestruturação Digital de Conversão — o nosso processo proprietário em 4 fases.",
              "Digital Conversion Restructuring — our proprietary 4-phase process."
            )}
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-0">
          {steps.map((step, i) => (
            <div
              key={i}
              className="relative p-8 border border-white/10 group hover:bg-white/5 transition-colors"
            >
              <span className="font-[var(--font-display)] font-bold text-6xl text-[#D4841E] block mb-4">
                {step.num}
              </span>
              <h3 className="font-bold text-lg mb-3">{step.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-6 text-[#D4841E] -translate-y-1/2 z-10">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const { t } = useLanguage();
  const stats = [
    { value: "150+", label: t("Projetos Entregues", "Projects Delivered") },
    { value: "3.2x", label: t("ROI Médio", "Average ROI") },
    { value: "97%", label: t("Taxa de Retenção", "Retention Rate") },
    { value: "30", label: t("Dias para Primeiros Resultados", "Days to First Results") },
  ];

  return (
    <section className="py-20 md:py-28 border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <span className="font-[var(--font-display)] font-bold text-[clamp(2.5rem,5vw,4rem)] text-[#D4841E] block leading-none">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground mt-2 block">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const { t } = useLanguage();
  const testimonials = [
    {
      quote: t(
        "Em 60 dias, a Re-Manage reestruturou toda a nossa operação digital. O custo por lead caiu 47% e as vendas online duplicaram.",
        "In 60 days, Re-Manage restructured our entire digital operation. Cost per lead dropped 47% and online sales doubled."
      ),
      name: "Miguel Santos",
      role: t("CEO, TechStore Portugal", "CEO, TechStore Portugal"),
    },
    {
      quote: t(
        "Finalmente temos visibilidade sobre o que funciona. O dashboard que implementaram deu-nos controlo total sobre o ROI.",
        "We finally have visibility on what works. The dashboard they implemented gave us total control over ROI."
      ),
      name: "Ana Rodrigues",
      role: t("Diretora Marketing, Clínica Saúde+", "Marketing Director, Clínica Saúde+"),
    },
    {
      quote: t(
        "A automação de processos que fizeram poupou-nos 20 horas por semana. A equipa agora foca-se no que importa.",
        "The process automation they built saved us 20 hours per week. The team now focuses on what matters."
      ),
      name: "João Ferreira",
      role: t("Fundador, GrowthBox", "Founder, GrowthBox"),
    },
  ];

  return (
    <section className="bg-[#F5F5F5] py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="accent-line mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {t("O Que Dizem os Nossos Clientes", "What Our Clients Say")}
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <div key={i} className="bg-white p-8 border-l-4 border-l-[#D4841E]">
              <svg className="w-8 h-8 text-[#D4841E]/30 mb-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-sm leading-relaxed mb-6">{test.quote}</p>
              <div>
                <p className="font-bold text-sm">{test.name}</p>
                <p className="text-xs text-muted-foreground">{test.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { t } = useLanguage();
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <div className="accent-line mx-auto mb-6" />
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 max-w-2xl mx-auto">
          {t(
            "Pronto para Reestruturar o Seu Digital?",
            "Ready to Restructure Your Digital?"
          )}
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10">
          {t(
            "Agende um diagnóstico gratuito de 30 minutos. Sem compromisso, sem pressão — apenas clareza sobre o estado real do seu digital.",
            "Book a free 30-minute diagnosis. No commitment, no pressure — just clarity on the real state of your digital."
          )}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/contact"
            className="bg-[#D4841E] text-white font-bold px-10 py-4 text-sm tracking-wide hover:bg-[#B8711A] transition-colors"
          >
            {t("AGENDAR DIAGNÓSTICO GRATUITO", "BOOK FREE DIAGNOSIS")}
          </Link>
          <a
            href="https://wa.me/351912345678"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-foreground text-foreground font-bold px-10 py-4 text-sm tracking-wide hover:bg-foreground hover:text-white transition-colors"
          >
            {t("CONTACTAR VIA WHATSAPP", "CONTACT VIA WHATSAPP")}
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout>
      <title>Re-Manage | Arquitetura de Conversão Digital</title>
      <meta name="description" content="Transformamos operações digitais de baixo desempenho em sistemas de conversão de alta performance." />
      <HeroSection />
      <PainPointsSection />
      <ServicesOverview />
      <ProcessSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
}
