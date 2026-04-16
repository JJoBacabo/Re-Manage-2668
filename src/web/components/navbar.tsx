import { Link, useLocation } from "wouter";
import { useLanguage } from "../hooks/use-language";
import { useState } from "react";

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: t("Início", "Home") },
    { href: "/services", label: t("Serviços", "Services") },
    { href: "/pricing", label: t("Preços", "Pricing") },
    { href: "/about", label: t("Sobre", "About") },
    { href: "/contact", label: t("Contacto", "Contact") },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#D4841E] flex items-center justify-center">
            <span className="text-white font-bold text-sm font-[var(--font-display)]">R</span>
          </div>
          <span className="font-[var(--font-display)] font-bold text-lg tracking-tight">
            Re-Manage
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-[#D4841E] ${
                location === link.href ? "text-[#D4841E]" : "text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Lang switch + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => setLang(lang === "pt" ? "en" : "pt")}
            className="text-xs font-bold tracking-wider uppercase border border-border px-3 py-1.5 hover:border-[#D4841E] hover:text-[#D4841E] transition-colors"
          >
            {lang === "pt" ? "EN" : "PT"}
          </button>
          <Link
            href="/contact"
            className="bg-[#D4841E] text-white text-sm font-bold px-5 py-2 hover:bg-[#B8711A] transition-colors tracking-wide"
          >
            {t("Fale Connosco", "Get in Touch")}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`w-6 h-0.5 bg-foreground transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-0.5 bg-foreground transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-foreground transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-white px-6 py-4 space-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block text-sm font-medium py-2 ${
                location === link.href ? "text-[#D4841E]" : "text-foreground"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-3 pt-3 border-t border-border">
            <button
              onClick={() => setLang(lang === "pt" ? "en" : "pt")}
              className="text-xs font-bold tracking-wider uppercase border border-border px-3 py-1.5"
            >
              {lang === "pt" ? "EN" : "PT"}
            </button>
            <Link
              href="/contact"
              className="bg-[#D4841E] text-white text-sm font-bold px-5 py-2"
              onClick={() => setMenuOpen(false)}
            >
              {t("Fale Connosco", "Get in Touch")}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
