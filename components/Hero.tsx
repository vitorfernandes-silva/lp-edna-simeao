import * as React from "react";
import Image from "next/image";
import { MessageCircle, ShieldCheck, Video, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CONTACT_INFO, WA_MESSAGES, getWhatsappLink } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FEFEFE] lg:bg-white py-10 sm:py-20 lg:py-28 min-h-[500px] lg:min-h-[850px] xl:min-h-[920px] flex items-center">
      {/* Desktop Background Image (Hidden on mobile) */}
      <div className="absolute inset-0 z-0 hidden lg:block">
        <Image
          src="/bg-edna-01.png"
          alt="Background Edna Simeão"
          fill
          priority
          className="object-cover object-right"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Badges, Mobile Photo, Headline, Description & CTA */}
          <div className="lg:col-span-7 space-y-5 lg:space-y-8 text-center lg:text-left">
            
            {/* 1. Trust Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5">
              <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                <Clock className="h-3.5 w-3.5 text-white" />
                <span>11 anos de experiência</span>
              </Badge>
              <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                <Video className="h-3.5 w-3.5 text-white" />
                <span>Atendimento 100% Online</span>
              </Badge>
              <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-white" />
                <span>{CONTACT_INFO.crp}</span>
              </Badge>
            </div>

            {/* 2. Mobile Photo (Below Badges and Above Headline on Mobile Only - 1:1 Aspect Ratio) */}
            <div className="block lg:hidden my-4 mx-auto w-full max-w-[280px] sm:max-w-xs">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-lg border-2 border-white/80 bg-white">
                <Image
                  src="/bg-edna-mobile.png"
                  alt="Edna Simeão Psicóloga"
                  fill
                  priority
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* 3. Main Headline */}
            <h1 className="font-poppins text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl lg:text-5xl xl:text-6xl lg:leading-[1.12] xl:leading-[1.12]">
              Transforme autoconhecimento em{" "}
              <span className="text-[#B80065]">
                equilíbrio emocional
              </span>
              {" "}e vida com propósito
            </h1>

            {/* 4. Subheadline detailing core transformation and target audiences */}
            <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-[#3A3A3A] leading-relaxed lg:leading-relaxed max-w-2xl xl:max-w-3xl mx-auto lg:mx-0 font-medium">
              Acolhimento especializado na <strong className="text-[#1A1A1A]">Saúde Mental da Mulher</strong> (da gravidez e pós-parto à menopausa), no suporte a jovens e adultos com <strong className="text-[#1A1A1A]">Altas Habilidades / Superdotação</strong> e em <strong className="text-[#1A1A1A]">Orientação Parental</strong>.
            </p>

            {/* 5. Primary CTA button */}
            <div className="pt-2 sm:pt-3 flex justify-center lg:justify-start">
              <Button asChild className="w-full sm:w-auto h-12 sm:h-14 lg:h-16 px-8 lg:px-10 text-base sm:text-lg lg:text-xl font-bold rounded-full shadow-2xl hover:scale-105 transition-all">
                <a
                  href={getWhatsappLink(WA_MESSAGES.hero)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3"
                >
                  <MessageCircle className="h-5 w-5 lg:h-6 lg:w-6 fill-current" />
                  <span>Agende sua Sessão</span>
                </a>
              </Button>
            </div>

          </div>

          {/* Right Column: Empty column reserved for desktop background image */}
          <div className="lg:col-span-5 hidden lg:block" />

        </div>
      </div>
    </section>
  );
}
