"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO, WA_MESSAGES, getWhatsappLink } from "@/lib/constants";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { label: "Sobre Mim", href: "#sobre-mim" },
    { label: "Áreas de Atuação", href: "#tratamento" },
    { label: "Minha Forma de Cuidar", href: "#metodologia" },
    { label: "Diferenciais", href: "#diferenciais" },
    { label: "O Que Esperar", href: "#expectativas" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-100 bg-white/95 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1 sm:px-6 lg:px-8">
        {/* Brand Logo Only (2x Larger & Tightly Cropped) */}
        <Link href="#" className="flex items-center group py-0.5">
          <div className="relative h-14 sm:h-16 w-52 sm:w-64 shrink-0">
            <Image
              src="/logo_cropped.jpg"
              alt="Logo Edna Simeão Psicóloga"
              fill
              className="object-contain object-left group-hover:scale-105 transition-transform"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#1A1A1A] hover:text-[#B80065] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:flex items-center">
          <Button asChild size="default" variant="default">
            <a
              href={getWhatsappLink(WA_MESSAGES.hero)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Agendar Sessão</span>
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#1A1A1A] hover:text-[#B80065] focus:outline-none"
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-neutral-100 bg-white px-4 pt-2 pb-6 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3 pt-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#1A1A1A] hover:text-[#B80065] py-1 border-b border-neutral-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2">
            <Button asChild className="w-full justify-center" size="default">
              <a
                href={getWhatsappLink(WA_MESSAGES.hero)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Agendar no WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
