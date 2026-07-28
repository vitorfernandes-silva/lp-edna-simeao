import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Edna Simeão | Psicóloga Clínica - Atendimento Online (CRP 06/128605)",
  description: "Apoio psicológico 100% online especializado em Maternidade, Menopausa e Altas Habilidades / Superdotação. Abordagem TCC.",
  openGraph: {
    title: "Edna Simeão | Psicóloga Clínica - CRP 06/128605",
    description: "Atendimento psicológico online especializado em Maternidade, Menopausa e Altas Habilidades.",
    siteName: "Edna Simeão Psicóloga",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-sans bg-white text-[#1A1A1A] antialiased selection:bg-[#F2D9E6] selection:text-[#B80065]">
        {children}
      </body>
    </html>
  );
}

