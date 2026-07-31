import * as React from "react";
import Image from "next/image";
import { CheckCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CONTACT_INFO, ACADEMIC_BACKGROUND, WA_MESSAGES, getWhatsappLink } from "@/lib/constants";

export function AboutMe() {
  return (
    <section id="sobre-mim" className="bg-[#F8F7F5] py-16 sm:py-24 border-y border-neutral-200/60 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Desktop Left Column: Official Photo of Edna Simeão (IMG_0537.jpg - Hidden on mobile) */}
          <div className="lg:col-span-5 hidden lg:flex justify-center">
            <div className="relative w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden border border-neutral-200/80 shadow-xl bg-white">
              <Image
                src="/IMG_0537.jpg"
                alt="Edna Simeão Psicóloga Clínica"
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Main Column: Bio Content & Academic Credentials */}
          <div className="lg:col-span-7 space-y-6">
            
            <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
              Sobre a Profissional
            </Badge>

            <div>
              <h2 className="font-poppins text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
                Prazer, sou a Edna Simeão
              </h2>
              <p className="text-sm font-semibold text-[#B80065] mt-1">
                Psicóloga Clínica ({CONTACT_INFO.crp}) • 11 anos de experiência
              </p>
            </div>

            {/* Mobile Photo: Rendered directly below the title on mobile only */}
            <div className="block lg:hidden my-4 mx-auto w-full max-w-xs sm:max-w-sm">
              <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden border border-neutral-200/80 shadow-xl bg-white">
                <Image
                  src="/IMG_0537.jpg"
                  alt="Edna Simeão Psicóloga Clínica"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-[#3A3A3A] leading-relaxed">
              <p>
                Sou <strong className="text-[#1A1A1A]">Maria Edna Mota Simeão</strong>, psicóloga clínica com atuação fundamentada na Terapia Cognitivo-Comportamental (TCC). Há mais de 11 anos acompanho pessoas em diferentes fases da vida, ajudando-as a compreender seus pensamentos, emoções e comportamentos para construir uma vida mais saudável e coerente com seus valores.
              </p>
              <p>
                Ao longo da minha trajetória, encontrei um propósito muito claro: acolher mulheres que atravessam momentos de profundas transformações — como a maternidade, a perimenopausa e a menopausa — sem perder de vista sua história, sua identidade e seus relacionamentos.
              </p>
              <p>
                Também atuo na avaliação e acompanhamento de adolescentes e adultos com Altas Habilidades/Superdotação, bem como na orientação de suas famílias.
              </p>
            </div>

            {/* Academic Credentials List */}
            <div className="space-y-3 pt-4 border-t border-neutral-200">
              <h3 className="font-poppins text-sm font-bold uppercase tracking-wider text-[#B80065]">
                Formação Acadêmica & Qualificações
              </h3>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ACADEMIC_BACKGROUND.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base font-medium text-[#1A1A1A] bg-white p-3.5 sm:p-4 rounded-xl border border-neutral-200/90 shadow-sm">
                    <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-[#B80065] shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a
                  href={getWhatsappLink(WA_MESSAGES.about)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Entre em contato com a Edna</span>
                </a>
              </Button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
