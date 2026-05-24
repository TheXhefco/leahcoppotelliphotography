import { Hero } from "@/components/home/Hero";
import { IntroStrip } from "@/components/home/IntroStrip";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { TheExperience } from "@/components/home/TheExperience";
import { ServicesTeaser } from "@/components/home/ServicesTeaser";
import { Testimonials } from "@/components/home/Testimonials";
import { JournalTeaser } from "@/components/home/JournalTeaser";
import { ClosingCTA } from "@/components/home/ClosingCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroStrip />
      <FeaturedWork />
      <TheExperience />
      <ServicesTeaser />
      <Testimonials />
      <JournalTeaser />
      <ClosingCTA />
    </>
  );
}
