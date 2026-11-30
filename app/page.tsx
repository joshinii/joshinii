import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Career from "@/components/Career";
import Focus from "@/components/Focus";
import Work from "@/components/Work";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

/**
 * Streamlined reading order: identity, career progression, then detailed proof.
 *
 * Hero: Who you are + key metrics (impact in header)
 * Career: Career progression + research + open source (clickable cards link to work)
 * Focus: What kind of engineer
 * Work: Full evidence, differentiated by type (industry vs projects)
 * Background: Education + certs
 * Contact: Call to action
 */
export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Career />
        <Focus />
        <Work />
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
