import { useState } from "react";
import { useLanguage } from "../hooks/use-language";
import { useAnalytics } from "../hooks/use-analytics";
import { Layout } from "../components/layout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Contact() {
  const { t } = useLanguage();
  const { trackEvent } = useAnalytics();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    trackEvent("contact_form_submitted");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <Layout>
      <title>{t("Contacto | Re-Manage", "Contact | Re-Manage")}</title>
      <meta name="description" content={t("Entre em contacto connosco.", "Get in touch with us.")} />

      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Left: Info */}
            <div>
              <div className="accent-line mb-8" />
              <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight mb-6">
                {t("Vamos Transformar o Seu Digital", "Let's Transform Your Digital")}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                {t(
                  "Preencha o formulário ou contacte-nos diretamente. Respondemos em menos de 24 horas.",
                  "Fill out the form or contact us directly. We respond within 24 hours."
                )}
              </p>

              {/* Contact info */}
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#D4841E]/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-[#D4841E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-1">Email</p>
                    <a href="mailto:info@re-manage.pt" className="text-muted-foreground text-sm hover:text-[#D4841E] transition-colors">
                      info@re-manage.pt
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#D4841E]/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-[#D4841E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-1">{t("Telefone", "Phone")}</p>
                    <a href="tel:+351912345678" className="text-muted-foreground text-sm hover:text-[#D4841E] transition-colors">
                      +351 912 345 678
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#25D366]/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-1">WhatsApp</p>
                    <a
                      href="https://wa.me/351912345678"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground text-sm hover:text-[#25D366] transition-colors"
                    >
                      {t("Enviar mensagem", "Send message")}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#D4841E]/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-[#D4841E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-1">{t("Localização", "Location")}</p>
                    <p className="text-muted-foreground text-sm">Lisboa, Portugal</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="bg-[#F5F5F5] p-8 md:p-12">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-[#D4841E] flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="square" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">
                    {t("Mensagem Enviada!", "Message Sent!")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t(
                      "Respondemos em menos de 24 horas. Fique atento ao email.",
                      "We'll respond within 24 hours. Keep an eye on your email."
                    )}
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold mb-2">
                    {t("Agende o Seu Diagnóstico", "Book Your Diagnosis")}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-8">
                    {t(
                      "Preencha o formulário e entraremos em contacto brevemente.",
                      "Fill out the form and we'll get back to you shortly."
                    )}
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-sm font-bold">
                          {t("Nome", "Name")} *
                        </Label>
                        <Input
                          id="name"
                          required
                          placeholder={t("O seu nome", "Your name")}
                          className="bg-white border-border h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-sm font-bold">
                          {t("Empresa", "Company")} *
                        </Label>
                        <Input
                          id="company"
                          required
                          placeholder={t("Nome da empresa", "Company name")}
                          className="bg-white border-border h-12"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-bold">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        placeholder="email@empresa.pt"
                        className="bg-white border-border h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-bold">
                        {t("Telefone", "Phone")}
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+351 912 345 678"
                        className="bg-white border-border h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service" className="text-sm font-bold">
                        {t("Serviço de Interesse", "Service of Interest")}
                      </Label>
                      <select
                        id="service"
                        className="flex h-12 w-full border border-border bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="">{t("Selecionar...", "Select...")}</option>
                        <option value="restructuring">{t("Reestruturação Digital (€997/mês)", "Digital Restructuring (€997/mo)")}</option>
                        <option value="growth">{t("Growth & Scale (€2.497/mês)", "Growth & Scale (€2,497/mo)")}</option>
                        <option value="partner">{t("Performance Partner (€4.997+/mês)", "Performance Partner (€4,997+/mo)")}</option>
                        <option value="diagnosis">{t("Diagnóstico Gratuito", "Free Diagnosis")}</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-bold">
                        {t("Mensagem", "Message")}
                      </Label>
                      <Textarea
                        id="message"
                        rows={4}
                        placeholder={t(
                          "Conte-nos sobre o seu negócio e desafios digitais...",
                          "Tell us about your business and digital challenges..."
                        )}
                        className="bg-white border-border"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#D4841E] text-white font-bold py-4 text-sm tracking-wide hover:bg-[#B8711A] transition-colors disabled:opacity-50"
                    >
                      {loading
                        ? t("A ENVIAR...", "SENDING...")
                        : t("ENVIAR MENSAGEM", "SEND MESSAGE")}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
