import { Link } from "wouter";
import { useLanguage } from "../hooks/use-language";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#D4841E] flex items-center justify-center">
                <span className="text-white font-bold text-sm font-[var(--font-display)]">R</span>
              </div>
              <span className="font-[var(--font-display)] font-bold text-lg tracking-tight">
                Re-Manage
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-md">
              {t(
                "Arquitetura de Conversão Digital de Alta Performance. Transformamos operações digitais de baixo desempenho em sistemas que convertem.",
                "High-Performance Digital Conversion Architecture. We transform underperforming digital operations into systems that convert."
              )}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-[var(--font-display)] font-bold text-sm uppercase tracking-wider mb-4 text-[#D4841E]">
              {t("Navegação", "Navigation")}
            </h4>
            <div className="space-y-2">
              {[
                { href: "/services", label: t("Serviços", "Services") },
                { href: "/pricing", label: t("Preços", "Pricing") },
                { href: "/about", label: t("Sobre", "About") },
                { href: "/contact", label: t("Contacto", "Contact") },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-white/60 hover:text-[#D4841E] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-[var(--font-display)] font-bold text-sm uppercase tracking-wider mb-4 text-[#D4841E]">
              {t("Contacto", "Contact")}
            </h4>
            <div className="space-y-2 text-sm text-white/60">
              <p>info@re-manage.pt</p>
              <p>+351 912 345 678</p>
              <p>Lisboa, Portugal</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Re-Manage. {t("Todos os direitos reservados.", "All rights reserved.")}
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/40 hover:text-[#D4841E] transition-colors">
              {t("Política de Privacidade", "Privacy Policy")}
            </a>
            <a href="#" className="text-xs text-white/40 hover:text-[#D4841E] transition-colors">
              {t("Termos de Serviço", "Terms of Service")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
