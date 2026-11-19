import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Career from "@/components/Career";
import ImpactHighlights from "@/components/ImpactHighlights";
import Focus from "@/components/Focus";
import Work from "@/components/Work";
import ResearchSection from "@/components/ResearchSection";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

/**
 * Reading order: context, then capability, then proof.
 *
 * Career provides the trajectory. Impact Highlights frontloads the strongest
 * achievements (75% and 60% improvements) for recruiter impact. Focus explains
 * what kind of engineer, and Work supplies the full evidence.
 *
 * Sections are full-bleed so each can carry its own background tone, and each
 * applies the max-width container itself (see components/Section.tsx).
 */
export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Career />
        <ImpactHighlights />
        <Focus />
        <Work />
        <ResearchSection />
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
