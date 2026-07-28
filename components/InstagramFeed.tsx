import * as React from "react";
import { Heart, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CONTACT_INFO } from "@/lib/constants";

export function InstagramFeed() {
  const posts = [
    {
      id: 1,
      title: "Sobrecarga Materna",
      subtitle: "Como identificar os sinais e encontrar momentos de pausa no cotidiano",
      tag: "Maternidade",
    },
    {
      id: 2,
      title: "Entendendo a Menopausa",
      subtitle: "As transformações emocionais e o fortalecimento da autoestima no climatério",
      tag: "Menopausa",
    },
    {
      id: 3,
      title: "Altas Habilidades",
      subtitle: "Mitos e verdades sobre a identificação e o acompanhamento psicológico",
      tag: "Superdotação",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#1A1A1A] text-white border-t border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto space-y-3">
          <Badge className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#B80065] text-white border-none shadow-md">
            Redes Sociais
          </Badge>
          <h2 className="font-poppins text-3xl font-extrabold text-white sm:text-4xl">
            Acompanhe o conteúdo no Instagram
          </h2>
          <p className="text-base text-[#CFCECC]">
            Reflexões diárias, dicas de saúde mental e esclarecimentos sobre psicoterapia.
          </p>
        </div>

        {/* Posts Grid - No hover effect */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {posts.map((post) => (
            <a
              key={post.id}
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square rounded-3xl bg-[#242424] p-6 border border-neutral-800 shadow-xl flex flex-col justify-between overflow-hidden text-left"
            >
              {/* Post Header */}
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-full bg-[#B80065] text-white flex items-center justify-center shadow-sm">
                  <InstagramIcon className="h-5 w-5" />
                </div>
                <Badge variant="brown" className="text-[10px]">
                  {post.tag}
                </Badge>
              </div>

              {/* Post Content */}
              <div className="space-y-2 relative z-10">
                <h3 className="font-poppins text-lg font-bold text-white leading-snug">
                  {post.title}
                </h3>
                <p className="text-xs text-[#CFCECC] line-clamp-3 leading-relaxed">
                  {post.subtitle}
                </p>
              </div>

              {/* Post Footer Interaction preview */}
              <div className="flex items-center justify-between border-t border-neutral-800 pt-3 text-xs text-[#B5ADAB]">
                <span className="font-semibold text-[#D6338C]">{CONTACT_INFO.instagramHandle}</span>
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-[#D6338C] fill-[#D6338C]/30" />
                  <MessageCircle className="h-4 w-4 text-[#B5ADAB]" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Profile CTA Button */}
        <div>
          <Button asChild size="lg" variant="outline" className="rounded-full border-neutral-700 bg-neutral-800 text-white hover:bg-[#B80065] hover:border-[#B80065] transition-colors">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <InstagramIcon className="h-5 w-5 text-white" />
              <span>Siga {CONTACT_INFO.instagramHandle} no Instagram</span>
            </a>
          </Button>
        </div>

      </div>
    </section>
  );
}
