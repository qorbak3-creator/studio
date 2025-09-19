import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Code, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const services = [
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: 'Digital Transformation',
    description: 'We help established businesses modernize their operations and unlock new growth opportunities through technology.',
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Startup Consulting',
    description: 'From idea to market leader, we provide startups with the strategic guidance and technical expertise to succeed.',
  },
  {
    icon: <Code className="h-10 w-10 text-primary" />,
    title: 'Custom Tech Solutions',
    description: 'Our team develops bespoke software, AI models, and web applications tailored to your unique business needs.',
  },
];

export function ServicesOverview() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className={cn("text-3xl font-bold tracking-tight sm:text-4xl font-headline")}>
            Our Core Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We deliver a wide range of services to help your business thrive in the digital age.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="group relative flex flex-col text-center items-center overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <CardHeader className="pt-8">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary mb-4">
                  {service.icon}
                </div>
                <CardTitle className="font-headline">{service.title}</CardTitle>
              </CardHeader>

              <div className="absolute inset-0 bg-background/95 p-6 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <CardContent className="flex-grow flex items-center">
                    <CardDescription className="text-foreground">{service.description}</CardDescription>
                </CardContent>
                <CardFooter>
                    <Button variant="outline" asChild>
                    <Link href="#">Learn More</Link>
                    </Button>
                </CardFooter>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
