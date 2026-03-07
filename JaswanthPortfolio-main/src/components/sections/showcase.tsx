'use client';

import { useState } from 'react';
import Image from 'next/image';
import { SectionWrapper } from '@/components/section-wrapper';
import { projectsData, awardsData, certificationsData } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

export function ShowcaseSection(props: { id: string }) {
  const [filter, setFilter] = useState('All');
  const tags = ['All', ...Array.from(new Set(projectsData.flatMap(p => p.tags)))];

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter(p => p.tags.includes(filter));

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        mass: 1
      }
    }
  };

  return (
    <SectionWrapper id={props.id}>
      <motion.h2
        className="text-3xl font-bold text-center text-primary mb-12 font-headline"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Showcase
      </motion.h2>
      <Tabs defaultValue="projects" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="awards">Awards</TabsTrigger>
          <TabsTrigger value="certifications">Certs</TabsTrigger>
        </TabsList>
        <TabsContent value="projects" className="mt-10">
          <div className="flex justify-center flex-wrap gap-2 mb-8">
            {tags.map(tag => (
              <Button
                key={tag}
                variant={filter === tag ? 'default' : 'secondary'}
                onClick={() => setFilter(tag)}
                className="rounded-full"
              >
                {tag}
              </Button>
            ))}
          </div>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8"
            variants={{
              visible: { transition: { staggerChildren: 0.2 } }
            }}
            initial="hidden"
            animate="visible"
            key={filter}
          >
            {filteredProjects.map((project, index) => (
              <motion.div key={index} variants={cardVariants} whileHover={{ y: -10, transition: { duration: 0.2 } }}>
                <Card className="overflow-hidden group bg-card/40 backdrop-blur-sm border-primary/20 shadow-lg transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/40 h-full flex flex-col">
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      data-ai-hint={project.imageHint}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{project.name}</CardTitle>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col">
                    <CardDescription className="flex-grow">{project.description}</CardDescription>
                    <div className="flex gap-4 mt-4">
                      {project.githubUrl && <Button asChild variant="ghost" size="sm"><a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github className="mr-2 h-4 w-4" /> GitHub</a></Button>}
                      {project.liveUrl && <Button asChild variant="ghost" size="sm"><a href={project.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="mr-2 h-4 w-4" /> Live Demo</a></Button>}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>
        <TabsContent value="awards" className="mt-10">
          <motion.div
            className="space-y-6 max-w-2xl mx-auto"
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
            initial="hidden"
            animate="visible"
          >
            {awardsData.map((award, index) => (
              <motion.div key={index} variants={cardVariants} whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.2 } }}>
                <Card className="bg-card/40 backdrop-blur-sm border-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:border-primary/40">
                  <CardHeader>
                    <CardTitle>{award.name}</CardTitle>
                    <CardDescription>{award.issuer} - {award.date}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>
        <TabsContent value="certifications" className="mt-10">
          <motion.div
            className="space-y-6 max-w-2xl mx-auto"
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
            initial="hidden"
            animate="visible"
          >
            {certificationsData.map((cert, index) => (
              <motion.div key={index} variants={cardVariants} whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.2 } }}>
                <Card className="bg-card/40 backdrop-blur-sm border-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:border-primary/40">
                  <CardHeader>
                    <CardTitle>{cert.name}</CardTitle>
                    <CardDescription>{cert.issuer} - {cert.date}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>
      </Tabs>
    </SectionWrapper>
  );
}
