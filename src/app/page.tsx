import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { FeatureCarousel } from "@/components/sections/FeatureCarousel";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { Timeline } from "@/components/sections/Timeline";
import { Marquee } from "@/components/sections/Marquee";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <FeatureCarousel />
      <PortfolioPreview />
      <Timeline />
      <Marquee />
      <ContactSection />
    </>
  );
}
