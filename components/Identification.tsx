import * as React from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WA_MESSAGES, getWhatsappLink } from "@/lib/constants";

export function Identification() {
  const items = [
    "Seu corpo mudou e suas emoções também.",
    "Você sente que perdeu um pouco de quem era.",
    "A ansiedade aumentou.",
    "Dorme mal.",
    "Vive sobrecarregada tentando cuidar de todos.",
    "Descobriu recentemente as Altas Habilidades e está tentando compreender sua própria história.",
  ];

  return (
    <section id="identificacao" className="bg-[#FAF8F5] py-16 sm:py-24 border-y border-neutral-200/70 relative">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
            Identificação
          </Badge>
          <h2 className="font-poppins text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
            Talvez você esteja vivendo algo assim...
          </h2>
          <p className="text-base text-[#4A4A4A]">
            Se você se identifica com algum desses pontos, saiba que é possível encontrar caminhos de acolhimento e equilíbrio.
          </p>
        </div>

        {/* List of situations */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="h-9 w-9 rounded-full bg-[#FCE8F3] text-[#B80065] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="h-5 w-5 stroke-[2.5]" />
              </div>
              <p className="text-base sm:text-lg font-medium text-[#262626] leading-snug">
                {item}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Button asChild size="lg" className="rounded-full px-8 py-6 text-base font-bold shadow-lg">
            <a
              href={getWhatsappLink(WA_MESSAGES.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Quero conversar sobre o meu momento</span>
            </a>
          </Button>
        </div>

      </div>
    </section>
  );
}
