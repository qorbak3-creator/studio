import { HeroSection } from '@/components/sections/hero';
import { ServicesOverview } from '@/components/sections/services-overview';
import { AboutSummary } from '@/components/sections/about-summary';
import { BlogTeaser } from '@/components/sections/blog-teaser';
import { ClientShowcase } from '@/components/sections/client-showcase';
import { ContactSection } from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <AboutSummary />
      <BlogTeaser />
      <ClientShowcase />
      <ContactSection />
    </>
  );
}
