"use client";

import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import Autoplay from "embla-carousel-autoplay"

const clients = [
  { name: 'TechCorp', logo: 'CLIENT A' },
  { name: 'Innovate Inc.', logo: 'CLIENT B' },
  { name: 'Solutions Ltd.', logo: 'CLIENT C' },
  { name: 'Future Systems', logo: 'CLIENT D' },
  { name: 'DataWave', logo: 'CLIENT E' },
  { name: 'Quantum Leap', logo: 'CLIENT F' },
  { name: 'Synergy Group', logo: 'CLIENT G' },
  { name: 'Apex Digital', logo: 'CLIENT H' },
];

export function ClientShowcase() {
  return (
    <section id="portfolio" className="py-16 sm:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className={cn("text-3xl font-bold tracking-tight sm:text-4xl font-headline")}>
            Trusted by Industry Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We have had the privilege of working with a diverse range of clients and partners.
          </p>
        </div>

        <div className="mt-12">
           <Carousel 
             plugins={[Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })]}
             opts={{ align: "start", loop: true }} 
             className="w-full"
           >
            <CarouselContent>
              {clients.map((client, index) => (
                <CarouselItem key={index} className="basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6">
                  <div className="p-4 flex justify-center items-center">
                    <div
                      title={client.name}
                      className="flex items-center justify-center h-20 w-40 filter grayscale hover:grayscale-0 transition-all duration-300 ease-in-out font-headline text-muted-foreground text-xl"
                    >
                      {client.logo}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}