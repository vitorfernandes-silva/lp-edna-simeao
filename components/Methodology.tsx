import * as React from "react";
import Image from "next/image";
import { MessageCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WA_MESSAGES, getWhatsappLink } from "@/lib/constants";

export function Methodology() {
  const differentials = [
    "Escuta acolhedora",
    "Psicoterapia baseada em evidências",
    "Plano terapêutico individualizado",
    "Psicoeducação para compreender o que está acontecendo",
    "Estratégias práticas para o dia a dia",
    "Atendimento online para todo o Brasil e brasileiros no exterior",
  ];

  return (
    <section id="metodologia" className="bg-[#FAF8F5] py-16 sm:py-24 border-y border-neutral-200/60 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* PART 1: Section 5 - Minha forma de cuidar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text for Minha forma de cuidar */}
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
              Filosofia de Trabalho
            </Badge>

            <h2 className="font-poppins text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl leading-tight">
              Minha forma de cuidar
            </h2>

            {/* Mobile Photo */}
            <div className="block lg:hidden my-4 mx-auto w-full max-w-xs sm:max-w-sm">
              <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden border border-neutral-200/80 shadow-xl bg-white">
                <Image
                  src="/IMG_0576.jpg"
                  alt="Edna Simeão Psicóloga Clínica"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-[#3A3A3A] leading-relaxed">
              <p>
                Acredito que compreender o que acontece com você já é o primeiro passo para a mudança.
              </p>
              <p>
                No processo terapêutico, procuro unir acolhimento, conhecimento científico e estratégias práticas para que cada sessão faça sentido na sua vida cotidiana.
              </p>
              <p>
                Meu objetivo não é oferecer respostas prontas, mas ajudá-la a construir recursos para enfrentar os desafios presentes e futuros com mais autonomia.
              </p>
            </div>
          </div>

          {/* Right Column: Desktop Photo */}
          <div className="lg:col-span-5 hidden lg:flex justify-center">
            <div className="relative w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden border border-neutral-200/80 shadow-xl bg-white">
              <Image
                src="/IMG_0576.jpg"
                alt="Edna Simeão Psicóloga Clínica"
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>

        {/* PART 2: Section 6 - O que você encontra no meu atendimento */}
        <div id="diferenciais" className="mt-20 pt-16 border-t border-neutral-200/80">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
              Diferenciais
            </Badge>
            <h2 className="font-poppins text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
              O que você encontra no meu atendimento
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {differentials.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3.5 p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-8 w-8 rounded-full bg-[#B80065] text-white flex items-center justify-center shrink-0">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <span className="text-base font-semibold text-[#1A1A1A]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg" className="rounded-full px-8 py-6 text-base font-bold shadow-lg">
              <a
                href={getWhatsappLink(WA_MESSAGES.methodology)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Agendar uma conversa pelo WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}
