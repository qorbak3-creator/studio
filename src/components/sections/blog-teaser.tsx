import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of AI in the Middle East',
    date: new Date(2024, 6, 15),
    excerpt: 'Exploring the rapid adoption of AI and its potential to reshape industries across the region.',
    image: PlaceHolderImages.find((img) => img.id === 'blog-1'),
  },
  {
    id: 2,
    title: 'Digital Transformation: A Survival Guide',
    date: new Date(2024, 6, 8),
    excerpt: 'Key strategies for businesses looking to embrace digital transformation and stay competitive.',
    image: PlaceHolderImages.find((img) => img.id === 'blog-2'),
  },
  {
    id: 3,
    title: 'Why Jordan is the Next Big Tech Hub',
    date: new Date(2024, 5, 29),
    excerpt: 'An in-depth look at the burgeoning startup ecosystem in Jordan and what makes it unique.',
    image: PlaceHolderImages.find((img) => img.id === 'blog-3'),
  },
];

export function BlogTeaser() {
  return (
    <section id="blog" className="py-16 sm:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className={cn("text-3xl font-bold tracking-tight sm:text-4xl font-headline")}>
            Latest News & Insights
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Stay informed with our expert analysis on technology and innovation trends.
          </p>
        </div>

        <Carousel 
          opts={{ align: "start", loop: true }}
          className="w-full max-w-xs sm:max-w-xl md:max-w-3xl lg:max-w-5xl mx-auto mt-16"
        >
          <CarouselContent>
            {blogPosts.map((post) => (
              <CarouselItem key={post.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                    {post.image && (
                      <div className="aspect-video relative overflow-hidden">
                         <Image
                            src={post.image.imageUrl}
                            alt={post.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={post.image.imageHint}
                         />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="font-headline text-lg leading-tight h-14">
                        <Link href="#" className="hover:text-primary transition-colors">{post.title}</Link>
                      </CardTitle>
                      <CardDescription>{format(post.date, 'MMMM d, yyyy')}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-sm text-muted-foreground">{post.excerpt}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
