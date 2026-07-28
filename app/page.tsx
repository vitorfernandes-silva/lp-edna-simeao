import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Specialties } from "@/components/Specialties";
import { Methodology } from "@/components/Methodology";
import { AboutMe } from "@/components/AboutMe";
import { Testimonials } from "@/components/Testimonials";
import { InstagramFeed } from "@/components/InstagramFeed";
import { FAQ } from "@/components/FAQ";
import { LocationAndHours } from "@/components/LocationAndHours";
import { Footer } from "@/components/Footer";
import { WhatsappFloatButton } from "@/components/WhatsappFloatButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#1A1A1A] flex flex-col font-sans selection:bg-[#F2D9E6] selection:text-[#B80065]">
      {/* Sticky Header */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Specialties ("Essa terapia é para você que") */}
      <Specialties />

      {/* Methodology ("Venha conhecer meu trabalho") */}
      <Methodology />

      {/* About Me ("Sobre mim") */}
      <AboutMe />

      {/* Testimonials ("Depoimentos") */}
      <Testimonials />

      {/* Instagram Feed */}
      <InstagramFeed />

      {/* FAQ Section */}
      <FAQ />

      {/* Location & Google Business */}
      <LocationAndHours />

      {/* Footer */}
      <Footer />

      {/* Sticky WhatsApp Floating CTA Button */}
      <WhatsappFloatButton />
    </main>
  );
}
