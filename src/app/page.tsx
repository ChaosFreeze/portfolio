import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { JourneySection } from '@/components/JourneySection';
import { Navbar } from '@/components/Navbar';
import { ParallaxController } from '@/components/ParallaxController';
import { ResearchSection } from '@/components/ResearchSection';
import { SelectedWork } from '@/components/SelectedWork';
import { ToolsSection } from '@/components/ToolsSection';

export default function HomePage() {
  return (
    <ParallaxController>
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <ToolsSection />
        <JourneySection />
        <ResearchSection />
        <ContactSection />
      </main>
      <Footer />
    </ParallaxController>
  );
}
