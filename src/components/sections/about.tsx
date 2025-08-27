import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionWrapper } from '@/components/section-wrapper';
import { aboutData, contactData } from '@/lib/data';
import { Separator } from '@/components/ui/separator';

export function AboutSection(props: { id: string }) {
  return (
    <SectionWrapper id={props.id}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex justify-center items-start md:order-last">
          <div className="relative h-64 w-64 md:h-80 md:w-80 group">
            <div
              className="relative w-full h-full rounded-full overflow-hidden shadow-lg border-4 border-card transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
            >
              <Image
                src="https://iili.io/K2kPZV2.jpg"
                alt={aboutData.name}
                fill
                data-ai-hint="professional headshot"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 h-20 w-20 bg-primary/20 rounded-full -z-10 shadow-md animate-pulse"></div>
            <div className="absolute -top-2 -left-2 h-16 w-16 bg-accent rounded-full -z-10 animate-pulse delay-75"></div>
          </div>
        </div>
        <div className="flex flex-col items-center md:items-start text-center md:text-left md:col-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-violet-500">
            {aboutData.name}
          </h1>
          <p className="mt-4 text-lg text-foreground/80 sm:text-xl">
            {aboutData.title}
          </p>
          <p className="mt-6 text-base text-foreground/70 max-w-2xl">
            Welcome to my digital space! I'm a passionate and results-driven developer with a knack for building elegant, efficient, and scalable web applications. With a strong foundation in both front-end and back-end technologies, I thrive on turning complex problems into beautiful, intuitive digital experiences.
          </p>
          <div className="mt-8 w-full">
            <Separator className="bg-primary/20"/>
            <ul className="mt-8 space-y-4 text-sm text-foreground/70">
              {contactData.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex items-center gap-4">
                    <Icon className="h-5 w-5 text-primary" />
                    <a href={item.href} className="hover:text-primary transition-colors duration-300">
                      {item.value}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
