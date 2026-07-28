import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Heart } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { CONTACT_INFO, WA_MESSAGES, getWhatsappLink } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-white border-t border-neutral-800 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-neutral-800 pb-8">
          
          {/* Brand Info & Large Logo */}
          <div className="md:col-span-6 space-y-3 text-center md:text-left">
            <div className="relative h-20 w-64 mx-auto md:mx-0 bg-white p-2 rounded-xl shadow-sm">
              <Image
                src="/logo_cropped.jpg"
                alt="Logo Edna Simeão Psicóloga"
                fill
                className="object-contain p-1"
              />
            </div>
            <p className="text-xs text-[#CFCECC]">
              {CONTACT_INFO.title} • <span className="text-[#D6338C] font-semibold">{CONTACT_INFO.crp}</span>
            </p>
            <p className="text-xs text-[#B5ADAB] max-w-md">
              Apoio psicológico 100% online na Saúde Mental da Mulher, Altas Habilidades / Superdotação e Orientação Parental. 11 anos de experiência em TCC.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 flex flex-col space-y-2 text-center md:text-left text-xs text-[#CFCECC]">
            <Link href="#tratamento" className="hover:text-white transition-colors">O Tratamento</Link>
            <Link href="#sobre-mim" className="hover:text-white transition-colors">Sobre Mim</Link>
            <Link href="#depoimentos" className="hover:text-white transition-colors">Depoimentos</Link>
            <Link href="#faq" className="hover:text-white transition-colors">Perguntas Frequentes</Link>
            <Link href="#localizacao" className="hover:text-white transition-colors">Localização</Link>
          </div>

          {/* Social Icons */}
          <div className="md:col-span-3 flex justify-center md:justify-end gap-4">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 rounded-full bg-neutral-800 text-white hover:bg-[#B80065] flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={getWhatsappLink(WA_MESSAGES.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 rounded-full bg-neutral-800 text-white hover:bg-[#25D366] flex items-center justify-center transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#B5ADAB] gap-4 text-center sm:text-left">
          <p>© {currentYear} Edna Simeão. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors underline">
              Política de Privacidade
            </a>
            <span>•</span>
            <span className="flex items-center gap-1 text-[11px]">
              Feito com <Heart className="h-3 w-3 text-[#B80065] fill-current inline" /> para o bem-estar
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
