"use client";

import * as React from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Paciente M.S.",
      category: "Acompanhamento em Maternidade",
      time: "2 meses atrás",
      rating: 5,
      text: "O atendimento com a Edna me deu o suporte emocional que eu precisava no pós-parto. A escuta sem julgamentos fez toda a diferença para eu superar a ansiedade e a sobrecarga inicial.",
    },
    {
      id: 2,
      name: "Paciente R.C.",
      category: "Acompanhamento na Menopausa",
      time: "1 mês atrás",
      rating: 5,
      text: "Estava passando por um momento de muitas dúvidas com as mudanças da menopausa. Nas sessões com a Edna encontrei acolhimento e ferramentas práticas de TCC para reorganizar minha rotina e autoestima.",
    },
    {
      id: 3,
      name: "Mãe de Paciente A.L.",
      category: "Altas Habilidades / Superdotação",
      time: "3 meses atrás",
      rating: 5,
      text: "A orientação da Edna para entender as Altas Habilidades do meu filho foi esclarecedora. Hoje conseguimos lidar muito melhor com os desafios diários e promover o potencial dele.",
    },
  ];

  const [activeIndex, setActiveIndex] = React.useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="depoimentos" className="py-16 sm:py-24 bg-[#141414] text-white relative border-t border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#B80065] text-white border-none shadow-md">
            Depoimentos
          </Badge>
          <h2 className="font-poppins text-3xl font-extrabold text-white sm:text-4xl">
            O que dizem sobre o acompanhamento terapêutico
          </h2>
          <p className="text-base text-[#CFCECC]">
            Relatos de pacientes que vivenciaram o processo de acolhimento e transformação online.
          </p>
        </div>

        {/* Carousel / Cards Grid */}
        <div className="mt-12 max-w-4xl mx-auto">
          {/* Desktop Grid (3 cards) */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <Card key={item.id} className="flex flex-col justify-between border border-neutral-800 bg-[#1F1F1F] p-6 rounded-3xl shadow-xl">
                <CardContent className="p-0 space-y-4">
                  {/* Rating Stars & Time */}
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-[#B5ADAB]">{item.time}</span>
                  </div>

                  <Quote className="h-6 w-6 text-[#D6338C]/50" />

                  <p className="text-sm text-[#E5E5E5] leading-relaxed italic">
                    "{item.text}"
                  </p>
                </CardContent>

                <div className="pt-4 border-t border-neutral-800 mt-4">
                  <p className="font-poppins text-sm font-bold text-white">{item.name}</p>
                  <p className="text-xs text-[#D6338C] font-semibold">{item.category}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Mobile Interactive Single Card Carousel */}
          <div className="md:hidden">
            <Card className="border border-neutral-800 bg-[#1F1F1F] p-6 rounded-3xl relative shadow-xl">
              <CardContent className="p-0 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-[#B5ADAB]">{testimonials[activeIndex].time}</span>
                </div>

                <Quote className="h-8 w-8 text-[#D6338C]/50" />

                <p className="text-base text-[#E5E5E5] leading-relaxed italic">
                  "{testimonials[activeIndex].text}"
                </p>

                <div className="pt-4 border-t border-neutral-800">
                  <p className="font-poppins text-base font-bold text-white">
                    {testimonials[activeIndex].name}
                  </p>
                  <p className="text-xs text-[#D6338C] font-semibold">
                    {testimonials[activeIndex].category}
                  </p>
                </div>
              </CardContent>

              {/* Mobile Carousel Controls */}
              <div className="flex items-center justify-between pt-4">
                <button
                  onClick={prevTestimonial}
                  className="p-2 rounded-full bg-neutral-800 text-white border border-neutral-700 hover:bg-[#B80065] transition-colors"
                  aria-label="Depoimento anterior"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-xs font-semibold text-[#B5ADAB]">
                  {activeIndex + 1} de {testimonials.length}
                </span>
                <button
                  onClick={nextTestimonial}
                  className="p-2 rounded-full bg-neutral-800 text-white border border-neutral-700 hover:bg-[#B80065] transition-colors"
                  aria-label="Próximo depoimento"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </Card>
          </div>
        </div>

      </div>
    </section>
  );
}
