import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionWrapper } from '@/components/section-wrapper';
import { aboutData, contactData } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { motion } from 'framer-motion';

export function AboutSection(props: { id: string }) {

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <SectionWrapper id={props.id}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <motion.div variants={itemVariants} className="flex justify-center items-start md:order-last">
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
        </motion.div>
        <div className="flex flex-col items-center md:items-start text-center md:text-left md:col-span-2">
          <motion.h1 variants={itemVariants} className="text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-violet-500">
            {aboutData.name}
          </motion.h1>
          <motion.p variants={itemVariants} className="mt-4 text-lg text-foreground/80 sm:text-xl">
            {aboutData.title}
          </motion.p>
          <motion.p variants={itemVariants} className="mt-6 text-base text-foreground/70 max-w-2xl">
            Welcome to my digital space! I'm a passionate and results-driven developer with a knack for building elegant, efficient, and scalable web applications. With a strong foundation in both front-end and back-end technologies, I thrive on turning complex problems into beautiful, intuitive digital experiences.
          </motion.p>
          <motion.div variants={itemVariants} className="mt-8 w-full">
            <Separator className="bg-primary/20" />
            <ul className="mt-8 space-y-4 text-sm text-foreground/70 mb-8">
              {contactData.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={item.label}
                    variants={itemVariants}
                    custom={index}
                    className="flex items-center gap-4"
                  >
                    <Icon className="h-5 w-5 text-primary" />
                    <a href={item.href} className="hover:text-primary transition-colors duration-300">
                      {item.value}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div variants={itemVariants} className="mt-6 flex">
              <a
                href="/Jaswanth%20Satya.pdf"
                download="Jaswanth_Resume.pdf"
                className="inline-flex items-center justify-center px-6 py-3 font-semibold transition-colors rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-sm ring-offset-background disabled:pointer-events-none disabled:opacity-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mr-2"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
                Download Resume
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
