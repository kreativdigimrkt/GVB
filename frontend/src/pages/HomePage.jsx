import Hero from "../components/Hero";
import ServicesOverview from "../components/ServicesOverview";
import CaseStudies from "../components/CaseStudies";
import GlobalReach from "../components/GlobalReach";
import About from "../components/About";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <main data-testid="home-page">
      <Hero />
      <ServicesOverview />
      <CaseStudies />
      <GlobalReach />
      <About />
      <Contact />
    </main>
  );
}
