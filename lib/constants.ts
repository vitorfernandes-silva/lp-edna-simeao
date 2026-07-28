export const CONTACT_INFO = {
  name: "Edna Simeão",
  title: "Psicóloga Clínica",
  crp: "CRP 06/128605",
  yearsExperience: "11 anos de atuação clínica",
  phone: "+55 19 99988-0374",
  phoneRaw: "5519999880374",
  address: "R. Mogi-Mirim, 106 - Centro, Araras - SP, 13600-000",
  googleBusinessUrl: "https://share.google/Iz6mpDM969eGouZO0",
  instagramUrl: "https://www.instagram.com/ednasimeao/",
  instagramHandle: "@ednasimeao",
};

export const TRANSFORMATION_STATEMENT = 
  "Acolho mulheres que atravessam a maternidade e a menopausa, assim como pessoas com Altas Habilidades, para transformar autoconhecimento em equilíbrio emocional, relações mais saudáveis e uma vida vivida com autenticidade e propósito.";

export const ACADEMIC_BACKGROUND = [
  "Graduação em Psicologia pela Faculdade Evangélica do Paraná",
  "11 anos de atuação como Psicóloga Clínica",
  "Aperfeiçoamento em Psicologia Perinatal e Parentalidade",
  "Formação e Pós-Graduação em Terapia Cognitivo-Comportamental (TCC)",
  "Pós-Graduação em Altas Habilidades / Superdotação",
];

export const WA_MESSAGES = {
  default: "Olá, Edna! Encontrei seu site e gostaria de agendar uma sessão.",
  hero: "Olá, Edna! Gostaria de agendar uma sessão de terapia online.",
  specialties: "Olá, Edna! Quero saber mais sobre o atendimento especializado.",
  methodology: "Olá, Edna! Gostaria de agendar minha consulta baseada em TCC.",
  about: "Olá, Edna! Gostaria de conhecer melhor o atendimento e agendar.",
  faq: "Olá, Edna! Tenho uma dúvida sobre as especialidades antes de agendar.",
  floating: "Olá, Edna! Gostaria de agendar uma sessão online via WhatsApp.",
};

export function getWhatsappLink(message: string = WA_MESSAGES.default): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodedMessage}`;
}

export const OPENING_HOURS = [
  { day: "Segunda-feira", hours: "13:00 às 21:00" },
  { day: "Terça-feira", hours: "13:00 às 21:00" },
  { day: "Quarta-feira", hours: "09:00 às 21:00" },
  { day: "Quinta-feira", hours: "13:00 às 21:00" },
  { day: "Sexta-feira", hours: "13:00 às 21:00" },
  { day: "Sábado", hours: "Fechado" },
  { day: "Domingo", hours: "Fechado" },
];
