import * as React from "react";
import { HeartHandshake, Sparkles, Brain, Users, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WA_MESSAGES, getWhatsappLink } from "@/lib/constants";

export function Specialties() {
  const specialtiesList = [
    {
      id: "saude-mulher",
      title: "Saúde Mental da Mulher",
      badge: "Cuidado & Acolhimento",
      icon: HeartHandshake,
      details: [
        "Ansiedade",
        "Estresse",
        "Maternidade",
        "Pós-parto",
        "Perimenopausa",
        "Menopausa",
        "Autoestima",
        "Burnout",
        "Relacionamentos",
      ],
    },
    {
      id: "altas-habilidades",
      title: "Altas Habilidades e Superdotação",
      badge: "Atendimento Especializado",
      icon: Brain,
      details: [
        "Avaliação clínica",
        "Acompanhamento psicológico",
        "Orientação aos pais",
        "Jovens",
        "Adultos",
      ],
    },
  ];

  return (
    <section id="tratamento" className="bg-[#F8F7F5] py-16 sm:py-24 border-y border-neutral-200/60 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
            Áreas de Atuação
          </Badge>
          <h2 className="font-poppins text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
            Como posso te ajudar
          </h2>
          <p className="text-base text-[#4A4A4A] leading-relaxed">
            Atendimento psicológico direcionado e embasado em evidências para o seu momento de vida.
          </p>
        </div>

        {/* 2 Main Grid Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {specialtiesList.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden border border-neutral-200/80 bg-white p-4 sm:p-6 shadow-lg rounded-3xl hover:shadow-xl transition-all duration-300"
              >
                <div>
                  {/* Card Icon & Badge */}
                  <div className="flex items-center justify-between">
                    <div className="h-14 w-14 rounded-2xl bg-[#B80065] text-white flex items-center justify-center shadow-md">
                      <Icon className="h-7 w-7 stroke-[1.75]" />
                    </div>
                    <Badge variant="brown" className="px-3 py-1 text-xs font-semibold">
                      {item.badge}
                    </Badge>
                  </div>

                  {/* Title */}
                  <CardHeader className="px-0 pt-6 pb-4">
                    <CardTitle className="text-2xl text-[#1A1A1A] font-extrabold">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  
                  {/* List of items */}
                  <CardContent className="px-0 py-2">
                    <div className="flex flex-wrap gap-2.5 pt-2">
                      {item.details.map((detail, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF6F8] text-[#1A1A1A] text-sm font-semibold border border-[#F2D9E6] shadow-2xs hover:bg-[#F2D9E6]/50 transition-colors"
                        >
                          <Sparkles className="h-4 w-4 text-[#B80065] shrink-0" />
                          <span>{detail}</span>
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </div>

                {/* Card Action Link */}
                <div className="pt-8">
                  <a
                    href={getWhatsappLink(WA_MESSAGES.specialties)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between rounded-xl bg-[#B80065] text-white px-5 py-3.5 text-sm font-bold shadow-sm hover:bg-[#990054] transition-all group/btn"
                  >
                    <span>Agendar atendimento para {item.title.split(' ')[0]}</span>
                    <ArrowRight className="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
}
