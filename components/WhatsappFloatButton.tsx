import * as React from "react";
import { MessageSquare } from "lucide-react";
import { WA_MESSAGES, getWhatsappLink } from "@/lib/constants";

export function WhatsappFloatButton() {
  return (
    <a
      href={getWhatsappLink(WA_MESSAGES.floating)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#764928] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#5c381e] active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#764928]/40 group"
      aria-label="Falar com a psicóloga Edna Simeão no WhatsApp"
    >
      <div className="relative flex items-center justify-center">
        <MessageSquare className="h-7 w-7 text-white fill-white/20 stroke-[2]" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
      </div>
    </a>
  );
}
