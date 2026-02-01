import HeroSection from '@/components/HeroSection';
import LetterSection from '@/components/LetterSection';
import PhotoGallery from '@/components/PhotoGallery';
import FlipCardsSection from '@/components/FlipCardsSection';
import WhyChikkuSection from '@/components/WhyChikkuSection';
import SpecialSurprise from '@/components/SpecialSurprise';
import Footer from '@/components/Footer';
import CursorTrail from '@/components/CursorTrail';
import ScrollReveal from '@/components/ScrollReveal';

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      <CursorTrail />
      <HeroSection />
      <ScrollReveal delay={0}>
        <LetterSection />
      </ScrollReveal>
      <ScrollReveal delay={100}>
        <PhotoGallery />
      </ScrollReveal>
      <ScrollReveal delay={150}>
        <FlipCardsSection />
      </ScrollReveal>
      <ScrollReveal delay={200}>
        <WhyChikkuSection />
      </ScrollReveal>
      <ScrollReveal delay={250}>
        <SpecialSurprise />
      </ScrollReveal>
      <Footer />
    </main>
  );
}
