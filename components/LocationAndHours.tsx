import * as React from "react";
import { MapPin, Clock, Star, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CONTACT_INFO, OPENING_HOURS } from "@/lib/constants";

export function LocationAndHours() {
  const mapsEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3688.084478330777!2d-47.3820297!3d-22.350417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c870c53d100001%3A0x0!2sR.%20Mogi-Mirim%2C%20106%20-%20Centro%2C%20Araras%20-%20SP%2C%2013600-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr`;

  return (
    <section id="localizacao" className="py-16 sm:py-24 bg-white relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <Badge variant="brown" className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
            Localização & Credibilidade
          </Badge>
          <h2 className="font-poppins text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
            Atendimento Online com Registro Profissional
          </h2>
          <p className="text-base text-[#4A4A4A]">
            Sede administrativa em Araras, SP com abrangência de atendimento online para todo o Brasil.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Address, Opening Hours & Google Review Cards in DARK THEME */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address & CRP Card (Dark Theme) */}
            <Card className="border border-neutral-800 bg-[#1F1F1F] p-6 rounded-3xl space-y-4 shadow-xl text-white">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-2xl bg-[#B80065]/20 text-[#D6338C] flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-poppins text-lg font-bold text-white">Endereço de Referência</h3>
                  <p className="text-sm text-[#CFCECC] leading-relaxed">
                    {CONTACT_INFO.address}
                  </p>
                  <p className="text-xs font-semibold text-[#D6338C]">
                    {CONTACT_INFO.crp}
                  </p>
                </div>
              </div>
            </Card>

            {/* Opening Hours Table Card (Dark Theme) */}
            <Card className="border border-neutral-800 bg-[#1F1F1F] p-6 rounded-3xl space-y-4 shadow-xl text-white">
              <div className="flex items-center gap-3 border-b border-neutral-800 pb-4">
                <Clock className="h-5 w-5 text-[#D6338C]" />
                <h3 className="font-poppins text-base font-bold text-white">Horário de Atendimento</h3>
              </div>
              <ul className="space-y-2 text-xs">
                {OPENING_HOURS.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex justify-between items-center py-1 border-b border-neutral-800/60 last:border-none"
                  >
                    <span className="text-[#E0E0E0] font-medium">{item.day}</span>
                    <span
                      className={`font-semibold ${
                        item.hours === "Fechado" ? "text-[#B5ADAB]" : "text-[#D6338C]"
                      }`}
                    >
                      {item.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Google Reviews Card (Dark Theme, Enlarged Title) */}
            <Card className="border border-neutral-800 bg-gradient-to-br from-[#2A2A2A] via-[#242424] to-[#1F1F1F] p-6 rounded-3xl space-y-4 text-center shadow-2xl text-white">
              <div className="flex justify-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-current" />
                ))}
              </div>
              <div>
                <h3 className="font-poppins text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Avaliações no Google
                </h3>
                <p className="text-xs sm:text-sm text-[#CFCECC] mt-1.5 leading-relaxed">
                  Confira as avaliações no perfil oficial ou deixe o seu relato.
                </p>
              </div>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Button asChild size="sm" variant="default" className="w-full bg-[#B80065] hover:bg-[#990054] text-white">
                  <a
                    href={CONTACT_INFO.googleBusinessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <Star className="h-4 w-4 fill-current" />
                    <span>Avaliar no Google</span>
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline" className="w-full border-neutral-700 bg-neutral-800 text-white hover:bg-neutral-700">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Ver no Maps</span>
                  </a>
                </Button>
              </div>
            </Card>

          </div>

          {/* Right Column: Google Maps Embed Frame */}
          <div className="lg:col-span-7 h-full min-h-[400px]">
            <div className="h-full w-full rounded-3xl overflow-hidden border border-neutral-200 shadow-md relative min-h-[420px] bg-white">
              <iframe
                title="Mapa de Localização - Edna Simeão Psicóloga"
                src={mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "420px" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full rounded-3xl"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
