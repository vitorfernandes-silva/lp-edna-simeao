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
      badge: "Gravidez ao Climatério",
      icon: HeartHandshake,
      description:
        "Suporte acolhedor em momentos decisivos da vida feminina, cobrindo a gestação, o puerpério (pós-parto), a sobrecarga materna e as transformações emocionais da perimenopausa e menopausa.",
      details: [
        "Psicologia perinatal: acompanhamento na gestação e puerpério",
        "Manejando sobrecarga materna e ressignificação de papéis",
        "Acolhimento nas oscilações de humor e autoestima na menopausa",
      ],
    },
    {
      id: "altas-habilidades-adultos",
      title: "Altas Habilidades / Superdotação",
      badge: "Identificação Tardia (18 a 50 anos)",
      icon: Brain,
      description:
        "Atendimento especializado para jovens (18 a 25 anos) e adultos (26 a 50 anos) que tiveram identificação tardia de AH/SD ou buscam compreender seu funcionamento cognitivo e emocional.",
      details: [
        "Compreensão do perfil cognitivo e intensidade emocional",
        "Manejando a hipersensibilidade e a sensação de inadequação",
        "Desenvolvimento de estratégias de vida com autenticidade",
      ],
    },
    {
      id: "orientacao-parental",
      title: "Orientação Parental em AH/SD",
      badge: "Suporte à Família",
      icon: Users,
      description:
        "Direcionamento para pais que possuem filhos com Altas Habilidades / Superdotação e desejam entender como lidar com os desafios educacionais, comportamentais e emocionais no dia a dia.",
      details: [
        "Estratégias práticas para o cotidiano familiar e escolar",
        "Manejando a dupla excepcionalidade e desafios de sociabilização",
        "Construção de um ambiente de desenvolvimento saudável",
      ],
    },
  ];

  return (
    <section id="tratamento" className="bg-[#F8F7F5] py-16 sm:py-24 border-y border-neutral-200/60 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
            Áreas de Atendimento
          </Badge>
          <h2 className="font-poppins text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
            Essa terapia é para você que busca acolhimento e especialização
          </h2>
          <p className="text-base text-[#4A4A4A] leading-relaxed">
            Com 11 anos de prática clínica, o acompanhamento é estruturado de forma ética e personalizada para atender demandas específicas com base científica.
          </p>
        </div>

        {/* 3 Grid Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialtiesList.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden border border-neutral-200/80 bg-white p-2 shadow-lg rounded-3xl hover:shadow-xl transition-all duration-300"
              >
                <div className="p-6">
                  {/* Card Icon Header */}
                  <div className="flex items-center justify-between">
                    <div className="h-14 w-14 rounded-2xl bg-[#B80065] text-white flex items-center justify-center shadow-md">
                      <Icon className="h-7 w-7 stroke-[1.75]" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <CardHeader className="px-0 pt-6 pb-2">
                    <CardTitle className="text-xl text-[#1A1A1A] font-bold">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="px-0 py-2">
                    <p className="text-base sm:text-lg text-[#3A3A3A] leading-relaxed mb-5 font-normal">
                      {item.description}
                    </p>

                    {/* Bullet list of topics */}
                    <ul className="space-y-2.5 border-t border-neutral-100 pt-4">
                      {item.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#1A1A1A] font-medium">
                          <span className="h-2 w-2 rounded-full bg-[#B80065] mt-1.5 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>

                {/* Card Action Link */}
                <div className="p-6 pt-0">
                  <a
                    href={getWhatsappLink(WA_MESSAGES.specialties)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between rounded-xl bg-[#B80065] text-white px-4 py-3 text-xs font-bold shadow-sm hover:bg-[#990054] transition-all group/btn"
                  >
                    <span>Saiba como agendar sua consulta</span>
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
