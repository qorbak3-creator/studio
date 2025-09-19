import { AnimatedCounter } from '@/components/animated-counter';
import { cn } from '@/lib/utils';

const stats = [
  { value: 10, label: 'Years in Business' },
  { value: 150, label: 'Happy Clients' },
  { value: 300, label: 'Projects Completed' },
  { value: 98, label: 'Success Rate (%)' },
];

export function AboutSummary() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-secondary">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className={cn("text-3xl font-bold tracking-tight sm:text-4xl font-headline")}>
            Your Partner in Innovation and Growth
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            At Innovate Middle East, our mission is to empower organizations to navigate the complexities of the digital landscape. We believe in building long-term partnerships, driving sustainable growth, and delivering excellence in every project we undertake. Our team of experts is dedicated to turning your vision into reality.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center bg-background p-6 rounded-lg shadow-md">
              <p className={cn("text-4xl md:text-5xl font-bold text-primary font-headline")}>
                <AnimatedCounter endValue={stat.value} />
                {stat.label.includes('%') && '%'}
              </p>
              <p className="mt-2 text-sm font-medium text-muted-foreground">{stat.label.replace(' (%)', '')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
