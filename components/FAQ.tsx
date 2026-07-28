import * as React from "react";
import { HelpCircle, MessageCircle, AlertCircle } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WA_MESSAGES, getWhatsappLink } from "@/lib/constants";

export function FAQ() {
  const faqList = [
    {
      id: "faq-1",
      question: "Como funciona a primeira sessão de acolhimento?",
      answer:
        "A primeira sessão é um momento dedicado à escuta atenta da sua história e demandas atuais. Compreendemos seus objetivos, avaliamos seu momento de vida (seja na saúde da mulher, em Altas Habilidades ou na orientação parental) e definimos juntos o plano de sessões.",
    },
    {
      id: "faq-2",
      question: "Quais casos NÃO são atendidos neste consultório?",
      isHighlight: true,
      answer:
        "Para garantir o máximo rigor e foco nas minhas especialidades clínicas, este consultório não realiza atendimento para casos de dependência química, autismo e transtornos de personalidade. Para essas demandas, recomenda-se o encaminhamento a profissionais e equipes com foco exclusivo nessas áreas.",
    },
    {
      id: "faq-3",
      question: "Como funciona o atendimento a pessoas com Altas Habilidades / Superdotação?",
      answer:
        "Atendo jovens (18 a 25 anos) e adultos (26 a 50 anos) que tiveram identificação tardia de AH/SD, além de pais que buscam Orientação Parental para compreender e apoiar o desenvolvimento de seus filhos. O foco é trabalhar o autoconhecimento, a intensidade emocional e a construção de rotinas autênticas.",
    },
    {
      id: "faq-4",
      question: "O atendimento é 100% online?",
      answer:
        "Sim. Todas as sessões são conduzidas por videochamada individual em ambiente virtual seguro, com total sigilo profissional. Você pode realizar suas consultas no conforto do seu espaço de qualquer lugar do Brasil ou do exterior.",
    },
    {
      id: "faq-5",
      question: "Quanto tempo dura o processo terapêutico?",
      answer:
        "A duração varia conforme os objetivos de cada pessoa. Baseada na Terapia Cognitivo-Comportamental (TCC), a prática busca desenvolver autonomia e ferramentas emocionais práticas, com reavaliações periódicas do progresso.",
    },
    {
      id: "faq-6",
      question: "Como faço para agendar uma consulta?",
      answer:
        "O agendamento é simples e direto via WhatsApp. Basta clicar nos botões de contato nesta página para verificar os horários disponíveis e tirar dúvidas iniciais antes da primeira sessão.",
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white relative">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
            Tire Suas Dúvidas
          </Badge>
          <h2 className="font-poppins text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
            Tire suas dúvidas antes de agendar
          </h2>
          <p className="text-base text-[#4A4A4A]">
            Informações claras sobre o formato de atendimento, públicos atendidos e direcionamento clínico.
          </p>
        </div>

        {/* Accordion Component with Black Gradient Card */}
        <div className="bg-gradient-to-b from-[#1F1F1F] via-[#1A1A1A] to-[#121212] rounded-3xl p-5 sm:p-8 border border-neutral-800 shadow-2xl text-white">
          <Accordion className="border-none divide-neutral-800">
            {faqList.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="border-b border-neutral-800/80 last:border-none">
                <AccordionTrigger className="hover:no-underline text-white hover:text-[#FF7BBF]">
                  <div className="flex items-center gap-3">
                    {item.isHighlight ? (
                      <AlertCircle className="h-5 w-5 text-[#FF65B2] shrink-0" />
                    ) : (
                      <HelpCircle className="h-5 w-5 text-[#D6338C] shrink-0" />
                    )}
                    <span className={item.isHighlight ? "text-[#FF65B2] font-bold" : "text-white font-semibold"}>
                      {item.question}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pl-8 text-[#E0E0E0] text-base leading-relaxed font-normal">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Doubt CTA Box */}
        <div className="mt-8 rounded-2xl bg-[#1A1A1A] p-6 text-center space-y-4 border border-neutral-800 text-white shadow-xl">
          <h3 className="font-poppins text-lg font-bold text-white">
            Tem alguma outra dúvida sobre o atendimento?
          </h3>
          <p className="text-sm text-[#CFCECC]">
            Entre em contato diretamente com a psicóloga Edna Simeão pelo WhatsApp para verificar se o seu momento de vida se enquadra na proposta de trabalho.
          </p>
          <Button asChild size="default" variant="default">
            <a
              href={getWhatsappLink(WA_MESSAGES.faq)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 mx-auto inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Tirar dúvida no WhatsApp</span>
            </a>
          </Button>
        </div>

      </div>
    </section>
  );
}
