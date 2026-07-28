import * as React from "react";
import Image from "next/image";
import { MessageCircle, FileCheck, Layers, Heart, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WA_MESSAGES, getWhatsappLink } from "@/lib/constants";

export function Methodology() {
  const steps = [
    {
      icon: FileCheck,
      title: "1. Avaliação Inicial Qualificada",
      description: "Mapeamento aprofundado do histórico de vida, demandas atuais e objetivos com a psicoterapia.",
    },
    {
      icon: Layers,
      title: "2. Plano Terapêutico Individual",
      description: "Estruturação de um percurso sob medida com foco na TCC e nas particularidades de cada fase ou perfil cognitivo.",
    },
    {
      icon: Heart,
      title: "3. Prática Baseada em Evidências",
      description: "Aplicação de técnicas validadas pela ciência para ressignificação de padrões e fortalecimento da saúde mental.",
    },
    {
      icon: LineChart,
      title: "4. Autonomia & Evolução Contínua",
      description: "Desenvolvimento de habilidades emocionais duradouras para relações mais saudáveis e vivência com propósito.",
    },
  ];

  return (
    <section className="bg-[#F8F7F5] py-16 sm:py-24 border-y border-neutral-200/60 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Methodology & Credibility */}
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
              Metodologia & Rigor Clínico
            </Badge>

            <h2 className="font-poppins text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl leading-tight">
              Venha conhecer a estrutura do trabalho terapêutico
            </h2>

            {/* Mobile Photo: Rendered directly below the title on mobile only */}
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

            <p className="text-base text-[#4A4A4A] leading-relaxed">
              Com <strong className="text-[#1A1A1A]">11 anos de experiência como psicóloga clínica</strong>, meu trabalho une a objetividade da <strong className="text-[#1A1A1A]">Terapia Cognitivo-Comportamental (TCC)</strong> ao acolhimento humanizado da Psicologia Perinatal e da especialização em Altas Habilidades.
            </p>

            {/* Steps grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={idx} className="rounded-2xl border border-neutral-200/80 bg-[#FFFFFF] p-5 space-y-2.5 shadow-sm">
                    <div className="flex items-center gap-2.5 text-[#B80065]">
                      <Icon className="h-6 w-6 shrink-0" />
                      <h3 className="font-poppins text-base sm:text-lg font-bold text-[#1A1A1A]">{step.title}</h3>
                    </div>
                    <p className="text-sm sm:text-base text-[#3A3A3A] leading-relaxed font-normal">{step.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Secondary CTA */}
            <div className="pt-4">
              <Button asChild size="lg" variant="default">
                <a
                  href={getWhatsappLink(WA_MESSAGES.methodology)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Agende sua consulta online</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Right Column: Desktop Photo (IMG_0576.jpg - Hidden on mobile) */}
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
      </div>
    </section>
  );
}
