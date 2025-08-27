import { SectionWrapper } from '@/components/section-wrapper';
import { interestsData } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { motion } from 'framer-motion';

export function InterestsSection(props: { id: string }) {

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <SectionWrapper id={props.id} className="bg-secondary/50">
      <motion.h2 
        className="text-3xl font-bold text-center text-primary mb-12 font-headline"
        initial={{opacity: 0, y: -20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.5}}
      >
        Beyond the Code
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {interestsData.map((interest, index) => {
          const Icon = interest.icon;
          return (
            <motion.div key={index} variants={cardVariants}>
              <Card className="text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 h-full">
                <CardHeader className="items-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>{interest.name}</CardTitle>
                </CardHeader>
                <CardDescription className="px-6 pb-6">
                  {interest.description}
                </CardDescription>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
