import { SectionWrapper } from '@/components/section-wrapper';
import { skillCategories, featuredSkills } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export function SkillsSection(props: { id: string }) {

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };
  
  return (
    <SectionWrapper id={props.id}>
      <motion.h2 
        className="text-3xl font-bold text-center text-primary mb-12 font-headline"
        initial={{opacity: 0, y: -20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.5}}
      >
        Skills
      </motion.h2>

      {featuredSkills.length > 0 && (
        <motion.div 
            className="max-w-md mx-auto mb-12"
            variants={cardVariants}
        >
          <Card className="text-center bg-secondary/30">
            <CardHeader className="items-center">
              <div className="p-4 bg-primary/20 rounded-full mb-2">
                <Layers className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>{featuredSkills[0].name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{featuredSkills[0].description}</p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {skillCategories.map((category) => (
          <motion.div key={category.name} variants={cardVariants}>
            <h3 className="text-xl font-semibold mb-6 text-primary flex items-center">
              <span className="h-full w-1 bg-primary mr-3"></span>
              {category.name}
            </h3>
            <div className="space-y-6">
              {category.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.proficiency}%</span>
                  </div>
                  <Progress value={skill.proficiency} aria-label={`${skill.name} proficiency`} />
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
