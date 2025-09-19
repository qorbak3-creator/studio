import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section id="home" className="relative h-[80vh] min-h-[500px] w-full flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 container max-w-4xl px-4">
        <h1 className={cn("text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl font-headline")}>
          Driving Innovation in the Middle East
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-200 max-w-2xl mx-auto">
          We empower businesses and entrepreneurs with transformative technology solutions and strategic consulting.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild size="lg">
            <Link href="#contact">Get Started</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
