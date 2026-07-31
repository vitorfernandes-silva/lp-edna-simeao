"use client";

import * as React from "react";
import { Sparkles, Quote, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WA_MESSAGES, getWhatsappLink } from "@/lib/constants";

export function Testimonials() {
  const expectations = [
    "compreender suas emoções;",
    "desenvolver novas estratégias;",
    "fortalecer sua autonomia;",
    "melhorar relacionamentos;",
    "aprender habilidades para lidar com ansiedade e estresse;",
    "construir mudanças consistentes.",
  ];

  return (
    <section id="expectativas" className="py-16 sm:py-24 bg-[#141414] text-white relative border-t border-neutral-800">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#B80065] text-white border-none shadow-md">
            Resultados do Acompanhamento
          </Badge>
          <h2 className="font-poppins text-3xl font-extrabold text-white sm:text-4xl">
            O que você pode esperar da terapia
          </h2>
          <p className="text-base text-[#CFCECC]">
            Um espaço seguro e estruturado para o seu desenvolvimento pessoal e emocional.
          </p>
        </div>

        {/* Expectation Items Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {expectations.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 p-5 rounded-2xl bg-[#1F1F1F] border border-neutral-800 shadow-md hover:border-[#B80065]/60 transition-all"
            >
              <div className="h-9 w-9 rounded-full bg-[#B80065]/20 text-[#FF65B2] flex items-center justify-center shrink-0">
                <Sparkles className="h-5 w-5" />
              </div>
              <p className="text-base sm:text-lg font-medium text-[#E5E5E5] capitalize-first">
                {item}
              </p>
            </div>
          ))}
        </div>

        {/* Highlighted Closing Quote */}
        <div className="mt-12 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#1F1F1F] via-[#2A1C24] to-[#1F1F1F] border border-[#B80065]/30 shadow-2xl relative overflow-hidden">
          <Quote className="h-12 w-12 text-[#B80065]/30 absolute top-4 left-4 -z-0" />
          <blockquote className="relative z-10 text-center space-y-4">
            <p className="font-poppins text-lg sm:text-2xl font-semibold text-white leading-relaxed italic max-w-3xl mx-auto">
              "Cuidar da saúde mental também é uma forma de cuidar da família. Quando uma mulher encontra espaço para compreender a si mesma, ela fortalece todas as áreas da sua vida."
            </p>
          </blockquote>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Button asChild size="lg" className="rounded-full px-8 py-6 text-base font-bold bg-[#B80065] hover:bg-[#990054] text-white shadow-xl">
            <a
              href={getWhatsappLink(WA_MESSAGES.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Agendar minha conversa inicial</span>
            </a>
          </Button>
        </div>

      </div>
    </section>
  );
}
