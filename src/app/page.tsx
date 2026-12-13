
import Hero from '@/components/sections/home/Hero';
import StudioIntro from '@/components/sections/home/StudioIntro';
import FeaturedProjects from '@/components/sections/home/FeaturedProjects';
import ServicesPreview from '@/components/sections/home/ServicesPreview';
import ContactCTA from '@/components/sections/home/ContactCTA';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <StudioIntro />
      <FeaturedProjects />
      <ServicesPreview />
      <ContactCTA />
    </main>
  );
}
